// ---------- Helpers ----------
function rand(min, max) {
  return Math.random() * (max - min) + min;
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const holiColors = [
  "#ff2d95", "#ff6b00", "#ffd400", "#00e5ff",
  "#00ff6a", "#7c4dff", "#ff1744", "#18ffff"
];

// ---------- Color Splash ----------
function splash(x, y) {
  const el = document.createElement("div");
  el.className = "splash";
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;

  const c1 = pick(holiColors);
  const c2 = pick(holiColors);
  el.style.background = `radial-gradient(circle at 30% 30%, ${c1}, transparent 60%),
                         radial-gradient(circle at 70% 70%, ${c2}, transparent 60%)`;

  el.style.width = `${rand(180, 320)}px`;
  el.style.height = el.style.width;

  document.body.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

document.addEventListener("click", (e) => {
  splash(e.clientX, e.clientY);
});

// Buttons
document.getElementById("splashBtn").addEventListener("click", () => {
  for (let i = 0; i < 6; i++) {
    splash(rand(0, window.innerWidth), rand(0, window.innerHeight));
  }
});

document.getElementById("clearBtn").addEventListener("click", () => {
  document.querySelectorAll(".splash").forEach((s) => s.remove());
});

// ---------- Auto background glow ----------
let autoOn = true;
let autoTimer = null;

function setAuto(on) {
  autoOn = on;
  const btn = document.getElementById("toggleAutoBtn");
  btn.textContent = `Auto Colors: ${on ? "ON" : "OFF"}`;

  if (autoTimer) clearInterval(autoTimer);
  if (on) {
    autoTimer = setInterval(() => {
      // random soft glows using splashes
      splash(rand(0, window.innerWidth), rand(0, window.innerHeight));
    }, 700);
  }
}
document.getElementById("toggleAutoBtn").addEventListener("click", () => {
  setAuto(!autoOn);
});
setAuto(true);

// ---------- Confetti (simple dots) ----------
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = Math.floor(window.innerWidth * devicePixelRatio);
  canvas.height = Math.floor(window.innerHeight * devicePixelRatio);
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const confetti = Array.from({ length: 140 }, () => ({
  x: rand(0, window.innerWidth),
  y: rand(0, window.innerHeight),
  r: rand(1.5, 4.2),
  vy: rand(0.6, 2.4),
  vx: rand(-0.5, 0.5),
  color: pick(holiColors),
  alpha: rand(0.45, 0.95)
}));

function animate() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (const p of confetti) {
    p.x += p.vx;
    p.y += p.vy;

    if (p.y > window.innerHeight + 10) {
      p.y = -10;
      p.x = rand(0, window.innerWidth);
      p.color = pick(holiColors);
      p.alpha = rand(0.45, 0.95);
      p.r = rand(1.5, 4.2);
      p.vy = rand(0.6, 2.4);
    }

    if (p.x < -10) p.x = window.innerWidth + 10;
    if (p.x > window.innerWidth + 10) p.x = -10;

    ctx.globalAlpha = p.alpha;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}
animate();