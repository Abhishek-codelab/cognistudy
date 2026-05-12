function saveBadges(badges) {
    localStorage.setItem("badges", JSON.stringify(badges));
}

function getLocalDate(date) {
    return date.getFullYear() + "-" +
        String(date.getMonth() + 1).padStart(2, "0") + "-" +
        String(date.getDate()).padStart(2, "0");
}

function getYesterdayHours() {
    let today = new Date();
    let yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    let key = getLocalDate(yesterday);

    let data = JSON.parse(localStorage.getItem("studyData")) || {};

    return data[key]?.hours || 0;
}

function getYesterdayTarget() {
    let today = new Date();
    let yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    let key = getLocalDate(yesterday);

    let data = JSON.parse(localStorage.getItem("studyData")) || {};

    return data[key]?.target || 0;
}



let time = 1500; // default 25 min
let interval = null;
let currentMode = "pomodoro";

// ✅ Update UI
function updateDisplay() {
    let m = Math.floor(time / 60);
    let s = time % 60;
    s = s < 10 ? "0" + s : s;

    document.getElementById("timer").innerText = `${m}:${s}`;
}

// ✅ Start Timer
interval = setInterval(() => {
    time--;

    // ✅ save focus time
    let prev = Number(localStorage.getItem("focusTime")) || 0;
    localStorage.setItem("focusTime", prev + 1);

    updateDisplay();

    if (time <= 0) {
        clearInterval(interval);
        interval = null;
        alert("⏰ Time's up!");
    }

}, 1000);



// ✅ Pause Timer
function pauseTimer() {
    clearInterval(interval);
    interval = null;
}

// ✅ Reset Timer
function resetTimer() {
    clearInterval(interval);
    interval = null;

    if (currentMode === "pomodoro") time = 1500;
    if (currentMode === "short") time = 300;
    if (currentMode === "long") time = 900;

    updateDisplay();
}

// ✅ Set Mode (Pomodoro / Short / Long)
function setMode(minutes, modeName, btn) {
    clearInterval(interval);
    interval = null;

    time = minutes * 60;
    currentMode = modeName;

    updateDisplay();

    // highlight active button
    document.querySelectorAll(".mode").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
}

// ✅ Go to Custom Page
function openCustomTimer() {
    window.location.href = "custom-timer.html";
}

// ✅ Load Custom Time (IMPORTANT FIX)

// ✅ Init
updateDisplay();




// deadline


function goToAddDeadline() {
    window.location.href = "add-deadline.html";
}


// Load username from login
const username = localStorage.getItem("username") || "Student";

// Capitalize first letter
const formattedName = username.charAt(0).toUpperCase() + username.slice(1);

document.getElementById("username").innerText = formattedName;
document.getElementById("usernameSidebar").innerText = formattedName;




function renderDeadlines() {
    const list = document.getElementById("deadlineList");
    let data = JSON.parse(localStorage.getItem("deadlines")) || [];

    list.innerHTML = "";

    if (data.length === 0) {
        list.innerHTML = "<p class='empty'>No deadlines yet</p>";
        return;
    }

    data.slice().reverse().forEach((item, i) => {

    const realIndex = data.length - 1 - i;

    const today = new Date();
    const due = new Date(item.date);
    const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

    const div = document.createElement("div");
    div.className = "deadline-item";

    div.innerHTML = `
        <div>
            <strong>${item.name}</strong><br>
            <small>${item.date}</small>
        </div>

        <div class="right">
            <span>${diff}d</span>
            <button onclick="deleteDeadline(${realIndex})">✕</button>
        </div>
    `;

    list.appendChild(div);
});
}

function deleteDeadline(index) {
    let data = JSON.parse(localStorage.getItem("deadlines")) || [];

    data.splice(index, 1); // remove item

    localStorage.setItem("deadlines", JSON.stringify(data));

    renderDeadlines(); // refresh UI
}


window.onload = function () {

    renderDeadlines();

    let custom = localStorage.getItem("customTime");

    if (custom) {
        time = custom * 60;
        updateDisplay();
        localStorage.removeItem("customTime");
    }

    checkYesterdayEntry();
    updateDashboardStats();
    updateTargetUI();
    updateProductivity();
    checkBadges();
    updateBadgeUI();
    updateFocusHours();
};

function openStudyPopup() {
    document.getElementById("studyPopup").classList.remove("hidden");
}





function checkYesterdayEntry() {
    let today = new Date();
    let yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    let key = yesterday.toISOString().split("T")[0];

    let data = JSON.parse(localStorage.getItem("studyData")) || {};




    // show popup only if no data
   if (!data[key]) {
    openStudyPopup();
}
}



function saveStudy() {
    const subject = document.getElementById("subject").value;
    const hours = document.getElementById("hours").value;
    const target = document.getElementById("todayTarget").value;

    if (!subject || !hours || !target) {
        alert("⚠️ Fill all fields");
        return;
    }

    let yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    let key = yesterday.toISOString().split("T")[0];

    let data = JSON.parse(localStorage.getItem("studyData")) || {};

    data[key] = {
        subject: subject,
        hours: Number(hours),
        target: Number(target)
    };

    localStorage.setItem("studyData", JSON.stringify(data));

    alert("✅ Saved successfully");

    document.getElementById("subject").value = "";
    document.getElementById("hours").value = "";
    document.getElementById("todayTarget").value = "";

    document.getElementById("studyPopup").classList.add("hidden");

    updateTargetUI();
    updateDashboardStats();
    updateProductivity();
    checkBadges();
    updateBadgeUI();
}









function updateFocusHours() {
    let totalSeconds = Number(localStorage.getItem("focusTime")) || 0;

    let hours = Math.floor(totalSeconds / 3600);
    let minutes = Math.floor((totalSeconds % 3600) / 60);

    let display = "";

    if (hours > 0) {
        display += hours + "h ";
    }
    if (minutes > 0) {
        display += minutes + "m";
    }

    if (display === "") display = "0h";

    document.querySelector(".card:nth-child(2) h2").innerText = display;
}

// badge

// ===== BADGE SYSTEM =====


function checkBadges() {
    let badges = getBadges();

    let hours = getYesterdayHours();
    let target = getYesterdayTarget();

    if (hours > 0 && !badges.includes("Beginner")) {
        badges.push("Beginner");
        alert("🎉 New Badge: Beginner");
    }

    if (hours >= 5 && !badges.includes("Focus Master")) {
        badges.push("Focus Master");
        alert("🎉 New Badge: Focus Master");
    }

    if (hours >= target && target > 0 && !badges.includes("Target Achiever")) {
        badges.push("Target Achiever");
        alert("🎉 New Badge: Target Achiever");
    }

    saveBadges(badges);
}



// 






// 🔹 Get yesterday target
function updateDashboardStats() {
    let hours = getYesterdayHours();

    let focusCard = document.querySelector(".card:nth-child(2) h2");

    if (focusCard) {
        focusCard.innerText = hours + "h";
    }
}

// 🔹 Update productivity
function updateProductivity() {
    let hours = getYesterdayHours();
    let target = getYesterdayTarget();

    let percent = target > 0 ? Math.round((hours / target) * 100) : 0;

    if (percent > 100) percent = 100;

    document.querySelector(".card:nth-child(3) h2").innerText = percent + "%";
}



// badge



function getBadges() {
    return JSON.parse(localStorage.getItem("badges")) || [];
}






function updateBadgeUI() {
    let badges = getBadges();

    document.getElementById("badgeCount").innerText =
        badges.length + " Badges";

    let list = document.getElementById("badgeList");
    list.innerHTML = "";

    badges.forEach(b => {
        let span = document.createElement("span");
        span.className = "badge";
        span.innerText = b;
        list.appendChild(span);
    });
}



function updateTargetUI() {

    let today = new Date();
    let yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    let key = yesterday.toISOString().split("T")[0];

    let data = JSON.parse(localStorage.getItem("studyData")) || {};

    let done = data[key]?.hours || 0;
    let target = data[key]?.target || 0;

    document.querySelector(".card:nth-child(1) h2").innerText =
        `${done} / ${target} hrs`;
}


updateTargetUI();
updateFocusHours();



function closePopup() {
    document.getElementById("studyPopup").classList.add("hidden");
}



function showBadgePopup(name) {
    alert("🎉 New Badge: " + name);
}