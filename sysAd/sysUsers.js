document.addEventListener('DOMContentLoaded', () => {
    const body = document.querySelector('body'),
          sidebar = body.querySelector('nav'),
          toggle = body.querySelector(".toggle");

    // Sidebar Toggle
    toggle.addEventListener("click", () => {
        sidebar.classList.toggle("close");
    });

    // Fix Issue Simulation (Green Key)
    const fixButtons = document.querySelectorAll('.action-btn.fix');
    fixButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const row = btn.closest('tr');
            const userName = row.querySelector('.p-name').innerText;
            alert(`Diagnostic tool launched for ${userName}. Resetting security tokens...`);
        });
    });

    // Master List Search Logic
    const searchInput = document.getElementById('userSearch');
    if (searchInput) {
        searchInput.addEventListener('keyup', () => {
            const filter = searchInput.value.toLowerCase();
            const rows = document.querySelectorAll('#userTable tr');

            rows.forEach(row => {
                const username = row.querySelector('.p-name').innerText.toLowerCase();
                const email = row.cells[1].innerText.toLowerCase();
                if (username.includes(filter) || email.includes(filter)) {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }
            });
        });
    }
});