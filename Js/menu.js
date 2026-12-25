const menuButton = document.getElementById("toggle-menu");
const mainNav = document.getElementById("nav-main");

menuButton.addEventListener("click", function () {
    mainNav.classList.toggle("active");
});