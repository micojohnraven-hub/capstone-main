const allReports = [
    { court: "Court 1", in: "08:00 AM", out: "10:00 AM", date: "03/19/26", status: "Done" },
    { court: "Court 2", in: "09:00 AM", out: "11:00 AM", date: "03/19/26", status: "Ongoing" },
    { court: "Court 3", in: "01:00 PM", out: "03:00 PM", date: "03/19/26", status: "Done" },
    { court: "Court 1", in: "04:00 PM", out: "06:00 PM", date: "03/19/26", status: "Done" },
    { court: "Court 8", in: "07:00 AM", out: "09:00 AM", date: "03/20/26", status: "Ongoing" },
    { court: "Court 4", in: "10:00 AM", out: "12:00 PM", date: "03/20/26", status: "Ongoing" },
    { court: "Court 1", in: "02:00 PM", out: "04:00 PM", date: "03/20/26", status: "Done" },
    { court: "Court 3", in: "05:00 PM", out: "07:00 PM", date: "03/20/26", status: "Done" }    
];

let currentReportPage = 1; 
const rowsPerPage = 5;
let currentSort = { column: null, direction: 'asc' };

function timeToMinutes(timeStr) {
    if(!timeStr) return 0;
    const [time, modifier] = timeStr.split(' ');
    let [hours, minutes] = time.split(':');
    hours = parseInt(hours);
    if (hours === 12) hours = 0;
    if (modifier === 'PM') hours += 12;
    return hours * 60 + parseInt(minutes);
}

function sortData(column) {
    if (currentSort.column === column) {
        currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
    } else {
        currentSort.column = column;
        currentSort.direction = 'asc';
    }

    allReports.sort((a, b) => {
        let valA = a[column];
        let valB = b[column];
        let comparison = 0;

        if (column === 'in' || column === 'out') {
            comparison = timeToMinutes(valA) - timeToMinutes(valB);
        } else if (column === 'date') {
            comparison = new Date(valA) - new Date(valB);
        } else {
            comparison = valA.toString().localeCompare(valB.toString());
        }
        return currentSort.direction === 'asc' ? comparison : -comparison;
    });

    currentReportPage = 1;
    displayTable();
}

function displayTable() {
    const tbody = document.getElementById('reports-body');
    if (!tbody) return;

    tbody.innerHTML = "";

    let start = (currentReportPage - 1) * rowsPerPage;
    let end = start + rowsPerPage;
    let paginatedItems = allReports.slice(start, end);

    const startIdx = document.getElementById('start-idx');
    const endIdx = document.getElementById('end-idx');
    const totalIdx = document.getElementById('total-idx');

    if (startIdx) startIdx.innerText = allReports.length === 0 ? 0 : start + 1;
    if (endIdx) endIdx.innerText = Math.min(end, allReports.length);
    if (totalIdx) totalIdx.innerText = allReports.length;

    paginatedItems.forEach(item => {
        const statusClass = item.status.toLowerCase() === 'done' ? 'status-done' : 'status-ongoing';
        const row = `<tr>
            <td><strong>${item.court}</strong></td>
            <td>${item.in}</td>
            <td>${item.out}</td>
            <td>${item.date}</td>
            <td><span class="status-badge ${statusClass}">${item.status}</span></td>
        </tr>`;
        tbody.innerHTML += row;
    });

    renderPagination();
}

function renderPagination() {
    const controls = document.getElementById('pagination-controls');
    if (!controls) return;

    const pageCount = Math.ceil(allReports.length / rowsPerPage);
    controls.innerHTML = "";

    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.innerHTML = '<i class="bx bx-chevron-left"></i>';
    prevBtn.disabled = currentReportPage === 1;
    prevBtn.onclick = () => { if(currentReportPage > 1) { currentReportPage--; displayTable(); } };
    controls.appendChild(prevBtn);

    for (let i = 1; i <= pageCount; i++) {
        const btn = document.createElement('button');
        btn.className = `page-btn ${i === currentReportPage ? 'active' : ''}`;
        btn.innerText = i;
        btn.onclick = () => { currentReportPage = i; displayTable(); };
        controls.appendChild(btn);
    }

    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.innerHTML = '<i class="bx bx-chevron-right"></i>';
    nextBtn.disabled = currentReportPage === pageCount;
    nextBtn.onclick = () => { if(currentReportPage < pageCount) { currentReportPage++; displayTable(); } };
    controls.appendChild(nextBtn);
}

//NEW FUNCTIONS FOR PRINTING AND EXPORTING 

function printFullReport() {
    const printWindow = window.open('', '_blank');
    
    const rows = allReports.map(item => `
        <tr>
            <td>${item.court}</td>
            <td>${item.in}</td>
            <td>${item.out}</td>
            <td>${item.date}</td>
            <td>${item.status}</td>
        </tr>
    `).join('');

    printWindow.document.write(`
        <html>
        <head>
            <title>Print Report - Full Table</title>
            <style>
                body { font-family: sans-serif; padding: 20px; }
                h2 { text-align: center; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { border: 1px solid #ccc; padding: 10px; text-align: left; }
                th { background-color: #f2f2f2; font-size: 12px; text-transform: uppercase; }
                tr:nth-child(even) { background-color: #fafafa; }
            </style>
        </head>
        <body>
            <h2>Southpoint System Reports</h2>
            <p>Generated on: ${new Date().toLocaleString()}</p>
            <table>
                <thead>
                    <tr>
                        <th>Court Name</th>
                        <th>Time In</th>
                        <th>Time Out</th>
                        <th>Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </body>
        </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
        printWindow.print();
        printWindow.close();
    }, 500);
}

function exportToCSV() {
    const headers = ["Court Name", "Time In", "Time Out", "Date", "Status"];
    const rows = allReports.map(item => [
        item.court,
        item.in,
        item.out,
        item.date,
        item.status
    ]);

    let csvContent = "data:text/csv;charset=utf-8," 
        + headers.join(",") + "\n"
        + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Southpoint_Report_" + new Date().toLocaleDateString() + ".csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// END NEW FUNCTIONS 

document.addEventListener('DOMContentLoaded', () => {
    const headers = document.querySelectorAll('.table-responsive th');
    const columns = ['court', 'in', 'out', 'date', 'status'];
    
    headers.forEach((header, index) => {
        if (columns[index]) {
            header.style.cursor = 'pointer';
            header.addEventListener('click', () => sortData(columns[index]));
            header.innerHTML += ' <i class="bx bx-sort-alt-2" style="font-size: 12px; opacity: 0.5;"></i>';
        }
    });

    displayTable();
});