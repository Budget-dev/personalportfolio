(() => {
  'use strict';

  // Calm scroll-reveal animation for #closely section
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
      }, { threshold: 0.18 });
      io.observe(closely);
    } else {
      closely.classList.add('is-in');
    }
  }
})();
