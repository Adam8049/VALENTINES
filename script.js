/***********************
 * EDIT THESE 2 LINES
 ***********************/
const VALENTINE_NAME = "Lorana"; // e.g. "Sofia"
const FROM_NAME = "Adam";      // e.g. "Diego"

/***********************
 * DOM
 ***********************/
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");
const subline = document.getElementById("subline");
const hint = document.getElementById("hint");

const celebrate = document.getElementById("celebrate");
const resetBtn = document.getElementById("resetBtn");

const nameTargets = [
  document.getElementById("nameTarget"),
  document.getElementById("nameTarget2"),
].filter(Boolean);

const fromTargets = [
  document.getElementById("fromName1"),
].filter(Boolean);

const typewriterEl = document.getElementById("typewriter");

function applyNames() {
  nameTargets.forEach(el => el.textContent = VALENTINE_NAME);
  fromTargets.forEach(el => el.textContent = FROM_NAME);
}
applyNames();

/***********************
 * Typewriter
 ***********************/
let twTimer = null;
function typewriter(text, speed = 26) {
  if (!typewriterEl) return;
  if (twTimer) clearInterval(twTimer);

  typewriterEl.textContent = "";
  let i = 0;

  twTimer = setInterval(() => {
    typewriterEl.textContent += text[i] || "";
    i++;
    if (i >= text.length) {
      clearInterval(twTimer);
      twTimer = null;
    }
  }, speed);
}

function getFinalMessage() {
  return `Liebi ${VALENTINE_NAME},\n\nDu bisch offiziel mini lieblingsperson und eif top eis.\nIch hoffe du hesch am afang nd zu viel no druckt weg suscht bin ich sad. Ich lieb dich überalles zemrajem und au wenn du nd mit mir a Valentinstag debi si chasch machemers beschte drus und mached euse eigene spezielle day. Ich lieb dich überalles mini wunderschöni wundervolli fründin.\n\n— ${FROM_NAME}`;
}

/***********************
 * NO text loop
 ***********************/
const noTexts = [
  `Are you sure, ${VALENTINE_NAME}? 😶`,
  "Like… 100% sure? 🥺",
  "Wait wait… think again 😭",
  "Ok but that hurts fr 💔",
  "Last chance 👀",
  "Don’t do this to me 😔",
  "I’ll cry. Right now.",
  "Please? Pretty please? 🫶",
  "Ok you win… unless you press YES 😌",
];

let noClicks = 0;

/***********************
 * Confetti canvas
 ***********************/
const confettiCanvas = document.getElementById("confetti");
const ctx = confettiCanvas.getContext("2d");

function setCanvasSize() {
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  confettiCanvas.width = Math.floor(window.innerWidth * dpr);
  confettiCanvas.height = Math.floor(window.innerHeight * dpr);
  confettiCanvas.style.width = "100%";
  confettiCanvas.style.height = "100%";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", setCanvasSize);
setCanvasSize();

/***********************
 * NO behavior
 ***********************/
noBtn.addEventListener("click", () => {
  noClicks++;

  const idx = Math.min(noClicks - 1, noTexts.length - 1);
  // safer: textContent only
  question.textContent = noTexts[idx];

  subline.textContent =
    noClicks < 4
      ? `Just tap YES, ${VALENTINE_NAME}. Easy.`
      : "The NO button is losing confidence…";

  // Shrink NO
  const scale = Math.max(0.35, 1 - noClicks * 0.12);
  noBtn.style.transform = `scale(${scale})`;

  // Dodge
  const maxX = Math.min(220, 60 + noClicks * 20);
  const maxY = Math.min(120, 30 + noClicks * 10);
  const x = (Math.random() * maxX) - maxX / 2;
  const y = (Math.random() * maxY) - maxY / 2;
  noBtn.style.translate = `${x}px ${y}px`;

  // Shake card
  const card = document.getElementById("card");
  card.classList.remove("shake");
  void card.offsetWidth;
  card.classList.add("shake");

  // Boost YES slightly
  yesBtn.style.transform = `scale(${1 + Math.min(0.28, noClicks * 0.06)})`;

  hint.textContent = `I’m not saying YES is the only option… but YES is the only option, ${VALENTINE_NAME}.`;
});

/***********************
 * YES celebration
 ***********************/
yesBtn.addEventListener("click", () => {
  celebrate.classList.add("show");
  celebrate.setAttribute("aria-hidden", "false");

  // start confetti + hearts
  launchConfetti();
  startHeartsBurst();

  // typewriter message
  typewriter(getFinalMessage(), 22);
});

/***********************
 * Reset
 ***********************/
resetBtn.addEventListener("click", () => {
  celebrate.classList.remove("show");
  celebrate.setAttribute("aria-hidden", "true");

  noClicks = 0;

  // restore original question with name
  question.innerHTML = `Will you be my Valentine, <span id="nameTarget">${VALENTINE_NAME}</span>?`;
  // rebind the nameTarget element (because we replaced innerHTML)
  const nameTargetNew = document.getElementById("nameTarget");
  if (nameTargetNew) nameTargetNew.textContent = VALENTINE_NAME;

  subline.textContent = "No pressure… but also yes pressure 😌";
  hint.textContent = "Tip: “No” is a dangerous button.";

  noBtn.style.transform = "scale(1)";
  noBtn.style.translate = "0px 0px";
  yesBtn.style.transform = "scale(1)";

  if (typewriterEl) typewriterEl.textContent = "";
  if (twTimer) clearInterval(twTimer);

  stopParticles();
});

/***********************
 * Particles
 ***********************/
let particles = [];
let animId = null;
let running = false;

function rand(min, max){ return Math.random() * (max - min) + min; }

function addParticle(type) {
  const w = window.innerWidth;

  particles.push({
    type,
    x: rand(0, w),
    y: rand(-40, -10),
    vx: rand(-1.2, 1.2),
    vy: rand(2.5, 5.5),
    rot: rand(0, Math.PI * 2),
    vr: rand(-0.12, 0.12),
    size: rand(8, 14),
    life: rand(140, 220),
  });
}

function launchConfetti(){
  for (let i=0;i<160;i++) addParticle("confetti");
  startAnim();
}

function startHeartsBurst(){
  for (let i=0;i<70;i++) addParticle("heart");
  startAnim();
}

function startAnim(){
  if (running) return;
  running = true;
  tick();
}

function stopParticles(){
  particles = [];
  running = false;
  if (animId) cancelAnimationFrame(animId);
  animId = null;
  ctx.clearRect(0,0, window.innerWidth, window.innerHeight);
}

function tick(){
  animId = requestAnimationFrame(tick);
  ctx.clearRect(0,0, window.innerWidth, window.innerHeight);

  const w = window.innerWidth;
  const h = window.innerHeight;

  if (celebrate.classList.contains("show")) {
    if (Math.random() < 0.25) addParticle("confetti");
    if (Math.random() < 0.12) addParticle("heart");
  }

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.vy += 0.02;
    p.life -= 1;

    if (p.x < -40) p.x = w + 40;
    if (p.x > w + 40) p.x = -40;

    drawParticle(p);
  });

  particles = particles.filter(p => p.life > 0 && p.y < h + 60);

  if (!celebrate.classList.contains("show") && particles.length === 0) {
    stopParticles();
  }
}

function drawParticle(p){
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);

  if (p.type === "confetti") {
    const hue = (p.x * 0.6 + p.y * 0.2) % 360;
    ctx.fillStyle = `hsla(${hue}, 90%, 65%, 0.95)`;
    ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size * 0.65);
  } else {
    const hue = 330 + (p.x % 20);
    ctx.fillStyle = `hsla(${hue}, 95%, 70%, 0.95)`;
    const s = p.size * 0.9;
    ctx.beginPath();
    ctx.moveTo(0, s*0.35);
    ctx.bezierCurveTo(-s*0.6, -s*0.1, -s*0.45, -s*0.65, 0, -s*0.35);
    ctx.bezierCurveTo(s*0.45, -s*0.65, s*0.6, -s*0.1, 0, s*0.35);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}
