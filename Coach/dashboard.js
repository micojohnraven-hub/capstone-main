document.addEventListener('DOMContentLoaded', () => {
    updateDashboardCalendar();
});

function updateDashboardCalendar() {
    const dateLabels = ['S', 'M', 'T', 'W', 'TH', 'F', 'S'];
    const today = new Date();
    
    // Get the first day of the current week (Sunday)
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());

    const weekGrid = document.getElementById('weekDates');
    weekGrid.innerHTML = ''; // Clear existing

    for (let i = 0; i < 7; i++) {
        const currentDay = new Date(startOfWeek);
        currentDay.setDate(startOfWeek.getDate() + i);

        const dayNum = currentDay.getDate();
        const isToday = currentDay.toDateString() === today.toDateString();

        // Create the column
        const dayCol = document.createElement('div');
        dayCol.className = 'day-col';
        if (isToday) dayCol.classList.add('active-day'); // Highlights today

        dayCol.innerHTML = `
            <span>${dateLabels[i]}</span>
            <div class="date-num">${dayNum}</div>
        `;

        weekGrid.appendChild(dayCol);
    }
}