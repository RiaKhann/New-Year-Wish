function showScreen(number) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const next = document.getElementById("screen" + number);

  if (next) {
    next.classList.add("active");
    window.scrollTo(0, 0);
  }
}

function nextScreen(number) {
  showScreen(number);
}

function chooseStar(number) {
  const messages = [
    "Inam, tumhari zindagi khushiyon se roshan rahe. ✨",
    "May this year bring you peace and success. 🌙",
    "You deserve beautiful things in life. ❤️"
  ];

  const element = document.getElementById("starMessage");
  if (element) element.textContent = messages[number] || messages[0];
}

function selectWish(wish) {
  const element = document.getElementById("wishMessage");
  if (element) {
    element.textContent = "May Allah make your wish come true! 🤍";
  }
}

function openGift(number) {
  const gifts = [
    "A year full of happiness! ❤️",
    "Endless success and peace! 🌸",
"You are appreciated, Inam! 💌"
  ];

  const element = document.getElementById("giftMessage");
  if (element) element.textContent = gifts[number] || gifts[0];
}

function celebrate() {
  const emojis = ["✨", "🎆", "🌟", "💛"];

  for (let i = 0; i < 35; i++) {
    const spark = document.createElement("span");
    spark.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    spark.style.position = "fixed";
    spark.style.left = Math.random() * 95 + "vw";
    spark.style.top = Math.random() * 90 + "vh";
    spark.style.zIndex = "9999";

    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 2500);
  }
}