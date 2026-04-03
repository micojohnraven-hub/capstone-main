document.addEventListener('DOMContentLoaded', () => {
    const defaultCoaches = [
        { id: 101, name: "Jerome Capistrano", age: 24, sex: "Male", residency: "Sta. Rosa, Laguna", phone: "09123456781", email: "jerome@southpoint.com" },
        { id: 102, name: "Raven Mico", age: 23, sex: "Male", residency: "Biñan, Laguna", phone: "09123456782", email: "raven@southpoint.com" },
        { id: 103, name: "Mico Ladra", age: 23, sex: "Male", residency: "Cabuyao, Laguna", phone: "09123456783", email: "mico@southpoint.com" },
        { id: 104, name: "Alyssa Bilason", age: 21, sex: "Female", residency: "Calamba, Laguna", phone: "09123456784", email: "alyssa@southpoint.com" },
        { id: 105, name: "Dariella Amon", age: 21, sex: "Female", residency: "San Pedro, Laguna", phone: "09123456785", email: "dariella@southpoint.com" },
        { id: 106, name: "Enrique Rico", age: 23, sex: "Male", residency: "Los Baños, Laguna", phone: "09123456786", email: "enrique@southpoint.com" }
    ];

    let coaches = JSON.parse(localStorage.getItem('southpoint_coaches')) || [];
    
    if (coaches.length === 0) {
        coaches = defaultCoaches;
        localStorage.setItem('southpoint_coaches', JSON.stringify(coaches));
    }

    let filteredCoaches = [...coaches];
    let currentPage = 1;
    const rowsPerPage = 5;
    let coachIdToDelete = null;

    const tableBody = document.getElementById('coachTableBody');
    const searchInput = document.getElementById('coachSearchInput');
    const paginationWrapper = document.getElementById('paginationBtns');
    const coachModal = document.getElementById('coachModal');
    const deleteModal = document.getElementById('deleteConfirmModal');
    const coachForm = document.getElementById('coachForm');
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModal');
    const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

    if (!tableBody) return;

    function renderTable() {
        tableBody.innerHTML = "";
        const start = (currentPage - 1) * rowsPerPage;
        const end = start + rowsPerPage;
        const pageItems = filteredCoaches.slice(start, end);

        if (pageItems.length === 0 && filteredCoaches.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; height: 325px;">No coaches found.</td></tr>`;
            updateInfoText(0, 0);
            updatePagination();
            return;
        }

        pageItems.forEach(coach => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><span class="coach-name">${coach.name}</span></td>
                <td>${coach.age}</td>
                <td>${coach.sex}</td>
                <td>${coach.residency}</td>
                <td>
                    <div style="font-size: 0.85rem; color: #1a1a2e; font-weight: 500;">
                        ${coach.phone || 'N/A'} 
                    </div>
                    <div style="font-size: 0.75rem; color: #707070;">
                        ${coach.email || 'N/A'}
                    </div>
                </td>
                <td style="text-align: center;">
                    <button class="remove-btn" onclick="openDeleteModal(${coach.id})">
                        <i class='bx bx-trash'></i> Remove
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });

        const emptyRowsNeeded = rowsPerPage - pageItems.length;
        for (let i = 0; i < emptyRowsNeeded; i++) {
            const emptyRow = document.createElement('tr');
            emptyRow.className = "empty-row";
            emptyRow.innerHTML = `<td colspan="6" style="height: 65px; border-bottom: 1px solid #f1f5f9;">&nbsp;</td>`;
            tableBody.appendChild(emptyRow);
        }

        updatePagination();
        updateInfoText(start, end);
    }

    function updatePagination() {
        if (!paginationWrapper) return;
        paginationWrapper.innerHTML = "";
        const pageCount = Math.ceil(filteredCoaches.length / rowsPerPage);
        if (pageCount <= 1) return;

        for (let i = 1; i <= pageCount; i++) {
            const btn = document.createElement('button');
            btn.innerText = i;
            if (i === currentPage) btn.classList.add('active');
            btn.onclick = () => {
                currentPage = i;
                renderTable();
            };
            paginationWrapper.appendChild(btn);
        }
    }

    function updateInfoText(start, end) {
        const total = filteredCoaches.length;
        if(document.getElementById('totalEntries')) document.getElementById('totalEntries').innerText = total;
        if(document.getElementById('showingStart')) document.getElementById('showingStart').innerText = total === 0 ? 0 : start + 1;
        if(document.getElementById('showingEnd')) document.getElementById('showingEnd').innerText = Math.min(end, total);
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            filteredCoaches = coaches.filter(c => 
                c.name.toLowerCase().includes(term) || 
                c.residency.toLowerCase().includes(term) ||
                (c.email && c.email.toLowerCase().includes(term))
            );
            currentPage = 1;
            renderTable();
        });
    }

    openModalBtn.onclick = () => coachModal.classList.add('active');
    closeModalBtn.onclick = () => coachModal.classList.remove('active');

    coachForm.onsubmit = (e) => {
        e.preventDefault();
        
        const newCoach = {
            id: Date.now(),
            name: document.getElementById('coachName').value.trim(),
            age: document.getElementById('coachAge').value,
            sex: document.getElementById('coachSex').value,
            residency: document.getElementById('coachResidency').value.trim(),
            phone: document.getElementById('coachPhone').value.trim(),
            email: document.getElementById('coachEmail').value.trim(),
            password: document.getElementById('coachPassword').value // Note: Password is saved locally
        };

        coaches.push(newCoach);
        saveAndRefresh();
        coachForm.reset();
        coachModal.classList.remove('active');
    };

    window.openDeleteModal = (id) => {
        coachIdToDelete = id;
        deleteModal.classList.add('active');
    };

    cancelDeleteBtn.onclick = () => {
        deleteModal.classList.remove('active');
        coachIdToDelete = null;
    };

    confirmDeleteBtn.onclick = () => {
        if (coachIdToDelete) {
            coaches = coaches.filter(c => c.id !== coachIdToDelete);
            saveAndRefresh();
            deleteModal.classList.remove('active');
            coachIdToDelete = null;
        }
    };

    function saveAndRefresh() {
        localStorage.setItem('southpoint_coaches', JSON.stringify(coaches));
        
        const term = searchInput ? searchInput.value.toLowerCase() : "";
        filteredCoaches = coaches.filter(c => 
            c.name.toLowerCase().includes(term) || 
            c.residency.toLowerCase().includes(term) ||
            (c.email && c.email.toLowerCase().includes(term))
        );
        
        const maxPages = Math.ceil(filteredCoaches.length / rowsPerPage);
        if (currentPage > maxPages) currentPage = Math.max(1, maxPages);
        
        renderTable();
    }

    renderTable();
});