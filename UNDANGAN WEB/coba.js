/* ================================
   SCROLL ANIMATION
================================ */
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 },
);

sections.forEach((section) => {
  observer.observe(section);
});

/* ================================
   COUNTDOWN
================================ */
const targetDate = new Date("March 30, 2030 15:00:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance < 0) {
    daysEl.innerHTML = "00";
    hoursEl.innerHTML = "00";
    minutesEl.innerHTML = "00";
    secondsEl.innerHTML = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  daysEl.innerHTML = days.toString().padStart(2, "0");
  hoursEl.innerHTML = hours.toString().padStart(2, "0");
  minutesEl.innerHTML = minutes.toString().padStart(2, "0");
  secondsEl.innerHTML = seconds.toString().padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

/* ================================
   FLOATING PEARLS
================================ */
const leftContainer = document.getElementById("pearlsLeft");
const rightContainer = document.getElementById("pearlsRight");

function createPearls(container, side) {
  const total = 14;
  for (let i = 0; i < total; i++) {
    const pearl = document.createElement("div");
    pearl.classList.add("floating-pearl");
    const size = Math.random() * 12 + 6;
    pearl.style.width = size + "px";
    pearl.style.height = size + "px";
    if (side === "left") {
      pearl.style.left = Math.random() * 90 + "px";
    } else {
      pearl.style.right = Math.random() * 90 + "px";
    }
    pearl.style.top = Math.random() * 100 + "vh";
    pearl.style.animationDuration = Math.random() * 8 + 12 + "s";
    pearl.style.animationDelay = Math.random() * 6 + "s";
    container.appendChild(pearl);
  }
}

if (leftContainer) createPearls(leftContainer, "left");
if (rightContainer) createPearls(rightContainer, "right");

/* ================================
   BACKGROUND MUSIC
================================ */
const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");

document.addEventListener(
  "click",
  function () {
    music.muted = false;
    music.play();
  },
  { once: true },
);

btn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    btn.innerHTML = "🔊";
  } else {
    music.pause();
    btn.innerHTML = "🔈";
  }
});

/* ================================
   FORM UCAPAN (terhubung ke Flask)
================================ */
const API_URL = "http://localhost:5000/ucapan";

document.getElementById("formUcapan").addEventListener("submit", async function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const alamat = document.getElementById("alamat").value;
  const pesan = document.getElementById("pesan").value;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nama, alamat, pesan })
  });

  document.getElementById("formUcapan").reset();
  tampilkanUcapan();
});

async function tampilkanUcapan() {
  const response = await fetch(API_URL);
  const data = await response.json();

  const container = document.getElementById("listUcapan");
  container.innerHTML = "";

  data.forEach((u) => {
    const div = document.createElement("div");
    div.classList.add("ucapan-item");
    div.innerHTML = `
      <strong>${u.nama}</strong>
      <span class="alamat-text">${u.alamat}</span>
      <p>${u.pesan}</p>
    `;
    container.appendChild(div);
  });
}

tampilkanUcapan();