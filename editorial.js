(() => {
  'use strict';

  // Showcase wall pause toggle
  const wall = document.querySelector('[data-wl-sec]');
  const btn = document.querySelector('[data-wl-pause]');
  if (wall && btn) {
    btn.addEventListener('click', () => {
      const paused = wall.classList.toggle('is-paused');
      btn.setAttribute('aria-pressed', String(paused));
      btn.textContent = paused ? '▶ Resume Motion' : '❚❚ Pause Motion';
    });
  }

  // Smooth scroll-reveal animation for #closely section
  const closely = document.getElementById('closely');
  if (closely) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            closely.classList.add('is-in');
            io.unobserve(closely);
          }
        });
      }, { threshold: 0.22 });
      io.observe(closely);
    } else {
      closely.classList.add('is-in');
    }
  }
})();
