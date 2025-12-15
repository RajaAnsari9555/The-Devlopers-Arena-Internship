const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav-links ul");

burger.addEventListener("click", () => {
    nav.classList.toggle("nav-active");
});