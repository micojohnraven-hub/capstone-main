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

    // NEW: Leaderboard Data
    const leaderboardData = [
        { rank: 1, name: "Marcus Rashford", pts: "2,840", img: "https://i.pravatar.cc/150?u=1" },
        { rank: 2, name: "Elena Gilbert", pts: "2,710", img: "https://i.pravatar.cc/150?u=2" },
        { rank: 3, name: "Kevin Chen", pts: "2,590", img: "https://i.pravatar.cc/150?u=3" },
        { rank: 12, name: "John Doe (You)", pts: "1,950", img: "https://i.pravatar.cc/150?u=4", isMe: true }
    ];

    // NEW: Tournament Bulletin Data
    const upcomingTournaments = [
        {
            month: "OCT",
            day: "24",
            title: "Southpoint Open 2026",
            desc: "Men's Singles & Doubles • Prize Pool: $5,000",
            slots: "8 Slots remaining"
        }
    ];

    //Avatar Handler
    const initAvatar = () => {
        const trigger = document.getElementById('avatarTrigger');
        const input = document.getElementById('avatarInput');
        const preview = document.getElementById('avatarPreview');
        const placeholder = document.querySelector('.avatar-placeholder');
        if(!trigger) return;
        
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

    // NEW: Leaderboard Renderer
    const renderLeaderboard = () => {
        const container = document.getElementById('leaderboardList');
        if (!container) return;
        container.innerHTML = leaderboardData.map(player => `
            <div class="rank-item ${player.isMe ? 'is-me' : ''}">
                <div class="rank-num">#${player.rank}</div>
                <img src="${player.img}" class="rank-img" alt="player">
                <div class="rank-name">${player.name}</div>
                <div class="rank-pts">${player.pts} pts</div>
            </div>
        `).join('');
    };

    // NEW: Bulletin Board Renderer
    const renderBulletin = () => {
        const container = document.querySelector('.bulletin-body');
        if (!container) return;
        container.innerHTML = upcomingTournaments.map(event => `
            <div class="event-card">
                <div class="event-date">
                    <span class="month">${event.month}</span>
                    <span class="day">${event.day}</span>
                </div>
                <div class="event-details">
                    <h4>${event.title}</h4>
                    <p>${event.desc}</p>
                    <span class="slots-left">${event.slots}</span>
                </div>
                <button class="register-btn">Join Tournament</button>
            </div>
        `).join('');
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

    // Initialize all components
    initAvatar();
    renderStats();
    renderAI();
    renderCoaches();
    renderLeaderboard();
    renderBulletin();
});