
const PLAYERS = ["Team Alpha", "Team Bravo", "Team Charlie", "Team Delta", "Team Echo", "Team Foxtrot", "Team Golf", "Team Hotel"];
const ROUND_NAMES = ["Quarter-Finals", "Semi-Finals", "Finals", "Grand Final"];

document.addEventListener("DOMContentLoaded", () => {
    loadTournament();
});


function generateBracket() {
    const type = document.getElementById("tournamentType").value;
    const count = parseInt(document.getElementById("playerCount").value) || 8;
    const container = document.getElementById("bracketDisplay");
    
    container.innerHTML = ""; 
    hideAlert();
    
    const shuffled = [...PLAYERS].slice(0, count).sort(() => Math.random() - 0.5);

    if (type === "single") {
        renderSingleElimination(container, count, shuffled);
    } else if (type === "double") {
        renderDoubleElimination(container, count, shuffled);
    } else if (type === "roundrobin") {
        renderRoundRobin(container, shuffled);
    }

    if (typeof closeModal === "function") closeModal(); 
    updateAdminUI(true); 
    saveTournament();
}

function renderSingleElimination(container, count, players, isSubSection = false) {
    const roundsCount = Math.log2(count);
    const wrapper = document.createElement("div");
    wrapper.className = "bracket-container";

    for (let r = 0; r < roundsCount; r++) {
        const matchCount = count / Math.pow(2, r + 1);
        const roundDiv = document.createElement("div");
        roundDiv.className = "round";
        
        // Title logic
        const title = document.createElement("div");
        title.className = "round-title";
        title.textContent = ROUND_NAMES[ROUND_NAMES.length - (roundsCount - r)];
        roundDiv.appendChild(title);

        const matchesCol = document.createElement("div");
        matchesCol.className = "round-matches";
        
        for (let m = 0; m < matchCount; m++) {
            const p1 = r === 0 ? players[m * 2] : "TBD";
            const p2 = r === 0 ? players[m * 2 + 1] : "TBD";
            matchesCol.appendChild(createMatch(p1, p2, m));
        }
        roundDiv.appendChild(matchesCol);
        wrapper.appendChild(roundDiv);
        
        if (r < roundsCount - 1) wrapper.appendChild(createBridge());
    }

    if (!isSubSection) {
        wrapper.appendChild(createBridge());
        wrapper.appendChild(createChampionCard());
    }
    container.appendChild(wrapper);
}

function renderDoubleElimination(container, count, players) {
    // 1. Winners
    renderHeader(container, "Winners Bracket");
    const winSection = document.createElement("div");
    winSection.className = "bracket-section winners-section";
    renderSingleElimination(winSection, count, players, true);
    container.appendChild(winSection);

    // 2. Losers
    renderHeader(container, "Losers Bracket");
    const loseSection = document.createElement("div");
    loseSection.className = "bracket-section losers-section";
    renderSingleElimination(loseSection, count / 2, Array(count/2).fill("TBD"), true);
    container.appendChild(loseSection);

    // 3. Grand Final
    renderHeader(container, "Grand Final Showdown");
    const gfSection = document.createElement("div");
    gfSection.className = "grand-final-section";
    
    const finalMatch = createMatch("TBD (Winners)", "TBD (Losers)", 0);
    finalMatch.id = "grandFinalMatch";
    finalMatch.querySelector('.match-label').textContent = "Championship Match";
    
    gfSection.appendChild(finalMatch);
    gfSection.appendChild(createChampionCard());
    container.appendChild(gfSection);
}

// --- ROUND ROBIN ---
function renderRoundRobin(container, players) {
    renderHeader(container, "Round Robin League");
    const wrapper = document.createElement("div");
    wrapper.className = "round-robin-wrapper";

    let matchNum = 1;
    for (let i = 0; i < players.length; i++) {
        for (let j = i + 1; j < players.length; j++) {
            const match = createMatch(players[i], players[j], matchNum - 1);
            match.classList.add("no-connectors");
            match.querySelector('.match-label').textContent = `Match ${matchNum}`;
            wrapper.appendChild(match);
            matchNum++;
        }
    }
    container.appendChild(wrapper);
    container.appendChild(createChampionCard());
}


function handleScoreChange(event, button, delta) {
    event.stopPropagation();
    if (button.classList.contains("disabled")) return;

    const card = button.closest(".match-card");
    const row = button.closest(".player-row");
    const scoreEl = row.querySelector(".score");
    
    // Update Score
    let score = Math.max(0, parseInt(scoreEl.textContent) + delta);
    scoreEl.textContent = score;

    // Highlights
    highlightWinner(card);
    
    // Check for win condition
    const result = getMatchResult(card);
    if (result.finished) {
        processMatchEnd(card, result);
    }
    saveTournament();
}

function getMatchResult(card) {
    const rows = card.querySelectorAll(".player-row");
    const s1 = parseInt(rows[0].querySelector(".score").textContent);
    const s2 = parseInt(rows[1].querySelector(".score").textContent);
    const alert = document.getElementById("conflictAlert");

    // Deuce Rule: Win by 2 if both >= 20
    if (s1 >= 20 && s2 >= 20) {
        if (Math.abs(s1 - s2) >= 2) {
            alert.style.display = "none";
            return { finished: true, winnerIdx: s1 > s2 ? 0 : 1 };
        } else {
            alert.style.display = "flex";
            card.classList.add("error");
            return { finished: false };
        }
    } 
    // Standard Win: 21 points
    if (s1 >= 21 || s2 >= 21) {
        card.classList.remove("error");
        return { finished: true, winnerIdx: s1 > s2 ? 0 : 1 };
    }
    return { finished: false };
}

function processMatchEnd(card, result) {
    card.classList.add("match-finished");
    card.querySelectorAll(".score-btn").forEach(b => b.classList.add("disabled"));
    
    const rows = card.querySelectorAll(".player-row");
    const winnerName = rows[result.winnerIdx].querySelector(".player-name").textContent;
    const loserName = rows[result.winnerIdx === 0 ? 1 : 0].querySelector(".player-name").textContent;
    const type = document.getElementById("tournamentType").value;

    if (type === "roundrobin") {
        calculateRRChampion();
    } else {
        advancePlayers(card, winnerName, loserName, type);
    }
}

function advancePlayers(card, winner, loser, type) {
    const section = card.closest(".bracket-section") || document.querySelector(".bracket-container");
    const rounds = Array.from(section.querySelectorAll(".round"));
    const currentRound = card.closest(".round");
    const roundIdx = rounds.indexOf(currentRound);

    // 1. Next Round Advancement
    if (currentRound && roundIdx < rounds.length - 1) {
        const nextRound = rounds[roundIdx + 1];
        const matchIdx = Array.from(currentRound.querySelectorAll(".match-card")).indexOf(card);
        const targetMatch = nextRound.querySelectorAll(".match-card")[Math.floor(matchIdx / 2)];
        updateSlot(targetMatch.querySelectorAll(".player-row")[matchIdx % 2], winner);
    } 
    // 2. Double Elimination: Finalists
    else if (type === "double" && section) {
        const gf = document.getElementById("grandFinalMatch");
        if (gf) {
            const slotIdx = section.classList.contains("winners-section") ? 0 : 1;
            updateSlot(gf.querySelectorAll(".player-row")[slotIdx], winner);
        }
    }
    // 3. Final Champion
    else {
        document.querySelector(".champion-name").textContent = winner;
    }

    // 4. Drop loser to Losers Bracket (Double Elim only)
    if (type === "double" && section?.classList.contains("winners-section")) {
        const losersSection = document.querySelector(".losers-section");
        const targetRound = losersSection?.querySelectorAll(".round")[roundIdx];
        if (targetRound) {
            const matchIdx = Array.from(currentRound.querySelectorAll(".match-card")).indexOf(card);
            const targetMatch = targetRound.querySelectorAll(".match-card")[Math.floor(matchIdx / 2)];
            updateSlot(targetMatch.querySelectorAll(".player-row")[matchIdx % 2], loser);
        }
    }
}

/**
 * 4. DOM HELPERS
 */

function createMatch(p1, p2, idx) {
    const wrapper = document.createElement("div");
    wrapper.className = "match-wrapper";
    wrapper.innerHTML = `
        <div class="match-card">
            <div class="match-label">Match ${idx + 1}</div>
            ${createPlayerRow(p1)}
            ${createPlayerRow(p2)}
        </div>`;
    return wrapper;
}

function createPlayerRow(name) {
    const isTbd = name.includes("TBD");
    return `
        <div class="player-row">
            <div class="player-info">
                <div class="player-icon ${isTbd ? 'tbd' : ''}">${isTbd ? '?' : name[0]}</div>
                <span class="player-name ${isTbd ? 'tbd' : ''}">${name}</span>
            </div>
            <div class="score-controls">
                <button class="score-btn" onclick="handleScoreChange(event, this, -1)">-</button>
                <span class="score">0</span>
                <button class="score-btn" onclick="handleScoreChange(event, this, 1)">+</button>
            </div>
        </div>`;
}

function updateSlot(row, name) {
    if (!row) return;
    row.querySelector(".player-name").textContent = name;
    row.querySelector(".player-name").classList.remove("tbd");
    row.querySelector(".player-icon").textContent = name[0];
    row.querySelector(".player-icon").classList.remove("tbd");
}

function createBridge() {
    const b = document.createElement("div");
    b.className = "connector-col";
    b.innerHTML = '<div class="bridge"></div>';
    return b;
}

function createChampionCard() {
    const c = document.createElement("div");
    c.className = "champion-card";
    c.innerHTML = '<i class="bx bx-trophy"></i><div class="champion-name">TBD</div>';
    return c;
}

function renderHeader(container, text) {
    const h = document.createElement("h2");
    h.className = "format-title";
    h.textContent = text;
    container.appendChild(h);
}

function highlightWinner(card) {
    const rows = card.querySelectorAll(".player-row");
    const s1 = parseInt(rows[0].querySelector(".score").textContent);
    const s2 = parseInt(rows[1].querySelector(".score").textContent);
    rows[0].classList.toggle("winner", s1 > s2);
    rows[1].classList.toggle("winner", s2 > s1);
}

/**
 * 5. MODALS & UI ACTIONS
 */

function openRemoveConfirm() {
    setupConfirmModal("Remove Tournament", "Delete everything? This cannot be undone.", () => {
        localStorage.removeItem("southpoint_data");
        location.reload();
    });
}

function openFinishConfirm() {
    const champ = document.querySelector(".champion-name").textContent;
    setupConfirmModal("Finish Tournament", `Declare ${champ} as the official winner?`, () => {
        localStorage.removeItem("southpoint_data");
        location.reload();
    });
}

function setupConfirmModal(title, msg, onConfirm) {
    document.getElementById("confirmTitle").innerText = title;
    document.getElementById("confirmMessage").innerText = msg;
    document.getElementById("confirmBtn").onclick = onConfirm;
    document.getElementById("confirmModal").style.display = "flex";
}

function closeConfirm() {
    document.getElementById("confirmModal").style.display = "none";
}

/**
 * 6. STORAGE & SYSTEM
 */

function saveTournament() {
    const display = document.getElementById("bracketDisplay");
    if (display.querySelector(".empty-state")) return;
    localStorage.setItem("southpoint_data", JSON.stringify({
        html: display.innerHTML,
        type: document.getElementById("tournamentType").value
    }));
}

function loadTournament() {
    const saved = localStorage.getItem("southpoint_data");
    if (saved) {
        const data = JSON.parse(saved);
        document.getElementById("bracketDisplay").innerHTML = data.html;
        document.getElementById("tournamentType").value = data.type;
        updateAdminUI(true);
    }
}

function updateAdminUI(isActive) {
    document.getElementById("btnFinish").style.display = isActive ? "inline-flex" : "none";
    document.getElementById("btnRemove").style.display = isActive ? "inline-flex" : "none";
    const createBtn = document.querySelector(".btn-create");
    createBtn.disabled = isActive;
    createBtn.style.opacity = isActive ? "0.5" : "1";
}

function calculateRRChampion() {
    const wins = {};
    document.querySelectorAll(".match-finished").forEach(m => {
        const winner = m.querySelector(".player-row.winner .player-name")?.textContent;
        if (winner) wins[winner] = (wins[winner] || 0) + 1;
    });
    let top = "TBD", max = 0;
    for (let p in wins) if (wins[p] > max) { max = wins[p]; top = p; }
    document.querySelector(".champion-name").textContent = top;
}

function hideAlert() { document.getElementById("conflictAlert").style.display = "none"; }
function initSidebar() {
    const t = document.querySelector(".toggle");
    if (t) t.onclick = () => document.querySelector(".sidebar").classList.toggle("close");
}