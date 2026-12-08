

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
