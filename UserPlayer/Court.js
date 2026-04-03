// DATA & STATE 
const courts = [
    { id: 1, name: "Court 1" },
    { id: 2, name: "Court 2" },
    { id: 3, name: "Court 3" }
];

// Mock database for already booked slots
const bookingsDatabase = {
    "2023-11-20": ["09:00 AM", "12:00 PM", "05:00 PM"],
    "2023-11-21": ["08:00 AM", "12:00 PM", "02:00 PM"]
};

let selectedCourt = "";
let selectedSlots = [];

//  SELECTORS
const courtContainer = document.getElementById('courtContainer');
const bookingModal = document.getElementById('bookingModal');
const qrModal = document.getElementById('qrModal');
const cashModal = document.getElementById('cashModal'); // New Selector
const successModal = document.getElementById('successModal');
const dateInput = document.getElementById('reserveDate');
const timeSlotsContainer = document.getElementById('timeSlots');

// INITIALIZE 
function init() {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
    displayCourts();
    setupEventListeners();
}

// MODAL ANIMATION HELPERS 
function openModal(modal) {
    if (!modal) return;
    modal.style.display = "flex";
    modal.classList.remove('closing');
}

function closeModal(modal) {
    if (!modal) return;
    modal.classList.add('closing');
    
    setTimeout(() => {
        modal.style.display = "none";
        modal.classList.remove('closing');
    }, 300);
}

// --- EVENT LISTENERS ---
function setupEventListeners() {
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });

    dateInput.addEventListener('click', () => {
        try {
            dateInput.showPicker();
        } catch (err) {
            console.log("Picker not supported.");
        }
    });

    document.getElementById('closeBooking').onclick = () => closeModal(bookingModal);
    document.getElementById('btnCancelQR').onclick = () => {
        closeModal(qrModal);

        setTimeout(() => openModal(bookingModal), 350);
    };

    document.getElementById('btnCancelCash').onclick = () => {
        closeModal(cashModal);
        setTimeout(() => openModal(bookingModal), 350);
    };

    document.getElementById('btnPaid').onclick = () => {
        const total = selectedSlots.length * 250;
        showSuccess("E-Wallet", total);
    };

    document.getElementById('btnConfirmCash').onclick = () => {
        const total = selectedSlots.length * 250;
        showSuccess("Cash", total);
    };

    document.getElementById('btnDone').onclick = () => {
        location.reload();
    };
}

// Render the Court Cards
function displayCourts() {
    courtContainer.innerHTML = courts.map(court => `
        <div class="court-card">
            <div class="court-img-placeholder"><i class='bx bx-trophy'></i></div>
            <h3>${court.name}</h3>
            <p>₱250.00 / hour</p>
            <button class="book-btn" onclick="openBooking('${court.name}')">Reserve Now</button>
        </div>
    `).join('');
}

// Open Booking Modal
function openBooking(name) {
    selectedCourt = name;
    selectedSlots = []; 
    document.getElementById('modalCourtName').innerText = name;
    openModal(bookingModal);
    updateSlots();
}

// Update the grid of time slots based on selected date
dateInput.onchange = updateSlots;

function updateSlots() {
    const date = dateInput.value;
    const hours = [
        "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", 
        "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", 
        "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"
    ];
    
    const booked = bookingsDatabase[date] || [];

    timeSlotsContainer.innerHTML = hours.map(time => {
        const isBooked = booked.includes(time);
        return `
            <div class="slot ${isBooked ? 'occupied' : 'vacant'}" 
                 onclick="handleSlotClick(this, '${time}', ${isBooked})">
                <span class="time-text">${time}</span>
                <span class="status-tag">${isBooked ? 'Occupied' : 'Available'}</span>
            </div>
        `;
    }).join('');

    // Update AI Suggestion Text
    const suggestionText = document.getElementById('suggestionText');
    if (booked.length > 8) {
        suggestionText.innerText = "It's busy today! Try early morning.";
    } else if (booked.length > 0) {
        suggestionText.innerText = "Good choice! Some slots are still open.";
    } else {
        suggestionText.innerText = "Lots of space available today!";
    }
}

// Handle Slot Selection
function handleSlotClick(el, time, isBooked) {
    if (isBooked) {
        alert("This timeslot is already occupied. Please select a vacant (green) slot.");
        return;
    }

    const index = selectedSlots.indexOf(time);
    if (index > -1) {
        selectedSlots.splice(index, 1);
        el.classList.remove('selected');
    } else {
        selectedSlots.push(time);
        el.classList.add('selected');
    }
}

// MAIN PROCEED LOGIC 

document.getElementById('btnConfirm').onclick = () => {
    if (selectedSlots.length === 0) {
        return alert("Please select at least one time slot.");
    }

    const payment = document.querySelector('input[name="payment"]:checked').value;
    const total = selectedSlots.length * 250;

    // Transition away from main booking modal
    closeModal(bookingModal);

    if (payment === "E-wallet") {
        document.getElementById('qrAmount').innerText = `₱${total.toFixed(2)}`;
        setTimeout(() => openModal(qrModal), 350);
    } else {
        // Modernized Cash Flow: No popup, uses Modal instead
        document.getElementById('cashAmountDisplay').innerText = `₱${total.toFixed(2)}`;
        setTimeout(() => openModal(cashModal), 350);
    }
};

// Show Final Success Receipt
function showSuccess(method, total) {
    // Immediate hide of all payment modals
    bookingModal.style.display = "none";
    qrModal.style.display = "none";
    if (cashModal) cashModal.style.display = "none";

    const detailsHTML = `
        <p><strong>Court:</strong> ${selectedCourt}</p>
        <p><strong>Date:</strong> ${dateInput.value}</p>
        <p><strong>Time Slots:</strong> ${selectedSlots.join(', ')}</p>
        <p><strong>Total Amount:</strong> ₱${total.toFixed(2)}</p>
        <p><strong>Payment Method:</strong> ${method}</p>
        <p style="color: var(--primary-color); font-weight: bold; margin-top: 10px;">
            Status: ${method === 'Cash' ? 'Pending Counter Payment' : 'Confirmed'}
        </p>
    `;
    
    document.getElementById('successDetails').innerHTML = detailsHTML;
    openModal(successModal);
}

// Start
init();