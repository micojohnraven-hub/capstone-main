
let courts = [];
for (let i = 1; i <= 8; i++) {
    courts.push({
        id: i,
        status: i % 3 === 0 ? 'maintenance' : (i % 2 === 0 ? 'occupied' : 'vacant'),
        user: "John Doe"
    });
}

const courtGrid = document.getElementById('courtGrid');
const searchInput = document.getElementById('courtSearch');


function renderCourts(filter = "") {
    courtGrid.innerHTML = "";
    
    const sortedCourts = courts.slice().sort((a,b) => a.id - b.id);
    const filtered = sortedCourts.filter(c => `Court ${c.id}`.toLowerCase().includes(filter.toLowerCase()));

    filtered.forEach(court => {
        const card = document.createElement('div');
        card.className = 'court-card';
        
        let icon = court.status === 'maintenance' ? 'bx-wrench' : (court.status === 'occupied' ? 'bx-user' : 'bx-user-check');
        let btnText = court.status === 'occupied' ? 'Open Court' : (court.status === 'vacant' ? 'Close Court' : 'Fix Court');
        let timeText = court.status === 'occupied' ? '45m remaining' : (court.status === 'maintenance' ? 'Under Repair' : 'Ready for play');

        card.innerHTML = `
            <div class="c-header">
                <span style="font-weight:700">Court ${court.id < 10 ? '0'+court.id : court.id}</span>
                <span class="badge badge-${court.status}">${court.status}</span>
            </div>
            <div class="c-body ${court.status}">
                <i class='bx ${icon}'></i>
                <p style="font-weight:600">${court.status === 'vacant' ? '---' : court.user}</p>
                <p style="font-size:11px; color:#999">${timeText}</p>
            </div>
            <div class="c-footer">
                <button class="btn-status btn-${court.status}" onclick="openConfirm('status', ${court.id})">${btnText}</button>
                <button class="btn-opt" onclick="toggleOpts(event, ${court.id})"><i class='bx bx-dots-vertical-rounded'></i></button>
                <div class="court-options" id="opts-${court.id}">
                    <button onclick="openConfirm('maint', ${court.id})">Maintenance</button>
                    <button onclick="openConfirm('del', ${court.id})" style="color:red">Delete Court</button>
                </div>
            </div>
        `;
        courtGrid.appendChild(card);
    });

    const addCard = document.createElement('div');
    addCard.className = 'court-card add-court-card';
    addCard.onclick = () => openConfirm('add');
    addCard.innerHTML = `<i class='bx bx-plus-circle'></i><p style="font-weight:600">Expansion Court</p><p style="font-size:10px">Add new slot</p>`;
    courtGrid.appendChild(addCard);
}


let activeAction = null;

function openConfirm(type, id = null) {
    activeAction = { type, id };
    const modal = document.getElementById('confirmModal');
    const title = document.getElementById('modalTitle');
    const text = document.getElementById('modalText');

    switch(type) {
        case 'status':
            const c = courts.find(x => x.id === id);
            title.innerText = "Toggle Court Status";
            text.innerText = `Change Court ${id} to ${c.status === 'occupied' ? 'Vacant' : 'Occupied'}?`;
            break;
        case 'add':
            title.innerText = "New Court";
            text.innerText = "Add a new court to the system?";
            break;
        case 'maint':
            title.innerText = "Set Maintenance";
            text.innerText = `Put Court ${id} under repair mode?`;
            break;
        case 'del':
            title.innerText = "Delete Court";
            text.innerText = `Remove Court ${id} from the system permanently?`;
            break;
        case 'ops':
            title.innerText = "Update Operations";
            text.innerText = "Save and apply the new operating hours schedule?";
            break;
    }

    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('show'), 10); 
}

function closeConfirm() { 
    const modal = document.getElementById('confirmModal');
    modal.classList.remove('show');
    setTimeout(() => modal.style.display = 'none', 300);
}

document.getElementById('modalConfirmBtn').onclick = () => {
    const { type, id } = activeAction;

    if (type === 'status') {
        let c = courts.find(x => x.id === id);
        c.status = c.status === 'occupied' ? 'vacant' : 'occupied';

    } else if (type === 'add') {

        let newId = 1;
        const existingIds = courts.map(c => c.id).sort((a,b) => a-b);
        for (let i = 0; i < existingIds.length; i++) {
            if (existingIds[i] !== i + 1) {
                newId = i + 1;
                break;
            }
            newId = existingIds.length + 1;
        }
        courts.push({ id: newId, status: 'vacant', user: "John Doe" });

    } else if (type === 'maint') {
        courts.find(x => x.id === id).status = 'maintenance';

    } else if (type === 'del') {
        courts = courts.filter(x => x.id !== id);
    }

    renderCourts();
    closeConfirm();
};


function toggleOpts(e, id) {
    e.stopPropagation();
    document.querySelectorAll('.court-options').forEach(el => el.style.display = 'none');
    document.getElementById(`opts-${id}`).style.display = 'block';
}

window.onclick = () => document.querySelectorAll('.court-options').forEach(el => el.style.display = 'none');
searchInput.oninput = (e) => renderCourts(e.target.value);


function initCalendar() {
    const grid = document.getElementById('calGrid');
    const label = document.getElementById('calMonth');
    const now = new Date();
    label.innerText = now.toLocaleString('default', { month: 'long', year: 'numeric' });
    
    for (let i = 1; i <= 30; i++) {
        const d = document.createElement('div');
        d.innerText = i;
        d.className = i === now.getDate() ? 'cal-today' : 'cal-day';
        grid.appendChild(d);
    }
}

renderCourts();
initCalendar();