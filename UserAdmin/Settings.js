document.addEventListener("DOMContentLoaded", () => {
    
    /* --- TAB SWITCHING LOGIC --- */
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

    /* --- USER MANAGEMENT LOGIC --- */
    const modal = document.getElementById('userModal');
    const modalTitle = document.getElementById('modalTitle');
    const openModalBtn = document.getElementById('openUserModal');
    const closeModalBtn = document.getElementById('closeUserModal');
    const saveUserBtn = document.getElementById('saveUserBtn');
    const userTableBody = document.getElementById('userTableBody');

    // Input Fields
    const nameInput = document.getElementById('newUserName');
    const emailInput = document.getElementById('newUserEmail'); 
    const roleInput = document.getElementById('newUserRole');

    let isEditMode = false;
    let editRow = null; // Keeps track of which row we are currently editing

    // Open Modal for "Create"
    openModalBtn.addEventListener('click', () => {
        isEditMode = false;
        modalTitle.innerText = "Create New Account";
        saveUserBtn.innerText = "Create Account";
        resetModal();
        modal.classList.add('show');
    });

    // Close Modal
    closeModalBtn.addEventListener('click', () => modal.classList.remove('show'));

    // Handle clicks inside the table (Delete and Update)
    userTableBody.addEventListener('click', (e) => {
        // Find if a button was clicked
        const deleteBtn = e.target.closest('.delete-user');
        const editBtn = e.target.closest('.edit-user');

        // DELETE LOGIC
        if (deleteBtn) {
            const row = deleteBtn.closest('tr');
            const userName = row.querySelector('.user-name-text').innerText;
            
            if (confirm(`Are you sure you want to delete the account for ${userName}?`)) {
                row.remove();
                addLogEntry("Account Deleted", `User ${userName} was removed by Admin`, "critical", "Deleted");
            }
        }

        // UPDATE (EDIT) LOGIC
        if (editBtn) {
            isEditMode = true;
            editRow = editBtn.closest('tr');

            // Get existing data from the row
            const currentName = editRow.querySelector('.user-name-text').innerText;
            const currentEmail = editRow.querySelector('.user-email-text').innerText;
            const currentRole = editRow.querySelector('.role-badge').innerText;

            // Fill the modal fields
            nameInput.value = currentName;
            emailInput.value = currentEmail;
            roleInput.value = currentRole.charAt(0).toUpperCase() + currentRole.slice(1).toLowerCase();

            // Update UI
            modalTitle.innerText = "Update Account";
            saveUserBtn.innerText = "Save Changes";
            modal.classList.add('show');
        }
    });

    // SAVE BUTTON LOGIC (Handles both Create and Update)
    saveUserBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const role = roleInput.value;

        if (name === "" || email === "") {
            alert("Please fill in all fields.");
            return;
        }

        // Generate Initials for Avatar
        const initials = name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);

        if (isEditMode && editRow) {
            // UPDATE EXISTING ROW
            editRow.innerHTML = `
                <td>
                    <div class="user-info">
                        <div class="user-avatar">${initials}</div>
                        <div>
                            <div class="user-name-text" style="font-weight: 600;">${name}</div>
                            <div class="user-email-text" style="font-size: 0.8rem; color: #64748b;">${email}</div>
                        </div>
                    </div>
                </td>
                <td><span class="role-badge ${role.toLowerCase()}">${role}</span></td>
                <td><span style="color: #10b981;">● Active</span></td>
                <td style="text-align: right;">
                    <div class="action-btns">
                        <button class="btn-action edit-user" title="Edit Account"><i class='bx bx-edit-alt'></i></button>
                        <button class="btn-action delete-user" title="Delete Account"><i class='bx bx-trash'></i></button>
                    </div>
                </td>
            `;
            addLogEntry("Account Updated", `Details changed for ${name}`, "warning", "Updated");
        } else {
            // CREATE NEW ROW
            const newRow = document.createElement('tr');
            newRow.innerHTML = `
                <td>
                    <div class="user-info">
                        <div class="user-avatar">${initials}</div>
                        <div>
                            <div class="user-name-text" style="font-weight: 600;">${name}</div>
                            <div class="user-email-text" style="font-size: 0.8rem; color: #64748b;">${email}</div>
                        </div>
                    </div>
                </td>
                <td><span class="role-badge ${role.toLowerCase()}">${role}</span></td>
                <td><span style="color: #10b981;">● Active</span></td>
                <td style="text-align: right;">
                    <div class="action-btns">
                        <button class="btn-action edit-user" title="Edit Account"><i class='bx bx-edit-alt'></i></button>
                        <button class="btn-action delete-user" title="Delete Account"><i class='bx bx-trash'></i></button>
                    </div>
                </td>
            `;
            userTableBody.appendChild(newRow);
            addLogEntry("New Account Created", `User ${name} added as ${role}`, "success", "Success");
        }

        modal.classList.remove('show');
        resetModal();
    });

    // Helper to reset modal fields
    function resetModal() {
        nameInput.value = "";
        emailInput.value = "";
        roleInput.value = "Staff";
        editRow = null;
    }

    /* --- LOGGING SYSTEM --- */
    function addLogEntry(action, meta, type, status) {
        const logsList = document.getElementById('logsList');
        if (!logsList) return;

        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const icons = { 
            success: 'bx-check-shield', 
            warning: 'bx-revision', 
            critical: 'bx-error-alt' 
        };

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