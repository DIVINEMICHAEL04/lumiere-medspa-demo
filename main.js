document.addEventListener("DOMContentLoaded", () => {
    // Mobile navigation toggle
    const menuToggle = document.getElementById("mobile-menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener("click", () => {
            const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", String(!isExpanded));
            mobileMenu.classList.toggle("hidden");
        });

        document.querySelectorAll(".mobile-nav-link").forEach((link) => {
            link.addEventListener("click", () => {
                menuToggle.setAttribute("aria-expanded", "false");
                mobileMenu.classList.add("hidden");
            });
        });
    }

    // Accessible FAQ accordion (powers Phase 3 FAQ section)
    document.querySelectorAll("[data-faq-trigger]").forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const isExpanded = trigger.getAttribute("aria-expanded") === "true";
            const panelId = trigger.getAttribute("aria-controls");
            const panel = panelId ? document.getElementById(panelId) : null;
            const icon = trigger.querySelector("[data-faq-icon]");

            trigger.setAttribute("aria-expanded", String(!isExpanded));
            if (panel) panel.classList.toggle("hidden", isExpanded);
            if (icon) icon.classList.toggle("rotate-45", !isExpanded);
        });
    });
});