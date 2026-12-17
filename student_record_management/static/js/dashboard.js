document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("appSidebar");
    const menuButton = document.getElementById("mobileMenu");
    const overlay = document.getElementById("sidebarOverlay");

    const closeSidebar = () => {
        sidebar?.classList.remove("open");
        overlay?.classList.remove("show");
        menuButton?.setAttribute("aria-expanded", "false");
    };

    menuButton?.addEventListener("click", () => {
        const isOpen = sidebar?.classList.toggle("open");
        overlay?.classList.toggle("show", Boolean(isOpen));
        menuButton.setAttribute("aria-expanded", String(Boolean(isOpen)));
    });
    overlay?.addEventListener("click", closeSidebar);
    window.addEventListener("resize", () => {
        if (window.innerWidth >= 992) closeSidebar();
    });
});
