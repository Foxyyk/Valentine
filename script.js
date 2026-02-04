const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const noTexts = [
  "No 😢?",
  "Are you sure?",
  "Really? 💔",
  "Please say yes!",
  "Don't break my heart...",
  "Try again?",
  "Still no? 😭",
  "I'll wait...",
  "You can't resist forever!",
  "Last chance!",
];

function showFireworks() {
  const canvas = document.getElementById("fireworks");
  // Remove any previous resize event to avoid stacking
  window.removeEventListener("resize", resizeCanvas);
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  canvas.style.display = "block";
  const ctx = canvas.getContext("2d");
  let particles = [];
  function createHeartFirework() {
    const x = Math.random() * canvas.width * 0.7 + canvas.width * 0.15;
    const y = Math.random() * canvas.height * 0.3 + canvas.height * 0.15;
    const numParticles = 90;
    for (let i = 0; i < numParticles; i++) {
      // Heart parametric equations
      const t = (Math.PI * 2 * i) / numParticles;
      const r = 18;
      const heartX = r * 16 * Math.pow(Math.sin(t), 3);
      const heartY =
        -r *
        (13 * Math.cos(t) -
          5 * Math.cos(2 * t) -
          2 * Math.cos(3 * t) -
          Math.cos(4 * t));
      const speed = Math.random() * 0.7 + 1.2;
      particles.push({
        x,
        y,
        vx: heartX * speed * 0.07,
        vy: heartY * speed * 0.07,
        alpha: 1,
        color: "#ff1744",
      });
    }
  }
  let fireworkCount = 0;
  // Always create at least one firework immediately, and more for a bigger show
  for (let i = 0; i < 3; i++) {
    createHeartFirework();
    fireworkCount++;
  }
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    });
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.alpha -= 0.012;
    });
    particles = particles.filter((p) => p.alpha > 0);
    if (fireworkCount < 12) {
      if (Math.random() < 0.09) {
        createHeartFirework();
        fireworkCount++;
      }
    }
    if (particles.length > 0) {
      requestAnimationFrame(animate);
    } else {
      canvas.style.display = "none";
      window.removeEventListener("resize", resizeCanvas);
    }
  }
  animate();
}

let noClickCount = 0;
noBtn.addEventListener("click", () => {
  noClickCount++;
  noBtn.classList.add("move-down");
  yesBtn.classList.remove("move-up");
  const idx = (noClickCount - 1) % noTexts.length;
  noBtn.textContent = noTexts[idx];
  setTimeout(() => {
    noBtn.classList.remove("move-down");
  }, 400);
});

yesBtn.addEventListener("click", () => {
  yesBtn.classList.add("move-up");
  noBtn.classList.remove("move-down");
  yesBtn.textContent = "Yay! 💘";
  setTimeout(() => {
    document.getElementById("mainContainer").style.display = "none";
    document.getElementById("foreverContainer").style.display = "flex";
    setTimeout(() => {
      showFireworks();
    }, 600);
  }, 900);
});
