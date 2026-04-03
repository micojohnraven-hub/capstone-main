document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('playerModal');
    const closeBtns = document.querySelectorAll('#closeModal, #closeModalBtn');
    const viewButtons = document.querySelectorAll('.action-btn.view');

    console.log("JS Loaded: Found " + viewButtons.length + " view buttons."); // Check console

    // 1. Open Modal Logic
    viewButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            console.log("View button clicked!"); // Check console
            
            // Get the row data
            const row = e.target.closest('tr');
            const name = row.querySelector('.p-name').innerText;
            const age = row.cells[1].innerText;
            const sex = row.cells[2].innerText;
            const level = row.querySelector('.badge').innerText;

            // Fill the modal with data
            document.getElementById('modalPlayerName').innerText = name;
            document.getElementById('modalPlayerMeta').innerText = `${age} years old • ${sex}`;
            document.getElementById('modalLevel').innerText = level;

            // Show the modal
            modal.style.display = 'flex';
        });
    });

    // 2. Close Modal Logic
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    });

    // 3. Close when clicking outside the box
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };
});