// script.js
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const result = document.getElementById('result');
const resultText = document.getElementById('resultText') || document.getElementById('resultText');
const retryBtn = document.getElementById('retryBtn');
const whatsappBtn = document.getElementById('whatsappBtn');
const openLink = document.getElementById('openLink');

let music = null;

function getPublicURL(){
  return location.href;
}

openLink.href = getPublicURL();

function confettiBurst(){
  confetti({ particleCount: 130, spread: 140, origin: { y: 0.6 }});
}

// spawn animated hearts
function spawnHeart(xPercent){
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.innerHTML = '<svg viewBox="0 0 24 24" width="48" height="48" xmlns="http://www.w3.org/2000/svg"><path fill="#ff6f91" d="M12 21s-7.5-4.35-9.5-7.5C-0.5 9.5 3 5 6.5 6.5 8.5 7.4 9.5 9.5 12 11.5c2.5-2 3.5-4.1 5.5-5 3.5-1.5 7 3 3.5 7.5C19.5 16.65 12 21 12 21z"/></svg>';
  document.body.appendChild(heart);

  const startX = (xPercent !== undefined) ? xPercent + '%' : (Math.random()*80 + 10) + '%';
  heart.style.left = startX;
  heart.style.top = '80%';
  heart.style.opacity = 0.95;
  heart.style.width = (24 + Math.random()*30) + 'px';

  const duration = 2200 + Math.random()*1200;
  const rot = (Math.random()*80 - 40) + 'deg';

  heart.animate([
    { transform: `translate(-50%,0) scale(1) rotate(0deg)`, opacity:1 },
    { transform: `translate(-50%,-420px) scale(1.1) rotate(${rot})`, opacity:0.02 }
  ], {
    duration: duration,
    easing: 'cubic-bezier(.1,.8,.2,1)',
    iterations: 1,
    fill: 'forwards'
  });

  setTimeout(()=> heart.remove(), duration + 50);
}

function startMusic(){
  if(!music){
    music = new Audio('song.mp3'); // optional: you can add song.mp3 into the folder
    music.loop = true;
    music.volume = 0.75;
  }
  music.play().catch(()=>{/* autoplay blocked */});
}

function showResult(message){
  confettiBurst();
  for(let i=0;i<14;i++){
    setTimeout(()=> spawnHeart(), i*100);
  }
  document.getElementById('resultText').textContent = message;
  result.classList.remove('hidden');
  openLink.href = getPublicURL();
}

yesBtn.addEventListener('click', () => {
  startMusic();
  showResult('¡Sabía que dirías que sí! 💘');
});

// No button dodges the cursor
noBtn.addEventListener('mouseover', (e) => {
  // move the button to a random position within its container
  const btn = e.target;
  const parent = btn.parentElement;
  const parentRect = parent.getBoundingClientRect();
  const randLeft = Math.random() * (parentRect.width - btn.offsetWidth);
  btn.style.transform = `translateX(${randLeft - btn.offsetLeft}px)`;
  btn.style.transition = 'transform 200ms ease';
});

noBtn.addEventListener('click', () => {
  // if she manages to click "No", show playful message then show result anyway
  showResult('Oh... ¿en serio? Aún así, te quiero 💖');
});

retryBtn && retryBtn.addEventListener('click', () => {
  result.classList.add('hidden');
  if(music){ music.pause(); music.currentTime = 0; }
});

// WhatsApp share
whatsappBtn && whatsappBtn.addEventListener('click', () => {
  const text = encodeURIComponent('Ella dijo que sí 💘 — Mira esto: ' + getPublicURL());
  const wa = `https://wa.me/?text=${text}`;
  window.open(wa,'_blank');
});

window.addEventListener('load', () => {
  openLink.href = getPublicURL();
});
