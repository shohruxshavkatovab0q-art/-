/* ==================================
   FARUX — 19 YILDAN KEYIN
   FRIENDSHIP GAME
================================== */

/* ==================================
   LOADING
================================== */

window.addEventListener("load", () => {
  setTimeout(() => {
    const loading = document.getElementById("loading");

    loading.style.opacity = "0";

    loading.style.transition = "opacity 0.5s ease";

    setTimeout(() => {
      loading.style.display = "none";
    }, 500);
  }, 1200);
});

/* ==================================
   START
================================== */

function startGame() {
  nextScreen(2);
}

/* ==================================
   SCREEN CHANGE
================================== */

function nextScreen(number) {
  const screens = document.querySelectorAll(".screen");

  screens.forEach((screen) => {
    screen.classList.remove("active");
  });

  const next = document.getElementById("screen" + number);

  if (next) {
    next.classList.add("active");
  }

  /* FINAL SCREEN */

  if (number === 7) {
    createConfetti();
  }
}

/* ==================================
   CORRECT ANSWER
================================== */

function correctAnswer() {
  const message = document.getElementById("answerMessage");

  message.textContent = "😎 TO‘G‘RI! Eng yaxshi xotiralarni faqat biz bilamiz.";

  message.style.color = "#a78bfa";

  setTimeout(() => {
    nextScreen(4);
  }, 1600);
}

/* ==================================
   WRONG ANSWER
================================== */

function wrongAnswer() {
  const message = document.getElementById("answerMessage");

  message.textContent = "😂 Yo‘q, Farux... yana bir o‘yla!";

  message.style.color = "#f87171";
}

/* ==================================
   CONFETTI
================================== */

function createConfetti() {
  const container = document.getElementById("confetti");

  container.innerHTML = "";

  const colors = ["#a855f7", "#22d3ee", "#f472b6", "#facc15", "#4ade80"];

  for (let i = 0; i < 150; i++) {
    const piece = document.createElement("div");

    piece.className = "confetti-piece";

    piece.style.left = Math.random() * 100 + "%";

    piece.style.animationDelay = Math.random() * 2 + "s";

    piece.style.background = colors[Math.floor(Math.random() * colors.length)];

    piece.style.width = Math.random() * 8 + 5 + "px";

    piece.style.height = Math.random() * 12 + 7 + "px";

    container.appendChild(piece);
  }
}

/* ==================================
   RESTART
================================== */

function restartGame() {
  const confetti = document.getElementById("confetti");

  confetti.innerHTML = "";

  nextScreen(1);
}

/* ==================================
   KEYBOARD
================================== */

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const active = document.querySelector(".screen.active");

    if (active && active.id === "screen1") {
      startGame();
    }
  }
});
