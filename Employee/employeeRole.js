document.addEventListener('DOMContentLoaded', () => {
    const body = document.querySelector('body'),
        sidebar = body.querySelector('nav'),
        toggle = body.querySelector(".toggle");

    toggle.addEventListener("click", () => {
        sidebar.classList.toggle("close");
    });

    renderReservations();
});

function showSection(type, element) {
    const title = document.getElementById('sectionTitle');
    const desc = document.getElementById('sectionDesc');
    const viewLabel = document.getElementById('viewLabel');

    document.querySelectorAll('.nav-link a').forEach(link => link.classList.remove('active'));
    element.classList.add('active');

    if (type === 'reservations') {
        title.innerText = "Reservation Monitor";
        desc.innerText = "Verify player arrivals and manage today's schedule.";
        viewLabel.innerText = "Today's Arrivals";
        renderReservations();
    } else if (type === 'queue') {
        title.innerText = "Live Court Monitor";
        desc.innerText = "Visual overview of court occupancy and time remaining.";
        viewLabel.innerText = "Facility Map";
        renderQueue();
    } else if (type === 'tournament') {
        title.innerText = "Tournament Manager";
        desc.innerText = "Observe match scoring and track progression.";
        viewLabel.innerText = "Live Match Tracking";
        renderTournament();
    } else if (type === 'manual') {
        title.innerText = "Facility Controls";
        desc.innerText = "Manual overrides for court maintenance and downtime.";
        viewLabel.innerText = "Hardware Status";
        renderManualOps();
    }
}

function renderReservations() {
    const data = [
        { name: "Jerome Capistrano", details: "Court 01 | 09:00 AM", status: "Arrived" },
        { name: "Alice Cooper", details: "Court 02 | 10:00 AM", status: "Pending" },
        { name: "John Smith", details: "Court 05 | 01:00 PM", status: "Pending" }
    ];

    let html = '';
    data.forEach(item => {
        html += `
            <div class="data-row">
                <div class="player-info">
                    <div class="avatar-text">${item.name.charAt(0)}</div>
                    <div class="details">
                        <h4>${item.name}</h4>
                        <p>${item.details}</p>
                    </div>
                </div>
                <button class="checkin-btn" onclick="openConfirm('checkin')">Check-in</button>
            </div>
        `;
    });
    document.getElementById('dynamicContent').innerHTML = html;
}

function renderQueue() {
    // Generates a visual 8-court grid
    const courts = [
        { id: 1, player: "Team Alpha", time: "12m left", progress: 80, status: "active" },
        { id: 2, player: "Jerome C.", time: "45m left", progress: 20, status: "active" },
        { id: 3, player: "---", time: "Ready", progress: 0, status: "vacant" },
        { id: 4, player: "---", time: "CLEANING", progress: 100, status: "cleaning" },
        { id: 5, player: "Mico L.", time: "5m left", progress: 95, status: "active" },
        { id: 6, player: "---", time: "Ready", progress: 0, status: "vacant" },
        { id: 7, player: "Sarah J.", time: "30m left", progress: 50, status: "active" },
        { id: 8, player: "---", time: "ISSUE", progress: 0, status: "issue" }
    ];

    let html = '<div class="court-grid">';
    courts.forEach(c => {
        html += `
            <div class="court-box ${c.status}">
                <h3>Court 0${c.id}</h3>
                <span class="court-player">${c.player}</span>
                <p style="font-size:12px; color:#666;">${c.time}</p>
                <div class="progress-container">
                    <div class="progress-bar" style="width: ${c.progress}%"></div>
                </div>
                <button class="checkin-btn" style="width:100%; margin-top:10px; background:#f1f5f9; color:#333;" onclick="openConfirm('courtDetails')">Details</button>
            </div>
        `;
    });
    html += '</div>';
    document.getElementById('dynamicContent').innerHTML = html;
}

function renderTournament() {
    const matches = [
        { t1: "Team Red", t2: "Team Blue", score: "21 - 18", round: "Quarter-Finals" },
        { t1: "Sia Miller", t2: "David G.", score: "05 - 02", round: "Semi-Finals" }
    ];

    let html = '<div style="padding:20px;">';
    matches.forEach(m => {
        html += `
            <div class="match-card">
                <div>
                    <span class="live-indicator"></span>
                    <span style="font-size:12px; color:#888; font-weight:700;">${m.round}</span>
                    <div class="team-vs">
                        <span>${m.t1}</span>
                        <span style="color:#ccc;">vs</span>
                        <span>${m.t2}</span>
                    </div>
                </div>
                <div class="score-box">${m.score}</div>
                <button class="checkin-btn" onclick="openConfirm('score')">Update Score</button>
            </div>
        `;
    });
    html += '</div>';
    document.getElementById('dynamicContent').innerHTML = html;
}

function renderManualOps() {
    document.getElementById('dynamicContent').innerHTML = `
        <div style="padding:40px; text-align:center; color:#888;">
            <i class='bx bx-broadcast' style="font-size:48px; color:#ddd; margin-bottom:15px; display:block;"></i>
            <p>Facility-wide broadcast and hardware overrides.</p>
            <button class="checkin-btn" style="margin-top:20px; background:#ef4444">Trigger Fire Alarm Drill</button>
        </div>
    `;
}

function openConfirm(type) {
    const modal = document.getElementById('confirmModal');
    const title = document.getElementById('modalTitle');
    const text = document.getElementById('modalText');
    
    modal.classList.add('show');
    
    if(type === 'incident') {
        title.innerText = "Log Incident";
        text.innerText = "Report inappropriate behavior or equipment damage by this player?";
    } else if(type === 'score') {
        title.innerText = "Match Supervision";
        text.innerText = "Are you authorized to manually update the score for this match?";
    } else if(type === 'cleanup') {
        title.innerText = "Dispatch Cleaning";
        text.innerText = "Notify housekeeping that court requires immediate sanitation?";
    } else {
        title.innerText = "Confirm Action";
        text.innerText = "Do you want to proceed with this request?";
    }
}

function closeConfirm() {
    document.getElementById('confirmModal').classList.remove('show');
}