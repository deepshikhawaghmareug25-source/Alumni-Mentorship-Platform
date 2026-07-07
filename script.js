const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const filterButtons = document.querySelectorAll(".filter-button");
const mentorCards = document.querySelectorAll(".mentor-card");
const bookingForm = document.getElementById("bookingForm");
const requestList = document.getElementById("requestList");
const bookingMessage = document.getElementById("bookingMessage");
const forumForm = document.getElementById("forumForm");
const postList = document.getElementById("postList");

let requestTotal = 2;
let forumTotal = 3;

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

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedDomain = button.dataset.filter;

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });
        button.classList.add("active");

        mentorCards.forEach(function (card) {
            const matchesDomain = selectedDomain === "all" || card.dataset.domain === selectedDomain;
            card.classList.toggle("hide", !matchesDomain);
        });
    });
});

bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const studentName = document.getElementById("studentName").value;
    const mentorName = document.getElementById("mentorSelect").value;
    const sessionDate = document.getElementById("sessionDate").value;

    const row = createRequestRow(studentName, mentorName, sessionDate);

    requestList.prepend(row);
    requestTotal = requestTotal + 1;
    updateText("requestCount", requestTotal);
    updateText("dashboardRequestCount", requestTotal);

    bookingMessage.textContent = "Request sent successfully.";
    bookingForm.reset();
});

forumForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const author = document.getElementById("postAuthor").value;
    const title = document.getElementById("postTitle").value;
    const body = document.getElementById("postBody").value;

    const post = createPostCard(title, body, author);

    postList.prepend(post);
    forumTotal = forumTotal + 1;
    updateText("forumCount", forumTotal);
    updateText("dashboardForumCount", forumTotal);

    forumForm.reset();
});

function updateText(id, value) {
    document.getElementById(id).textContent = value;
}

function createRequestRow(studentName, mentorName, sessionDate) {
    const row = document.createElement("div");
    row.className = "table-row";

    const studentCell = document.createElement("span");
    studentCell.textContent = studentName;

    const mentorCell = document.createElement("span");
    mentorCell.textContent = mentorName;

    const dateCell = document.createElement("span");
    dateCell.textContent = sessionDate;

    const statusCell = document.createElement("span");
    statusCell.className = "status pending";
    statusCell.textContent = "Pending";

    row.append(studentCell, mentorCell, dateCell, statusCell);
    return row;
}

function createPostCard(title, body, author) {
    const post = document.createElement("article");
    post.className = "post-card";

    const postTitle = document.createElement("h3");
    postTitle.textContent = title;

    const postBody = document.createElement("p");
    postBody.textContent = body;

    const postAuthor = document.createElement("span");
    postAuthor.textContent = "Posted by " + author;

    post.append(postTitle, postBody, postAuthor);
    return post;
}