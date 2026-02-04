const cards = document.querySelectorAll(".card");
const sendBtn = document.getElementById("sendBtn");

const form = document.getElementById("form");
const cardDisplay = document.getElementById("cardDisplay");

const cardEmoji = document.getElementById("cardEmoji");
const cardMessage = document.getElementById("cardMessage");
const cardTo = document.getElementById("cardTo");
const cardFrom = document.getElementById("cardFrom");

let selectedCard = "💖";

cards.forEach(card => {
  card.addEventListener("click", () => {
    cards.forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    selectedCard = card.textContent;
  });
});

sendBtn.addEventListener("click", () => {
  const message = document.getElementById("message").value;
  const toName = document.getElementById("toName").value || "Someone Special 💕";
  const fromName = document.getElementById("fromName").value || "Anonymous";

  cardEmoji.textContent = selectedCard;
  cardMessage.textContent = message;
  cardTo.textContent = `To: ${toName}`;
  cardFrom.textContent = `From: ${fromName}`;

  form.classList.add("hidden");
  cardDisplay.classList.remove("hidden");

  launchHearts();
});

// SIMPLE HEART CONFETTI
function launchHearts() {
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("div");
    heart.textContent = "💖";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-20px";
    heart.style.fontSize = "20px";
    heart.style.animation = "fall 3s linear";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }
}

const style = document.createElement("style");
style.innerHTML = `
@keyframes fall {
  to {
    transform: translateY(110vh);
    opacity: 0;
  }
}
`;
document.head.appendChild(style);

const saveBtn = document.getElementById("saveBtn");

saveBtn.addEventListener("click", () => {
  const card = document.querySelector(".valentine-card");

  html2canvas(card).then(canvas => {
    const link = document.createElement("a");
    link.download = "valentine.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
});


function resetCard() {
  form.classList.remove("hidden");
  cardDisplay.classList.add("hidden");
  document.getElementById("message").value = "";
  document.getElementById("toName").value = "";
  document.getElementById("fromName").value = "";
  cards.forEach(c => c.classList.remove("active"));
  selectedCard = "💖";
}