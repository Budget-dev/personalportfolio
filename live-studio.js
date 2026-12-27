(() => {
  'use strict';

  const NXTIVE_PRODUCTS = [
    { id: 'rooted', name: 'Rooted in the Unknown', cat: 'graphic', price: 849, mrp: 1199, img: '/media/nxtive-p2.jpg', tag: 'New' },
    { id: 'cyber', name: 'Cyber Arachnid', cat: 'graphic', price: 849, mrp: 1199, img: '/media/nxtive-p3.jpg', tag: 'Drop 01' },
    { id: 'harpy', name: 'THE HARPY — White', cat: 'graphic', price: 849, mrp: 1199, img: '/media/nxtive-p4.jpg', tag: 'Hot' },
    { id: 'angelic', name: 'Angelic Rise Burgundy', cat: 'graphic', price: 849, mrp: 1199, img: '/media/nxtive-p5.jpg', tag: 'New' },
    { id: 'fear', name: 'Fear Series 02', cat: 'essential', price: 849, mrp: 1199, img: '/media/nxtive-p1.jpg', tag: '450 GSM' },
    { id: 'olive', name: 'Essential Olive Crew', cat: 'essential', price: 799, mrp: 1099, img: '/media/nxtive-p6.jpg', tag: '300 GSM' },
  ];

  const AQUA_VIEWS = [
    { id: 'ro', label: 'RO Plants', title: 'Industrial RO Systems', desc: '250 LPH to 100,000 LPH multi-stage reverse osmosis engineered for hospitals and factories.', img: '/media/aqua-desktop-opt.jpg' },
    { id: 'stp', label: 'Compact STP', title: 'Compact Sewage Plants', desc: 'Modular MBBR/SBR plants for high-rise complexes delivering 100% water recovery.', img: '/media/aqua-stp.jpg' },
    { id: 'drink', label: 'Drinking Hub', title: 'Drinking Water Hub', desc: 'ISO 9001:2015 molecular-level purification units built in Visakhapatnam since 2006.', img: '/media/aqua-ro.jpg' },
    { id: 'etp', label: 'Compact ETP', title: 'Effluent Treatment Systems', desc: 'Industrial wastewater treatment ensuring complete pollution-board compliance.', img: '/media/aqua-etp.jpg' },
  ];

  const SITES = [
    { id: 'spacenine', name: 'Spacenine Architects', url: 'https://www.spaceninearchitects.com/', niche: 'Architecture & Interiors', desc: 'Original Spacenine Architects showcase with live Daylight / Night lighting toggle auto-switching every 2 seconds.', img: '/media/spacenine-day-opt.jpg', problem: 'Static architecture galleries fail to convey how spaces feel from daylight to evening.', result: 'Interactive lighting toggle + streamlined consultation flow.', stack: ['Next.js', 'Motion UI', 'Day/Night Shader', 'SEO'] },
    { id: 'nxtive', name: 'NXTIVE', url: 'https://nxtive.in/', niche: 'Streetwear D2C', desc: 'Interactive product storefront with live category filtering, wishlist toggles, add-to-bag actions, and cart subtotal.', img: '/media/work-2.jpg', problem: 'Slow mobile drop checkouts hurt streetwear conversion on Instagram traffic.', result: 'Fast filterable catalog with instant add-to-bag & live subtotal.', stack: ['Next.js', 'Tailwind', 'D2C Cart', 'UPI'] },
    { id: 'aquasafero', name: 'AquaSafeRO', url: 'https://www.aquasafero.com/', niche: 'Water Tech (Latest)', desc: 'Latest responsive build featuring Desktop + Mobile layouts and RO, STP, and ETP industrial plant showcases.', img: '/media/aqua-desktop-opt.jpg', problem: 'Industrial buyers struggled to compare RO, STP & ETP specs on mobile.', result: 'Mobile-first solution switcher + direct WhatsApp quote funnel.', stack: ['React', 'Responsive UI', 'WhatsApp CTA', 'ISO Trust'] },
    { id: 'sriudharchi', name: 'Sri Udharchi', url: 'https://www.sriudharchienterprises.com/', niche: 'Industrial Safety', desc: 'BIS & NBC-certified fire safety equipment portal with structured catalog and BOQ quote routing.', img: '/media/work-3.jpg', problem: 'Enterprise safety buyers needed clear compliance specs and bulk quoting.', result: 'Structured BIS catalog with one-tap formal quote routing.', stack: ['Next.js', 'B2B Catalog', 'GST Billing', 'BOQ Form'] },
    { id: 'budgetdev', name: 'BudgetDev', url: 'https://www.budgetdev.in/', niche: 'Digital Studio', desc: 'Flagship agency site built by Venkatesh Choppa with Next.js 15, INR pricing, and Meta Ads launch workflows.', img: '/media/work-4.jpg', problem: 'Small Indian founders wanted transparent INR web pricing and fast delivery.', result: 'Clear packages, portfolio showcase, and WhatsApp lead capture.', stack: ['Next.js 15', 'TypeScript', 'Meta Ads', 'Tailwind'] },
    { id: 'goprayan', name: 'GoPrayan', url: 'https://goprayan.com/', niche: 'Mobility Web App', desc: 'Outstation, local, and airport cab booking platform with transparent upfront fares and AC fleet selection.', img: '/media/work-5.jpg', problem: 'Riders dropped off when cab fare pricing felt unclear.', result: 'Upfront fare breakdown with quick AC fleet booking flow.', stack: ['React', 'Booking UX', 'Fare Logic', 'Mobile First'] },
    { id: 'ncfe', name: 'NCFE Schools', url: 'https://ncfeschools.com/', niche: 'Education', desc: 'Multi-campus CBSE school portal across Bengaluru and Ballari ranked #49 nationally by Cfore.', img: '/media/work-6.jpg', problem: 'Parents needed quick campus info and admissions access on phones.', result: 'Clean multi-campus portal with streamlined admissions journey.', stack: ['Next.js', 'Multi-Campus', 'CMS', 'SEO'] },
    { id: 'garage', name: 'The Garage Doctors', url: 'https://www.thegaragedoctors.in/', niche: 'Automotive Care', desc: 'Detailing and vehicle restoration platform across Hyderabad and Vizag with hub booking.', img: '/media/work-7.jpg', problem: 'Needed a bold visual showcase matching premium detailing work.', result: 'Dark-meets-sport service showcase with multi-city booking.', stack: ['React', 'Service Flow', 'Local SEO', 'WhatsApp'] },
    { id: 'giftart', name: 'Gift Art Studio', url: 'https://giftartstudio.com/', niche: 'D2C Storefront', desc: 'Personalized gifting storefront for kids gear, drinkware, and corporate hampers across India.', img: '/media/work-8.jpg', problem: 'Hard to browse personalized kids and corporate gifts quickly.', result: 'Playful category storefront built for fast mobile gifting.', stack: ['E-commerce', 'Personalization', 'Payments', 'UI/UX'] },
    { id: 'finance', name: 'The Finance School', url: 'https://inancechool.vercel.app/', niche: 'Fintech EdTech', desc: 'Financial markets and NISM certification platform serving 1,200+ Indian learners.', img: '/media/work-9.jpg', problem: 'Students needed clear curriculum paths and trust proof.', result: 'Conversion-focused EdTech funnel serving 1,200+ learners.', stack: ['Next.js', 'EdTech Funnel', 'Vercel', 'Analytics'] },
    { id: 'harrsha', name: 'Harrsha Global', url: 'https://www.harrshaglobal.com/', niche: 'Enterprise', desc: 'Corporate portal for mining, sponge iron, granite exports, and industrial infrastructure.', img: '/media/work-10.jpg', problem: 'Multi-sector industrial group lacked a unified global web presence.', result: 'Executive corporate portal showcasing export capabilities.', stack: ['Corporate UI', 'Export SEO', 'Fast Static', 'B2B'] },
    { id: 'advaitha', name: 'Advaitha', url: 'https://www.advaitha.store/', niche: 'Sacred Gifting D2C', desc: 'Warm editorial storefront for brass idols, silver pooja ware, and festive hampers.', img: '/media/work-11.jpg', problem: 'Festive gifting products needed warm storytelling and trust.', result: 'Editorial D2C storefront tailored for high-intent festive buyers.', stack: ['D2C Store', 'Editorial UI', 'Catalog', 'Checkout'] },
    { id: 'devamoola', name: 'Devamoola', url: 'https://www.devamoola.com/', niche: 'Artisanal D2C', desc: '925 hallmark silver and Panchaloha rakhi storefront crafted for festive gifting.', img: '/media/work-12.jpg', problem: 'Needed to communicate 925 silver authenticity clearly online.', result: 'Craft-forward luxury gifting store ready for seasonal peaks.', stack: ['D2C Store', 'Brand UI', 'Fast Load', 'Mobile UX'] },
    { id: 'setexim', name: 'SETEXIM', url: 'https://www.setexim.in/', niche: 'Export Trade', desc: 'B2B commodity trading portal linking Indian agro and granite supply globally.', img: '/media/work-13.jpg', problem: 'International buyers needed verified trade details fast.', result: 'Crisp global export portal with direct inquiry routing.', stack: ['B2B Web', 'Global SEO', 'Inquiry Flow', 'Responsive'] },
    { id: 'errol', name: 'Errol Aditya', url: 'https://www.erroladitya.com/', niche: 'Film Portfolio', desc: 'Commercial director duo reel featuring AmazonPay, Prime Video, and celebrity campaigns.', img: '/media/work-14.jpg', problem: 'High-res commercial reels needed to load cleanly without lag.', result: 'Editorial director reel built around big brand campaigns.', stack: ['Portfolio UI', 'Media Grid', 'Motion', 'Responsive'] },
  ];

  // Shared live state across featured cards & interactive studio modal
  const state = {
    s9Mode: 'day',
    s9Auto: true,
    nxCat: 'all',
    nxCart: {},
    nxLikes: new Set(),
    nxFocusIdx: 0,
    aqViewIdx: 0,
    studioSite: 'spacenine',
    studioViewport: 'desktop',
    logs: [],
  };

  function logAction(msg) {
    const t = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    state.logs.unshift({ t, msg });
    if (state.logs.length > 18) state.logs.pop();
    renderLog();
  }

  function bagCount() {
    return Object.values(state.nxCart).reduce((a, b) => a + b, 0);
  }

  function bagSubtotal() {
    return Object.entries(state.nxCart).reduce((sum, [id, qty]) => {
      const p = NXTIVE_PRODUCTS.find((x) => x.id === id);
      return sum + (p ? p.price * qty : 0);
    }, 0);
  }

  // -------------------------------------------------------------------------
  // 1) Spacenine Architects Live Day / Night Auto-Toggle (every 2 seconds)
  // -------------------------------------------------------------------------
  const s9Card = document.querySelector('.fl-live--spacenine');
  function applyS9Mode(mode, source = 'auto') {
    state.s9Mode = mode;
    if (s9Card) {
      s9Card.dataset.mode = mode;
      const lbl = s9Card.querySelector('[data-s9-label]');
      if (lbl) lbl.textContent = mode === 'day' ? 'Daylight · Live 2s' : 'Night · Live 2s';
    }
    const dlgS9 = document.querySelector('#live-studio-dialog [data-st-s9]');
    if (dlgS9) {
      dlgS9.dataset.mode = mode;
      const dayImg = dlgS9.querySelector('.st-s9-day');
      const nightImg = dlgS9.querySelector('.st-s9-night');
      const status = dlgS9.querySelector('[data-st-s9-status]');
      if (dayImg && nightImg) {
        dayImg.style.opacity = mode === 'day' ? '1' : '0';
        nightImg.style.opacity = mode === 'night' ? '1' : '0';
      }
      if (status) status.textContent = mode === 'day' ? '☀ Daylight Active' : '☾ Night Ambient Active';
    }
    if (source === 'manual') {
      logAction(`Spacenine → switched to ${mode === 'day' ? 'Daylight' : 'Night'} mode`);
    }
  }

  if (s9Card) {
    s9Card.querySelector('[data-s9-toggle]')?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      applyS9Mode(state.s9Mode === 'day' ? 'night' : 'day', 'manual');
    });

    setInterval(() => {
      if (!state.s9Auto || document.hidden) return;
      applyS9Mode(state.s9Mode === 'day' ? 'night' : 'day', 'auto');
    }, 2000);
  }

  // -------------------------------------------------------------------------
  // 2) NXTIVE Live Product Store Card + Automated UI Actions
  // -------------------------------------------------------------------------
  const nxCard = document.querySelector('.fl-live--nxtive');
  let nxToastTimer = null;

  function showNxToast(text) {
    if (!nxCard) return;
    const toast = nxCard.querySelector('[data-nx-toast]');
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('is-show');
    clearTimeout(nxToastTimer);
    nxToastTimer = setTimeout(() => toast.classList.remove('is-show'), 1450);
  }

  function updateNxBagUI(bump = false) {
    const count = bagCount();
    document.querySelectorAll('[data-nx-bag-count]').forEach((el) => {
      el.textContent = String(count);
    });
    if (bump && nxCard) {
      const bag = nxCard.querySelector('.nx-bag');
      if (bag) {
        bag.classList.remove('is-bump');
        void bag.offsetWidth;
        bag.classList.add('is-bump');
        setTimeout(() => bag.classList.remove('is-bump'), 280);
      }
    }
    const sub = document.querySelector('[data-st-nx-subtotal]');
    if (sub) sub.textContent = `₹${bagSubtotal().toLocaleString('en-IN')}`;
  }

  function addToNxCart(id, manual = false) {
    const p = NXTIVE_PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    state.nxCart[id] = (state.nxCart[id] || 0) + 1;
    // Cap auto cart demo at 9 so badge stays tidy
    if (!manual && bagCount() > 9) {
      state.nxCart = { [id]: 1 };
    }
    updateNxBagUI(true);
    showNxToast(`Added ${p.name.split('—')[0].trim()} • ₹${p.price}`);
    if (manual) {
      logAction(`NXTIVE → added "${p.name}" (₹${p.price}) to bag`);
      if (state.studioSite === 'nxtive' && dlg?.open) renderStudioBody();
    }
  }

  function renderNxCardGrid() {
    if (!nxCard) return;
    const grid = nxCard.querySelector('[data-nx-grid]');
    if (!grid) return;
    const list = state.nxCat === 'all'
      ? NXTIVE_PRODUCTS
      : NXTIVE_PRODUCTS.filter((p) => p.cat === state.nxCat);

    grid.innerHTML = list.slice(0, 6).map((p, idx) => {
      const liked = state.nxLikes.has(p.id);
      const act = idx === (state.nxFocusIdx % list.slice(0, 6).length);
      return `
        <article class="nx-prod${act ? ' is-active' : ''}" data-nx-prod="${p.id}">
          <div class="nx-prod__img">
            <img src="${p.img}" alt="${p.name}" loading="lazy"/>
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

  if (nxCard) {
    renderNxCardGrid();
    updateNxBagUI(false);

    nxCard.addEventListener('click', (e) => {
      const catBtn = e.target.closest('[data-nx-cat]');
      if (catBtn) {
        e.preventDefault();
        state.nxCat = catBtn.dataset.nxCat;
        state.nxFocusIdx = 0;
        nxCard.querySelectorAll('[data-nx-cat]').forEach((b) => b.classList.toggle('is-on', b === catBtn));
        renderNxCardGrid();
        logAction(`NXTIVE → filtered products: ${catBtn.textContent}`);
        return;
      }
      const addBtn = e.target.closest('[data-nx-add]');
      if (addBtn) {
        e.preventDefault();
        addToNxCart(addBtn.dataset.nxAdd, true);
        return;
      }
      const likeBtn = e.target.closest('[data-nx-like]');
      if (likeBtn) {
        e.preventDefault();
        const id = likeBtn.dataset.nxLike;
        if (state.nxLikes.has(id)) state.nxLikes.delete(id);
        else state.nxLikes.add(id);
        renderNxCardGrid();
        logAction(`NXTIVE → ${state.nxLikes.has(id) ? 'wishlisted' : 'removed'} product`);
      }
    });

    // Automated live showcase action loop inside NXTIVE card
    let nxHover = false;
    nxCard.addEventListener('pointerenter', () => { nxHover = true; });
    nxCard.addEventListener('pointerleave', () => { nxHover = false; });

    setInterval(() => {
      if (document.hidden || nxHover) return;
      const cards = nxCard.querySelectorAll('.nx-prod');
      if (!cards.length) return;
      state.nxFocusIdx = (state.nxFocusIdx + 1) % cards.length;
      cards.forEach((c, i) => c.classList.toggle('is-active', i === state.nxFocusIdx));
      const activeCard = cards[state.nxFocusIdx];
      const addBtn = activeCard?.querySelector('.nx-add');
      if (addBtn) {
        addBtn.classList.add('is-firing');
        setTimeout(() => {
          addBtn.classList.remove('is-firing');
          addToNxCart(addBtn.dataset.nxAdd, false);
        }, 280);
      }
    }, 2400);
  }

  // -------------------------------------------------------------------------
  // 3) AquaSafeRO Live Desktop + Mobile & Solution Switcher Card
  // -------------------------------------------------------------------------
  const aqCard = document.querySelector('.fl-live--aqua');
  function applyAqView(idx, manual = false) {
    state.aqViewIdx = idx % AQUA_VIEWS.length;
    if (aqCard) {
      const imgs = aqCard.querySelectorAll('[data-aq-img]');
      const tabs = aqCard.querySelectorAll('[data-aq-tab]');
      imgs.forEach((img, i) => img.classList.toggle('is-on', i === state.aqViewIdx));
      tabs.forEach((tab, i) => tab.classList.toggle('is-on', i === state.aqViewIdx));
      const lbl = aqCard.querySelector('[data-aq-status]');
      if (lbl) lbl.textContent = `${AQUA_VIEWS[state.aqViewIdx].label} · Latest`;
    }
    if (manual) {
      logAction(`AquaSafeRO → switched view to ${AQUA_VIEWS[state.aqViewIdx].title}`);
    }
  }

  if (aqCard) {
    let aqHover = false;
    aqCard.addEventListener('pointerenter', () => { aqHover = true; });
    aqCard.addEventListener('pointerleave', () => { aqHover = false; });
    aqCard.querySelectorAll('[data-aq-tab]').forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        applyAqView(Number(tab.dataset.aqTab), true);
      });
    });
    setInterval(() => {
      if (document.hidden || aqHover) return;
      applyAqView((state.aqViewIdx + 1) % AQUA_VIEWS.length, false);
    }, 2600);
  }

  // -------------------------------------------------------------------------
  // 4) Interactive Live Studio Modal (Switch & Manage Websites Inside Portfolio)
  // -------------------------------------------------------------------------
  const dlg = document.getElementById('live-studio-dialog');
  const switcherEl = dlg?.querySelector('[data-studio-switcher]');
  const frameEl = dlg?.querySelector('[data-studio-frame]');
  const sideTitleEl = dlg?.querySelector('[data-studio-title]');
  const sideDescEl = dlg?.querySelector('[data-studio-desc]');
  const sideNicheEl = dlg?.querySelector('[data-studio-niche]');
  const visitEl = dlg?.querySelector('[data-studio-visit]');
  const logEl = dlg?.querySelector('[data-studio-log]');

  function renderLog() {
    if (!logEl) return;
    logEl.innerHTML = state.logs.map((l) => `<li><span>${l.t}</span>${l.msg}</li>`).join('');
  }

  function renderStudioSwitcher() {
    if (!switcherEl) return;
    switcherEl.innerHTML = SITES.map((s) =>
      `<button type="button" class="studio-site-tab${s.id === state.studioSite ? ' is-on' : ''}" data-st-site="${s.id}">${s.name}</button>`
    ).join('');
  }

  function renderStudioBody() {
    if (!frameEl) return;
    const site = SITES.find((s) => s.id === state.studioSite) || SITES[0];
    frameEl.classList.toggle('is-mobile', state.studioViewport === 'mobile');
    if (sideTitleEl) sideTitleEl.textContent = site.name;
    if (sideNicheEl) sideNicheEl.textContent = site.niche;
    if (sideDescEl) sideDescEl.textContent = site.desc;
    if (visitEl) visitEl.href = site.url;
    const caseEl = dlg?.querySelector('[data-studio-case]');
    if (caseEl) {
      caseEl.innerHTML = `
        <div class="studio-case__row"><strong>Challenge</strong><span>${site.problem || ''}</span></div>
        <div class="studio-case__row"><strong>Outcome</strong><span>${site.result || ''}</span></div>
        <div class="studio-stack">${(site.stack || []).map((t) => `<span>${t}</span>`).join('')}</div>`;
    }

    if (site.id === 'spacenine') {
      frameEl.innerHTML = `
        <div class="st-s9" data-st-s9 data-mode="${state.s9Mode}">
          <img class="st-s9-day" src="/media/spacenine-day-opt.jpg" alt="Spacenine Daylight" style="opacity:${state.s9Mode === 'day' ? 1 : 0}"/>
          <img class="st-s9-night" src="/media/spacenine-night-opt.jpg" alt="Spacenine Night" style="opacity:${state.s9Mode === 'night' ? 1 : 0}"/>
          <div class="st-s9__bar">
            <strong style="font-size:13px" data-st-s9-status>${state.s9Mode === 'day' ? '☀ Daylight Active' : '☾ Night Ambient Active'}</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="fl-live__btn" data-st-s9-toggle>Toggle Day / Night</button>
              <button type="button" class="fl-live__btn fl-live__btn--ghost" data-st-s9-auto>${state.s9Auto ? 'Auto 2s: ON' : 'Auto 2s: OFF'}</button>
            </div>
          </div>
        </div>`;
    } else if (site.id === 'nxtive') {
      const list = state.nxCat === 'all' ? NXTIVE_PRODUCTS : NXTIVE_PRODUCTS.filter((p) => p.cat === state.nxCat);
      frameEl.innerHTML = `
        <div class="st-nx">
          <div class="st-nx__top">
            <img src="/media/nxtive-logo.png" alt="NXTIVE" style="height:22px;width:auto"/>
            <div class="nx-cats">
              ${['all', 'graphic', 'essential'].map((c) =>
                `<button type="button" class="nx-cat${state.nxCat === c ? ' is-on' : ''}" data-st-nx-cat="${c}">${c === 'all' ? 'All Drops' : c === 'graphic' ? 'Graphic' : 'Essential'}</button>`
              ).join('')}
            </div>
            <span class="nx-bag">Bag <b data-nx-bag-count>${bagCount()}</b> · <span data-st-nx-subtotal>₹${bagSubtotal().toLocaleString('en-IN')}</span></span>
          </div>
          <div class="st-nx__grid">
            ${list.map((p) => `
              <div class="st-nx__card">
                <img src="${p.img}" alt="${p.name}"/>
                <strong style="font-size:13px">${p.name}</strong>
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-size:13px;font-weight:700">₹${p.price} <s style="color:#94a3b8;font-weight:400;font-size:11px">₹${p.mrp}</s></span>
                  <button type="button" class="nx-add" style="font-size:11px;padding:6px 12px" data-nx-add="${p.id}">+ Add to bag</button>
                </div>
              </div>`).join('')}
          </div>
        </div>`;
    } else if (site.id === 'aquasafero') {
      const v = AQUA_VIEWS[state.aqViewIdx];
      const isMob = state.studioViewport === 'mobile';
      frameEl.innerHTML = `
        <div class="st-aq">
          <div class="st-aq__tabs">
            ${AQUA_VIEWS.map((item, i) =>
              `<button type="button" class="aq-tab${i === state.aqViewIdx ? ' is-on' : ''}" data-st-aq-tab="${i}">${item.label}</button>`
            ).join('')}
          </div>
          <div class="st-aq__view" style="grid-template-columns:${isMob ? '1fr' : '1.15fr 0.85fr'}">
            <img class="st-aq__img" src="${isMob ? '/media/aqua-mobile-opt.jpg' : v.img}" alt="${v.title}"/>
            <div style="display:flex;flex-direction:column;gap:10px;padding:8px">
              <img src="/media/aqua-logo.png" alt="AquaSafeRO" style="height:34px;width:auto;object-fit:contain;align-self:flex-start"/>
              <h4 style="font-size:22px;font-weight:600;letter-spacing:-0.02em;color:#0f172a">${v.title}</h4>
              <p style="font-size:14px;line-height:1.5;color:#475569">${v.desc}</p>
              <a href="https://www.aquasafero.com/" target="_blank" rel="noopener" class="studio-visit" style="align-self:flex-start;background:#114ec1">Open AquaSafeRO ↗</a>
            </div>
          </div>
        </div>`;
    } else {
      const img = state.studioViewport === 'mobile' && site.id === 'aquasafero' ? '/media/aqua-mobile-opt.jpg' : site.img;
      frameEl.innerHTML = `<div class="st-generic"><img src="${img}" alt="${site.name}"/></div>`;
    }
  }

  function openStudio(siteId) {
    if (!dlg) return;
    state.studioSite = SITES.some((s) => s.id === siteId) ? siteId : 'spacenine';
    renderStudioSwitcher();
    renderStudioBody();
    logAction(`Opened interactive preview: ${SITES.find((s) => s.id === state.studioSite)?.name}`);
    if (!dlg.open) dlg.showModal();
  }

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open-studio]');
    if (opener) {
      e.preventDefault();
      e.stopPropagation();
      openStudio(opener.dataset.openStudio);
    }
  });

  if (dlg) {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) { dlg.close(); return; }
      if (e.target.closest('[data-studio-close]')) { dlg.close(); return; }

      const siteBtn = e.target.closest('[data-st-site]');
      if (siteBtn) {
        state.studioSite = siteBtn.dataset.stSite;
        renderStudioSwitcher();
        renderStudioBody();
        logAction(`Switched website to ${siteBtn.textContent}`);
        return;
      }

      const vpBtn = e.target.closest('[data-studio-vp]');
      if (vpBtn) {
        state.studioViewport = vpBtn.dataset.studioVp;
        dlg.querySelectorAll('[data-studio-vp]').forEach((b) => b.classList.toggle('is-on', b === vpBtn));
        renderStudioBody();
        logAction(`Viewport set to ${state.studioViewport === 'mobile' ? 'Mobile (390px)' : 'Desktop'}`);
        return;
      }

      if (e.target.closest('[data-st-s9-toggle]')) {
        applyS9Mode(state.s9Mode === 'day' ? 'night' : 'day', 'manual');
        return;
      }
      if (e.target.closest('[data-st-s9-auto]')) {
        state.s9Auto = !state.s9Auto;
        s9Card?.classList.toggle('is-paused', !state.s9Auto);
        renderStudioBody();
        logAction(`Spacenine auto-toggle ${state.s9Auto ? 'resumed (2s)' : 'paused'}`);
        return;
      }
      const nxCatBtn = e.target.closest('[data-st-nx-cat]');
      if (nxCatBtn) {
        state.nxCat = nxCatBtn.dataset.stNxCat;
        renderStudioBody();
        renderNxCardGrid();
        logAction(`NXTIVE → filter: ${nxCatBtn.textContent}`);
        return;
      }
      const nxAddBtn = e.target.closest('[data-nx-add]');
      if (nxAddBtn) {
        addToNxCart(nxAddBtn.dataset.nxAdd, true);
        return;
      }
      const aqTabBtn = e.target.closest('[data-st-aq-tab]');
      if (aqTabBtn) {
        applyAqView(Number(aqTabBtn.dataset.stAqTab), true);
        renderStudioBody();
      }
    });
  }
})();
