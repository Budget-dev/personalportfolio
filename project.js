(() => {
  'use strict';

  const PROJECTS = [
    {
      id: 'spacenine',
      name: 'Spacenine Architects',
      niche: 'Architecture & Interiors',
      url: 'https://www.spaceninearchitects.com/',
      desc: 'A calm, architectural digital flagship designed to present luxury residences and commercial interiors with quiet precision across both Daylight and Night lighting atmospheres.',
      thumb: '/media/spacenine-day-opt.jpg',
      fallbackDesktop: '/media/spacenine-day-opt.jpg',
      fallbackMobile: '/media/spacenine-day-opt.jpg',
      design: {
        text: 'Editorial grid hierarchy, crisp architectural typography, and generous breathing room keep photography as the hero while presenting both Daylight and Evening mood palettes effortlessly.',
        tags: ['Editorial Grid', 'Day / Night Mood', 'Luxury UX'],
      },
      develop: {
        text: 'Built as a responsive, GPU-composited experience with seamless lighting mode transitions, mobile-first layout discipline, and fast-loading high-resolution architectural imagery.',
        tags: ['Next.js', 'Responsive UI', 'Image Optimization'],
      },
      deploy: {
        text: 'Deployed with custom domain routing, SSL security, structured SEO metadata, and a direct WhatsApp consultation pathway built for high-intent architecture inquiries.',
        tags: ['Production Launch', 'Local SEO', 'WhatsApp Lead Flow'],
      },
    },
    {
      id: 'nxtive',
      name: 'NXTIVE',
      niche: 'Streetwear D2C',
      url: 'https://nxtive.in/',
      desc: 'A high-velocity streetwear storefront crafted for seasonal drops, effortless mobile browsing, and clean product storytelling.',
      thumb: '/media/work-2.jpg',
      fallbackDesktop: '/media/work-2.jpg',
      fallbackMobile: '/media/work-2.jpg',
      design: {
        text: 'Minimal warm-neutral storefront canvas designed to let bold graphic sweatshirts stand out with instant price clarity, drop badges, and thumb-friendly mobile cards.',
        tags: ['D2C Identity', 'Product Cards', 'Mobile First'],
      },
      develop: {
        text: 'Engineered category filtering (`All`, `Graphic`, `Essential`), persistent wishlist states, live bag count updates, and smooth state transitions for fast drop browsing.',
        tags: ['React / Next.js', 'Cart Logic', 'Fast Filtering'],
      },
      deploy: {
        text: 'Launched ready for Instagram traffic spikes with compressed product assets, clean checkout flow, and scalable hosting built around mobile shoppers.',
        tags: ['Edge Hosting', 'Core Web Vitals', 'UPI Ready'],
      },
    },
    {
      id: 'aquasafero',
      name: 'AquaSafeRO',
      niche: 'Water Technologies',
      url: 'https://www.aquasafero.com/',
      desc: 'A modern industrial web presence for Aqua Safe Water Technologies, translating complex RO, STP, and ETP systems into a clear, trustworthy buying experience.',
      thumb: '/media/aqua-desktop-opt.jpg',
      fallbackDesktop: '/media/aqua-desktop-opt.jpg',
      fallbackMobile: '/media/aqua-mobile-opt.jpg',
      design: {
        text: 'Structured clinical blues, crisp typography, and clear visual separation make industrial water treatment capacities easy to scan for hospital, factory, and apartment decision makers.',
        tags: ['B2B Design', 'Information Clarity', 'Trust UI'],
      },
      develop: {
        text: 'Built responsive desktop and mobile experiences side-by-side so engineers and procurement teams can compare RO, STP, Drinking Hub, and ETP solutions effortlessly from any phone.',
        tags: ['Responsive Build', 'Solution Switcher', 'WhatsApp CTA'],
      },
      deploy: {
        text: 'Deployed with ISO 9001:2015 credibility signals, regional Visakhapatnam search visibility, fast static delivery, and instant quote request routing.',
        tags: ['Regional SEO', 'SSL & CDN', 'Lead Capture'],
      },
    },
    {
      id: 'sriudharchi',
      name: 'Sri Udharchi',
      niche: 'Industrial Safety',
      url: 'https://www.sriudharchienterprises.com/',
      desc: 'A structured B2B fire-safety and engineering catalog built to help corporate buyers verify BIS compliance and request formal BOQ quotes quickly.',
      thumb: '/media/work-3.jpg',
      fallbackDesktop: '/media/work-3.jpg',
      fallbackMobile: '/media/work-3.jpg',
      design: {
        text: 'Clean bento catalog architecture highlighting certifications, product specifications, and red-accent quote CTAs without overwhelming procurement teams.',
        tags: ['B2B Catalog', 'Certification Trust', 'Clean Hierarchy'],
      },
      develop: {
        text: 'Organized multi-category fire safety equipment with responsive grids, clear GST/specification cues, and streamlined formal quotation actions across devices.',
        tags: ['Component System', 'BOQ Flow', 'Responsive'],
      },
      deploy: {
        text: 'Shipped for fast loading on office and field networks with search-ready product metadata and direct sales inquiry routing.',
        tags: ['Production Deploy', 'Technical SEO', 'Sales Routing'],
      },
    },
    {
      id: 'budgetdev',
      name: 'BudgetDev',
      niche: 'Digital Studio',
      url: 'https://www.budgetdev.in/',
      desc: 'The flagship digital studio platform for Venkatesh Choppa’s company—built to communicate transparent INR engineering, design quality, and rapid delivery.',
      thumb: '/media/work-4.jpg',
      fallbackDesktop: '/media/work-4.jpg',
      fallbackMobile: '/media/work-4.jpg',
      design: {
        text: 'High-contrast modern agency aesthetic pairing Geist typography, clear service positioning, and crisp portfolio framing to turn cold visitors into confident inquiries.',
        tags: ['Brand Direction', 'Agency UX', 'Geist Type'],
      },
      develop: {
        text: 'Engineered on Next.js 15 with modular reusable sections, accessible responsive layouts, and streamlined WhatsApp conversion triggers.',
        tags: ['Next.js 15', 'TypeScript', 'Tailwind CSS'],
      },
      deploy: {
        text: 'Live on custom domain with analytics, Meta Ads campaign readiness, SSL, and ongoing iteration supporting founder-led growth.',
        tags: ['Vercel Deploy', 'Meta Pixel', 'SEO Ready'],
      },
    },
    {
      id: 'goprayan',
      name: 'GoPrayan',
      niche: 'Mobility Web App',
      url: 'https://goprayan.com/',
      desc: 'A transparent outstation, local, and airport cab booking web app built to remove pricing friction and accelerate mobile bookings.',
      thumb: '/media/work-5.jpg',
      fallbackDesktop: '/media/work-5.jpg',
      fallbackMobile: '/media/work-5.jpg',
      design: {
        text: 'Action-first booking card placed above the fold with upfront fare assurances, clean trip-type icons, and calm visual contrast for travelers on the move.',
        tags: ['Booking UX', 'Trust Signals', 'Mobile First'],
      },
      develop: {
        text: 'Built intuitive pickup/drop scheduling, service category selectors, and responsive layouts optimized for quick one-handed thumb entry.',
        tags: ['React UI', 'Form UX', 'Responsive Grid'],
      },
      deploy: {
        text: 'Deployed for reliable fast mobile loads across Indian 4G/5G networks with clear support pathways and conversion-tracked CTAs.',
        tags: ['Fast Delivery', 'Mobile QA', 'Analytics'],
      },
    },
    {
      id: 'ncfe',
      name: 'NCFE Schools',
      niche: 'Education Portal',
      url: 'https://ncfeschools.com/',
      desc: 'A multi-campus CBSE school digital experience connecting parents across Bengaluru and Ballari with campus info, achievements, and admissions.',
      thumb: '/media/work-6.jpg',
      fallbackDesktop: '/media/work-6.jpg',
      fallbackMobile: '/media/work-6.jpg',
      design: {
        text: 'Warm, structured academic design emphasizing national ranking proof, campus photography, and calm navigation for busy parents evaluating schools.',
        tags: ['Institutional UI', 'Parent UX', 'Visual Hierarchy'],
      },
      develop: {
        text: 'Structured multi-campus information architecture with responsive admission inquiry flows and accessible typography across desktop and mobile.',
        tags: ['Multi-Campus', 'Responsive', 'Accessibility'],
      },
      deploy: {
        text: 'Deployed with high availability for peak admission seasons, search-optimized campus pages, and fast media delivery.',
        tags: ['Season Ready', 'Local SEO', 'SSL & CDN'],
      },
    },
    {
      id: 'garage',
      name: 'The Garage Doctors',
      niche: 'Automotive Care',
      url: 'https://www.thegaragedoctors.in/',
      desc: 'A bold detailing and restoration web experience for automotive enthusiasts across Hyderabad and Visakhapatnam.',
      thumb: '/media/work-7.jpg',
      fallbackDesktop: '/media/work-7.jpg',
      fallbackMobile: '/media/work-7.jpg',
      design: {
        text: 'Precision automotive styling combining dramatic studio lighting, sharp typography, and streamlined service tiers tailored for luxury vehicle owners.',
        tags: ['Editorial Aesthetic', 'Service UX', 'Brand Craft'],
      },
      develop: {
        text: 'Developed responsive service showcases and multi-city hub booking paths designed to convert gallery browsers into workshop appointments.',
        tags: ['Responsive UI', 'Booking Flow', 'Media Grid'],
      },
      deploy: {
        text: 'Launched with city-level SEO, fast gallery rendering, and instant WhatsApp appointment routing for both service hubs.',
        tags: ['City SEO', 'Fast Media', 'WhatsApp Flow'],
      },
    },
    {
      id: 'giftart',
      name: 'Gift Art Studio',
      niche: 'Personalized Gifting',
      url: 'https://giftartstudio.com/',
      desc: 'A lively D2C storefront crafted for personalized kids gear, drinkware, gift combos, and corporate hampers across India.',
      thumb: '/media/work-8.jpg',
      fallbackDesktop: '/media/work-8.jpg',
      fallbackMobile: '/media/work-8.jpg',
      design: {
        text: 'Playful yet organized retail design balancing cheerful brand personality with clean category cards so shoppers discover gift combos effortlessly.',
        tags: ['Retail UX', 'Category Cards', 'Brand Voice'],
      },
      develop: {
        text: 'Built mobile-optimized browsing, gift bundle discovery, and smooth checkout pathways tailored for repeat seasonal and corporate gifting orders.',
        tags: ['E-commerce', 'Mobile UX', 'Bundle Flow'],
      },
      deploy: {
        text: 'Deployed with pan-India delivery messaging, payment gateway readiness, and optimized imagery for rapid browsing on social traffic.',
        tags: ['Pan-India Store', 'Payments', 'Speed Tuned'],
      },
    },
    {
      id: 'finance',
      name: 'The Finance School',
      niche: 'Fintech EdTech',
      url: 'https://inancechool.vercel.app/',
      desc: 'A clear, credibility-first learning platform for financial markets and NISM certification serving over 1,200 Indian learners.',
      thumb: '/media/work-9.jpg',
      fallbackDesktop: '/media/work-9.jpg',
      fallbackMobile: '/media/work-9.jpg',
      design: {
        text: 'Calm authoritative typography, clean curriculum pathways, and learner proof designed to build trust immediately with aspiring finance professionals.',
        tags: ['EdTech UX', 'Curriculum UI', 'Credibility'],
      },
      develop: {
        text: 'Structured conversion-focused landing and course flows with responsive layouts built for students discovering programs on mobile.',
        tags: ['Next.js', 'Funnel Design', 'Responsive'],
      },
      deploy: {
        text: 'Hosted on Vercel edge infrastructure for fast global delivery, clean SEO structure, and reliable enrollment traffic handling.',
        tags: ['Vercel Edge', 'Analytics', 'SEO'],
      },
    },
    {
      id: 'harrsha',
      name: 'Harrsha Global',
      niche: 'Industrial Enterprise',
      url: 'https://www.harrshaglobal.com/',
      desc: 'An executive corporate web presence uniting mining, sponge iron, granite exports, and infrastructure under one authoritative brand.',
      thumb: '/media/work-10.jpg',
      fallbackDesktop: '/media/work-10.jpg',
      fallbackMobile: '/media/work-10.jpg',
      design: {
        text: 'Restrained corporate design language giving global partners clear visibility into industrial verticals, export capabilities, and leadership standards.',
        tags: ['Corporate Design', 'Global B2B', 'Editorial Tone'],
      },
      develop: {
        text: 'Crafted crisp multi-vertical navigation, responsive asset presentation, and structured enterprise inquiry paths across desktop and mobile.',
        tags: ['Information Arch', 'Responsive', 'Fast Static'],
      },
      deploy: {
        text: 'Deployed with international SEO hygiene, HTTPS security, and lightweight production assets suitable for global B2B visitors.',
        tags: ['Global SEO', 'Security', 'Production QA'],
      },
    },
    {
      id: 'advaitha',
      name: 'Advaitha',
      niche: 'Sacred Gifting D2C',
      url: 'https://www.advaitha.store/',
      desc: 'A warm, editorial storefront bringing handcrafted brass idols, silver pooja ware, and festive hampers online with grace.',
      thumb: '/media/work-11.jpg',
      fallbackDesktop: '/media/work-11.jpg',
      fallbackMobile: '/media/work-11.jpg',
      design: {
        text: 'Tactile earth-and-gold editorial palette paired with crisp product framing to honor traditional Indian craftsmanship in a contemporary digital setting.',
        tags: ['Craft Storytelling', 'Warm Editorial', 'D2C UI'],
      },
      develop: {
        text: 'Engineered smooth product discovery, festive collection showcases, and mobile-first checkout journeys tuned for high-intent gift buyers.',
        tags: ['D2C Build', 'Collections', 'Mobile Checkout'],
      },
      deploy: {
        text: 'Launched with image compression for rich jewelry/brass detail, clean metadata for festive search discovery, and dependable cloud hosting.',
        tags: ['Peak Ready', 'Rich Media', 'SEO'],
      },
    },
    {
      id: 'devamoola',
      name: 'Devamoola',
      niche: 'Artisanal Silver D2C',
      url: 'https://www.devamoola.com/',
      desc: 'A refined gifting storefront dedicated to 925 hallmark silver and Panchaloha artisanal rakhis crafted for meaningful occasions.',
      thumb: '/media/work-12.jpg',
      fallbackDesktop: '/media/work-12.jpg',
      fallbackMobile: '/media/work-12.jpg',
      design: {
        text: 'Elevated dark-and-gold presentation highlighting purity hallmarks, intricate silver craftsmanship, and effortless festive gift selection.',
        tags: ['Luxury D2C', 'Purity Trust', 'Minimal Layout'],
      },
      develop: {
        text: 'Built responsive product storytelling and friction-free cart/inquiry transitions focused on quick mobile purchases during festival spikes.',
        tags: ['Responsive Store', 'Fast Load', 'Clean UI'],
      },
      deploy: {
        text: 'Deployed with reliable CDN delivery, sharp visual rendering on Retina phones, and streamlined seasonal campaign landing paths.',
        tags: ['CDN Delivery', 'Retina Assets', 'Campaign Ready'],
      },
    },
    {
      id: 'setexim',
      name: 'SETEXIM',
      niche: 'Global Export Trade',
      url: 'https://www.setexim.in/',
      desc: 'An international B2B commodity trading portal linking Indian agro and granite supply with verified buyers around the world.',
      thumb: '/media/work-13.jpg',
      fallbackDesktop: '/media/work-13.jpg',
      fallbackMobile: '/media/work-13.jpg',
      design: {
        text: 'Crisp, structured trade layout foregrounding supply reliability, export categories, and direct international contact channels.',
        tags: ['Trade Portal', 'Global UX', 'Clean Grid'],
      },
      develop: {
        text: 'Built lightweight responsive pages with organized commodity specifications and frictionless trade inquiry forms accessible on any screen.',
        tags: ['Responsive', 'B2B Forms', 'Lightweight Code'],
      },
      deploy: {
        text: 'Deployed globally with SSL, clean indexing for export search queries, and consistently fast load times across continents.',
        tags: ['Global Hosting', 'SEO Hygiene', 'SSL'],
      },
    },
    {
      id: 'errol',
      name: 'Errol Aditya',
      niche: 'Commercial Film Reel',
      url: 'https://www.erroladitya.com/',
      desc: 'A cinematic director duo portfolio showcasing commercial films for AmazonPay, Prime Video, and flagship celebrity campaigns.',
      thumb: '/media/work-14.jpg',
      fallbackDesktop: '/media/work-14.jpg',
      fallbackMobile: '/media/work-14.jpg',
      design: {
        text: 'Quiet editorial framing puts campaign reels and director credentials front and center without unnecessary UI chrome competing with the films.',
        tags: ['Editorial Reel', 'Minimal Chrome', 'Visual Focus'],
      },
      develop: {
        text: 'Built responsive media grids and smooth presentation states so producers and agencies can screen campaigns comfortably on laptop or phone.',
        tags: ['Media Layout', 'Smooth UI', 'Responsive'],
      },
      deploy: {
        text: 'Shipped with fast asset caching, clean social share previews, and reliable production hosting for agency pitch links.',
        tags: ['Fast Caching', 'OG Previews', 'Production Ready'],
      },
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
    { label: 'RO Plants', title: 'Industrial RO Systems', desc: '250 LPH to 100,000 LPH multi-stage reverse osmosis engineered for hospitals, factories, and institutions.', img: '/media/aqua-desktop-opt.jpg' },
    { label: 'Compact STP', title: 'Compact Sewage Plants', desc: 'Modular MBBR/SBR plants for residential and commercial towers delivering up to 100% water recovery.', img: '/media/aqua-stp.jpg' },
    { label: 'Drinking Hub', title: 'Drinking Water Hub', desc: 'ISO 9001:2015 molecular-level purification systems manufactured in Visakhapatnam since 2006.', img: '/media/aqua-ro.jpg' },
    { label: 'Compact ETP', title: 'Effluent Treatment Systems', desc: 'Industrial wastewater treatment designed for reliable environmental and pollution-board compliance.', img: '/media/aqua-etp.jpg' },
  ];

  const params = new URLSearchParams(window.location.search);
  const reqId = (params.get('site') || 'spacenine').toLowerCase();
  const idx = Math.max(0, PROJECTS.findIndex((p) => p.id === reqId));
  const proj = PROJECTS[idx];
  const prevProj = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProj = PROJECTS[(idx + 1) % PROJECTS.length];
  const cleanDomain = proj.url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  // Metadata & Header
  document.title = `${proj.name} — Case Study · Venkatesh Choppa`;
  document.querySelector('[data-pj-name]').textContent = proj.name;
  document.querySelector('[data-pj-niche]').textContent = proj.niche;
  document.querySelector('[data-pj-title]').textContent = proj.name;
  document.querySelector('[data-pj-desc]').textContent = proj.desc;
  document.querySelector('[data-pj-index]').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;
  document.querySelector('[data-pj-url]').textContent = cleanDomain;
  document.querySelector('[data-pj-visit]').href = proj.url;
  document.querySelector('[data-pj-prev]').href = `/project.html?site=${prevProj.id}`;
  document.querySelector('[data-pj-next]').href = `/project.html?site=${nextProj.id}`;
  document.querySelector('[data-pj-pair-prev]').href = `/project.html?site=${prevProj.id}`;
  document.querySelector('[data-pj-pair-prev-name]').textContent = prevProj.name;
  document.querySelector('[data-pj-pair-next]').href = `/project.html?site=${nextProj.id}`;
  document.querySelector('[data-pj-pair-next-name]').textContent = nextProj.name;
  document.querySelector('[data-fact-client]').textContent = proj.name;
  document.querySelector('[data-fact-discipline]').textContent = proj.niche;
  document.querySelector('[data-fact-url]').innerHTML = `<a href="${proj.url}" target="_blank" rel="noopener" style="text-decoration:underline;text-decoration-color:#cbd5e1;text-underline-offset:3px">${cleanDomain}</a>`;
  document.querySelector('[data-pj-cta-title]').textContent = `Want a digital experience like ${proj.name}?`;
  document.querySelector('[data-pj-wa]').href = `https://wa.me/918466006486?text=${encodeURIComponent(`Hi Venkatesh, I explored the ${proj.name} case study on your portfolio and would like to discuss a project.`)}`;

  // Design · Develop · Deploy Story Cards
  const storyEl = document.querySelector('[data-pj-story]');
  const pillars = [
    { num: '01 · Design', title: 'Direction & Craft', ...proj.design },
    { num: '02 · Development', title: 'Engineering & UI', ...proj.develop },
    { num: '03 · Deployment', title: 'Launch & Reliability', ...proj.deploy },
  ];
  storyEl.innerHTML = pillars.map((p) => `
    <article class="pj-pillar">
      <span class="pj-pillar__num">${p.num}</span>
      <h3>${p.title}</h3>
      <p>${p.text}</p>
      <div class="pj-pillar__tags">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div>
    </article>`).join('');

  // Desktop & Mobile Full-Page Frames
  const deskSlot = document.querySelector('[data-pj-desktop]');
  const mobSlot = document.querySelector('[data-pj-mobile]');
  const stage = document.querySelector('[data-pj-stage]');
  const tools = document.querySelector('[data-pj-tools]');
  const deskSrc = `/media/projects/${proj.id}-desktop.jpg`;
  const mobSrc = `/media/projects/${proj.id}-mobile.jpg`;

  function imgWithFallback(src, fallback, alt, cls = '') {
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    if (cls) img.className = cls;
    img.loading = 'eager';
    img.decoding = 'async';
    img.onerror = () => { img.onerror = null; img.src = fallback; };
    return img;
  }

  if (proj.id === 'spacenine') {
    // Calm manual Daylight | Night switch — ZERO auto-flicker, opaque base layer eliminates white flash
    const dWrap = document.createElement('div');
    dWrap.className = 'pj-layer-wrap';
    dWrap.dataset.mode = 'day';
    dWrap.appendChild(imgWithFallback(deskSrc, '/media/spacenine-day-opt.jpg', 'Spacenine Architects desktop daylight', 'pj-day'));
    dWrap.appendChild(imgWithFallback('/media/projects/spacenine-night-desktop.jpg', '/media/spacenine-night-opt.jpg', 'Spacenine Architects desktop night', 'pj-night'));
    deskSlot.appendChild(dWrap);

    const mWrap = document.createElement('div');
    mWrap.className = 'pj-layer-wrap';
    mWrap.dataset.mode = 'day';
    mWrap.appendChild(imgWithFallback(mobSrc, '/media/spacenine-day-opt.jpg', 'Spacenine Architects mobile daylight', 'pj-day'));
    mWrap.appendChild(imgWithFallback('/media/projects/spacenine-night-mobile.jpg', '/media/spacenine-night-opt.jpg', 'Spacenine Architects mobile night', 'pj-night'));
    mobSlot.appendChild(mWrap);

    const seg = document.createElement('div');
    seg.className = 'pj-theme-seg';
    seg.setAttribute('role', 'group');
    seg.setAttribute('aria-label', 'Lighting atmosphere');
    seg.innerHTML = `
      <button type="button" class="is-on" data-s9-m="day">Daylight</button>
      <button type="button" data-s9-m="night">Night</button>`;
    seg.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-s9-m]');
      if (!btn) return;
      const mode = btn.dataset.s9M;
      dWrap.dataset.mode = mode;
      mWrap.dataset.mode = mode;
      seg.querySelectorAll('button').forEach((b) => b.classList.toggle('is-on', b === btn));
    });
    tools.prepend(seg);
  } else {
    deskSlot.appendChild(imgWithFallback(deskSrc, proj.fallbackDesktop, `${proj.name} desktop view`));
    mobSlot.appendChild(imgWithFallback(mobSrc, proj.fallbackMobile, `${proj.name} mobile view`));
  }

  // View Mode Switcher: Side by Side | Desktop | Mobile
  const modeBtns = [...document.querySelectorAll('[data-pj-mode]')];
  modeBtns.forEach((b) => b.addEventListener('click', () => {
    const m = b.dataset.pjMode;
    stage.classList.remove('mode-side', 'mode-desktop', 'mode-mobile');
    stage.classList.add(`mode-${m}`);
    modeBtns.forEach((x) => x.classList.toggle('is-on', x === b));
  }));

  // Expand Full Page Toggle
  const expBtn = document.querySelector('[data-pj-expand]');
  expBtn.addEventListener('click', () => {
    const on = stage.classList.toggle('is-expanded');
    expBtn.classList.toggle('is-on', on);
    expBtn.textContent = on ? 'Fit in Frame' : 'Expand Page';
  });

  // Signature Interactive Blocks (NXTIVE / AquaSafeRO) — calm, manual user control only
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
          <h2>Featured Drops</h2>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
            ${['all', 'graphic', 'essential'].map((c) =>
              `<button type="button" class="pj-tool-btn${cat === c ? ' is-on' : ''}" data-nx-cat="${c}">${c === 'all' ? 'All' : c === 'graphic' ? 'Graphic' : 'Essential'}</button>`
            ).join('')}
            <span class="pj-tool-btn is-on" style="cursor:default">Bag ${count} · ₹${subtotal.toLocaleString('en-IN')}</span>
          </div>
        </div>
        <div class="pj-nx-grid">
          ${list.map((p) => `
            <article class="pj-nx-item">
              <img src="${p.img}" alt="${p.name}" loading="lazy"/>
              <strong style="font-size:13.5px;font-weight:500">${p.name}</strong>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span style="font-size:13px;font-weight:600">₹${p.price} <s style="font-weight:400;color:#94a3b8;font-size:11px">₹${p.mrp}</s></span>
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
          <h2>System Lineup</h2>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${AQUA_VIEWS.map((it, i) =>
              `<button type="button" class="pj-tool-btn${i === aqIdx ? ' is-on' : ''}" data-aq="${i}">${it.label}</button>`
            ).join('')}
          </div>
        </div>
        <div class="pj-aq-grid">
          <img class="pj-aq-pic" src="${v.img}" alt="${v.title}"/>
          <div style="display:flex;flex-direction:column;gap:12px">
            <img src="/media/aqua-logo.png" alt="AquaSafeRO" style="height:34px;width:auto;align-self:flex-start;object-fit:contain"/>
            <h3 style="margin:0;font-size:26px;font-weight:500;letter-spacing:-0.025em">${v.title}</h3>
            <p style="margin:0;font-size:15px;line-height:1.58;color:#4b5563">${v.desc}</p>
            <a class="pj-visit" style="align-self:flex-start;background:#114ec1" href="https://www.aquasafero.com/" target="_blank" rel="noopener">Explore AquaSafeRO ↗</a>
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

  // Quiet understated Selected Work strip
  const rail = document.querySelector('[data-pj-rail]');
  rail.innerHTML = PROJECTS.map((p) =>
    `<a href="/project.html?site=${p.id}" class="pj-rail-item${p.id === proj.id ? ' is-on' : ''}">${p.name}</a>`
  ).join('');
  requestAnimationFrame(() => {
    const active = rail.querySelector('.is-on');
    if (active) rail.scrollLeft = Math.max(0, active.offsetLeft - rail.clientWidth / 2 + active.offsetWidth / 2);
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
})();
