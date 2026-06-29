document.addEventListener("DOMContentLoaded", () => {
    // Structural UI Anchors
    const mobileToggle = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navItems = document.querySelectorAll(".nav-item");
    const documentSections = document.querySelectorAll("header, section");

    // Menu Viewport Toggle System
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener("click", () => {
            mobileToggle.classList.toggle("is-active");
            navMenu.classList.toggle("active");
        });
    }

    // Collapse Expanded Responsive Navbar Layout on Anchor Selections
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            mobileToggle.classList.remove("is-active");
            navMenu.classList.remove("active");
        });
    });

    // Real-Time Micro Scroll Observer for Highlight states
    window.addEventListener("scroll", () => {
        let ongoingSectionId = "";
        const thresholdMetricY = window.scrollY + 140; // Functional layout spacing buffer

        documentSections.forEach(section => {
            const sectionOffsetTop = section.offsetTop;
            const sectionTotalHeight = section.offsetHeight;

            if (thresholdMetricY >= sectionOffsetTop && thresholdMetricY < sectionOffsetTop + sectionTotalHeight) {
                ongoingSectionId = section.getAttribute("id");
            }
        });

        if (ongoingSectionId) {
            navItems.forEach(item => {
                item.classList.remove("active");
                if (item.getAttribute("href") === `#${ongoingSectionId}`) {
                    item.classList.add("active");
                }
            });
        }
    });
});