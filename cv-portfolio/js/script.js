// 1. Dark mode
const themeButton = document.getElementById("theme-button");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});


// 2. Back to top
const topButton = document.getElementById("top-button");

topButton.addEventListener("click", function() {
    window.scrollTo(0, 0);
});
