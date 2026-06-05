function openEnvelope() {
    document.getElementById("envelope-screen").classList.add("hidden");
    document.getElementById("password-screen").classList.remove("hidden");
}

// 💖 password
const secretPassword = "21/02-04-06";

function checkPassword() {
    let input = document.getElementById("passwordInput").value;

    if (input === secretPassword) {
        document.getElementById("password-screen").classList.add("hidden");
        document.getElementById("main-content").classList.remove("hidden");
    } else {
        alert("Wrong password 💔");
    }
}

/* 💖 show sections */
function showSection(id) {
    document.querySelectorAll(".section").forEach(sec => {
        sec.classList.add("hidden");
    });

    document.getElementById(id).classList.remove("hidden");
}

/* 💖 final message */
function showFinal() {
    document.querySelectorAll(".section").forEach(sec => {
        sec.classList.add("hidden");
    });

    document.getElementById("final-message").classList.remove("hidden");
}

/* 💌 reasons */
function showReason(card) {
    let text = card.querySelector(".reason-text");

    if (text.classList.contains("hidden")) {
        text.classList.remove("hidden");
        card.innerHTML = "💖 " + text.innerText;
    }
}

/* ❤️ floating hearts */
setInterval(() => {
    let heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "absolute";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = "20px";
    heart.style.animation = "floatUp 4s linear";
    heart.style.pointerEvents = "none";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
}, 300);