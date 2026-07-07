const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");

const forumForm = document.getElementById("forumForm");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", false);
    });
});

bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    bookingMessage.textContent = "Request sent successfully.";

    bookingForm.reset();
});

forumForm.addEventListener("submit", function (event) {
    event.preventDefault();

    alert("Discussion posted successfully.");

    forumForm.reset();
});
