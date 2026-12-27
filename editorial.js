(() => {
  'use strict';

  const wall = document.querySelector('[data-wl-sec]');
  const btn = document.querySelector('[data-wl-pause]');
  if (wall && btn) {
    btn.addEventListener('click', () => {
      const paused = wall.classList.toggle('is-paused');
      btn.setAttribute('aria-pressed', String(paused));
      btn.textContent = paused ? '▶ Resume Motion' : '❚❚ Pause Motion';
    });
  }
})();
