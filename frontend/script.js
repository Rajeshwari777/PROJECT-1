const API = "http://localhost:8080";

/* =========================
   REGISTER
========================= */
function register() {
    fetch(API + "/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            password: document.getElementById("password").value,
            skills: document.getElementById("skills").value,
            role: document.getElementById("role").value
        })
    })
    .then(res => res.json())
    .then(() => alert("Registered Successfully ✅"))
    .catch(() => alert("Register Error ❌"));
}

/* =========================
   LOGIN
========================= */
function login() {
    fetch(API + "/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: document.getElementById("loginEmail").value,
            password: document.getElementById("loginPassword").value
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data && data.id) {
            localStorage.setItem("user", JSON.stringify(data));
            alert("Login Successful ✅");
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid Login ❌");
        }
    })
    .catch(() => alert("Login Error ❌"));
}

/* =========================
   NAVIGATION
========================= */
function showSection(id) {
    document.querySelectorAll(".section").forEach(s => s.style.display = "none");
    let section = document.getElementById(id);
    if (section) section.style.display = "block";
}

/* =========================
   LOAD USER INFO
========================= */
document.addEventListener("DOMContentLoaded", () => {
    let user = JSON.parse(localStorage.getItem("user"));
    if (user && document.getElementById("userInfo")) {
        document.getElementById("userInfo").innerHTML =
            `<b>${user.name}</b> (${user.role})`;
    }
});

/* =========================
   LOAD ALL USERS
========================= */
function loadUsers() {
    fetch(API + "/api/users/all")
    .then(res => res.json())
    .then(data => displayUsers(data, "userList"))
    .catch(() => alert("Error loading users ❌"));
}

/* =========================
   SEARCH USERS
========================= */
function searchAlumni() {
    let skill = document.getElementById("skill").value;

    fetch(API + "/api/users/search?skill=" + skill)
    .then(res => res.json())
    .then(data => displayUsers(data, "searchList"))
    .catch(() => alert("Search Error ❌"));
}

/* =========================
   DISPLAY USERS
========================= */
function displayUsers(users, containerId) {
    let container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";

    if (users.length === 0) {
        container.innerHTML = "<p>No results found</p>";
        return;
    }

    users.forEach(u => {
        container.innerHTML += `
        <div class="card user-card">
            <h3>${u.name}</h3>
            <p>${u.email}</p>
            <p>${u.skills}</p>
            <button onclick="sendRequest(${u.id})">Connect</button>
        </div>`;
    });
}

/* =========================
   POST JOB / EVENT
========================= */
function postJob() {
    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("Please login first ❌");
        return;
    }

    fetch(API + "/api/posts/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: document.getElementById("title").value,
            description: document.getElementById("description").value,
            type: document.getElementById("type").value,
            company: document.getElementById("company").value,
            location: document.getElementById("location").value,
            postedBy: user.id
        })
    })
    .then(() => {
        alert("Posted Successfully ✅");
        loadPosts();
    })
    .catch(() => alert("Post Error ❌"));
}

/* =========================
   LOAD POSTS
========================= */
function loadPosts() {
    fetch(API + "/api/posts/all")
    .then(res => res.json())
    .then(posts => {
        let container = document.getElementById("postList");
        if (!container) return;

        container.innerHTML = "";

        posts.forEach(p => {
            container.innerHTML += `
            <div class="card post">
                <h3>${p.title}</h3>
                <p><b>${p.type}</b></p>
                <p>${p.company} - ${p.location}</p>
            </div>`;
        });
    })
    .catch(() => alert("Error loading posts ❌"));
}

/* =========================
   MENTOR REQUEST
========================= */
function sendRequest(receiverId) {
    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("Login required ❌");
        return;
    }

    fetch(API + "/api/mentor/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            senderId: user.id,
            receiverId: receiverId,
            message: "Need guidance"
        })
    })
    .then(() => alert("Request Sent ✅"))
    .catch(() => alert("Error sending request ❌"));
}

/* =========================
   NOTIFICATIONS
========================= */
function loadNotifications() {
    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) return;

    fetch(API + "/api/notifications/" + user.id)
    .then(res => res.json())
    .then(data => {
        let container = document.getElementById("notificationList");
        if (!container) return;

        container.innerHTML = "";

        data.forEach(n => {
            container.innerHTML += `
            <div class="card notify">${n.message}</div>`;
        });
    })
    .catch(() => alert("Error loading notifications ❌"));
}