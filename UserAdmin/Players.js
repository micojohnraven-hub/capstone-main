

document.addEventListener('DOMContentLoaded', () => {
    

    let players = [
        { id: 1, name: "Juan Dela Cruz", age: 24, sex: "Male", residence: "Sta. Rosa, Laguna", level: "Advanced", winRate: 80, isSuspended: false, warnings: 0 },
        { id: 2, name: "Maria Santos", age: 21, sex: "Female", residence: "Biñan, Laguna", level: "Intermediate", winRate: 61, isSuspended: false, warnings: 0 },
        { id: 3, name: "Kevin Lee", age: 19, sex: "Male", residence: "Cabuyao, Laguna", level: "Beginner", winRate: 16, isSuspended: false, warnings: 0 },
        { id: 4, name: "Elena Gomez", age: 22, sex: "Female", residence: "Calamba, Laguna", level: "Advanced", winRate: 75, isSuspended: false, warnings: 1 },
        { id: 5, name: "Robert Chen", age: 28, sex: "Male", residence: "San Pedro, Laguna", level: "Intermediate", winRate: 55, isSuspended: false, warnings: 0 },
        { id: 6, name: "Sarah Lim", age: 20, sex: "Female", residence: "Los Baños, Laguna", level: "Beginner", winRate: 30, isSuspended: false, warnings: 0 },
        { id: 7, name: "Michael Tan", age: 25, sex: "Male", residence: "Sta. Rosa, Laguna", level: "Advanced", winRate: 88, isSuspended: false, warnings: 0 },
        { id: 8, name: "Patricia Reyes", age: 23, sex: "Female", residence: "Biñan, Laguna", level: "Intermediate", winRate: 45, isSuspended: false, warnings: 0 },
        { id: 9, name: "David Wilson", age: 27, sex: "Male", residence: "Cabuyao, Laguna", level: "Beginner", winRate: 10, isSuspended: false, warnings: 0 }
    ];

    let filteredPlayers = [...players];
    let currentPage = 1;
    const rowsPerPage = 5;

    let currentTargetId = null;
    let currentActionType = null;

    const tableBody = document.getElementById('playerTable');
    const searchInput = document.getElementById('searchInput');
    const paginationWrapper = document.getElementById('paginationWrapper');
    const actionModal = document.getElementById('actionModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDescription');
    const durationWrapper = document.getElementById('durationWrapper');
    const confirmBtn = document.getElementById('confirmModalBtn');
    const closeBtn = document.getElementById('closeModal');


    function renderTable() {
        if (!tableBody) return;
        tableBody.innerHTML = "";

        const start = (currentPage - 1) * rowsPerPage;
        const end = start + rowsPerPage;
        const pageItems = filteredPlayers.slice(start, end);

        if (pageItems.length === 0 && filteredPlayers.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="7" style="text-align:center; height: 310px; color: var(--text-color);">No players found matching your search.</td></tr>`;
            updatePagination();
            updateInfoText(0, 0);
            return;
        }

        pageItems.forEach(player => {
            const isSuspended = player.isSuspended;
            // Generate Warning Badge if warnings > 0
            const warningBadge = player.warnings > 0 ? `<span class="warn-badge">${player.warnings} Warns</span>` : "";

            const row = `
                <tr class="${isSuspended ? 'is-suspended' : ''}" data-id="${player.id}">
                    <td>
                        <span class="p-name">${player.name}</span>
                        ${warningBadge}
                    </td>
                    <td>${player.age}</td>
                    <td>${player.sex}</td>
                    <td>${player.residence}</td>
                    <td><span class="badge ${player.level.toLowerCase()}">${player.level}</span></td>
                    <td>
                        <div class="win-rate-wrapper">
                            <span class="rate-text">${player.winRate}%</span>
                            <div class="rate-bar"><div class="fill" style="width: ${player.winRate}%;"></div></div>
                        </div>
                    </td>
                    <td style="text-align: center;">
                        <button class="action-btn warn" title="Issue Warning">
                            <i class='bx bx-error-circle'></i>
                        </button>
                        <button class="action-btn suspend" title="${isSuspended ? 'Lift Suspension' : 'Suspend Player'}">
                            <i class='bx ${isSuspended ? 'bx-play-circle' : 'bx-minus-circle'}'></i>
                        </button>
                        <button class="action-btn ban" title="Ban Player">
                            <i class='bx bx-user-x'></i>
                        </button>
                    </td>
                </tr>
            `;
            tableBody.insertAdjacentHTML('beforeend', row);
        });

        // Render Placeholder Rows
        const placeholderCount = rowsPerPage - pageItems.length;
        for (let i = 0; i < placeholderCount; i++) {
            const emptyRow = `
                <tr class="empty-row">
                    <td colspan="7" style="height: 65px; border-bottom: 1px solid #f1f5f9;">&nbsp;</td>
                </tr>
            `;
            tableBody.insertAdjacentHTML('beforeend', emptyRow);
        }

        updatePagination();
        updateInfoText(start, end);
    }

    function updatePagination() {
        if (!paginationWrapper) return;
        paginationWrapper.innerHTML = "";
        const pageCount = Math.ceil(filteredPlayers.length / rowsPerPage);
        if (pageCount <= 1) return;

        for (let i = 1; i <= pageCount; i++) {
            const btn = document.createElement('button');
            btn.innerText = i;
            if (i === currentPage) btn.classList.add('active');
            btn.addEventListener('click', () => {
                currentPage = i;
                renderTable();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
            paginationWrapper.appendChild(btn);
        }
    }

    function updateInfoText(start, end) {
        document.getElementById('totalEntries').innerText = filteredPlayers.length;
        document.getElementById('showingStart').innerText = filteredPlayers.length === 0 ? 0 : start + 1;
        document.getElementById('showingEnd').innerText = Math.min(end, filteredPlayers.length);
    }

    // --- 4. Modal Logic ---

    function openModal(type, player) {
        currentTargetId = player.id;
        currentActionType = type;
        actionModal.classList.add('active');
        
        // Reset Modal State
        durationWrapper.style.display = "none";
        confirmBtn.className = "modal-btn btn-confirm"; // Reset to default

        if (type === 'warn') {
            modalTitle.innerText = "Issue Formal Warning";
            modalTitle.style.color = "var(--warn)";
            modalDesc.innerText = `Are you sure you want to issue a warning to ${player.name}? This will be recorded on their account.`;
            confirmBtn.innerText = "Confirm Warning";
            confirmBtn.classList.add('warning-mode'); // Turns button amber via CSS
        }
        else if (type === 'suspend') {
            const isRestoring = player.isSuspended;
            modalTitle.innerText = isRestoring ? "Restore Account" : "Suspend Account";
            modalTitle.style.color = isRestoring ? "var(--primary-color)" : "var(--warn)";
            modalDesc.innerText = isRestoring
                ? `Are you sure you want to lift the suspension for ${player.name}?`
                : `Choose the suspension length for ${player.name}.`;
            durationWrapper.style.display = isRestoring ? "none" : "block";
            confirmBtn.innerText = isRestoring ? "Lift Suspension" : "Confirm Suspension";
        }
        else if (type === 'ban') {
            modalTitle.innerText = "Permanent Ban";
            modalTitle.style.color = "var(--danger)";
            modalDesc.innerText = `Warning: Permanently ban ${player.name}? This action cannot be undone.`;
            confirmBtn.innerText = "Confirm Permanent Ban";
            confirmBtn.classList.add('danger'); // Turns button red
        }
    }

    function closeModal() {
        actionModal.classList.remove('active');
        currentTargetId = null;
    }

    // --- 5. Event Listeners ---

    closeBtn.addEventListener('click', closeModal);

    confirmBtn.addEventListener('click', () => {
        const pIndex = players.findIndex(p => p.id === currentTargetId);
        if (pIndex === -1) return;

        if (currentActionType === 'warn') {
            players[pIndex].warnings += 1;
        }
        else if (currentActionType === 'suspend') {
            players[pIndex].isSuspended = !players[pIndex].isSuspended;
        }
        else if (currentActionType === 'ban') {
            players.splice(pIndex, 1);
        }

        filteredPlayers = [...players]; // Refresh filtered view
        renderTable();
        closeModal();
    });

    searchInput.addEventListener('input', (e) => {
        const val = e.target.value.toLowerCase();
        filteredPlayers = players.filter(p =>
            p.name.toLowerCase().includes(val) ||
            p.residence.toLowerCase().includes(val) ||
            p.level.toLowerCase().includes(val)
        );
        currentPage = 1;
        renderTable();
    });

    tableBody.addEventListener('click', (e) => {
        const btn = e.target.closest('.action-btn');
        if (!btn) return;

        const row = btn.closest('tr');
        const pId = parseInt(row.dataset.id);
        const player = players.find(p => p.id === pId);

        if (btn.classList.contains('warn')) openModal('warn', player);
        if (btn.classList.contains('suspend')) openModal('suspend', player);
        if (btn.classList.contains('ban')) openModal('ban', player);
    });

    // Run on Load
    renderTable();
});