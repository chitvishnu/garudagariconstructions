const menu = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const header = document.querySelector(".header");

menu.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// Sticky Navbar
window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }
});

// Close menu after clicking a link (mobile)
document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});