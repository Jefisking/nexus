
const menuButton = document.getElementById("menu-button");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

function toggleMenu() {
    sidebar.classList.toggle("open");
    overlay.classList.toggle("visible");
}

menuButton.addEventListener("click", toggleMenu);
overlay.addEventListener("click", toggleMenu);
