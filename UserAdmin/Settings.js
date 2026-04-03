document.addEventListener("DOMContentLoaded", () => {
    

    const navLinks = document.querySelectorAll('.settings-link');
    const tabContents = document.querySelectorAll('.tab-content');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            tabContents.forEach(tab => tab.classList.remove('active'));
            this.classList.add('active');
            const targetId = this.getAttribute('data-section');
            document.getElementById(targetId).classList.add('active');
        });
    });


    const modal = document.getElementById('userModal');
    const openModalBtn = document.getElementById('openUserModal');
    const closeModalBtn = document.getElementById('closeUserModal');
    const saveUserBtn = document.getElementById('saveUserBtn');
    const userTableBody = document.getElementById('userTableBody');

    openModalBtn.addEventListener('click', () => modal.classList.add('show'));
    closeModalBtn.addEventListener('click', () => modal.classList.remove('show'));

    window.addEventListener('click', (event) => {
        if (event.target === modal) modal.classList.remove('show');
    });


    saveUserBtn.addEventListener('click', () => {
        const nameInput = document.getElementById('newUserName');
        const emailInput = document.getElementById('newUserEmail'); 
        const roleInput = document.getElementById('newUserRole');

        if (nameInput.value.trim() === "" || emailInput.value.trim() === "") {
            alert("Please fill in all fields.");
            return;
        }

        const initials = nameInput.value.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);

        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>
                <div class="user-info">
                    <div class="user-avatar">${initials}</div>
                    <div>
                        <div style="font-weight: 600;">${nameInput.value}</div>
                        <div style="font-size: 0.8rem; color: #64748b;">${emailInput.value}</div>
                    </div>
                </div>
            </td>
            <td><span class="role-badge ${roleInput.value.toLowerCase()}">${roleInput.value}</span></td>
            <td><span style="color: #10b981;">● Active</span></td>
            <td style="text-align: right;"><i class='bx bx-dots-vertical-rounded' style="cursor: pointer;"></i></td>
        `;

        userTableBody.appendChild(newRow);
        

        addLogEntry("New Account Created", `User ${nameInput.value} added as ${roleInput.value}`, "success", "Success");


        nameInput.value = "";
        emailInput.value = "";
        modal.classList.remove('show');
    });

    function addLogEntry(action, meta, type, status) {
        const logsList = document.getElementById('logsList');
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const icons = { success: 'bx-check-shield', warning: 'bx-revision', critical: 'bx-error-alt' };

        const logHTML = `
            <div class="log-item ${type}">
                <div class="log-icon"><i class='bx ${icons[type]}'></i></div>
                <div class="log-details">
                    <span class="log-action">${action}</span>
                    <span class="log-meta">${meta}</span>
                    <span class="log-time">Just Now (${timeStr})</span>
                </div>
                <div class="log-status-badge badge-${type === 'critical' ? 'danger' : type}">${status}</div>
            </div>
        `;
        logsList.insertAdjacentHTML('afterbegin', logHTML);
    }
});