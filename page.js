
function showSurprise() {
  document.getElementById('surprise').classList.remove('hidden');
  confettiEffect();
  
}

function confettiEffect() {
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement("div");
    confetti.innerText = "💖";
    confetti.classList.add("confetti");
    document.body.appendChild(confetti);

    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.animationDuration = (2 + Math.random() * 3) + "s";

    setTimeout(() => confetti.remove(), 4000);
  }
}

function openLetter() {
  document.querySelector(".flap").style.transform = "rotateX(180deg)";
  document.querySelector(".letter").style.bottom = "0";
}


