document.addEventListener('DOMContentLoaded', () => {
    // 1. Elements for Schedule Page
    const schedGrid = document.getElementById('calendarDays'); 
    const schedMonth = document.getElementById('monthDisplay');
    
    // 2. Elements for Dashboard Page (coachRole)
    const dashGrid = document.getElementById('dashGrid');
    const dashMonth = document.getElementById('dashMonth');

    let displayDate = new Date(); 

    // --- EXECUTE BASED ON WHICH PAGE WE ARE ON ---

    // If on Schedule Page
    if (schedGrid && schedMonth) {
        initScheduleCalendar(displayDate, schedGrid, schedMonth);
    }

    // If on Dashboard Page
    if (dashGrid && dashMonth) {
        generateDashboardCalendar(displayDate, dashGrid, dashMonth);
    }
});

// --- HELPER: Convert 24h Time to 12h AM/PM Format (e.g. 09:00 AM) ---
function formatTime12h(timeStr) {
    if (!timeStr) return "";
    let [hours, minutes] = timeStr.split(':');
    let ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12; // Convert 0 to 12
    // Add leading zero to hour if it's less than 10 (e.g., 09:00 AM)
    let displayHours = hours < 10 ? "0" + hours : hours;
    return `${displayHours}:${minutes} ${ampm}`;
}

// --- DASHBOARD SPECIFIC CALENDAR ---
function generateDashboardCalendar(dateObj, grid, monthLabel) {
    const currentMonth = dateObj.getMonth();
    const currentYear = dateObj.getFullYear();
    const now = new Date();
    
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    monthLabel.innerText = `${monthNames[currentMonth]} ${currentYear}`;

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    grid.innerHTML = "";

    for (let i = 0; i < firstDay; i++) {
        grid.appendChild(document.createElement('div'));
    }

    for (let i = 1; i <= daysInMonth; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.innerText = i;
        if (now.getDate() === i && now.getMonth() === currentMonth && now.getFullYear() === currentYear) {
            dayDiv.classList.add('today');
        }
        grid.appendChild(dayDiv);
    }
}

// --- SCHEDULE PAGE LOGIC ---
function initScheduleCalendar(displayDate, calGrid, calMonth) {
    const prevBtn = document.getElementById('prevMonth');
    const nextBtn = document.getElementById('nextMonth');
    const saveSlotBtn = document.getElementById('saveSlotBtn');
    const dateInput = document.getElementById('slotDate');

    const today = new Date();
    const minDate = today.toISOString().split('T')[0];
    if(dateInput) dateInput.setAttribute("min", minDate);

    generateScheduleCalendar(displayDate, calGrid, calMonth);

    if (prevBtn) prevBtn.addEventListener('click', () => {
        displayDate.setMonth(displayDate.getMonth() - 1);
        generateScheduleCalendar(displayDate, calGrid, calMonth);
    });
    if (nextBtn) nextBtn.addEventListener('click', () => {
        displayDate.setMonth(displayDate.getMonth() + 1);
        generateScheduleCalendar(displayDate, calGrid, calMonth);
    });

    if (saveSlotBtn) {
        saveSlotBtn.addEventListener('click', () => {
            handleNewSlot(dateInput, displayDate, calGrid, calMonth);
        });
    }
}

function generateScheduleCalendar(dateObj, grid, monthLabel) {
    const currentMonth = dateObj.getMonth();
    const currentYear = dateObj.getFullYear();
    const now = new Date();
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    monthLabel.innerText = `${monthNames[currentMonth]} ${currentYear}`;

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    grid.innerHTML = "";
    for (let i = 0; i < firstDay; i++) grid.appendChild(document.createElement('div'));

    const occupiedDates = getOccupiedDates();

    for (let i = 1; i <= daysInMonth; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.innerText = i;
        const fullDateString = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;

        if (now.toDateString() === new Date(currentYear, currentMonth, i).toDateString()) {
            dayDiv.classList.add('today-dot'); 
            dayDiv.style.border = "1.5px solid var(--primary-color)";
        }

        if (occupiedDates.includes(fullDateString)) {
            dayDiv.classList.add('occupied');
        }
        grid.appendChild(dayDiv);
    }
}

function getOccupiedDates() {
    const cards = document.querySelectorAll('.court-card');
    const occupied = [];
    cards.forEach(card => {
        const dateAttr = card.getAttribute('data-date');
        if (dateAttr) occupied.push(dateAttr);
    });
    return occupied;
}

function handleNewSlot(dateInput, displayDate, calGrid, calMonth) {
    const dateValue = dateInput.value; 
    const startTime = document.getElementById('slotTime').value;
    const endTime = document.getElementById('slotEndTime').value; // New End Time Input

    if (!dateValue || !startTime || !endTime) {
        return alert("Please fill in Date, Start Time, and Finish Time.");
    }

    const selectedDate = new Date(dateValue);
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    const formattedDate = selectedDate.toLocaleDateString('en-US', options);

    // Format both times to 12h AM/PM
    const displayStart = formatTime12h(startTime);
    const displayEnd = formatTime12h(endTime);

    const cardHTML = `
        <div class="court-card" data-date="${dateValue}">
            <div class="c-header">
                <strong>${formattedDate}</strong>
                <span class="badge badge-vacant">Available</span>
            </div>
            <div class="c-body">
                <i class='bx bx-calendar-check' style="font-size: 50px; color: var(--primary-color);"></i>
                <p>Scheduled Session</p>
                <h4>${displayStart} - ${displayEnd}</h4>
            </div>
            <button class="btn btn-danger" onclick="removeSlot(this)">Remove Slot</button>
        </div>`;

    document.getElementById('courtGrid').insertAdjacentHTML('afterbegin', cardHTML);
    
    // Refresh the occupied dots on the calendar
    generateScheduleCalendar(displayDate, calGrid, calMonth);
    
    // Reset and Close Modal
    document.getElementById('schedModal').style.display = 'none';
    dateInput.value = "";
    document.getElementById('slotTime').value = "";
    document.getElementById('slotEndTime').value = "";
}

function removeSlot(btn) {
    if(confirm("Are you sure you want to remove this slot?")) {
        btn.closest('.court-card').remove();
        
        // Refresh dots without refreshing page
        const schedGrid = document.getElementById('calendarDays'); 
        const schedMonth = document.getElementById('monthDisplay');
        if (schedGrid && schedMonth) {
            // Re-render based on current calendar view
            const [mName, year] = schedMonth.innerText.split(' ');
            const mIndex = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].indexOf(mName);
            const currentViewDate = new Date(year, mIndex, 1);
            generateScheduleCalendar(currentViewDate, schedGrid, schedMonth);
        }
    }
}