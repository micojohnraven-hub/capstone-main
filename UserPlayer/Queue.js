
const CONFIG = {
    selectors: {
        tableBody: 'court-table-body',
        queueCount: 'stat-user-queues',
        cardTimers: '.timer-text',
        tableTimers: '.wait-time',
        leaveBtn: '.btn-leave',
        detailsBtn: '.btn-details', 
        modal: 'courtDetailModal',
        paymentMethodValue: 'm-payment-method',
        paymentStatusBadge: 'm-payment-status',
        paymentActionContainer: 'payment-action-container'
    },
    pricing: {
        hourlyRate: 250
    },
    sortDirection: { name: true, time: true }
};

document.addEventListener('DOMContentLoaded', () => {
    setInterval(updateAllTimers, 1000);
    
    updateMyQueueCount();

    document.addEventListener('click', handleGlobalClicks);
});


function handleGlobalClicks(e) {
    const leaveBtn = e.target.closest(CONFIG.selectors.leaveBtn);
    if (leaveBtn) {
        handleLeaveQueue(leaveBtn);
        return;
    }

    const modal = document.getElementById(CONFIG.selectors.modal);
    if (e.target === modal) {
        closeModal();
    }
}


function handleLeaveQueue(btn) {
    const card = btn.closest('.user-queue-card');
    const courtName = card.querySelector('.court-name')?.innerText || "this court";

    if (confirm(`Are you sure you want to leave the queue for ${courtName}?`)) {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        card.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
            card.remove();
            updateMyQueueCount();
        }, 300);
    }
}

/**
 * Modal Logic with Updated Payment Method Integration
 * @param {string} method 
 * @param {string} status
 */
function openModal(courtName, userName, hours, date, time, staffName, method, status) {
    const modal = document.getElementById(CONFIG.selectors.modal);
    if (!modal) return;


    document.getElementById("m-court-name").innerText = courtName;
    document.getElementById("m-user-name").innerText = userName;
    document.getElementById("m-hours").innerText = `${hours} hr(s)`;
    document.getElementById("m-date-time").innerText = `${date} | ${time}`;
    
    const staffEl = document.getElementById("m-staff-name");
    if (staffEl) staffEl.innerText = staffName || "Not assigned";

    const total = hours * CONFIG.pricing.hourlyRate;
    document.getElementById("m-total-price").innerText = `₱${total.toLocaleString()}.00`;


    const methodValue = document.getElementById(CONFIG.selectors.paymentMethodValue);
    const statusBadge = document.getElementById(CONFIG.selectors.paymentStatusBadge);
    const payBtnContainer = document.getElementById(CONFIG.selectors.paymentActionContainer);

    methodValue.innerText = method === 'e-wallet' ? "E-Wallet" : "Cash";

    statusBadge.className = "payment-badge";

    if (method === 'e-wallet') {

        statusBadge.innerText = "Paid";
        statusBadge.classList.add('status-ewallet-paid');
        payBtnContainer.classList.add('hidden'); 
    } else {

        if (status === 'full') {
            statusBadge.innerText = "Full Paid";
            statusBadge.classList.add('status-paid-full');
            payBtnContainer.classList.add('hidden');
        } else {

            statusBadge.innerText = "Half Paid";
            statusBadge.classList.add('status-paid-half');
            payBtnContainer.classList.remove('hidden'); 
        }
    }

    modal.style.display = "block";
}

function closeModal() {
    const modal = document.getElementById(CONFIG.selectors.modal);
    if (modal) modal.style.display = "none";
}

function processPayment() {
    const courtName = document.getElementById("m-court-name").innerText;
    const currentStatus = document.getElementById(CONFIG.selectors.paymentStatusBadge).innerText;
    
    let message = `Process full payment for ${courtName}?`;
    if(currentStatus === "Half Paid") {
        message = `Process the remaining balance for ${courtName}?`;
    }

    if (confirm(message)) {
        alert("Payment Successful! Your status has been updated to Full Paid.");

        const statusBadge = document.getElementById(CONFIG.selectors.paymentStatusBadge);
        statusBadge.innerText = "Full Paid";
        statusBadge.className = "payment-badge status-paid-full";
        
        document.getElementById(CONFIG.selectors.paymentActionContainer).classList.add('hidden');
    }
}


function updateAllTimers() {
    document.querySelectorAll(CONFIG.selectors.cardTimers).forEach(timer => {
        let seconds = timeToSeconds(timer.innerText);
        if (seconds > 0) {
            timer.innerText = secondsToTime(seconds - 1);
        } else {
            timer.innerText = "Ready!";
            timer.style.color = "var(--primary-color)"; 
        }
    });

    document.querySelectorAll(CONFIG.selectors.tableTimers).forEach(cell => {
        let seconds = parseInt(cell.dataset.seconds) || 0;
        if (seconds > 0) {
            seconds--;
            cell.dataset.seconds = seconds;
            cell.innerText = secondsToTime(seconds);
        } else {
            cell.innerText = "00:00";
            const statusBadge = cell.closest('tr')?.querySelector('.status-badge');
            if (statusBadge && statusBadge.classList.contains('busy')) {
                statusBadge.innerText = "Available";
                statusBadge.className = "status-badge open";
            }
        }
    });
}

function sortQueueTable(criteria) {
    const tableBody = document.getElementById(CONFIG.selectors.tableBody);
    if (!tableBody) return;

    const rows = Array.from(tableBody.querySelectorAll('tr'));

    rows.sort((rowA, rowB) => {
        if (criteria === 'name') {
            const valA = rowA.querySelector('td:first-child')?.innerText.toLowerCase() || "";
            const valB = rowB.querySelector('td:first-child')?.innerText.toLowerCase() || "";
            const comparison = valA.localeCompare(valB);
            return CONFIG.sortDirection.name ? comparison : -comparison;
        } 
        if (criteria === 'time') {
            const valA = parseInt(rowA.querySelector('.wait-time')?.dataset.seconds) || 0;
            const valB = parseInt(rowB.querySelector('.wait-time')?.dataset.seconds) || 0;
            return CONFIG.sortDirection.time ? valA - valB : valB - valA;
        }
        return 0;
    });

    CONFIG.sortDirection[criteria] = !CONFIG.sortDirection[criteria];
    tableBody.append(...rows);
}

function updateMyQueueCount() {
    const count = document.querySelectorAll('.user-queue-card').length;
    const counterEl = document.getElementById(CONFIG.selectors.queueCount);
    if (counterEl) counterEl.innerText = count;
}


function timeToSeconds(timeString) {
    if (!timeString || timeString === "Ready!") return 0;
    const parts = timeString.split(':').map(Number);
    if (parts.length === 3) return (parts[0] * 3600) + (parts[1] * 60) + parts[2];
    if (parts.length === 2) return (parts[0] * 60) + parts[1];
    return 0;
}

function secondsToTime(totalSeconds) {
    if (totalSeconds <= 0) return "00:00";
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    const mStr = m.toString().padStart(2, '0');
    const sStr = s.toString().padStart(2, '0');
    return h > 0 ? `${h}:${mStr}:${sStr}` : `${mStr}:${sStr}`;
}