document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('nav'),
          toggle = document.querySelector(".toggle");

    // 1. Sidebar Toggle
    toggle.addEventListener("click", () => {
        sidebar.classList.toggle("close");
    });

    // 2. Search Filter
    const fixSearch = document.getElementById('fixSearch');
    fixSearch.addEventListener('keyup', () => {
        const filter = fixSearch.value.toLowerCase();
        const rows = document.querySelectorAll('.fix-row');

        rows.forEach(row => {
            const text = row.innerText.toLowerCase();
            row.style.display = text.includes(filter) ? "" : "none";
        });
    });
});

// 3. Resolve Fix Simulation
function startFix(btn) {
    const row = btn.closest('tr');
    const ticketID = row.cells[0].innerText;
    
    // UI Feedback
    btn.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i>";
    btn.style.color = "orange";
    
    setTimeout(() => {
        alert(`System Alert: Ticket ${ticketID} has been successfully patched and closed.`);
        row.style.opacity = "0.4";
        btn.innerHTML = "<i class='bx bx-check-double'></i>";
        btn.style.background = "#ddd";
        btn.style.color = "#888";
        btn.disabled = true;
    }, 1500);
}