// Coach Profiles Data
const coaches = [
    {
        id: 1,
        name: "Coach Michael Rivera",
        age: 34,
        expertise: "Fundamental",
        expertiseDetails: "Grip technique, Footwork basics",
        experience: "8 Years",
        availability: "Mon, Wed, Fri",
        description: "Beginner-friendly instructor."
    },
    {
        id: 2,
        name: "Coach Sarah Jensen",
        age: 28,
        expertise: "Offensive",
        expertiseDetails: "Jump smashes, Net kills",
        experience: "12 Years",
        availability: "Daily",
        description: "Aggressive playstyle specialist."
    },
    {
        id: 3,
        name: "Coach David Chen",
        age: 31,
        expertise: "Defensive",
        expertiseDetails: "Court coverage, Lift techniques",
        experience: "6 Years",
        availability: "Weekends",
        description: "Defensive strategy expert."
    },
    {
        id: 4,
        name: "Coach Elena Rodriguez",
        age: 36,
        expertise: "Tournament",
        expertiseDetails: "Match stamina, Advanced tactics",
        experience: "10 Years",
        availability: "Tue, Thu, Sat",
        description: "Tournament preparation specialist."
    },
    {
        id: 5,
        name: "Coach Enrique Rico",
        age: 36,
        expertise: "PlaceHolder",
        expertiseDetails: "PlaceHolder",
        experience: "PlaceHolder",
        availability: "Place",
        description: "Tournament preparation specialist."
    }
];

// State & DOM References
let selectedCoach = null;

const coachGrid = document.getElementById('coachGrid');
const expertiseFilter = document.getElementById('expertiseFilter');
const bookingModal = document.getElementById('bookingModal');
const qrModal = document.getElementById('qrModal');
const cashModal = document.getElementById('cashModal');
const successModal = document.getElementById('successModal');
const bookingForm = document.getElementById('bookingForm');

// Render coach cards based on selected filter
function displayCoaches(filter = 'all') {
    if (!coachGrid) return;

    coachGrid.innerHTML = '';

    const filtered = filter === 'all'
        ? coaches
        : coaches.filter(c => c.expertise === filter);

    filtered.forEach((coach, index) => {
        const card = document.createElement('div');
        card.className = 'coach-card';
        card.id = `coach-${coach.id}`;

        card.innerHTML = `
            <div class="card-top-row">
                <span class="specialty-badge">${coach.expertise}</span>
                <span class="card-number">#${String(index + 1).padStart(2, '0')}</span>
            </div>

            <h2>${coach.name}</h2>
            <p class="coach-desc">${coach.description}</p>
            
            <div class="coach-details-grid">
                <div class="detail-item">
                    <span class="label">Primary Skill</span>
                    <span class="value">${coach.expertiseDetails}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Experience</span>
                    <span class="value">${coach.experience}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Schedule</span>
                    <span class="value">${coach.availability}</span>
                </div>
                <div class="detail-item">
                    <span class="label">Age</span>
                    <span class="value">${coach.age} Years</span>
                </div>
            </div>

            <div class="card-footer">
                <div class="price-block">
                    <span class="price-text">₱1,000.00</span>
                    <span class="price-label">per hour</span>
                </div>
                <button class="book-btn" onclick="openBookingModal(${coach.id})">Book</button>
            </div>
        `;

        coachGrid.appendChild(card);
    });
}

// Highlight a suggested coach (e.g., from AI recommendation)
function highlightSuggestedCoach(coachId) {
    expertiseFilter.value = 'all';
    displayCoaches('all');

    const targetCard = document.getElementById(`coach-${coachId}`);
    if (!targetCard) return;

    targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    targetCard.style.borderColor = "var(--primary-color)";
    targetCard.style.boxShadow = "var(--card-shadow-hover)";

    // Remove highlight after 3 seconds
    setTimeout(() => {
        targetCard.style.borderColor = "";
        targetCard.style.boxShadow = "";
    }, 3000);
}

// Open booking modal and set selected coach
function openBookingModal(coachId) {
    selectedCoach = coaches.find(c => c.id === coachId);

    document.getElementById('selectedCoachInfo').innerHTML = `
        <div class="selected-coach-banner">
            <i class='bx bxs-user-check selected-coach-icon'></i>
            <div class="selected-coach-info-text">
                <p class="selected-coach-name">${selectedCoach.name}</p>
                <p class="selected-coach-tag">${selectedCoach.expertise} Coach</p>
            </div>
        </div>
    `;

    bookingModal.style.display = 'flex';
}

// Handle booking form submission and show payment method modal
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    bookingModal.style.display = 'none';

    if (paymentMethod === "E-wallet") {
        qrModal.style.display = 'flex';
    } else {
        cashModal.style.display = 'flex';
    }
});

// Return to booking modal from payment modal
function backToBooking(currentModalId) {
    document.getElementById(currentModalId).style.display = 'none';
    bookingModal.style.display = 'flex';
}

// Finalize payment and display receipt
function processFinalPayment(method) {
    qrModal.style.display = 'none';
    cashModal.style.display = 'none';

    const date = document.getElementById('sessionDate').value;
    const time = document.getElementById('sessionTime').value;

    const detailsHTML = `
        <div class="receipt-details">
            <div class="receipt-row">
                <span class="receipt-label">Coach</span>
                <span class="receipt-value">${selectedCoach.name}</span>
            </div>
            <div class="receipt-row">
                <span class="receipt-label">Date</span>
                <span class="receipt-value">${date}</span>
            </div>
            <div class="receipt-row">
                <span class="receipt-label">Time</span>
                <span class="receipt-value">${time}</span>
            </div>
            <div class="receipt-row">
                <span class="receipt-label">Method</span>
                <span class="receipt-value">${method}</span>
            </div>
            <div class="receipt-row">
                <span class="receipt-label">Amount</span>
                <span class="receipt-value receipt-amount">₱1,000.00</span>
            </div>
        </div>
        <div class="status-badge ${method === 'Cash' ? 'status-pending' : 'status-confirmed'}">
            <i class='bx ${method === 'Cash' ? 'bx-time' : 'bx-check-circle'}'></i>
            ${method === 'Cash' ? 'Pending Counter Payment' : 'Confirmed'}
        </div>
    `;

    document.getElementById('successDetails').innerHTML = detailsHTML;
    successModal.style.display = 'flex';
}

// Close all modals and reset form
function closeModal() {
    bookingModal.style.display = 'none';
    qrModal.style.display = 'none';
    cashModal.style.display = 'none';
    successModal.style.display = 'none';
    bookingForm.reset();
}

// Close modal when clicking outside content
window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        closeModal();
    }
};

// Filter coaches by expertise
expertiseFilter.addEventListener('change', (e) => {
    displayCoaches(e.target.value);
});

// Initialize page on load
document.addEventListener('DOMContentLoaded', () => {
    displayCoaches();

    // Restrict date input to today and future
    const dateInput = document.getElementById('sessionDate');
    if (dateInput) {
        dateInput.min = new Date().toISOString().split('T')[0];
    }
});