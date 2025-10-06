// Confetti effect
for (let i = 0; i < 80; i++) {
  const confetti = document.createElement('div');
  confetti.classList.add('confetti');
  confetti.style.left = Math.random() * 100 + 'vw';
  confetti.style.backgroundColor = ['#ff69b4', '#ffd700', '#fff', '#ffb6c1'][Math.floor(Math.random() * 4)];
  confetti.style.animationDuration = (3 + Math.random() * 3) + 's';
  confetti.style.width = confetti.style.height = (5 + Math.random() * 5) + 'px';
  confetti.style.animationDelay = Math.random() * 5 + 's';
  document.body.appendChild(confetti);
}

// Typing effect for title
const text = "Happy Birthday My Love 💖";
const textElem = document.getElementById('birthdayText');
let index = 0;

function typeWriter() {
  if (index < text.length) {
    textElem.textContent += text.charAt(index);
    index++;
    setTimeout(typeWriter, 150);
  } else {
    textElem.style.animation = "fadeIn 2s forwards";
    showWish();
  }
}

const wish = `My dearest love, on this special day, I want to remind you how deeply you are loved. 
You fill my life with laughter, light, and endless joy. 
Every moment with you is a treasure I hold close to my heart. 
You deserve the most beautiful day — filled with happiness, love, and sweet memories. 💕 
Happy Birthday, my everything. I love you more with every heartbeat. 🎂💞`;

function showWish() {
  const wishElem = document.getElementById('wishText');
  wishElem.textContent = wish;
  wishElem.style.animation = "fadeIn 2s forwards";
}

setTimeout(typeWriter, 1500);
