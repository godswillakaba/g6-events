export function initializeNavigation() {
    const menuBtn = document.querySelector("#menuBtn");
    const navLinks = document.querySelector(".nav-links");
    const menuIcon = menuBtn.querySelector("i");

    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");

        if (navLinks.classList.contains("show")) {
            menuIcon.classList.replace("bx-menu", "bx-x");
        } else {
            menuIcon.classList.replace("bx-x", "bx-menu");
        }
    });
}