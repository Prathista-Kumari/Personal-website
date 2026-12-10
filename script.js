// Welcome message
window.onload = function() {
    console.log("Welcome to Prathista's Personal Website!");
};

// Display current year in footer
document.addEventListener("DOMContentLoaded", function() {
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.innerHTML =
            "&copy; " + new Date().getFullYear() +
            " Prathista Kumari | All Rights Reserved";
    }
});