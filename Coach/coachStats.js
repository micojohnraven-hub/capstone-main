document.addEventListener('DOMContentLoaded', () => {
    // --- 1. SETUP LINE CHART ---
    const ctxLine = document.getElementById('lineChart')?.getContext('2d');
    if (ctxLine) {
        new Chart(ctxLine, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Performance',
                    data: [65, 78, 72, 85],
                    borderColor: 'rgb(5, 185, 5)',
                    tension: 0.3,
                    fill: true,
                    backgroundColor: 'rgba(5, 185, 5, 0.1)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false, // This forces it to follow CSS height
                plugins: {
                    legend: { display: true, position: 'top' }
                }
            }
        });
    }

    // --- 2. SETUP RADAR CHART ---
    const ctxRadar = document.getElementById('radarChart')?.getContext('2d');
    let radarChart;

    if (ctxRadar) {
        radarChart = new Chart(ctxRadar, {
            type: 'radar',
            data: {
                labels: ['Stamina', 'Speed', 'Agility', 'Power', 'Technique'],
                datasets: [{
                    label: 'Alice Cooper',
                    data: [8, 6, 7, 5, 9],
                    backgroundColor: 'rgba(5, 185, 5, 0.2)',
                    borderColor: 'rgb(5, 185, 5)',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false, // This keeps it inside the card
                scales: {
                    r: {
                        min: 0,
                        max: 10,
                        ticks: { stepSize: 2, display: false } // Cleans up the background lines
                    }
                },
                plugins: {
                    legend: { display: true, position: 'top' }
                }
            }
        });
    }

    // --- 3. THE SAVE BUTTON LOGIC (Remains exactly the same) ---
    const saveBtn = document.getElementById('saveStatsBtn');

    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            const staminaVal = document.getElementById('input-stamina').value;
            const speedVal = document.getElementById('input-speed').value;

            if (staminaVal !== "") {
                document.getElementById('display-stamina').innerText = `Stamina: ${staminaVal}/10`;
            }
            if (speedVal !== "") {
                document.getElementById('display-speed').innerText = `Speed: ${speedVal}km/h`;
            }

            if (radarChart && staminaVal !== "") {
                radarChart.data.datasets[0].data[0] = parseInt(staminaVal);
                radarChart.update();
            }

            document.getElementById('statModal').style.display = 'none';
            document.getElementById('input-height').value = '';
            document.getElementById('input-weight').value = '';
            document.getElementById('input-stamina').value = '';
            document.getElementById('input-speed').value = '';

            alert("Stats updated successfully!");
        });
    }
});