document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('bgVideo');
  const btnPetals = document.getElementById('btnPetals');
  const btnShare = document.getElementById('btnShare');

  // Modal Carta + Audio opcional
  const letterModal = document.getElementById('letterModal');
  const btnOpenLetter = document.getElementById('btnOpenLetter');
  const btnCloseLetter = document.getElementById('btnCloseLetter');
  const letterAudio = document.getElementById('letterAudio');
  const btnLetterPlay = document.getElementById('btnLetterPlay');
  const btnLetterPause = document.getElementById('btnLetterPause');

  // Personalización rápida por querystring ?name=...&message=...
  const qs = new URLSearchParams(location.search);
  const name = qs.get('name') || 'Lucesita';
  const message = qs.get('message') || '❤️ Eres con quien quiero estar y mi mayor interés.';
  const personNameEls = document.querySelectorAll('#personName, #personName2');
  personNameEls.forEach(el => el.textContent = name);
  const msgEl = document.getElementById('mainMessage');
  if (msgEl) msgEl.textContent = message;

  // Pétalos + reproducir video con audio
  if (btnPetals) {
    btnPetals.addEventListener('click', async () => {
      spawnPetals(40);
      if (video) {
        try {
          video.muted = false;
          video.volume = 1.0;
          await video.play(); // user gesture -> permite audio
        } catch (err) {
          console.warn('No se pudo reproducir el video inmediatamente:', err);
        }
      }
    });
  }

  // Compartir nativo (móvil)
  if (btnShare && navigator.share) {
    btnShare.addEventListener('click', async (e) => {
      e.preventDefault();
      try {
        await navigator.share({
          title: document.title,
          text: 'Hecho para ti 💛',
          url: window.location.href
        });
      } catch (e) {}
    });
  }

  // Modal carta
  function openLetter() {
    if (!letterModal) return;
    letterModal.setAttribute('aria-hidden', 'false');
    letterModal.classList.add('open');
    if (video) {
      video.pause(); // Pausa el video cuando abres la carta
    }
    if (letterAudio) {
      letterAudio.currentTime = 0;
      letterAudio.play().catch(()=>{});
    }
  }
  function closeLetter() {
    if (!letterModal) return;
    letterModal.setAttribute('aria-hidden', 'true');
    letterModal.classList.remove('open');
    if (letterAudio) {
      letterAudio.pause();
      letterAudio.currentTime = 0;
    }
    if (video) {
      video.play(); // Reanuda el video donde lo dejaste
    }
  }
  if (btnOpenLetter) btnOpenLetter.addEventListener('click', openLetter);
  if (btnCloseLetter) btnCloseLetter.addEventListener('click', closeLetter);
  if (letterModal) {
    letterModal.addEventListener('click', (e) => {
      if (e.target.dataset.close === 'true') closeLetter();
    });
  }
  if (btnLetterPlay && letterAudio) {
    btnLetterPlay.addEventListener('click', () => letterAudio.play().catch(()=>{}));
  }
  if (btnLetterPause && letterAudio) {
    btnLetterPause.addEventListener('click', () => letterAudio.pause());
  }

  // Pétalos animados
  function spawnPetals(n = 20) {
    for (let i = 0; i < n; i++) {
      const el = document.createElement('div');
      el.className = 'petal';
      el.textContent = '🌼';
      el.style.setProperty('--x', Math.random() * 100 + 'vw');
      el.style.setProperty('--dur', (6 + Math.random() * 6) + 's');
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 12000);
    }
  }
});
