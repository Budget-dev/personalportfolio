(() => {
  'use strict';

  // -------------------------------------------------------------------------
  // 1) Work Niche Filter Pills (#fl-grid)
  // -------------------------------------------------------------------------
  const filterBar = document.querySelector('[data-fl-filters]');
  const flGrid = document.getElementById('fl-grid');
  const flFold = document.querySelector('.fl-fold[data-fl]');
  const flMoreBtn = document.querySelector('[data-fl-more]');
  const flCountEl = document.querySelector('[data-fl-count]');

  if (filterBar && flGrid) {
    const cards = [...flGrid.querySelectorAll(':scope > .fl-live, :scope > .fl-work')];

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      const cat = btn.dataset.filter;

      filterBar.querySelectorAll('[data-filter]').forEach((b) => {
        b.classList.toggle('is-on', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });

      // Automatically unfold when filtering so all matching sites are visible & clickable
      if (flFold && flFold.classList.contains('is-folded')) {
        flFold.classList.remove('is-folded');
        if (flMoreBtn) flMoreBtn.setAttribute('aria-expanded', 'true');
        cards.forEach((c) => { c.inert = false; });
      }

      let shown = 0;
      cards.forEach((card) => {
        const match = cat === 'all' || card.dataset.cat === cat;
        card.classList.toggle('is-filtered-out', !match);
        if (match) shown += 1;
      });

      if (flCountEl) {
        flCountEl.textContent = cat === 'all'
          ? `Showing all ${shown} live builds`
          : `Showing ${shown} of ${cards.length} in ${btn.dataset.label || cat}`;
      }
      if (flMoreBtn) {
        flMoreBtn.style.display = cat === 'all' ? '' : 'none';
      }
    });
  }

  // -------------------------------------------------------------------------
  // 2) Quick Project Estimate Calculator (#estimator) -> WhatsApp Pre-fill
  // -------------------------------------------------------------------------
  const est = document.querySelector('[data-estimator]');
  if (est) {
    const TYPES = {
      launch: { label: 'Launch Website', min: 15000, max: 25000, days: '7–10 days' },
      d2c: { label: 'D2C / E-commerce Store', min: 25000, max: 45000, days: '2–3 weeks' },
      webapp: { label: 'Custom Web App / Portal', min: 50000, max: 120000, days: '3–6 weeks' },
      growth: { label: 'Brand + Growth Platform', min: 120000, max: 185000, days: '4–8 weeks' },
    };
    const SCOPES = {
      compact: { label: '1–5 pages', addMin: 0, addMax: 0, addDays: 0 },
      standard: { label: '6–12 pages / catalog', addMin: 6000, addMax: 12000, addDays: 4 },
      full: { label: 'Multi-module / custom', addMin: 18000, addMax: 35000, addDays: 10 },
    };
    const ADDONS = {
      payments: { label: 'Razorpay / UPI Payments', addMin: 5000, addMax: 9000 },
      whatsapp: { label: 'WhatsApp Lead CRM', addMin: 3000, addMax: 6000 },
      seo: { label: 'SEO & Core Web Vitals', addMin: 4000, addMax: 8000 },
      motion: { label: 'Interactive Motion / 3D', addMin: 8000, addMax: 16000 },
    };

    const st = {
      type: 'd2c',
      scope: 'compact',
      addons: new Set(['whatsapp']),
    };

    const priceEl = est.querySelector('[data-est-price]');
    const timeEl = est.querySelector('[data-est-time]');
    const detailEl = est.querySelector('[data-est-detail]');
    const waEl = est.querySelector('[data-est-wa]');

    const fmtINR = (n) => {
      if (n >= 100000) return `₹${(n / 100000).toFixed(n % 100000 === 0 ? 0 : 1)}L`;
      return `₹${Math.round(n / 1000)}K`;
    };

    function updateEst() {
      const t = TYPES[st.type];
      const s = SCOPES[st.scope];
      let min = t.min + s.addMin;
      let max = t.max + s.addMax;
      const addonNames = [];
      st.addons.forEach((k) => {
        if (ADDONS[k]) {
          min += ADDONS[k].addMin;
          max += ADDONS[k].addMax;
          addonNames.push(ADDONS[k].label);
        }
      });

      const rangeText = `${fmtINR(min)} – ${fmtINR(max)}`;
      if (priceEl) priceEl.textContent = rangeText;
      if (timeEl) timeEl.textContent = `Est. delivery: ${t.days}${s.addDays ? ` (+${s.addDays}d scope)` : ''}`;
      const extras = addonNames.length ? addonNames.join(', ') : 'Core responsive build';
      if (detailEl) detailEl.textContent = `${t.label} · ${s.label} · ${extras}`;

      const msg = [
        `Hi Venkatesh, I tried the estimator on your portfolio:`,
        `• Type: ${t.label}`,
        `• Scope: ${s.label}`,
        `• Add-ons: ${extras}`,
        `• Est. Budget: ${rangeText} (${t.days})`,
        `Let's discuss next steps!`,
      ].join('\n');
      if (waEl) waEl.href = `https://wa.me/918466006486?text=${encodeURIComponent(msg)}`;
    }

    est.addEventListener('click', (e) => {
      const typeBtn = e.target.closest('[data-est-type]');
      if (typeBtn) {
        st.type = typeBtn.dataset.estType;
        est.querySelectorAll('[data-est-type]').forEach((b) => b.classList.toggle('is-on', b === typeBtn));
        updateEst();
        return;
      }
      const scopeBtn = e.target.closest('[data-est-scope]');
      if (scopeBtn) {
        st.scope = scopeBtn.dataset.estScope;
        est.querySelectorAll('[data-est-scope]').forEach((b) => b.classList.toggle('is-on', b === scopeBtn));
        updateEst();
        return;
      }
      const addBtn = e.target.closest('[data-est-addon]');
      if (addBtn) {
        const k = addBtn.dataset.estAddon;
        if (st.addons.has(k)) st.addons.delete(k);
        else st.addons.add(k);
        addBtn.classList.toggle('is-on', st.addons.has(k));
        updateEst();
      }
    });

    updateEst();
  }
})();
