document.addEventListener('DOMContentLoaded', () => {
    const body = document.querySelector('body'),
          sidebar = body.querySelector('nav'),
          toggle = body.querySelector(".toggle");

    // Sidebar Toggle
    toggle.addEventListener("click", () => {
        sidebar.classList.toggle("close");
    });

    // Fix Issue Simulation
    const fixButtons = document.querySelectorAll('.action-btn.fix');
    fixButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const row = btn.closest('tr');
            const userName = row.querySelector('.p-name').innerText;
            alert(`Diagnostic tool launched for ${userName}. Resetting security tokens...`);
        });
    });

    // System Monitor Update Simulation
    const logFeed = document.getElementById('logFeed');
    setInterval(() => {
        const newLog = document.createElement('div');
        newLog.className = 'log-item success';
        newLog.innerHTML = `<span class="time">Just Now</span><p><strong>System:</strong> Routine health check completed. No issues found.</p>`;
        logFeed.prepend(newLog);
        if(logFeed.children.length > 6) logFeed.lastChild.remove();
    }, 30000);
});