(() => {
  'use strict';

  const NXTIVE_PRODUCTS = [
    { id: 'rooted', name: 'Rooted in the Unknown', cat: 'graphic', price: 849, mrp: 1199, img: '/media/nxtive-p2.jpg' },
    { id: 'cyber', name: 'Cyber Arachnid', cat: 'graphic', price: 849, mrp: 1199, img: '/media/nxtive-p3.jpg' },
    { id: 'harpy', name: 'THE HARPY — White', cat: 'graphic', price: 849, mrp: 1199, img: '/media/nxtive-p4.jpg' },
    { id: 'angelic', name: 'Angelic Rise Burgundy', cat: 'graphic', price: 849, mrp: 1199, img: '/media/nxtive-p5.jpg' },
    { id: 'fear', name: 'Fear Series 02', cat: 'essential', price: 849, mrp: 1199, img: '/media/nxtive-p1.jpg' },
    { id: 'olive', name: 'Essential Olive Crew', cat: 'essential', price: 799, mrp: 1099, img: '/media/nxtive-p6.jpg' },
  ];

  const AQUA_LABELS = ['RO Plants · Latest', 'Compact STP · Latest', 'Drinking Hub · Latest', 'Compact ETP · Latest'];

  // 1) Spacenine Architects — manual, glitch-free Daylight / Night toggle (no auto-cycling)
  const s9Card = document.querySelector('.fl-live--spacenine');
  if (s9Card) {
    s9Card.querySelector('[data-s9-toggle]')?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      s9Card.dataset.mode = s9Card.dataset.mode === 'night' ? 'day' : 'night';
    });
  }

  // 2) NXTIVE — calm interactive product grid (filters, wishlist, + Add, manual toast only)
  const nxCard = document.querySelector('.fl-live--nxtive');
  if (nxCard) {
    let cat = 'all';
    const cart = {};
    const likes = new Set();
    let toastTimer = null;

    function showToast(text) {
      const toast = nxCard.querySelector('[data-nx-toast]');
      if (!toast) return;
      toast.textContent = text;
      toast.classList.add('is-show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('is-show'), 1400);
    }

    function updateBag() {
      const count = Object.values(cart).reduce((a, b) => a + b, 0);
      nxCard.querySelectorAll('[data-nx-bag-count]').forEach((el) => { el.textContent = String(count); });
    }

    function renderGrid() {
      const grid = nxCard.querySelector('[data-nx-grid]');
      if (!grid) return;
      const list = cat === 'all' ? NXTIVE_PRODUCTS : NXTIVE_PRODUCTS.filter((p) => p.cat === cat);
      grid.innerHTML = list.slice(0, 6).map((p) => {
        const liked = likes.has(p.id);
        return `
          <article class="nx-prod" data-nx-prod="${p.id}">
            <div class="nx-prod__img">
              <img src="${p.img}" alt="${p.name}" loading="lazy" decoding="async"/>
              <button type="button" class="nx-heart${liked ? ' is-liked' : ''}" data-nx-like="${p.id}" aria-label="Wishlist ${p.name}">${liked ? '♥' : '♡'}</button>
            </div>
            <div class="nx-prod__title">${p.name}</div>
            <div class="nx-prod__foot">
              <span class="nx-prod__price">₹${p.price}<s>₹${p.mrp}</s></span>
              <button type="button" class="nx-add" data-nx-add="${p.id}">+ Add</button>
            </div>
          </article>`;
      }).join('');
    }

    renderGrid();
    updateBag();

    nxCard.addEventListener('click', (e) => {
      const catBtn = e.target.closest('[data-nx-cat]');
      if (catBtn) {
        e.preventDefault();
        cat = catBtn.dataset.nxCat;
        nxCard.querySelectorAll('[data-nx-cat]').forEach((b) => b.classList.toggle('is-on', b === catBtn));
        renderGrid();
        return;
      }
      const addBtn = e.target.closest('[data-nx-add]');
      if (addBtn) {
        e.preventDefault();
        const id = addBtn.dataset.nxAdd;
        const p = NXTIVE_PRODUCTS.find((x) => x.id === id);
        if (!p) return;
        cart[id] = (cart[id] || 0) + 1;
        updateBag();
        showToast(`Added ${p.name.split('—')[0].trim()} · ₹${p.price}`);
        return;
      }
      const likeBtn = e.target.closest('[data-nx-like]');
      if (likeBtn) {
        e.preventDefault();
        const id = likeBtn.dataset.nxLike;
        if (likes.has(id)) likes.delete(id);
        else likes.add(id);
        renderGrid();
      }
    });
  }

  // 3) AquaSafeRO — calm manual solution switcher (RO / STP / Hub / ETP)
  const aqCard = document.querySelector('.fl-live--aqua');
  if (aqCard) {
    const imgs = aqCard.querySelectorAll('[data-aq-img]');
    const tabs = aqCard.querySelectorAll('[data-aq-tab]');
    const lbl = aqCard.querySelector('[data-aq-status]');
    tabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        const idx = Number(tab.dataset.aqTab);
        imgs.forEach((img, i) => img.classList.toggle('is-on', i === idx));
        tabs.forEach((t, i) => t.classList.toggle('is-on', i === idx));
        if (lbl && AQUA_LABELS[idx]) lbl.textContent = AQUA_LABELS[idx];
      });
    });
  }
})();
