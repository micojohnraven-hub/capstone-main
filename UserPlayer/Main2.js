{
    const body = document.querySelector("body"),
          sidebar = body.querySelector(".sidebar"),
          toggle = body.querySelector(".toggle");

    //Sidebar Toggle Logic
    if (sidebar && toggle) {
        // Read saved state first — works on both mobile and desktop
        const savedState = localStorage.getItem("sidebarState");

        if (savedState === "closed") {
            sidebar.classList.add("close");
        } else if (savedState === "open") {
            sidebar.classList.remove("close");
        } else {
            // No saved state yet — apply sensible defaults for first visit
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

    //Active Page Highlighting Logic
    const mainSidebarLinks = document.querySelectorAll(".sidebar .menu-bar .nav-link a");
    const currentPagePath = window.location.pathname.split("/").pop() || "index.html";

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
}