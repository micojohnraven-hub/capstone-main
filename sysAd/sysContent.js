document.addEventListener('DOMContentLoaded', () => {
    const body = document.querySelector("body"),
          sidebar = body.querySelector(".sidebar"),
          toggle = body.querySelector(".toggle");

    // 1. Sidebar Toggle & Persistence Logic
    if (sidebar && toggle) {
        const savedState = localStorage.getItem("sidebarState");

        // Set initial state from storage
        if (savedState === "closed") {
            sidebar.classList.add("close");
        } else if (savedState === "open") {
            sidebar.classList.remove("close");
        } else {
            // Default behavior for mobile/desktop if no storage exists
            if (window.innerWidth <= 768) {
                sidebar.classList.add("close");
            } else {
                sidebar.classList.remove("close");
            }
        }

        toggle.addEventListener("click", () => {
            sidebar.classList.toggle("close");
            localStorage.setItem(
                "sidebarState",
                sidebar.classList.contains("close") ? "closed" : "open"
            );
        });
    }

    // 2. Active Tab Highlighting Logic
    // Finds the current file name and matches it to the sidebar links
    const mainSidebarLinks = document.querySelectorAll(".sidebar .menu-bar .nav-link a");
    const currentPagePath = window.location.pathname.split("/").pop() || "systemAdmin.html";

    mainSidebarLinks.forEach(link => {
        const linkHref = link.getAttribute("href");
        if (linkHref === currentPagePath) {
            link.classList.add("active");
            link.parentElement.classList.add("active");
        } else {
            link.classList.remove("active");
            link.parentElement.classList.remove("active");
        }
    });
});