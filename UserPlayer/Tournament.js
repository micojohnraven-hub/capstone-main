document.addEventListener("DOMContentLoaded", () => {
    // Initial sync with Admin data (Brackets and Ads)
    syncWithAdmin();

    //Check if the player is already registered to set the correct button state
    checkRegistrationStatus();

    //Listen for changes made by Admin in real-time (cross-tab sync)
    window.addEventListener('storage', (event) => {
        if (event.key === 'currentTournament' || event.key === 'tournamentAd') {
            syncWithAdmin();
        }
    });
});

function syncWithAdmin() {
    const bracketDisplay = document.getElementById("playerBracketDisplay");
    const adSection = document.getElementById("adSection");

    // BRACKET SYNC 
    const savedBracket = localStorage.getItem("currentTournament");
    
    if (savedBracket) {
        try {
            const data = JSON.parse(savedBracket);
            bracketDisplay.innerHTML = data.htmlContent;

            bracketDisplay.querySelectorAll(".player-row").forEach(row => {
                row.style.cursor = "default";
                row.classList.remove("clickable");
                row.onclick = null; 
            });
        } catch (e) {
            console.error("Error parsing tournament bracket", e);
        }
    } else {
        renderEmptyState();
    }

    // ADVERTISEMENT SYNC 
    const savedAd = localStorage.getItem("tournamentAd");
    
    if (savedAd) {
        try {
            const adData = JSON.parse(savedAd);
            adSection.style.display = "block";
            
            document.getElementById("displayAdTitle").textContent = adData.title || "Upcoming Tournament";
            document.getElementById("displayAdDesc").textContent = adData.desc || "No details provided.";
        } catch (e) {
            console.error("Error parsing advertisement", e);
        }
    } else {
        adSection.style.display = "none";
    }
}


//  Action: Player clicks "Register Now"
function registerPlayer() {
    const confirmJoin = confirm("Confirm your registration for this tournament?");
    
    if (confirmJoin) {
        // Save status to localStorage
        localStorage.setItem("userRegistered", "true");
        
        // Update UI
        updateRegistrationUI(true);
        
        console.log("Player registered successfully.");
        alert("You have been added to the participant list!");
    }
}

// Action: Player clicks "Leave Tournament"
function leaveTournament() {
    const confirmLeave = confirm("Are you sure you want to leave? This will remove you from the participant list.");
    
    if (confirmLeave) {
        localStorage.removeItem("userRegistered");
  
        updateRegistrationUI(false);
        
        console.log("Player removed registration.");
    }
}

//Logic: Check status on page load
function checkRegistrationStatus() {
    const isRegistered = localStorage.getItem("userRegistered") === "true";
    updateRegistrationUI(isRegistered);
}

/**
 * 
 * @param {boolean} isRegistered 
 */
function updateRegistrationUI(isRegistered) {
    const joinBtn = document.getElementById("joinBtn");
    const registeredUI = document.getElementById("registeredUI");
    const badge = document.getElementById("regBadge");

    if (isRegistered) {
        // Show Registered State
        if (joinBtn) joinBtn.style.display = "none";
        if (registeredUI) registeredUI.style.display = "flex";
        
        // Update Badge to "Joined"
        if (badge) {
            badge.textContent = "Joined";
            badge.style.background = "#059669"; // Success Green
            badge.style.color = "white";
        }
    } else {
        // Show Join State
        if (joinBtn) joinBtn.style.display = "flex";
        if (registeredUI) registeredUI.style.display = "none";
        
        // Reset Badge to "New Event"
        if (badge) {
            badge.textContent = "New Event";
            badge.style.background = "var(--primary-pale)";
            badge.style.color = "var(--primary-color)";
        }
    }
}

/**
 * Helper to show the empty state when no tournament is active
 */
function renderEmptyState() {
    const bracketDisplay = document.getElementById("playerBracketDisplay");
    bracketDisplay.innerHTML = `
        <div class="empty-state">
            <i class='bx bx-calendar-x'></i>
            <p>No active tournament bracket to display.</p>
            <span>Check back soon for updates from the Admin!</span>
        </div>
    `;
}