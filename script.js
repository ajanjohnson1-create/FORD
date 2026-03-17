const notes = [
  "You make my heart skip a beat ❤️",
  "I'm so in love with you 💕",
  "You’re my favorite person in the world 💕",
  "I love your smile more than anything 😘",
  "You make me feel so happy and loved 🥰",
  "Thank you for being my everything 💖",
  "I fall in love with you more every day 💘",
  "You're the funniest person I know 😂",
  "I adore everything about you ❤️",
  "You are my sweetest dream come true 💝",
  "Being with you feels like home 🏡",
  "You light up my world like no one else 🌟",
  "I love the way you make me laugh 😄",
  "Every day with you is my favorite day 🌸",
  "You are my forever and always 💑",
  "I love every little thing about you 😍",
  "You make my heart so full 💗",
  "Life is better because of you 🌈",
  "I cherish every moment we spend together ⏳",
  "You are my sunshine on rainy days ☀️",
  "I’m grateful for your love every single day 🙏",
  "You make ordinary moments magical ✨",
  "I can’t imagine life without you 💞",
  "You are my sweetest escape 💖",
  "I love you more than words can say 💘"
];



document.querySelectorAll(".pictures-container img").forEach((img) => {
  img.addEventListener("click", () => {
    // Get images array
    const images = img.dataset.images.split(",");
    // Get current index
    let index = parseInt(img.dataset.index);
    // Move to next index
    index = (index + 1) % images.length;
    // Update image src
    img.src = images[index];
    // Save new index
    img.dataset.index = index;
  });
});

function showNote() {
  const noteContainer = document.querySelector(".note-container");
  const noteText = document.getElementById("note-text");

  // Random note
  const randomIndex = Math.floor(Math.random() * notes.length);
  noteText.textContent = notes[randomIndex];

  // Show note with fade-in
  noteContainer.classList.add("visible");

  // Create floating hearts/confetti
  for (let i = 0; i < 10; i++) { // 10 hearts per note
    createFloatingHeart();
  }
}

function createFloatingHeart() {
  const heart = document.createElement("div");
  heart.classList.add("floating-heart");

  // Randomize size
  const size = 10 + Math.random() * 15;
  heart.style.width = size + "px";
  heart.style.height = size + "px";

  // Randomize horizontal position
  heart.style.left = Math.random() * window.innerWidth + "px";

  // Start near bottom
  heart.style.top = window.innerHeight + "px";

  // Random animation duration
  const duration = 2 + Math.random() * 2;
  heart.style.animation = `floatUpNote ${duration}s linear forwards`;

  document.getElementById("floating-container").appendChild(heart);

  // Remove heart after animation ends
  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}function toggleMusic() {
  const audio = document.getElementById("letithappen.mp3");
  if (audio.paused) {
    audio.play().catch(() => {
      console.log("Autoplay prevented by browser; please press Play.");
    });
  } else {
    audio.pause();
  }
}

document.getElementById("share-btn").addEventListener("click", () => {
  const noteText = document.getElementById("note-text").textContent;
  navigator.clipboard.writeText(noteText).then(() => {
    alert("Note copied to clipboard!");
  });
});

document.querySelectorAll(".emoji").forEach((emoji) => {
  emoji.addEventListener("click", () => {
    const noteText = document.getElementById("note-text").textContent;
    alert(`You reacted to "${noteText}" with ${emoji.textContent}`);
  });
});

// Uses html2canvas library to generate image
document.getElementById("generate-card").addEventListener("click", () => {
  const noteContainer = document.querySelector(".note-container");
  html2canvas(noteContainer).then(canvas => {
    // Create download link
    const link = document.createElement("a");
    link.download = "love-note.png";
    link.href = canvas.toDataURL();
    link.click();
  });
});

let score = 0;
let gameInterval;
let gameTimeout;

document.getElementById("start-game").addEventListener("click", () => {
  score = 0;
  document.getElementById("score").textContent = score;
  const container = document.getElementById("game-container");
  container.innerHTML = ""; // clear previous hearts

  // Spawn hearts every 700ms
  gameInterval = setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("game-heart");

    const x = Math.random() * (container.clientWidth - 25);
    const y = Math.random() * (container.clientHeight - 25);

    heart.style.left = x + "px";
    heart.style.top = y + "px";

    container.appendChild(heart);

    heart.addEventListener("click", () => {
      score++;
      document.getElementById("score").textContent = score;
      heart.remove();
    });

    // Heart disappears after 2 seconds
    setTimeout(() => heart.remove(), 2000);

  }, 700);

  // Stop game after 30 seconds
  gameTimeout = setTimeout(() => {
    clearInterval(gameInterval);
    alert(`Time's up! Your final score is ${score} 💖`);
  }, 30000); // 30 seconds
});