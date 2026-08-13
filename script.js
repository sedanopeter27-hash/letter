const envelope = document.getElementById("envelope");
const hint = document.getElementById("hint");
const decision = document.getElementById("decision");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const finalMessage = document.getElementById("finalMessage");

function createBurstEmoji() {
  const emoji = document.createElement("span");
  const dx = (Math.random() - 0.5) * 180;
  const dy = -40 - Math.random() * 160;
  const rot = `${(Math.random() - 0.5) * 260}deg`;

  emoji.className = "burst-emoji";
  emoji.textContent = Math.random() > 0.5 ? "☕" : "😊";
  emoji.style.left = `${Math.random() * 260 + 10}px`;
  emoji.style.top = `${Math.random() * 220 + 30}px`;
  emoji.style.setProperty("--dx", `${dx}px`);
  emoji.style.setProperty("--dy", `${dy}px`);
  emoji.style.setProperty("--rot", rot);
  envelope.appendChild(emoji);

  setTimeout(() => {
    emoji.remove();
  }, 950);
}

function moveNoButton() {
  const maxX = decision.clientWidth - noBtn.offsetWidth;
  const maxY = decision.clientHeight - noBtn.offsetHeight;

  const x = Math.random() * Math.max(maxX, 1);
  const y = Math.random() * Math.max(maxY, 1);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y + 38}px`;
  noBtn.style.transform = "translateY(0) rotate(0deg)";
  noBtn.style.animation = "none";
  void noBtn.offsetWidth;
  noBtn.style.animation = "noShake 0.7s ease-in-out infinite alternate";
}

function handleNoClick(event) {
  event.preventDefault();
  event.stopPropagation();

  const currentLeft = parseFloat(noBtn.style.left || "60%");
  const currentTop = parseFloat(noBtn.style.top || "50%");

  if (!Number.isFinite(currentLeft) || !Number.isFinite(currentTop)) {
    moveNoButton();
    return;
  }

  moveNoButton();
}

function handleYesClick() {
  decision.style.opacity = "0";
  decision.style.pointerEvents = "none";
  finalMessage.classList.add("visible");
  hint.textContent = "Accepted!";
}

function toggleEnvelope() {
  if (envelope.classList.contains("open")) {
    envelope.classList.remove("open");
    hint.textContent = "Click the envelope";
    decision.style.opacity = "0";
    decision.style.pointerEvents = "none";
    finalMessage.classList.remove("visible");
    return;
  }

  envelope.classList.add("open");
  hint.textContent = "You opened it!";
  for (let i = 0; i < 16; i++) {
    setTimeout(createBurstEmoji, i * 45);
  }
  setTimeout(() => {
    decision.style.opacity = "1";
    decision.style.pointerEvents = "auto";
    noBtn.style.left = "60%";
    noBtn.style.top = "50%";
    noBtn.style.transform = "translateY(-50%)";
  }, 250);
}

envelope.addEventListener("click", toggleEnvelope);
envelope.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    toggleEnvelope();
  }
});

noBtn.addEventListener("click", handleNoClick);
noBtn.addEventListener("mouseenter", handleNoClick);
noBtn.addEventListener("pointerenter", handleNoClick);

yesBtn.addEventListener("click", handleYesClick);
