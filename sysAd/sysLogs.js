document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('nav'),
          toggle = document.querySelector(".toggle");

    // Sidebar Toggle
    toggle.addEventListener("click", () => {
        sidebar.classList.toggle("close");
    });

    // 1. Search Filter Logic
    const logSearch = document.getElementById('logSearch');
    logSearch.addEventListener('keyup', () => {
        const filter = logSearch.value.toLowerCase();
        const rows = document.querySelectorAll('.log-row');

        rows.forEach(row => {
            const text = row.innerText.toLowerCase();
            row.style.display = text.includes(filter) ? "" : "none";
        });
    });

    // 2. Category Button Filter Logic
    const filterBtns = document.querySelectorAll('.btn-filter');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // UI Update
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterType = btn.getAttribute('data-filter');
            const rows = document.querySelectorAll('.log-row');

            rows.forEach(row => {
                const rowStatus = row.getAttribute('data-status');
                if (filterType === 'all') {
                    row.style.display = "";
                } else if (filterType === 'error' && rowStatus === 'error') {
                    row.style.display = "";
                } else if (filterType === 'warning' && rowStatus === 'warning') {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }
            });
        });
    });
});