(() => {
  'use strict';

  const PROJECTS = [
    {
      id: 'spacenine',
      name: 'Spacenine Architects',
      niche: 'Architecture & Interiors',
      url: 'https://www.spaceninearchitects.com/',
      desc: 'Full desktop & mobile architectural showcase featuring Spacenine’s real Daylight / Night ambient lighting toggle.',
      thumb: '/media/spacenine-day-opt.jpg',
      fallbackDesktop: '/media/spacenine-day-opt.jpg',
      fallbackMobile: '/media/spacenine-day-opt.jpg',
      tags: ['Architecture', 'Live Day/Night', 'Responsive UI', 'Editorial Motion'],
    },
    {
      id: 'nxtive',
      name: 'NXTIVE',
      niche: 'Streetwear D2C Store',
      url: 'https://nxtive.in/',
      desc: 'Full streetwear storefront across desktop and mobile with live product filtering, wishlist toggles, and cart actions.',
      thumb: '/media/work-2.jpg',
      fallbackDesktop: '/media/work-2.jpg',
      fallbackMobile: '/media/work-2.jpg',
      tags: ['D2C E-commerce', 'Drop Catalog', 'Live Bag', 'Mobile First'],
    },
    {
      id: 'aquasafero',
      name: 'AquaSafeRO',
      niche: 'Water Tech (Latest)',
      url: 'https://www.aquasafero.com/',
      desc: 'Latest responsive build for Aqua Safe Water Technologies, Visakhapatnam — engineered for desktop and mobile B2B buyers.',
      thumb: '/media/aqua-desktop-opt.jpg',
      fallbackDesktop: '/media/aqua-desktop-opt.jpg',
      fallbackMobile: '/media/aqua-mobile-opt.jpg',
      tags: ['Latest Launch', 'Desktop + Mobile', 'RO / STP / ETP', 'WhatsApp Quote'],
    },
    {
      id: 'sriudharchi',
      name: 'Sri Udharchi',
      niche: 'Industrial Safety B2B',
      url: 'https://www.sriudharchienterprises.com/',
      desc: 'BIS & NBC-certified fire protection portal with structured product specs, GST billing trust, and formal BOQ quote routing.',
      thumb: '/media/work-3.jpg',
      fallbackDesktop: '/media/work-3.jpg',
      fallbackMobile: '/media/work-3.jpg',
      tags: ['B2B Portal', 'Fire Safety', 'BOQ Quotes', 'Responsive'],
    },
    {
      id: 'budgetdev',
      name: 'BudgetDev',
      niche: 'Digital Studio',
      url: 'https://www.budgetdev.in/',
      desc: 'Venkatesh Choppa’s flagship agency site built with Next.js 15, transparent INR tiers, and Meta Ads lead capture.',
      thumb: '/media/work-4.jpg',
      fallbackDesktop: '/media/work-4.jpg',
      fallbackMobile: '/media/work-4.jpg',
      tags: ['Agency Site', 'Next.js 15', 'INR Pricing', 'Lead Funnel'],
    },
    {
      id: 'goprayan',
      name: 'GoPrayan',
      niche: 'Mobility Web App',
      url: 'https://goprayan.com/',
      desc: 'Outstation, local, and airport cab booking web app with transparent upfront fares and AC fleet selection.',
      thumb: '/media/work-5.jpg',
      fallbackDesktop: '/media/work-5.jpg',
      fallbackMobile: '/media/work-5.jpg',
      tags: ['Booking UX', 'Mobility App', 'Fare Flow', 'Mobile First'],
    },
    {
      id: 'ncfe',
      name: 'NCFE Schools',
      niche: 'Education Portal',
      url: 'https://ncfeschools.com/',
      desc: 'Multi-campus CBSE school portal across Bengaluru and Ballari ranked #49 nationally by Cfore.',
      thumb: '/media/work-6.jpg',
      fallbackDesktop: '/media/work-6.jpg',
      fallbackMobile: '/media/work-6.jpg',
      tags: ['Education', 'Multi-Campus', 'Admissions UX', 'SEO'],
    },
    {
      id: 'garage',
      name: 'The Garage Doctors',
      niche: 'Automotive Care',
      url: 'https://www.thegaragedoctors.in/',
      desc: 'Premium car detailing and restoration platform serving Hyderabad and Visakhapatnam with hub booking.',
      thumb: '/media/work-7.jpg',
      fallbackDesktop: '/media/work-7.jpg',
      fallbackMobile: '/media/work-7.jpg',
      tags: ['Automotive', 'Dark Editorial', 'Hub Booking', 'Responsive'],
    },
    {
      id: 'giftart',
      name: 'Gift Art Studio',
      niche: 'Personalized Gifting D2C',
      url: 'https://giftartstudio.com/',
      desc: 'Vibrant personalized gifting storefront for kids gear, drinkware, gift combos, and corporate hampers across India.',
      thumb: '/media/work-8.jpg',
      fallbackDesktop: '/media/work-8.jpg',
      fallbackMobile: '/media/work-8.jpg',
      tags: ['D2C Store', 'Gifting', 'Custom Combos', 'Payments'],
    },
    {
      id: 'finance',
      name: 'The Finance School',
      niche: 'Fintech EdTech',
      url: 'https://inancechool.vercel.app/',
      desc: 'Financial markets and NISM certification platform designed to guide 1,200+ Indian learners seamlessly.',
      thumb: '/media/work-9.jpg',
      fallbackDesktop: '/media/work-9.jpg',
      fallbackMobile: '/media/work-9.jpg',
      tags: ['EdTech', 'Fintech', 'Vercel', 'Conversion Funnel'],
    },
    {
      id: 'harrsha',
      name: 'Harrsha Global',
      niche: 'Industrial Enterprise',
      url: 'https://www.harrshaglobal.com/',
      desc: 'Global corporate portal covering mining, sponge iron, granite exports, and infrastructure projects.',
      thumb: '/media/work-10.jpg',
      fallbackDesktop: '/media/work-10.jpg',
      fallbackMobile: '/media/work-10.jpg',
      tags: ['Enterprise', 'Exports', 'Corporate UI', 'Global SEO'],
    },
    {
      id: 'advaitha',
      name: 'Advaitha',
      niche: 'Sacred Gifting D2C',
      url: 'https://www.advaitha.store/',
      desc: 'Warm editorial storefront crafted for brass idols, silver pooja ware, and festive gifting hampers.',
      thumb: '/media/work-11.jpg',
      fallbackDesktop: '/media/work-11.jpg',
      fallbackMobile: '/media/work-11.jpg',
      tags: ['D2C Store', 'Sacred Gifting', 'Editorial UI', 'Catalog'],
    },
    {
      id: 'devamoola',
      name: 'Devamoola',
      niche: 'Artisanal Silver D2C',
      url: 'https://www.devamoola.com/',
      desc: '925 hallmark silver and Panchaloha rakhi storefront designed for high-trust festive gifting.',
      thumb: '/media/work-12.jpg',
      fallbackDesktop: '/media/work-12.jpg',
      fallbackMobile: '/media/work-12.jpg',
      tags: ['D2C Store', 'Luxury Craft', 'Mobile Checkout', 'Brand UI'],
    },
    {
      id: 'setexim',
      name: 'SETEXIM',
      niche: 'B2B Export Trade',
      url: 'https://www.setexim.in/',
      desc: 'International commodity trading portal connecting Indian agro and granite supply with buyers worldwide.',
      thumb: '/media/work-13.jpg',
      fallbackDesktop: '/media/work-13.jpg',
      fallbackMobile: '/media/work-13.jpg',
      tags: ['B2B Trade', 'Commodity Export', 'Fast Static', 'Global'],
    },
    {
      id: 'errol',
      name: 'Errol Aditya',
      niche: 'Commercial Film Reel',
      url: 'https://www.erroladitya.com/',
      desc: 'Director duo portfolio showcasing commercial films for AmazonPay, Prime Video, and celebrity campaigns.',
      thumb: '/media/work-14.jpg',
      fallbackDesktop: '/media/work-14.jpg',
      fallbackMobile: '/media/work-14.jpg',
      tags: ['Film Portfolio', 'Brand Campaigns', 'Editorial', 'Responsive'],
    },
  ];

  const NXTIVE_PRODUCTS = [
    { id: 'rooted', name: 'Rooted in the Unknown', cat: 'graphic', price: 849, mrp: 1199, img: '/media/nxtive-p2.jpg' },
    { id: 'cyber', name: 'Cyber Arachnid', cat: 'graphic', price: 849, mrp: 1199, img: '/media/nxtive-p3.jpg' },
    { id: 'harpy', name: 'THE HARPY — White', cat: 'graphic', price: 849, mrp: 1199, img: '/media/nxtive-p4.jpg' },
    { id: 'angelic', name: 'Angelic Rise Burgundy', cat: 'graphic', price: 849, mrp: 1199, img: '/media/nxtive-p5.jpg' },
    { id: 'fear', name: 'Fear Series 02', cat: 'essential', price: 849, mrp: 1199, img: '/media/nxtive-p1.jpg' },
    { id: 'olive', name: 'Essential Olive Crew', cat: 'essential', price: 799, mrp: 1099, img: '/media/nxtive-p6.jpg' },
  ];

  const AQUA_VIEWS = [
    { label: 'RO Plants', title: 'Industrial RO Systems', desc: '250 LPH to 100,000 LPH multi-stage reverse osmosis engineered for hospitals, industries, and institutions.', img: '/media/aqua-desktop-opt.jpg' },
    { label: 'Compact STP', title: 'Compact Sewage Plants', desc: 'Modular MBBR/SBR plants for apartments and commercial towers delivering up to 100% water recovery.', img: '/media/aqua-stp.jpg' },
    { label: 'Drinking Hub', title: 'Drinking Water Hub', desc: 'ISO 9001:2015 molecular-level purification units manufactured in Visakhapatnam since 2006.', img: '/media/aqua-ro.jpg' },
    { label: 'Compact ETP', title: 'Effluent Treatment Systems', desc: 'Industrial wastewater treatment designed for complete environmental and pollution-board compliance.', img: '/media/aqua-etp.jpg' },
  ];

  const params = new URLSearchParams(window.location.search);
  const reqId = (params.get('site') || 'spacenine').toLowerCase();
  const idx = Math.max(0, PROJECTS.findIndex((p) => p.id === reqId));
  const proj = PROJECTS[idx];
  const prevProj = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProj = PROJECTS[(idx + 1) % PROJECTS.length];

  // Update page title & header metadata
  document.title = `${proj.name} — Desktop & Mobile View · Venkatesh Choppa`;
  document.querySelector('[data-pj-name]').textContent = proj.name;
  document.querySelector('[data-pj-niche]').textContent = proj.niche;
  document.querySelector('[data-pj-title]').textContent = proj.name;
  document.querySelector('[data-pj-desc]').textContent = proj.desc;
  document.querySelector('[data-pj-index]').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;
  document.querySelector('[data-pj-url]').textContent = proj.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  document.querySelector('[data-pj-visit]').href = proj.url;
  document.querySelector('[data-pj-prev]').href = `/project.html?site=${prevProj.id}`;
  document.querySelector('[data-pj-next]').href = `/project.html?site=${nextProj.id}`;
  document.querySelector('[data-pj-wa]').href = `https://wa.me/918466006486?text=${encodeURIComponent(`Hi Venkatesh, I viewed the ${proj.name} project on your portfolio and would like to build something similar.`)}`;

  const tagsEl = document.querySelector('[data-pj-tags]');
  tagsEl.innerHTML = proj.tags.map((t) => `<span class="pj-tag">${t}</span>`).join('');

  // Render Desktop + Mobile full-page frames with graceful fallback if capture is absent
  const deskSlot = document.querySelector('[data-pj-desktop]');
  const mobSlot = document.querySelector('[data-pj-mobile]');
  const stage = document.querySelector('[data-pj-stage]');
  const tools = document.querySelector('[data-pj-tools]');

  const deskSrc = `/media/projects/${proj.id}-desktop.jpg`;
  const mobSrc = `/media/projects/${proj.id}-mobile.jpg`;

  function imgWithFallback(src, fallback, alt, extraClass = '') {
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    if (extraClass) img.className = extraClass;
    img.loading = 'eager';
    img.onerror = () => {
      img.onerror = null;
      img.src = fallback;
    };
    return img;
  }

  let s9Timer = null;
  if (proj.id === 'spacenine') {
    let mode = 'day';
    let auto = true;
    const dWrap = document.createElement('div');
    dWrap.className = 'pj-layer-wrap';
    dWrap.dataset.mode = mode;
    dWrap.appendChild(imgWithFallback(deskSrc, '/media/spacenine-day-opt.jpg', 'Spacenine Architects desktop daylight', 'pj-day'));
    dWrap.appendChild(imgWithFallback('/media/projects/spacenine-night-desktop.jpg', '/media/spacenine-night-opt.jpg', 'Spacenine Architects desktop night', 'pj-night'));
    deskSlot.appendChild(dWrap);

    const mWrap = document.createElement('div');
    mWrap.className = 'pj-layer-wrap';
    mWrap.dataset.mode = mode;
    mWrap.appendChild(imgWithFallback(mobSrc, '/media/spacenine-day-opt.jpg', 'Spacenine Architects mobile daylight', 'pj-day'));
    mWrap.appendChild(imgWithFallback('/media/projects/spacenine-night-mobile.jpg', '/media/spacenine-night-opt.jpg', 'Spacenine Architects mobile night', 'pj-night'));
    mobSlot.appendChild(mWrap);

    const togBtn = document.createElement('button');
    togBtn.type = 'button';
    togBtn.className = 'pj-tool-btn is-on';
    const autoBtn = document.createElement('button');
    autoBtn.type = 'button';
    autoBtn.className = 'pj-tool-btn';

    function setMode(next) {
      mode = next;
      dWrap.dataset.mode = mode;
      mWrap.dataset.mode = mode;
      togBtn.textContent = mode === 'day' ? '☀ Daylight · Switch' : '☾ Night · Switch';
    }
    setMode('day');
    autoBtn.textContent = 'Auto 2s: ON';

    togBtn.addEventListener('click', () => setMode(mode === 'day' ? 'night' : 'day'));
    autoBtn.addEventListener('click', () => {
      auto = !auto;
      autoBtn.textContent = auto ? 'Auto 2s: ON' : 'Auto 2s: OFF';
      autoBtn.classList.toggle('is-on', auto);
    });
    autoBtn.classList.add('is-on');
    tools.prepend(autoBtn);
    tools.prepend(togBtn);

    s9Timer = setInterval(() => {
      if (auto && !document.hidden) setMode(mode === 'day' ? 'night' : 'day');
    }, 2000);
  } else {
    deskSlot.appendChild(imgWithFallback(deskSrc, proj.fallbackDesktop, `${proj.name} desktop full-page view`));
    mobSlot.appendChild(imgWithFallback(mobSrc, proj.fallbackMobile, `${proj.name} mobile full-page view`));
  }

  // View Mode Switcher: Side by Side | Desktop | Mobile
  const modeBtns = [...document.querySelectorAll('[data-pj-mode]')];
  function setViewMode(m) {
    stage.classList.remove('mode-side', 'mode-desktop', 'mode-mobile');
    stage.classList.add(`mode-${m}`);
    modeBtns.forEach((b) => b.classList.toggle('is-on', b.dataset.pjMode === m));
  }
  modeBtns.forEach((b) => b.addEventListener('click', () => setViewMode(b.dataset.pjMode)));
  setViewMode(window.innerWidth <= 980 ? 'side' : 'side');

  // Expand full height vs scrollable viewport toggle
  const expBtn = document.querySelector('[data-pj-expand]');
  expBtn.addEventListener('click', () => {
    const on = stage.classList.toggle('is-expanded');
    expBtn.classList.toggle('is-on', on);
    expBtn.textContent = on ? 'Scrollable Frame' : 'Expand Full Page';
  });

  // Signature interactive blocks for NXTIVE & AquaSafeRO
  const intMount = document.querySelector('[data-pj-interactive]');
  if (proj.id === 'nxtive') {
    let cat = 'all';
    const cart = {};
    const wrap = document.createElement('div');
    wrap.className = 'pj-int-card';
    function renderNx() {
      const list = cat === 'all' ? NXTIVE_PRODUCTS : NXTIVE_PRODUCTS.filter((p) => p.cat === cat);
      const count = Object.values(cart).reduce((a, b) => a + b, 0);
      const subtotal = Object.entries(cart).reduce((s, [id, q]) => {
        const pr = NXTIVE_PRODUCTS.find((x) => x.id === id);
        return s + (pr ? pr.price * q : 0);
      }, 0);
      wrap.innerHTML = `
        <div class="pj-int-head">
          <h2>Interactive NXTIVE Product List</h2>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            ${['all', 'graphic', 'essential'].map((c) =>
              `<button type="button" class="pj-tool-btn${cat === c ? ' is-on' : ''}" data-nx-cat="${c}">${c === 'all' ? 'All Drops' : c === 'graphic' ? 'Graphic' : 'Essential'}</button>`
            ).join('')}
            <span class="pj-niche" style="background:#1f2430;color:#fff">Bag ${count} · ₹${subtotal.toLocaleString('en-IN')}</span>
          </div>
        </div>
        <div class="pj-nx-grid">
          ${list.map((p) => `
            <article class="pj-nx-item">
              <img src="${p.img}" alt="${p.name}"/>
              <strong style="font-size:13.5px">${p.name}</strong>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span style="font-size:13px;font-weight:700">₹${p.price} <s style="font-weight:400;color:#94a3b8;font-size:11px">₹${p.mrp}</s></span>
                <button type="button" data-nx-add="${p.id}">+ Add</button>
              </div>
            </article>`).join('')}
        </div>`;
    }
    wrap.addEventListener('click', (e) => {
      const c = e.target.closest('[data-nx-cat]');
      if (c) { cat = c.dataset.nxCat; renderNx(); return; }
      const a = e.target.closest('[data-nx-add]');
      if (a) { cart[a.dataset.nxAdd] = (cart[a.dataset.nxAdd] || 0) + 1; renderNx(); }
    });
    renderNx();
    intMount.appendChild(wrap);
  } else if (proj.id === 'aquasafero') {
    let aqIdx = 0;
    const wrap = document.createElement('div');
    wrap.className = 'pj-int-card';
    function renderAq() {
      const v = AQUA_VIEWS[aqIdx];
      wrap.innerHTML = `
        <div class="pj-int-head">
          <h2>AquaSafeRO Water Treatment Solutions</h2>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${AQUA_VIEWS.map((it, i) =>
              `<button type="button" class="pj-tool-btn${i === aqIdx ? ' is-on' : ''}" data-aq="${i}">${it.label}</button>`
            ).join('')}
          </div>
        </div>
        <div class="pj-aq-grid">
          <img class="pj-aq-pic" src="${v.img}" alt="${v.title}"/>
          <div style="display:flex;flex-direction:column;gap:12px">
            <img src="/media/aqua-logo.png" alt="AquaSafeRO" style="height:36px;width:auto;align-self:flex-start;object-fit:contain"/>
            <h3 style="margin:0;font-size:26px;font-weight:600;letter-spacing:-0.025em">${v.title}</h3>
            <p style="margin:0;font-size:15px;line-height:1.55;color:#4b5563">${v.desc}</p>
            <a class="pj-visit" style="align-self:flex-start;background:#114ec1" href="https://www.aquasafero.com/" target="_blank" rel="noopener">Open AquaSafeRO ↗</a>
          </div>
        </div>`;
    }
    wrap.addEventListener('click', (e) => {
      const b = e.target.closest('[data-aq]');
      if (b) { aqIdx = Number(b.dataset.aq); renderAq(); }
    });
    renderAq();
    intMount.appendChild(wrap);
  } else {
    intMount.style.display = 'none';
  }

  // Bottom 15-project horizontal rail
  const rail = document.querySelector('[data-pj-rail]');
  rail.innerHTML = PROJECTS.map((p) =>
    `<a href="/project.html?site=${p.id}" class="pj-rail-item${p.id === proj.id ? ' is-on' : ''}">
      <img src="${p.thumb}" alt="${p.name}" loading="lazy"/>
      <span>${p.name}</span>
    </a>`
  ).join('');
  // Scroll active pill horizontally inside rail without shifting vertical page scroll
  requestAnimationFrame(() => {
    const active = rail.querySelector('.is-on');
    if (active) {
      rail.scrollLeft = Math.max(0, active.offsetLeft - rail.clientWidth / 2 + active.offsetWidth / 2);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  window.addEventListener('pagehide', () => clearInterval(s9Timer));
})();
