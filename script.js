// ✨ MÁQUINA DE ESCRIBIR INTRO
const text = "HOLAAAA JIMEEEEE 💕";
const typeEl = document.getElementById("typeText");
const startBtn = document.getElementById("startBtn");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");
const music = document.getElementById("music");

let index = 0;
function typeWriter() {
  if (index < text.length) {
    typeEl.textContent += text.charAt(index);
    index++;
    setTimeout(typeWriter, 120);
  } else {
    startBtn.style.display = "inline-block";
  }
}
typeWriter();

startBtn.addEventListener("click", () => {
  music.volume = 0.4;
  music.play();
  intro.classList.add("hide");
  setTimeout(() => {
    intro.style.display = "none";
    mainContent.classList.remove("hidden");
  }, 800);
});

// ✨ INTERACCIÓN BOTONES
const img = document.getElementById("valentineImg");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const buttons = document.getElementById("buttons");
const title = document.getElementById("mainTitle");

let yesScale = 1;
let noClicks = 0;
const hearts = ["💖","💘","💕","💗","💞"];

// 🌸 Crear corazones flotantes
setInterval(() => createHeart(), 500);

function createHeart(fast = false) {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 16 + Math.random() * 20 + "px";
  heart.style.animationDuration = (fast ? 2 : 4) + Math.random() * 2 + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}

function heartExplosion() {
  for (let i = 0; i < 25; i++) {
    setTimeout(() => createHeart(true), i * 50);
  }
}

// ❌ Botón NO
noBtn.addEventListener("click", () => {
  noClicks++;

  if (noClicks === 1) {
    img.src = "tenor.gif";
    noBtn.textContent = "¿Estás segura? 😢";
  } else if (noClicks === 2) {
    noBtn.textContent = "¿Segura, segurita? 🥺";
  } else if (noClicks === 3) {
    img.src = "tenor 2.gif";
    noBtn.textContent = "¿Es en serio? 😐";
  } else if (noClicks === 4) {
    noBtn.style.display = "none";
    buttons.classList.add("single");
  }

  yesScale += 0.3;
  yesBtn.style.transform = `scale(${yesScale})`;
});

// ✅ Botón SÍ → GIF FINAL SOLO AQUÍ
yesBtn.addEventListener("click", () => {
  heartExplosion();

  // Quitar botones
  buttons.style.display = "none";

  // Cambiar contenido
  title.textContent = "Uy qué fácil 😌, ya sabía 💖";

  // GIF FINAL
  img.src = "tenor9.gif"; // <<--- Aquí pones tu GIF final
});
