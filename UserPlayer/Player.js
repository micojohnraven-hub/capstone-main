document.addEventListener("DOMContentLoaded", () => {
    // Data Object (Stats + Coach Database)
    const playerData = {
        name: "John Doe",
        stats: [
            { label: "Speed", value: 85, color: "#6366f1" },
            { label: "Accuracy", value: 70, color: "#06b6d4" },
            { label: "Agility", value: 90, color: "#8b5cf6" },
            { label: "Strength", value: 65, color: "#f43f5e" }
        ],
        aiInsight: {
            title: "Performance Deep-Scan",
            message: "Your Agility is in the top 5% of Level 3 players. To bridge the gap to Level 4, focus on high-intensity smash recovery and back-court endurance.",
            drills: ["Interval Sprints", "Cross-court Smashing"]
        }
    };

    const coaches = [
        { name: "Coach Marcus", specialty: "Strength", exp: "10+ Years", img: "https://i.pravatar.cc/150?u=marcus" },
        { name: "Coach Elena", specialty: "Accuracy", exp: "8 Years", img: "https://i.pravatar.cc/150?u=elena" },
        { name: "Coach Chen", specialty: "Speed", exp: "12 Years", img: "https://i.pravatar.cc/150?u=chen" },
        { name: "Coach Sarah", specialty: "Agility", exp: "6 Years", img: "https://i.pravatar.cc/150?u=sarah" }
    ];

    //Avatar Handler
    const initAvatar = () => {
        const trigger = document.getElementById('avatarTrigger');
        const input = document.getElementById('avatarInput');
        const preview = document.getElementById('avatarPreview');
        const placeholder = document.querySelector('.avatar-placeholder');
        trigger.addEventListener('click', () => input.click());
        input.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    preview.src = event.target.result;
                    preview.style.display = 'block';
                    if (placeholder) placeholder.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        });
    };

    // Stats Renderer
    const renderStats = () => {
        const container = document.getElementById('statsList');
        if (!container) return;
        container.innerHTML = playerData.stats.map(stat => `
            <div class="stat-row">
                <div class="stat-info"><span>${stat.label}</span><span>${stat.value}%</span></div>
                <div class="bar-outer"><div class="bar-inner" style="width: 0%; background: ${stat.color};"></div></div>
            </div>
        `).join('');
        setTimeout(() => {
            container.querySelectorAll('.bar-inner').forEach((bar, index) => {
                bar.style.width = `${playerData.stats[index].value}%`;
            });
        }, 400);
    };

    // Coach Recommender (Logic based on lowest stat)
    const renderCoaches = () => {
        const container = document.getElementById('coachList');
        if (!container) return;

        // Find the player's lowest stat to suggest a specialized coach
        const lowestStatObj = [...playerData.stats].sort((a, b) => a.value - b.value)[0];
        
        const recommendedCoach = coaches.find(c => c.specialty === lowestStatObj.label) || coaches[0];

        const secondaryCoach = coaches.find(c => c.name !== recommendedCoach.name);

        const selectedCoaches = [recommendedCoach, secondaryCoach];

        container.innerHTML = selectedCoaches.map(coach => `
            <div class="coach-card">
                <img src="${coach.img}" alt="${coach.name}" class="coach-img">
                <div class="coach-info">
                    <h4>${coach.name}</h4>
                    <p>${coach.exp} Exp • ${coach.specialty} Specialist</p>
                    <span class="coach-tag">${coach.specialty === lowestStatObj.label ? 'Top Match for You' : 'Highly Rated'}</span>
                </div>
            </div>
        `).join('');
    };

    // AI Insight Bubble Renderer
    const renderAI = () => {
        const container = document.getElementById('aiContent');
        if (!container) return;
        container.innerHTML = `
            <div class="ai-floating-bubble">
                <div class="ai-icon-box"><i class='bx bxs-zap'></i></div>
                <div class="ai-content-text">
                    <h4>${playerData.aiInsight.title}</h4>
                    <p>${playerData.aiInsight.message}</p>
                    <div class="drill-tags">
                        ${playerData.aiInsight.drills.map(drill => `
                            <span class="drill-tag"><i class='bx bx-target-lock' style="margin-right:6px"></i>${drill}</span>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    };

    initAvatar();
    renderStats();
    renderAI();
    renderCoaches();
});