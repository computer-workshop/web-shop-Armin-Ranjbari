document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.getElementById("toggle-menu");
    const mainNav = document.getElementById("nav-main");
    if (!menuButton || !mainNav) return;
    menuButton.addEventListener("click", function () {
        mainNav.classList.toggle("active");
    });
});