(function () {
  'use strict';

  const STORAGE_KEY = 'hitch-html-js-state-v1';

  const IMAGES = {
    logo: 'https://lh3.googleusercontent.com/aida/ALJJyrDYDS4_et5UvElG0l_cbvRzdK4Q-bHQQW8GqfZFgE5yrpTTcFvrhaBz7rN9Lch3ZoVc2-iUUSpYdtbaa4sfpIhisPGQgTcZMLXcaSBD3gkN7LSUMEL38hwEqQZEbMu7CxOM47nj6CY_ZcdA5S6ynF7xmXO2uaHIqudeEtVchO3pxKCrJrkVORX1VMryhLdS3jdbcmo034Kw6jYm-_2aig3MavSfccmTSeYnxHbBlyfP91Vl3fnF0xS9uzzL',
    splash: 'https://lh3.googleusercontent.com/aida/ALJJyrBe8BC8Z9rNqybgB2Gs95HypQLhA3sh_vHuh4Kz1gcqtURiUn8SsmhjcuumAUNnOK1aaK-u1epPs80g3od_kDu4Ncc9KVEke0wwUPmDdcl7JwwJtreKhzV1faIGqYjhdZfCzOgItqiJhub2KfZRL_1rKC6KU08NLTK4g3N_juREToN8Vy-Sgwu6UCrSzE2YHA7JJEeG7pgCzhGe0XOa3086-RA9IUzRtYsE51mNQNYCjdo61jmm7sZpEcN7wSWK',
    loginBg: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_05.55.22_47c4bf19.jpeg',
    elena: 'https://lh3.googleusercontent.com/aida/ALJJyrAXP842r3ldgtUo6H2upBYIE2RaJ3q2ghTIlirhnVVesH-v0aRBzO0RDBYyXAGeBTzvzi-J71Y4Fo3_hoSpFoEj9oYtWvX7TSgw2dhoj7pRJA9tDUlRs2bmWwPkzlVunkJpHhRo1HMGawQrz865fMW8bqIucxWMZmTAaJ60UJLk3Z73HI-EMlzVV2RQFjYI1XYS58JphVwvGVcFgh3HH49u95bbjiq-NePh-J0nGz3spDMSTu9DNdz-',
    julian: 'https://lh3.googleusercontent.com/aida/ALJJyrA1_ZUSmUMTijAJhg8F8h3dWFdiWW72IbACqRYQBeQTRI57nUrSjmMbz7ZG41YSBqBqexRYpyBumCLcMC1Rd-FVw_-i23g5XODeT7lAKzg6pVL-KXmdBmhV_G-sIecXcmgXWNxVLCCrxU8FCcT6q46maLgne2QHGIjS2W-h-j4YWBA3E0dnpfta19fWXhvBJcv-_aViyR59tg2vNFPrl8BahQ5rPgT1c0BWQ7B6EknsO5OTTecD7Ib-',
    maya: 'https://lh3.googleusercontent.com/aida/ALJJyrALXzbzrQHDY3PrIg2mO7UIBaFisLwO0G46NwjWZinbbddpwJKCNpSKyD9qCteQ9jF8f97dnP3gZu77xfrNrIoZAA1y9sO7WEWKBa6MXjHY2SXisYQGYVJVPyN0Af3es-oXWuE5KFodRTdzK8TKlYvveQ0hgOPYR3eBAOuNWHNd4BWohPpu4jXTp8sAmdJpJG4jAzorijyfhMKPO0JJ2ZkHuJbXm13_0qb4vFrvKLEphivRnHPD',
    claire: 'https://lh3.googleusercontent.com/aida/ALJJyrDS3DhHMY41ni0DBF41o6T7qt-zV6GFmXBLWGeN0lrdNCVmaSVl3VvkPHs_dAYCrklAFB5uhTdbTY-7mwqLcwoxbBDJG2HdR07BBebyAGX_pqkV5Mx4Rc2Jaa33AnD9yIQZiPdYwVW5WAMhXl-882ZzUAOknY3YGuxd0TS-ByT3cC8oX8Bm0SsKxcqGKVr1MaSWdUyArfI1n9Ccsd_0SxAKgRm7iRA3XjjDLMgFIjKwyU1bzFSgLMl4Xg',
    coach: 'https://lh3.googleusercontent.com/aida/ALJJyrBDPjnTtLastFtEeuHbNr-I6JcKfoP0Objn8j1U7EjFbWmy1hH0-MoO6VJaNI8WSzK_F1n0Zje6NYbgBnbJicH7zR7kwIRuGhCzCkCwI4m417roDdu8abHlSq1v5_tqH3UIsEEYcU_CU7wTdIbmO9BPnjsmm79FxirmvelUdvMczXgC21Z8Ma7GwZU-NGr-RJbs3m6YUqAqhfziMMXW9rmoGZRwXz05E0FxBmIXiHCkKGxnqVPvPbqHJQIY4GU',
  };

  const LANG = {
    en: { discover: 'Discover', daily: 'Daily Picks', nearby: 'Nearby', abroad: 'Abroad', msg: 'Send a Message', nav: ['Home', 'Matches', 'Chat', 'Alerts', 'Safety', 'Profile'] },
    si: { discover: 'සොයාගන්න', daily: 'දෛනික තේරීම්', nearby: 'ආසන්නව', abroad: 'විදේශයන්හි', msg: 'පණිවිඩයක් යවන්න', nav: ['මුල් පිටුව', 'ගැළපීම්', 'කතාබහ', 'දැනුම්දීම්', 'ආරක්ෂාව', 'ගිණුම'] },
    ta: { discover: 'கண்டறிக', daily: 'தினசரி', nearby: 'அருகில்', abroad: 'வெளிநாடு', msg: 'செய்தி அனுப்பு', nav: ['முகப்பு', 'பொருத்தம்', 'உரையாடல்', 'அறிவிப்பு', 'பாதுகாப்பு', 'சுயவிவரம்'] },
  };

  const PLANS = [
    { id: 'basic', name: 'Basic', price: 500, orig: 1000, desc: 'Thoughtful start for intentional singles', features: ['Verified ID Badge', 'Daily curated picks', 'Opt-in Porondam tag'] },
    { id: 'pro', name: 'Pro', price: 900, orig: 1800, desc: 'Most loved for marriage-minded matches', popular: true, features: ['See Who Liked Me', 'Private Porondam vault', 'Unlimited filters'] },
    { id: 'premium', name: 'Premium', price: 1500, orig: 3000, desc: 'Dedicated concierge & diaspora reach', features: ['Diaspora spotlight', 'Stealth mode', 'Fast-track slip review'] },
  ];

  const FAQS = [
    ['How does NIC & Passport verification protect my privacy?', 'Your documents are encrypted strictly for one-time authenticity review and never shown on your public card.'],
    ['Is Porondam / horoscope compatibility mandatory?', 'No—it is completely opt-in. Share privately with mutual matches or skip it entirely.'],
    ['How do Commercial Bank transfer slip approvals work?', 'Transfer your plan amount to Hitch Matchmaking Pvt.Ltd (Acc 8011661999) and upload your receipt inside Membership for rapid verification.'],
  ];

  const ADMIN_CREDS = {
    'Super Admin': { email: 'admin@hitch.lk', pass: 'HitchAdmin@2026' },
    Moderator: { email: 'mod@hitch.lk', pass: 'HitchMod@2026' },
    Finance: { email: 'finance@hitch.lk', pass: 'HitchPay@2026' },
  };

  const defaultState = {
    theme: 'light',
    lang: 'en',
    route: 'landing',
    adminTab: 'dashboard',
    adminRole: 'Super Admin',
    activeMatchId: 'elena',
    discoverSegment: 'all',
    discoverIndex: 0,
    discoverLive: false,
    discoverFiltersOpen: false,
    filterPorondam: false,
    authMode: 'signin',
    authMethod: 'email',
    matchFilter: 'all',
    matchQuery: '',
    notifFilter: 'all',
    profileTab: 'about',
    profileEditOpen: false,
    feedbackOpen: false,
    feedbackRating: 5,
    reelIdx: 0,
    reelPlaying: true,
    coachOpen: false,
    selectedPlan: 'pro',
    payMethod: 'bank',
    lastSlipName: '',
    reportFilter: 'all',
    promptFilter: 'all',
    newPromptOpen: false,
    hideDistance: true,
    requireVerified: true,
    matchAlerts: true,
    readReceipts: true,
    user: {
      name: 'Claire Bennett',
      age: 29,
      role: 'Architect · Colombo 07',
      intent: 'Marriage-minded',
      avatar: IMAGES.claire,
      cover: IMAGES.splash,
      porondamFile: 'claire_kendaraya_2026.pdf',
      porondamMatchesOnly: true,
    },
    members: [
      {
        id: 'elena', name: 'Elena Vance', age: 28, location: 'Colombo 07', segment: 'daily',
        profession: 'Botanical Curator & Author', harmony: 94, verified: true, porondamReady: true,
        active: 'Active 12m ago', image: IMAGES.elena,
        bio: 'Slow mornings with Ceylon tea, heritage architecture walks, and meaningful conversations.',
        promptQ: 'A peaceful Sunday together looks like...',
        promptA: 'Early coffee on the verandah, a Colombo 07 gallery stroll, and dinner with family.',
        timeline: 'Marriage in 1–2 yrs', family: 'Close-knit', heritage: 'Sinhala & English',
        porondamScore: '18 / 20 · Strong', tags: ['Architecture', 'Tea', 'Botany', 'Family First'],
        plan: 'Premium', status: 'Verified',
      },
      {
        id: 'julian', name: 'Julian Mercer', age: 31, location: 'Kandy', segment: 'nearby',
        profession: 'Civil Engineer & Violinist', harmony: 91, verified: true, porondamReady: true,
        active: 'Online now', image: IMAGES.julian,
        bio: 'Grounded in the hill country, passionate about sustainable design, cinema, and building a calm home.',
        promptQ: 'What makes a partnership feel like home?',
        promptA: 'Mutual respect on quiet days and showing up consistently for both families.',
        timeline: 'Serious commitment', family: 'Family-oriented', heritage: 'English & Sinhala',
        porondamScore: '17 / 20 · Compatible', tags: ['Hill Country', 'Violin', 'Cinema', 'Hiking'],
        plan: 'Pro', status: 'Verified',
      },
      {
        id: 'maya', name: 'Maya Lin', age: 27, location: 'Galle Fort', segment: 'abroad',
        profession: 'Pediatric Physician', harmony: 89, verified: true, porondamReady: false,
        active: 'Active 1h ago', image: IMAGES.maya,
        bio: 'Splitting time between Galle Fort and London. Loves watercolor sketching and handwritten letters.',
        promptQ: 'The quickest way to my heart is...',
        promptA: 'Honesty, gentle humor, and ginger tea after a long shift.',
        timeline: 'Toward marriage', family: 'Modern & caring', heritage: 'Diaspora · EN / SI',
        porondamScore: 'On request', tags: ['Galle Fort', 'Watercolor', 'Travel', 'Books'],
        plan: 'Pro', status: 'Pending',
      },
    ],
    matches: [
      {
        id: 'elena', name: 'Elena Vance', location: 'Colombo 07', image: IMAGES.elena,
        harmony: 94, unread: true, yourTurn: true, lastActive: '12m ago',
        messages: [
          { sender: 'coach', text: 'You both love quiet architecture walks and family Sundays. Start with one warm detail.', time: '10:02 AM' },
          { sender: 'them', text: 'Hi Claire! Loved your hill-country sketch photo. Favorite tea spot in Colombo 07?', time: '10:18 AM' },
        ],
      },
      {
        id: 'julian', name: 'Julian Mercer', location: 'Kandy', image: IMAGES.julian,
        harmony: 91, unread: false, yourTurn: false, lastActive: 'Online now',
        messages: [
          { sender: 'me', text: 'Your Kandy Lake view looked so calm. What are you practicing on violin this week?', time: 'Yesterday' },
          { sender: 'them', text: 'Thank you! A gentle Debussy transcription—perfect for rainy afternoons.', time: 'Yesterday' },
        ],
      },
      {
        id: 'maya', name: 'Maya Lin', location: 'Galle Fort', image: IMAGES.maya,
        harmony: 89, unread: true, yourTurn: true, lastActive: '1h ago',
        messages: [
          { sender: 'them', text: 'Back in Sri Lanka from London next month! Let’s compare Galle Fort cafés.', time: '2h ago' },
        ],
      },
    ],
    notifications: [
      { id: 'n1', group: 'today', cat: 'matches', title: 'New Mutual Match with Elena Vance', desc: '94% Harmony · Porondam Ready (18/20).', time: '12m ago', unread: true, route: 'chat', matchId: 'elena' },
      { id: 'n2', group: 'today', cat: 'messages', title: 'Maya Lin sent a message', desc: '"Back in Sri Lanka from London next month!"', time: '2h ago', unread: true, route: 'chat', matchId: 'maya' },
      { id: 'n3', group: 'earlier', cat: 'account', title: 'NIC & Photo Verification Approved', desc: 'Your Verified badge is now active.', time: 'Yesterday', unread: true, route: 'safety' },
      { id: 'n4', group: 'earlier', cat: 'account', title: 'Launch Celebration: 50% OFF Plans', desc: 'Commercial Bank slips reviewed within 2 hours.', time: '2 days ago', unread: false, route: 'membership' },
    ],
    reports: [
      { id: 'r1', member: 'David K. (#4491)', by: 'Nadeesha P.', reason: 'Financial solicitation', details: 'Asked to move to WhatsApp and requested investment transfer.', status: 'Open', time: '25m ago' },
      { id: 'r2', member: 'Sahan T. (#3820)', by: 'Amaya W.', reason: 'Misleading photos', details: 'Verification selfie did not match older travel portrait.', status: 'Open', time: '3h ago' },
      { id: 'r3', member: 'Ryan M. (#2104)', by: 'Dilani R.', reason: 'Disrespectful tone', details: 'Impatient follow-up after polite decline.', status: 'Resolved', time: 'Yesterday' },
    ],
    feedbacks: [
      { id: 'f1', author: 'Kavinda & Dilani', cat: 'Success Story', rating: 5, text: 'Hitch felt calm and respectful from day one. Porondam made family talks effortless.', time: '5h ago', avatar: IMAGES.elena, status: 'Reviewed' },
      { id: 'f2', author: 'Maya R.', cat: 'Feature Request', rating: 4.5, text: 'Would love an optional voice intro prompt before our first coffee date.', time: '2 days ago', avatar: IMAGES.maya, status: 'New' },
    ],
    prompts: [
      { id: 'p1', title: 'Warm Invitation — First Coffee', cat: 'starter', body: 'Notice one shared ritual and invite them to a calm daytime coffee with zero evening pressure.', uses: 1480, active: true },
      { id: 'p2', title: 'Attachment & Pacing Check-In', cat: 'reflection', body: 'Before replying, notice what felt steady and reassuring in their last message.', uses: 1190, active: true },
      { id: 'p3', title: 'Values Alignment — Marriage', cat: 'pacing', body: 'Ask what a peaceful Sunday looks like a year from now—curious, never an interview.', uses: 890, active: true },
    ],
    transfers: [
      { id: 't1', ref: '#HT-9042', name: 'Elena Vance', email: 'elena@hitch.lk', plan: 'Premium (50% OFF)', amount: 1500, slip: 'combank_9042.jpg', time: '18m ago', status: 'Pending' },
      { id: 't2', ref: '#HT-9041', name: 'Julian Mercer', email: 'julian@hitch.lk', plan: 'Pro (50% OFF)', amount: 900, slip: 'combank_9041.pdf', time: '1h ago', status: 'Pending' },
      { id: 't3', ref: '#HT-8839', name: 'Claire Bennett', email: 'claire@hitch.lk', plan: 'Pro (50% OFF)', amount: 900, slip: 'combank_8839.png', time: 'Aug 04, 2026', status: 'Approved' },
    ],
    likedIds: ['elena'],
    bookmarkedIds: [],
    superLikedIds: [],
    adminAlertPhone: '0766547997',
    intakeLogs: [
      {
        id: 'in-seed-1', eventType: 'signup', authMethod: 'Email',
        fullName: 'Elena Vance', email: 'elena.vance@hitch.lk', phone: '+94 77 312 8890',
        intention: 'Marriage-minded', city: 'Colombo 07', time: 'Today, 10:14 AM',
        status: 'Marked Sent',
      },
    ],
  };

  let state = loadState();
  let customLogoUrl = null;
  let customVideoUrl = null;
  let openFaq = 0;
  let lastSavedIntake = null;

  function normalizePhone(raw) {
    const d = String(raw || '').replace(/\D/g, '');
    if (d.startsWith('94')) return d;
    if (d.startsWith('0')) return `94${d.slice(1)}`;
    return `94${d}`;
  }

  function formatIntake(log) {
    return [
      `Hitch New ${log.eventType === 'signup' ? 'Sign Up' : 'Sign In'}`,
      `Name: ${log.fullName}`,
      log.email ? `Email: ${log.email}` : null,
      log.phone ? `Phone: ${log.phone}` : null,
      `Method: ${log.authMethod}`,
      log.intention ? `Intention: ${log.intention}` : null,
      log.city ? `City: ${log.city}` : null,
      `Time: ${log.time}`,
      '(Passwords/OTPs excluded for security.)',
    ].filter(Boolean).join('\n');
  }

  function waUrl(log) {
    return `https://wa.me/${normalizePhone(state.adminAlertPhone)}?text=${encodeURIComponent(formatIntake(log))}`;
  }

  function smsUrl(log) {
    return `sms:+${normalizePhone(state.adminAlertPhone)}?body=${encodeURIComponent(formatIntake(log))}`;
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      return saved ? Object.assign({}, defaultState, saved, { user: Object.assign({}, defaultState.user, saved.user || {}) }) : structuredClone(defaultState);
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toast(text, tone = 'pill-sage') {
    const root = document.getElementById('toast-root');
    const el = document.createElement('div');
    el.className = `toast ${tone}`;
    el.textContent = text;
    root.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function applyTheme() {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }

  function navigate(route, sub) {
    state.route = route;
    if (route === 'admin' && sub) state.adminTab = sub;
    if (route === 'chat' && sub) state.activeMatchId = sub;
    if (route === 'login' && sub) state.authMode = sub;
    window.location.hash = sub ? `#${route}/${sub}` : `#${route}`;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openModal(html) {
    const root = document.getElementById('modal-root');
    root.innerHTML = `<div class="modal-card glass-1">${html}</div>`;
    root.hidden = false;
    root.onclick = (e) => { if (e.target === root) closeModal(); };
  }

  function closeModal() {
    document.getElementById('modal-root').hidden = true;
  }

  function unreadAlerts() {
    return state.notifications.filter((n) => n.unread).length;
  }

  function logoSrc() {
    return customLogoUrl || IMAGES.logo;
  }

  function renderDock() {
    const labels = LANG[state.lang].nav;
    const count = unreadAlerts();
    const tabs = [
      ['discover', '⌂', labels[0]],
      ['matches', '♥', labels[1]],
      ['chat', '✉', labels[2]],
      ['notifications', '🔔', labels[3], count],
      ['safety', '🛡', labels[4]],
      ['profile', '☺', labels[5]],
    ];
    return `
      <nav class="bottom-dock glass-dock" aria-label="Main navigation">
        ${tabs.map(([id, icon, label, badge]) => `
          <button type="button" class="dock-item ${state.route === id ? 'active' : ''}" data-nav="${id}">
            <span style="font-size:0.95rem;line-height:1">${icon}</span>
            ${badge && badge > 0 && state.route !== id ? `<span class="dock-badge tabular">${badge}</span>` : ''}
            <span>${esc(label)}</span>
          </button>
        `).join('')}
      </nav>
    `;
  }

  function wrapMobile(inner, hideDock = false) {
    return `
      <div class="mobile-shell">
        <div class="desktop-top-bar">
          <button type="button" class="btn-glass" style="padding:0.3rem 0.75rem;font-size:0.72rem" data-nav="landing">← Landing</button>
          <span class="serif bold" style="letter-spacing:0.16em">HITCH</span>
          <button type="button" class="btn-glass" style="padding:0.3rem 0.75rem;font-size:0.72rem" data-nav="admin-login">Admin</button>
        </div>
        <main class="mobile-container ${hideDock ? 'no-dock' : ''} fade-up">${inner}</main>
        ${hideDock ? '' : renderDock()}
      </div>
    `;
  }

  function renderLanding() {
    const mediaHtml = customVideoUrl
      ? `<video src="${customVideoUrl}" autoplay loop muted playsinline></video>`
      : `<img src="${IMAGES.splash}" alt="" />`;

    return `
      <div class="landing-bg-media">${mediaHtml}<div class="landing-bg-veil"></div></div>
      <header class="landing-header">
        <div class="landing-nav glass-1">
          <button type="button" class="brand-mark" data-nav="landing">
            <img src="${logoSrc()}" alt="Hitch" />
            <span>HITCH</span>
          </button>
          <nav class="nav-links">
            <a href="#story">Our Story</a>
            <a href="#why">Why Hitch</a>
            <a href="#plans">Membership</a>
            <a href="#faq">Safety &amp; ID</a>
          </nav>
          <div class="row">
            <button type="button" class="btn-glass" style="padding:0.45rem 0.75rem;font-size:0.75rem" data-action="toggle-theme">${state.theme === 'dark' ? '☀' : '☾'}</button>
            <button type="button" class="btn-glass" style="padding:0.45rem 0.95rem;font-size:0.78rem" data-nav="login">Sign In</button>
            <button type="button" class="btn-obsidian" style="padding:0.48rem 1.05rem;font-size:0.78rem" data-nav="login" data-sub="signup">Join Hitch</button>
          </div>
        </div>
      </header>

      <main class="landing-main fade-up">
        <section id="story" class="hero">
          <div class="logo-plaque glass-1">
            <div class="logo-stage logo-growing" id="hero-logo-stage">
              <div class="logo-frame glass-2"><img src="${logoSrc()}" alt="Hitch mark" /></div>
              <span class="serif" style="font-size:2.1rem;font-weight:600;letter-spacing:0.22em">HITCH</span>
              <span class="xs muted" style="letter-spacing:0.2em;text-transform:uppercase">Every Moment Matters</span>
            </div>
            <div class="row wrap" style="justify-content:center">
              <button type="button" class="btn-glass" style="padding:0.35rem 0.75rem;font-size:0.7rem" data-action="replay-growth">↻ Replay Growth</button>
              <button type="button" class="btn-glass" style="padding:0.35rem 0.75rem;font-size:0.7rem" data-file="global-logo-input">Set Logo File</button>
              <button type="button" class="btn-glass" style="padding:0.35rem 0.75rem;font-size:0.7rem" data-file="global-video-input">Set BG Video</button>
            </div>
          </div>

          <span class="pill pill-rose" style="letter-spacing:0.14em;text-transform:uppercase">✦ Porondam Ready · Verified</span>
          <h1>Intentional love, crafted with <em style="color:var(--sage)">calm</em> and <em style="color:var(--rose)">quiet grace.</em></h1>
          <p>A refined, marriage-minded matchmaking sanctuary for Sri Lanka and the global diaspora—combining encrypted NIC &amp; Passport verification, optional Porondam compatibility, and an unhurried AI Relationship Coach.</p>

          <div class="row wrap" style="justify-content:center">
            <button type="button" class="btn-obsidian" style="padding:0.85rem 1.7rem;font-size:0.88rem" data-nav="discover">Explore Discover →</button>
            <button type="button" class="btn-glass" style="padding:0.85rem 1.4rem;font-size:0.88rem" data-nav="splash">Preview Splash</button>
            <a href="/" class="btn-glass" style="padding:0.85rem 1.2rem;font-size:0.82rem;text-decoration:none">React App ↗</a>
          </div>
        </section>

        <section id="why" class="grid-3">
          <article class="card glass-1">
            <span class="pill pill-sage" style="width:fit-content">Mindful Pacing</span>
            <h2 style="font-size:1.7rem">Rooted in Intent</h2>
            <p class="small muted" style="line-height:1.6">Every member clearly shares relationship timeline, family values, and cultural preferences.</p>
          </article>
          <article class="card glass-1">
            <span class="pill pill-gold" style="width:fit-content">Private by Default</span>
            <h2 style="font-size:1.7rem">Verified ID &amp; Privacy</h2>
            <p class="small muted" style="line-height:1.6">Phone OTP, live photo check, and encrypted NIC/Passport review protect every conversation.</p>
          </article>
          <article class="card glass-1">
            <span class="pill pill-rose" style="width:fit-content">Cultural Harmony</span>
            <h2 style="font-size:1.7rem">Porondam Ready</h2>
            <p class="small muted" style="line-height:1.6">Share horoscope compatibility strictly on your terms—private until you approve.</p>
          </article>
        </section>

        <section class="col" style="gap:1.25rem">
          <div class="row-between wrap">
            <div>
              <span class="xs bold" style="letter-spacing:0.16em;text-transform:uppercase;color:var(--rose)">Real Connections</span>
              <h2 style="font-size:2.3rem">Stories rooted in intent</h2>
            </div>
            <button type="button" class="btn-glass" style="padding:0.5rem 1rem;font-size:0.78rem" data-nav="matches">View Matches</button>
          </div>
          <div class="grid-3">
            ${[
              ['Kavinda & Dilani', 'Colombo 05 · Engaged 2026', 'Shared family values turned into a calm Sunday tea with both parents.', IMAGES.splash],
              ['Roshan & Amaya', 'Kandy & London · 2025', 'Hitch kept our privacy sacred across time zones.', IMAGES.julian],
              ['Nadeesha & Tharindu', 'Galle Fort · 11 Months', 'Verified IDs made it feel genuinely safe to open up again.', IMAGES.maya],
            ].map(([n, l, q, img]) => `
              <article class="story-card glass-1">
                <img src="${img}" alt="${esc(n)}" />
                <div class="col" style="padding:1.2rem;gap:0.35rem">
                  <h3 style="font-size:1.45rem">${esc(n)}</h3>
                  <span class="xs bold" style="color:var(--sage)">${esc(l)}</span>
                  <p class="small muted" style="font-style:italic;line-height:1.5">&ldquo;${esc(q)}&rdquo;</p>
                </div>
              </article>
            `).join('')}
          </div>
        </section>

        <section id="plans" class="col" style="gap:1.2rem">
          <div class="center col" style="align-items:center;gap:0.4rem">
            <span class="pill pill-gold">Launch Celebration · 50% OFF</span>
            <h2 style="font-size:2.35rem">Simple, transparent membership</h2>
          </div>
          <div class="grid-4">
            <div class="card glass-1" style="justify-content:space-between">
              <div class="col">
                <h3 style="font-size:1.55rem">Free</h3>
                <div class="serif bold tabular" style="font-size:2rem">Rs 0</div>
                <p class="xs muted">Explore calmly at your own pace</p>
              </div>
              <button type="button" class="btn-glass" style="padding:0.55rem;font-size:0.78rem" data-nav="login" data-sub="signup">Start Free</button>
            </div>
            ${PLANS.map((p) => `
              <div class="card glass-1" style="justify-content:space-between;${p.popular ? 'outline:2px solid rgba(47,82,64,0.45)' : ''}">
                <div class="col">
                  <div class="row-between"><h3 style="font-size:1.55rem">${p.name}</h3>${p.popular ? '<span class="pill pill-sage">Popular</span>' : ''}</div>
                  <div class="row tabular" style="align-items:baseline">
                    <span class="serif bold" style="font-size:2rem">Rs ${p.price.toLocaleString()}</span>
                    <span class="xs muted" style="text-decoration:line-through">Rs ${p.orig.toLocaleString()}</span>
                  </div>
                  <p class="xs muted">${p.desc}</p>
                </div>
                <button type="button" class="${p.popular ? 'btn-obsidian' : 'btn-glass'}" style="padding:0.55rem;font-size:0.78rem" data-nav="membership">Choose ${p.name}</button>
              </div>
            `).join('')}
          </div>
        </section>

        <section id="faq" class="col" style="max-width:740px;width:100%;margin:0 auto;gap:0.75rem">
          <h2 class="center" style="font-size:2.2rem;margin-bottom:0.4rem">Frequently asked questions</h2>
          ${FAQS.map(([q, a], idx) => `
            <div class="faq-item glass-1">
              <button type="button" class="faq-trigger" data-faq="${idx}">
                <span>${esc(q)}</span><span>${openFaq === idx ? '−' : '+'}</span>
              </button>
              ${openFaq === idx ? `<div class="faq-body">${esc(a)}</div>` : ''}
            </div>
          `).join('')}
        </section>

        <footer class="glass-1 row-between wrap" style="border-radius:1.5rem;padding:1.25rem 1.5rem;font-size:0.75rem">
          <div class="row">
            <img src="${logoSrc()}" alt="" style="width:22px;height:22px;object-fit:contain" />
            <span class="serif bold" style="font-size:1rem;letter-spacing:0.14em">HITCH</span>
            <span class="muted">· Pure HTML / CSS / JS Edition</span>
          </div>
          <div class="row wrap">
            <button type="button" class="muted" data-nav="safety">Safety Center</button>
            <button type="button" class="muted" data-action="open-legal">Privacy &amp; Terms</button>
            <button type="button" class="muted" data-nav="admin-login">Admin Portal</button>
          </div>
        </footer>
      </main>
    `;
  }

  function renderSplash() {
    return wrapMobile(`
      <div class="splash-frame">
        <img src="${IMAGES.splash}" alt="Couple by ocean" />
        <div class="splash-overlay"></div>
        <div class="row-between" style="position:relative;z-index:2">
          <span class="pill" style="background:rgba(255,255,255,0.85);color:#2f5240">✦ Intentional Dating</span>
          <button type="button" class="circle-btn" data-action="toggle-theme">${state.theme === 'dark' ? '☀' : '☾'}</button>
        </div>
        <div class="col center" style="position:relative;z-index:2;align-items:center">
          <div class="logo-frame logo-growing" style="background:rgba(255,255,255,0.86);backdrop-filter:blur(16px)">
            <img src="${logoSrc()}" alt="Hitch" />
          </div>
          <span class="serif" style="font-size:2.4rem;font-weight:600;letter-spacing:0.26em;color:#fff">HITCH</span>
          <span class="xs" style="color:rgba(255,255,255,0.82);letter-spacing:0.2em;text-transform:uppercase">Every Moment Matters</span>
        </div>
        <div class="col" style="position:relative;z-index:2;gap:0.7rem">
          <h1 class="center" style="font-size:2.55rem;color:#fff;line-height:1.06">Where intentional <em style="color:#cfe0d2">love</em> grows</h1>
          <button type="button" style="width:100%;padding:0.85rem;border-radius:999px;background:#cfe0d2;color:#101412;font-weight:600;font-size:0.88rem" data-nav="login" data-sub="signup">Get Started →</button>
          <button type="button" style="width:100%;padding:0.75rem;border-radius:999px;background:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.3);color:#fff;font-size:0.85rem" data-nav="login">Sign in</button>
        </div>
      </div>
    `, true);
  }

  function renderLogin() {
    const isSignIn = state.authMode === 'signin';
    return wrapMobile(`
      <div class="splash-frame" style="padding:1.1rem;min-height:690px;justify-content:flex-start;gap:1rem">
        <img src="${IMAGES.loginBg}" alt="" style="animation:none" />
        <div class="splash-overlay" style="background:linear-gradient(180deg,rgba(30,25,23,0.28),rgba(247,243,238,0.62),rgba(247,243,238,0.96))"></div>
        <div class="row-between" style="position:relative;z-index:2">
          <button type="button" class="circle-btn" data-nav="splash">←</button>
          <span class="pill glass-2" style="font-family:var(--font-serif);font-size:0.9rem;letter-spacing:0.16em">HITCH</span>
          <button type="button" class="circle-btn" data-action="toggle-theme">${state.theme === 'dark' ? '☀' : '☾'}</button>
        </div>
        <div class="card glass-1" style="position:relative;z-index:2;margin-top:auto;padding:1.35rem">
          ${lastSavedIntake ? `
            <div class="col" style="gap:0.75rem">
              <div class="row"><span class="pill pill-sage">✓ Saved</span><span class="xs muted">Ready for ${esc(state.adminAlertPhone)}</span></div>
              <h1 style="font-size:1.75rem">Details saved &amp; ready to send</h1>
              <div class="glass-2 col xs" style="padding:0.85rem;border-radius:1rem;gap:0.25rem">
                <div><strong>Name:</strong> ${esc(lastSavedIntake.fullName)}</div>
                ${lastSavedIntake.email ? `<div><strong>Email:</strong> ${esc(lastSavedIntake.email)}</div>` : ''}
                ${lastSavedIntake.phone ? `<div><strong>Phone:</strong> ${esc(lastSavedIntake.phone)}</div>` : ''}
                ${lastSavedIntake.city ? `<div><strong>City:</strong> ${esc(lastSavedIntake.city)}</div>` : ''}
                <div class="muted" style="margin-top:4px">Passwords/OTPs are never saved or forwarded.</div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.45rem">
                <a class="pill pill-sage" style="justify-content:center;padding:0.6rem;text-decoration:none" href="${waUrl(lastSavedIntake)}" target="_blank" rel="noopener noreferrer" data-mark-intake="${lastSavedIntake.id}">WhatsApp Admin</a>
                <a class="pill pill-gold" style="justify-content:center;padding:0.6rem;text-decoration:none" href="${smsUrl(lastSavedIntake)}" data-mark-intake="${lastSavedIntake.id}">SMS Admin</a>
              </div>
              <button type="button" class="btn-obsidian" style="padding:0.78rem;font-size:0.85rem" data-action="finish-auth">Continue to Discover →</button>
            </div>
          ` : `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;background:rgba(239,227,211,0.55);padding:4px;border-radius:999px">
              <button type="button" class="${isSignIn ? 'btn-obsidian' : ''}" style="padding:0.45rem;font-size:0.76rem;border-radius:999px" data-authmode="signin">Sign In</button>
              <button type="button" class="${!isSignIn ? 'btn-obsidian' : ''}" style="padding:0.45rem;font-size:0.76rem;border-radius:999px" data-authmode="signup">Create Account</button>
            </div>
            <h1 style="font-size:2rem">${isSignIn ? 'Welcome back' : 'Begin intentionally'}</h1>
            <form id="auth-form" class="col">
              ${isSignIn ? `
                <input class="input" type="email" name="email" value="claire.bennett@hitch.lk" required placeholder="Email" />
                <input class="input" type="tel" name="phone" placeholder="Phone (optional)" />
                <input class="input" type="password" name="password" required placeholder="Password" />
                <button type="submit" class="btn-obsidian" style="padding:0.8rem;font-size:0.88rem">Sign In</button>
                <button type="button" class="btn-glass" style="padding:0.65rem;font-size:0.78rem" data-nav="discover">Continue with Apple</button>
              ` : `
                <input class="input" type="text" name="fullName" required placeholder="Full Name" />
                <input class="input" type="email" name="email" required placeholder="Email" />
                <input class="input" type="tel" name="phone" required placeholder="Phone Number" />
                <select class="input" name="intent"><option>Marriage-minded</option><option>Meaningful dating</option></select>
                <select class="input" name="city"><option>Colombo</option><option>Kandy</option><option>Galle</option><option>London</option><option>Melbourne</option></select>
                <button type="submit" class="btn-obsidian" style="padding:0.8rem;font-size:0.88rem">Create Verified Profile</button>
              `}
            </form>
            <span class="xs muted center">Non-sensitive details are logged for concierge (${esc(state.adminAlertPhone)}).</span>
          `}
        </div>
      </div>
    `, true);
  }

  function renderDiscover() {
    const copy = LANG[state.lang];
    const pool = state.members.filter((m) => {
      if (state.discoverSegment !== 'all' && m.segment !== state.discoverSegment) return false;
      if (state.filterPorondam && !m.porondamReady) return false;
      return true;
    });
    const list = pool.length ? pool : state.members;
    const m = list[state.discoverIndex % list.length];
    const liked = state.likedIds.includes(m.id);
    const saved = state.bookmarkedIds.includes(m.id);

    return wrapMobile(`
      <header class="glass-1 row-between" style="border-radius:999px;padding:0.45rem 0.7rem">
        <div class="row">
          <img src="${logoSrc()}" alt="" style="width:24px;height:24px;object-fit:contain" />
          <span class="serif bold" style="font-size:1.15rem">${esc(copy.discover)}</span>
        </div>
        <div class="row" style="gap:0.35rem">
          <div class="glass-2 row" style="border-radius:999px;padding:2px;gap:2px">
            ${[['en', 'EN'], ['si', 'සිං'], ['ta', 'தமி']].map(([code, lbl]) => `
              <button type="button" data-lang="${code}" style="padding:0.2rem 0.45rem;border-radius:999px;font-size:0.62rem;font-weight:600;${state.lang === code ? 'background:var(--sage);color:#cfe0d2' : ''}">${lbl}</button>
            `).join('')}
          </div>
          <button type="button" class="circle-btn" style="width:30px;height:30px;font-size:0.75rem" data-action="toggle-filters">⚙</button>
          <button type="button" class="circle-btn" style="width:30px;height:30px;font-size:0.75rem" data-action="toggle-theme">${state.theme === 'dark' ? '☀' : '☾'}</button>
        </div>
      </header>

      ${state.discoverFiltersOpen ? `
        <div class="card glass-1" style="padding:0.9rem">
          <div class="row-between"><span class="small bold">Filters</span><button type="button" class="xs muted" data-action="toggle-filters">Done</button></div>
          <button type="button" class="pill ${state.filterPorondam ? 'pill-rose' : 'glass-2'}" style="width:fit-content;padding:0.4rem 0.85rem" data-action="toggle-porondam-filter">Porondam Ready Only</button>
        </div>
      ` : ''}

      <div class="glass-2" style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;border-radius:999px">
        ${[['daily', copy.daily], ['nearby', copy.nearby], ['abroad', copy.abroad]].map(([id, lbl]) => {
          const active = state.discoverSegment === id || (state.discoverSegment === 'all' && id === 'daily');
          return `<button type="button" class="${active ? 'btn-obsidian' : ''}" style="padding:0.45rem;font-size:0.72rem;border-radius:999px" data-seg="${id}">${esc(lbl)}</button>`;
        }).join('')}
      </div>

      <article class="glass-1" style="border-radius:2rem;overflow:hidden">
        <div class="discover-media">
          <img src="${m.image}" alt="${esc(m.name)}" class="${state.discoverLive ? 'live' : ''}" />
          <div class="discover-gradient"></div>
          <div class="row-between" style="position:absolute;top:0.8rem;left:0.8rem;right:0.8rem">
            <div class="row wrap">
              <span class="pill" style="background:rgba(255,255,255,0.9);color:#2f5240">✓ Verified</span>
              ${m.porondamReady ? '<span class="pill pill-rose">Porondam Ready</span>' : ''}
            </div>
            <button type="button" class="pill" style="background:rgba(0,0,0,0.45);color:#fff" data-action="toggle-live">${state.discoverLive ? 'Live Moment' : 'Still'}</button>
          </div>
          <div style="position:absolute;bottom:4rem;left:1rem;right:1rem;color:#fff">
            <div class="row-between">
              <h1 style="font-size:1.95rem">${esc(m.name)}, ${m.age}</h1>
              <span class="pill tabular" style="background:#cfe0d2;color:#101412">${m.harmony}%</span>
            </div>
            <div class="xs" style="opacity:0.9">${esc(m.location)} · ${esc(m.active)}</div>
          </div>
          <div class="action-bar">
            <button type="button" class="circle-btn" data-action="next-profile" aria-label="Pass">✕</button>
            <button type="button" class="circle-btn" style="${saved ? 'background:#d8b67e;color:#1e1917' : ''}" data-react="bookmark" data-id="${m.id}" aria-label="Save">★</button>
            <button type="button" class="circle-btn" style="width:44px;height:44px;${liked ? 'background:#8e4b62;color:#fff' : 'background:#f1dce2;color:#8e4b62'}" data-react="like" data-id="${m.id}" aria-label="Like">♥</button>
            <button type="button" class="circle-btn btn-obsidian" data-chat="${m.id}" aria-label="Chat">✉</button>
          </div>
        </div>

        <div class="col" style="padding:1.1rem;gap:0.85rem">
          <p class="small" style="line-height:1.55">${esc(m.bio)}</p>
          <form id="prompt-reply-form" data-id="${m.id}" class="glass-2 col" style="border-radius:1.1rem;padding:0.9rem">
            <span class="xs bold" style="text-transform:uppercase;letter-spacing:0.12em;color:var(--rose)">${esc(m.promptQ)}</span>
            <p class="serif" style="font-size:1.2rem;font-style:italic">&ldquo;${esc(m.promptA)}&rdquo;</p>
            <div class="row">
              <input class="input" name="reply" placeholder="Reply to ${esc(m.name.split(' ')[0])}..." style="border-radius:999px;padding:0.45rem 0.85rem" />
              <button type="submit" class="btn-obsidian" style="width:34px;height:34px;flex-shrink:0">→</button>
            </div>
          </form>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem">
            <div class="glass-2" style="padding:0.65rem;border-radius:1rem"><div class="xs muted">Timeline</div><div class="small bold">${esc(m.timeline)}</div></div>
            <div class="pill-rose" style="padding:0.65rem;border-radius:1rem"><div class="xs">Porondam</div><div class="small bold tabular">${esc(m.porondamScore)}</div></div>
          </div>
          <button type="button" class="btn-obsidian" style="padding:0.78rem;font-size:0.85rem" data-chat="${m.id}">${esc(copy.msg)}</button>
        </div>
      </article>
    `);
  }

  function renderMatches() {
    const q = state.matchQuery.toLowerCase();
    const list = state.matches.filter((m) => {
      if (state.matchFilter === 'unread' && !m.unread) return false;
      if (state.matchFilter === 'yourTurn' && !m.yourTurn) return false;
      if (q && !m.name.toLowerCase().includes(q) && !m.location.toLowerCase().includes(q)) return false;
      return true;
    });

    return wrapMobile(`
      <header class="row-between">
        <div class="row"><h1 style="font-size:2rem">Matches</h1><span class="pill pill-sage tabular">${state.matches.length} Mutual</span></div>
        <button type="button" class="circle-btn" style="width:34px;height:34px" data-action="toggle-theme">${state.theme === 'dark' ? '☀' : '☾'}</button>
      </header>
      <input class="input" id="match-search" type="search" value="${esc(state.matchQuery)}" placeholder="Search matches or city..." style="border-radius:999px" />
      <div class="row">
        ${[['all', 'All'], ['yourTurn', 'Your Turn'], ['unread', 'Unread']].map(([id, lbl]) => `
          <button type="button" class="${state.matchFilter === id ? 'btn-obsidian' : 'btn-glass'}" style="padding:0.4rem 0.9rem;font-size:0.72rem" data-mfilter="${id}">${lbl}</button>
        `).join('')}
      </div>
      <button type="button" class="glass-1 row-between" style="border-radius:1.4rem;padding:0.9rem;text-align:left" data-nav="membership">
        <div>
          <div class="serif bold" style="font-size:1.25rem">See Who Liked You</div>
          <div class="xs muted">7 verified members admired your profile</div>
        </div>
        <span style="color:var(--rose)">→</span>
      </button>
      <div class="col" style="gap:0.65rem">
        ${list.map((m) => {
          const last = m.messages[m.messages.length - 1];
          return `
            <button type="button" class="glass-1 row" style="border-radius:1.4rem;padding:0.75rem;text-align:left;width:100%" data-chat="${m.id}">
              <img src="${m.image}" alt="${esc(m.name)}" style="width:52px;height:52px;border-radius:1rem;object-fit:cover;flex-shrink:0" />
              <div style="flex:1;min-width:0">
                <div class="row-between"><span class="serif bold" style="font-size:1.2rem">${esc(m.name)}</span><span class="xs muted tabular">${esc(last?.time || '')}</span></div>
                <p class="xs muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(last?.text || 'Say hello!')}</p>
                <div class="row" style="margin-top:0.25rem"><span class="pill pill-sage tabular">${m.harmony}%</span>${m.yourTurn ? '<span class="pill pill-rose">Your turn</span>' : ''}</div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `);
  }

  function renderChat() {
    const thread = state.matches.find((m) => m.id === state.activeMatchId) || state.matches[0];
    return wrapMobile(`
      <header class="glass-1 row-between" style="border-radius:1.4rem;padding:0.55rem 0.75rem">
        <div class="row" style="min-width:0">
          <button type="button" class="circle-btn" style="width:32px;height:32px" data-nav="matches">←</button>
          <img src="${thread.image}" alt="" class="avatar-bezel" style="width:38px;height:38px;object-fit:cover" />
          <div style="min-width:0">
            <div class="serif bold" style="font-size:1.2rem;line-height:1">${esc(thread.name)}</div>
            <div class="xs muted">${esc(thread.lastActive)} · ${thread.harmony}%</div>
          </div>
        </div>
        <div class="row">
          <button type="button" class="circle-btn" style="width:32px;height:32px" data-action="toggle-coach">✦</button>
          <button type="button" class="circle-btn" style="width:32px;height:32px" data-action="toggle-theme">${state.theme === 'dark' ? '☀' : '☾'}</button>
        </div>
      </header>
      ${state.coachOpen ? `
        <div class="card glass-1" style="padding:0.9rem">
          <span class="xs bold" style="color:var(--sage)">✦ AI Relationship Coach Starters</span>
          ${[
            `What is your favorite quiet tea spot around ${thread.location}?`,
            'What does a peaceful Sunday look like for you?',
            'Would you enjoy a relaxed 15-minute video hello this week?',
          ].map((s) => `<button type="button" class="glass-2 small" style="padding:0.55rem 0.75rem;border-radius:0.9rem;text-align:left" data-starter="${esc(s)}">&ldquo;${esc(s)}&rdquo;</button>`).join('')}
        </div>
      ` : ''}
      <div class="pill-gold" style="padding:0.5rem 0.8rem;border-radius:0.9rem;font-size:0.7rem">Never share OTP codes or financial transfers in chat.</div>
      <div class="glass-1 chat-stream" style="border-radius:1.4rem;padding:0.9rem">
        ${thread.messages.map((msg) => `
          <div class="bubble ${msg.sender === 'me' ? 'bubble-me' : msg.sender === 'coach' ? 'bubble-coach pill-sage' : 'bubble-them'}">
            ${msg.sender === 'coach' ? '<div class="xs bold" style="margin-bottom:2px">✦ Coach Insight</div>' : ''}
            ${esc(msg.text)}
          </div>
        `).join('')}
      </div>
      <form id="chat-form" class="glass-1 row" style="border-radius:999px;padding:0.35rem 0.4rem 0.35rem 1rem">
        <input id="chat-input" name="text" placeholder="Write to ${esc(thread.name.split(' ')[0])}..." style="flex:1;background:transparent;border:0;outline:none;font-size:0.86rem" />
        <button type="submit" class="btn-obsidian" style="width:38px;height:38px">→</button>
      </form>
    `);
  }

  function renderNotifications() {
    const items = state.notifications.filter((n) => state.notifFilter === 'all' || n.cat === state.notifFilter);
    return wrapMobile(`
      <header class="row-between">
        <div class="row"><h1 style="font-size:2rem">Alerts</h1>${unreadAlerts() ? `<span class="pill pill-sage tabular">${unreadAlerts()} New</span>` : ''}</div>
        <button type="button" class="btn-glass" style="padding:0.4rem 0.75rem;font-size:0.7rem" data-action="mark-all-read">Mark all read</button>
      </header>
      <div class="row wrap">
        ${[['all', 'All'], ['matches', 'Matches'], ['messages', 'Messages'], ['account', 'Account']].map(([id, lbl]) => `
          <button type="button" class="${state.notifFilter === id ? 'btn-obsidian' : 'btn-glass'}" style="padding:0.38rem 0.85rem;font-size:0.72rem" data-nfilter="${id}">${lbl}</button>
        `).join('')}
      </div>
      <div class="col">
        ${items.map((n) => `
          <button type="button" class="glass-1 col" style="border-radius:1.4rem;padding:0.95rem;text-align:left;${n.unread ? 'outline:1px solid rgba(47,82,64,0.3)' : 'opacity:0.82'}" data-open-notif="${n.id}">
            <div class="row-between"><span class="serif bold" style="font-size:1.15rem">${esc(n.title)}</span>${n.unread ? '<span style="width:8px;height:8px;border-radius:50%;background:var(--sage)"></span>' : ''}</div>
            <p class="xs muted">${esc(n.desc)}</p>
            <span class="xs muted tabular">${esc(n.time)}</span>
          </button>
        `).join('')}
      </div>
    `);
  }

  function renderSafety() {
    return wrapMobile(`
      <header class="row-between">
        <h1 style="font-size:2rem">Safety Center</h1>
        <span class="pill pill-sage">✓ Protected</span>
      </header>
      <div class="pill-gold" style="padding:0.9rem;border-radius:1.3rem;font-size:0.75rem;line-height:1.5">
        <strong>Never share financial information.</strong> Hitch staff will never ask for OTPs or bank transfers in chat.
      </div>
      <div class="grid-3" style="grid-template-columns:repeat(3,1fr);gap:0.5rem">
        ${['Phone OTP', 'NIC / ID', 'Live Photo'].map((l) => `<div class="glass-1 center" style="border-radius:1.2rem;padding:0.75rem"><div class="xs bold">${l}</div><div class="xs" style="color:var(--sage);margin-top:0.2rem">✓ Verified</div></div>`).join('')}
      </div>
      <section class="card glass-1">
        <h2 style="font-size:1.5rem">Privacy Controls</h2>
        <div class="row-between"><span class="small">Hide exact distance</span><button type="button" class="switch ${state.hideDistance ? 'on' : ''}" data-toggle="hideDistance"></button></div>
        <div class="row-between"><span class="small">Verified matches only</span><button type="button" class="switch ${state.requireVerified ? 'on' : ''}" data-toggle="requireVerified"></button></div>
      </section>
      <section class="card glass-1">
        <h2 style="font-size:1.5rem">Report a Concern</h2>
        <form id="safety-report-form" class="col">
          <input class="input" name="member" required placeholder="Member name or ID" />
          <select class="input" name="reason"><option>Financial solicitation</option><option>Misleading photos</option><option>Disrespectful tone</option></select>
          <textarea class="input" name="details" rows="2" required placeholder="Describe what happened..."></textarea>
          <button type="submit" class="btn-obsidian" style="padding:0.72rem;font-size:0.84rem">Submit Confidential Report</button>
        </form>
      </section>
      <section class="card glass-1">
        <h2 style="font-size:1.4rem">Sri Lanka Emergency Lines</h2>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.5rem;text-align:center">
          <div class="glass-2" style="padding:0.6rem;border-radius:1rem"><div class="serif bold tabular" style="font-size:1.35rem">119</div><div class="xs muted">Police</div></div>
          <div class="glass-2" style="padding:0.6rem;border-radius:1rem"><div class="serif bold tabular" style="font-size:1.35rem">1938</div><div class="xs muted">Women Help</div></div>
          <div class="glass-2" style="padding:0.6rem;border-radius:1rem"><div class="serif bold tabular" style="font-size:1.35rem">110</div><div class="xs muted">Ambulance</div></div>
        </div>
        <div class="pill-sage row-between" style="padding:0.65rem 0.9rem;border-radius:1rem;font-size:0.75rem"><span>WhatsApp Concierge</span><strong class="tabular">076 654 7997</strong></div>
      </section>
    `);
  }

  function renderProfile() {
    const u = state.user;
    return wrapMobile(`
      <section class="glass-1" style="border-radius:2rem;overflow:hidden">
        <div style="position:relative;height:130px">
          <img src="${u.cover}" alt="Cover" style="width:100%;height:100%;object-fit:cover" />
          <button type="button" class="pill glass-2" style="position:absolute;top:0.65rem;left:0.65rem" data-file="global-cover-input">Edit cover</button>
          <button type="button" class="circle-btn" style="position:absolute;top:0.65rem;right:0.65rem;width:32px;height:32px" data-action="toggle-theme">${state.theme === 'dark' ? '☀' : '☾'}</button>
        </div>
        <div class="col" style="padding:0 1.1rem 1.2rem;margin-top:-2.8rem;position:relative">
          <div class="row-between" style="align-items:flex-end">
            <div class="avatar-bezel" style="width:86px;height:86px;cursor:pointer" data-file="global-avatar-input">
              <img src="${u.avatar}" alt="${esc(u.name)}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;border:2px solid #fff" />
            </div>
            <div class="row">
              <button type="button" class="btn-glass" style="padding:0.4rem 0.85rem;font-size:0.72rem" data-action="toggle-edit">${state.profileEditOpen ? 'Close' : 'Edit Profile'}</button>
              <button type="button" class="btn-obsidian" style="padding:0.42rem 0.85rem;font-size:0.72rem" data-nav="discover">View Card</button>
            </div>
          </div>
          <div>
            <h1 style="font-size:1.85rem">${esc(u.name)}, ${u.age} <span class="pill pill-sage" style="vertical-align:middle">Verified</span></h1>
            <p class="xs muted">${esc(u.role)} · ${esc(u.intent)}</p>
          </div>
          <div>
            <div class="row-between xs"><span class="muted">Completeness</span><strong class="tabular" style="color:var(--sage)">80%</strong></div>
            <div style="height:7px;border-radius:999px;background:rgba(239,227,211,0.7);overflow:hidden;margin-top:4px"><div style="width:80%;height:100%;background:linear-gradient(90deg,#2f5240,#d8b67e,#8e4b62)"></div></div>
          </div>
          ${state.profileEditOpen ? `
            <form id="profile-edit-form" class="glass-2 col" style="padding:0.85rem;border-radius:1.1rem">
              <input class="input" name="name" value="${esc(u.name)}" />
              <input class="input" name="role" value="${esc(u.role)}" />
              <button type="submit" class="btn-obsidian" style="padding:0.55rem;font-size:0.78rem">Save Changes</button>
            </form>
          ` : ''}
        </div>
      </section>

      <section class="card glass-1">
        <div class="row-between">
          <h2 style="font-size:1.45rem">Porondam &amp; Horoscope</h2>
          <button type="button" class="pill pill-rose" data-action="toggle-porondam-vis">${u.porondamMatchesOnly ? 'Matches Only' : 'On Request'}</button>
        </div>
        <div class="glass-2 row-between" style="padding:0.7rem 0.9rem;border-radius:1rem">
          <span class="xs bold">${esc(u.porondamFile)}</span>
          <button type="button" class="btn-glass" style="padding:0.3rem 0.7rem;font-size:0.7rem" data-file="global-porondam-input">Upload</button>
        </div>
      </section>

      <section class="card glass-1">
        <div class="row-between"><span class="small bold">Appearance</span><button type="button" class="btn-glass" style="padding:0.35rem 0.85rem;font-size:0.74rem" data-action="toggle-theme">${state.theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}</button></div>
        <div class="row" style="gap:0.5rem">
          <button type="button" class="pill-gold" style="flex:1;padding:0.75rem;border-radius:1rem;font-size:0.76rem;font-weight:600" data-nav="membership">Membership</button>
          <button type="button" class="pill-sage" style="flex:1;padding:0.75rem;border-radius:1rem;font-size:0.76rem;font-weight:600" data-nav="safety">Safety Center</button>
        </div>
      </section>

      <section class="card glass-1">
        <div class="row-between"><h2 style="font-size:1.4rem">Share Feedback</h2><button type="button" class="pill pill-rose" data-action="toggle-fb">${state.feedbackOpen ? 'Close' : 'Write Note'}</button></div>
        ${state.feedbackOpen ? `
          <form id="feedback-form" class="col">
            <div class="row">${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="circle-btn" style="width:32px;height:32px;${n <= state.feedbackRating ? 'background:#f1dce2;color:#8e4b62' : ''}" data-star="${n}">♥</button>`).join('')}</div>
            <textarea class="input" name="comment" rows="2" required placeholder="How has your Hitch experience felt?"></textarea>
            <button type="submit" class="btn-obsidian" style="padding:0.65rem;font-size:0.8rem">Send Feedback</button>
          </form>
        ` : ''}
      </section>
    `);
  }

  function renderMembership() {
    const plan = PLANS.find((p) => p.id === state.selectedPlan) || PLANS[1];
    return wrapMobile(`
      <header class="row-between">
        <div class="row"><button type="button" class="circle-btn" style="width:32px;height:32px" data-nav="profile">←</button><h1 style="font-size:1.9rem">Membership</h1></div>
        <button type="button" class="circle-btn" style="width:32px;height:32px" data-action="toggle-theme">${state.theme === 'dark' ? '☀' : '☾'}</button>
      </header>
      <div class="pill-gold" style="padding:0.9rem;border-radius:1.4rem"><div class="xs bold">✦ LAUNCH CELEBRATION · 50% OFF</div><div class="serif bold" style="font-size:1.25rem">Thoughtful plans for serious matches</div></div>
      <div class="col">
        ${PLANS.map((p) => `
          <button type="button" class="glass-1 card" style="text-align:left;${state.selectedPlan === p.id ? 'outline:2px solid var(--sage)' : ''}" data-plan="${p.id}">
            <div class="row-between"><span class="serif bold" style="font-size:1.45rem">${p.name}</span><span class="serif bold tabular" style="font-size:1.4rem">Rs ${p.price.toLocaleString()} <s class="xs muted">Rs ${p.orig.toLocaleString()}</s></span></div>
            <span class="xs muted">${esc(p.desc)}</span>
          </button>
        `).join('')}
      </div>
      <section class="card glass-1">
        <h2 style="font-size:1.45rem">Commercial Bank Transfer</h2>
        <div class="glass-2 col" style="padding:0.9rem;border-radius:1rem;gap:0.3rem">
          <div class="xs bold">Hitch Matchmaking Pvt.Ltd</div>
          <div class="xs muted">D.M.M.C.Dissanayaka</div>
          <div class="row-between"><strong class="tabular">Acc: 8011661999</strong><button type="button" class="pill pill-sage" data-action="copy-acc">Copy Acc</button></div>
        </div>
        <button type="button" class="btn-obsidian" style="padding:0.8rem;font-size:0.84rem" data-file="global-slip-input">Upload Slip · Rs ${plan.price.toLocaleString()}</button>
        ${state.lastSlipName ? `<div class="pill-sage" style="padding:0.55rem 0.85rem;border-radius:0.9rem;font-size:0.74rem">${esc(state.lastSlipName)} submitted to Admin Payments!</div>` : ''}
      </section>
      <div class="glass-1 row-between" style="border-radius:1.3rem;padding:0.85rem 1rem;font-size:0.74rem">
        <span>Invoice #HT-2026-08 · WhatsApp <strong class="tabular">076 654 7997</strong></span>
        <span class="pill pill-sage">Rs 900</span>
      </div>
    `);
  }

  function renderAdminLogin() {
    const creds = ADMIN_CREDS[state.adminRole];
    return `
      <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:1rem">
        <div class="col fade-up" style="width:100%;max-width:420px;gap:1rem">
          <div class="row-between">
            <button type="button" class="btn-glass" style="padding:0.45rem 0.9rem;font-size:0.75rem" data-nav="landing">← Back to Hitch</button>
            <button type="button" class="circle-btn" data-action="toggle-theme">${state.theme === 'dark' ? '☀' : '☾'}</button>
          </div>
          <div class="card glass-1" style="padding:1.8rem">
            <div class="col center" style="align-items:center">
              <div class="logo-frame glass-2" style="width:58px;height:58px;padding:0.45rem"><img src="${logoSrc()}" alt="" /></div>
              <h1 style="font-size:2rem">Admin Operations</h1>
              <span class="xs muted">Hitch Matchmaking Pvt.Ltd</span>
            </div>
            <div class="glass-2" style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;border-radius:999px">
              ${Object.keys(ADMIN_CREDS).map((r) => `<button type="button" class="${state.adminRole === r ? 'btn-obsidian' : ''}" style="padding:0.42rem;font-size:0.7rem;border-radius:999px" data-arole="${r}">${r === 'Super Admin' ? 'Super' : r}</button>`).join('')}
            </div>
            <form id="admin-login-form" class="col">
              <input class="input" name="email" value="${creds.email}" required />
              <input class="input" name="pass" type="password" value="${creds.pass}" required />
              <button type="submit" class="btn-obsidian" style="padding:0.8rem;font-size:0.86rem">Sign In as ${esc(state.adminRole)}</button>
            </form>
            <div class="xs muted center">Demo: ${creds.email} · ${creds.pass}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderAdminSidebar(activeSection) {
    const openReports = state.reports.filter((r) => r.status === 'Open').length;
    const pendingTr = state.transfers.filter((t) => t.status === 'Pending').length;
    return `
      <aside class="admin-sidebar glass-1">
        <button type="button" class="row" style="text-align:left" data-nav="landing">
          <img src="${logoSrc()}" alt="" style="width:32px;height:32px;object-fit:contain" />
          <div><div class="serif bold" style="font-size:1.3rem;letter-spacing:0.12em;line-height:1">HITCH</div><div class="xs muted">Operations</div></div>
        </button>
        <nav class="admin-nav">
          ${[['dashboard', 'Dashboard'], ['members', 'Members'], ['intakes', `Logins (${state.intakeLogs.filter((i) => i.status !== 'Marked Sent').length})`], ['reports', `Reports (${openReports})`], ['feedbacks', 'Feedback'], ['prompts', 'AI Prompts']].map(([id, lbl]) => `
            <button type="button" class="admin-nav-btn ${activeSection === 'portal' && state.adminTab === id ? 'active' : ''}" data-atab="${id}">${lbl}</button>
          `).join('')}
          <button type="button" class="admin-nav-btn ${activeSection === 'payments' ? 'active' : ''}" data-nav="admin-payments">Payments (${pendingTr})</button>
        </nav>
        <div class="row" style="padding-top:0.75rem;border-top:1px solid var(--border-soft)">
          <button type="button" class="btn-glass" style="flex:1;padding:0.45rem;font-size:0.72rem" data-nav="discover">App</button>
          <button type="button" class="btn-glass" style="flex:1;padding:0.45rem;font-size:0.72rem;color:var(--rose)" data-nav="admin-login">Sign Out</button>
        </div>
      </aside>
    `;
  }

  function renderAdminPortal() {
    let content = '';
    if (state.adminTab === 'dashboard') {
      const bars = [['Mon', 42], ['Tue', 58], ['Wed', 51], ['Thu', 74], ['Fri', 68], ['Sat', 92], ['Sun', 84]];
      content = `
        <div class="row-between wrap"><h1 style="font-size:2.3rem">Operations Overview</h1><button type="button" class="btn-glass" style="padding:0.45rem 0.9rem;font-size:0.76rem" data-action="toggle-theme">${state.theme === 'dark' ? '☀ Light' : '☾ Dark'}</button></div>
        <div class="grid-4">
          <div class="card glass-1"><span class="xs muted">Active Members</span><span class="serif bold tabular" style="font-size:2.2rem">12,480</span></div>
          <div class="card glass-1"><span class="xs muted">Verified Profiles</span><span class="serif bold tabular" style="font-size:2.2rem">94.2%</span></div>
          <div class="card glass-1"><span class="xs muted">Open Reports</span><span class="serif bold tabular" style="font-size:2.2rem;color:var(--rose)">${state.reports.filter((r) => r.status === 'Open').length}</span></div>
          <div class="card glass-1"><span class="xs muted">Pending Transfers</span><span class="serif bold tabular" style="font-size:2.2rem">${state.transfers.filter((t) => t.status === 'Pending').length}</span></div>
        </div>
        <section class="card glass-1">
          <h2 style="font-size:1.6rem">Daily Signups (7 Days)</h2>
          <div class="bar-chart">
            ${bars.map(([d, v]) => `<div class="bar-col"><span class="xs muted tabular">${v}</span><div class="bar-fill" style="height:${v}%"></div><span class="xs muted">${d}</span></div>`).join('')}
          </div>
        </section>
      `;
    } else if (state.adminTab === 'members') {
      content = `
        <h1 style="font-size:2.3rem">Members Directory</h1>
        <section class="glass-1" style="border-radius:1.5rem;overflow:hidden"><div class="table-wrap"><table>
          <thead><tr><th>Member</th><th>Location</th><th>Plan</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>${state.members.map((m) => `
            <tr><td><strong>${esc(m.name)}</strong></td><td>${esc(m.location)}</td><td><span class="pill pill-gold">${m.plan}</span></td>
            <td><span class="pill ${m.status === 'Verified' ? 'pill-sage' : 'pill-rose'}">${m.status}</span></td>
            <td>${m.status === 'Verified' ? '<span class="xs muted">Done</span>' : `<button type="button" class="btn-obsidian" style="padding:0.35rem 0.75rem;font-size:0.72rem" data-verify="${m.id}">Verify ID</button>`}</td></tr>
          `).join('')}</tbody>
        </table></div></section>
      `;
    } else if (state.adminTab === 'intakes') {
      content = `
        <h1 style="font-size:2.3rem">Customer Logins &amp; Leads</h1>
        <section class="card glass-1">
          <form id="admin-phone-form" class="row wrap">
            <input class="input tabular" style="max-width:220px" name="phone" value="${esc(state.adminAlertPhone)}" placeholder="0766547997" />
            <button type="submit" class="btn-obsidian" style="padding:0.6rem 1.1rem;font-size:0.78rem">Save Admin Phone</button>
          </form>
          <span class="xs muted">Browsers cannot send background SMS/WhatsApp silently. Tap WhatsApp or SMS below to forward any saved record to ${esc(state.adminAlertPhone)}.</span>
        </section>
        <div class="col">${state.intakeLogs.map((log) => `
          <article class="card glass-1">
            <div class="row-between wrap">
              <div class="row"><span class="pill ${log.eventType === 'signup' ? 'pill-sage' : 'pill-gold'}">${log.eventType === 'signup' ? 'Sign Up' : 'Sign In'}</span><strong>${esc(log.fullName)}</strong><span class="xs muted">${esc(log.time)}</span></div>
              <span class="pill ${log.status === 'Marked Sent' ? 'pill-sage' : 'pill-rose'}">${esc(log.status)}</span>
            </div>
            <div class="xs muted">Email: ${esc(log.email || '—')} · Phone: ${esc(log.phone || '—')} · City: ${esc(log.city || '—')}</div>
            <div class="row wrap">
              <a class="pill pill-gold" style="text-decoration:none" href="${smsUrl(log)}" data-mark-intake="${log.id}">SMS ${esc(state.adminAlertPhone)}</a>
              <a class="pill pill-sage" style="text-decoration:none" href="${waUrl(log)}" target="_blank" rel="noopener noreferrer" data-mark-intake="${log.id}">WhatsApp</a>
            </div>
          </article>
        `).join('')}</div>
      `;
    } else if (state.adminTab === 'reports') {
      content = `
        <h1 style="font-size:2.3rem">Safety Reports</h1>
        <div class="col">${state.reports.map((r) => `
          <article class="card glass-1">
            <div class="row-between wrap"><strong>${esc(r.member)} · ${esc(r.reason)}</strong><span class="pill ${r.status === 'Open' ? 'pill-rose' : 'pill-sage'}">${r.status}</span></div>
            <p class="small muted">${esc(r.details)}</p>
            <div class="row wrap"><button type="button" class="btn-glass" style="padding:0.35rem 0.75rem;font-size:0.72rem" data-rstatus="Resolved" data-rid="${r.id}">Dismiss</button>
            <button type="button" class="btn-obsidian" style="padding:0.35rem 0.75rem;font-size:0.72rem" data-rstatus="Suspended" data-rid="${r.id}">Suspend</button></div>
          </article>
        `).join('')}</div>
      `;
    } else if (state.adminTab === 'feedbacks') {
      content = `
        <h1 style="font-size:2.3rem">Customer Feedback</h1>
        <div class="col">${state.feedbacks.map((f) => `
          <article class="card glass-1">
            <div class="row-between wrap"><strong>${esc(f.author)} · ${f.rating} ★</strong><span class="pill pill-gold">${f.status}</span></div>
            <p class="small muted">&ldquo;${esc(f.text)}&rdquo;</p>
          </article>
        `).join('')}</div>
      `;
    } else {
      content = `
        <div class="row-between wrap"><h1 style="font-size:2.3rem">AI Coach Prompts</h1><button type="button" class="pill-gold pill" style="padding:0.5rem 0.9rem" data-action="toggle-new-prompt">+ New Prompt</button></div>
        ${state.newPromptOpen ? `<form id="new-prompt-form" class="card glass-1"><input class="input" name="title" required placeholder="Prompt title" /><textarea class="input" name="body" required rows="2" placeholder="System guidance..."></textarea><button type="submit" class="btn-obsidian" style="padding:0.6rem">Publish Prompt</button></form>` : ''}
        <div class="grid-3">${state.prompts.map((p) => `
          <article class="card glass-1" style="justify-content:space-between">
            <div class="col">
              <div class="row-between"><span class="pill pill-rose">${p.cat}</span><button type="button" class="pill ${p.active ? 'pill-sage' : 'glass-2'}" data-ptoggle="${p.id}">${p.active ? 'Active' : 'Draft'}</button></div>
              <h3 style="font-size:1.4rem">${esc(p.title)}</h3>
              <p class="small muted">&ldquo;${esc(p.body)}&rdquo;</p>
            </div>
            <span class="xs muted tabular">${p.uses} uses</span>
          </article>
        `).join('')}</div>
      `;
    }

    return `<div class="admin-shell fade-up">${renderAdminSidebar('portal')}<main class="admin-main">${content}</main></div>`;
  }

  function renderAdminPayments() {
    const approved = state.transfers.filter((t) => t.status === 'Approved').reduce((s, t) => s + t.amount, 0);
    return `
      <div class="admin-shell fade-up">
        ${renderAdminSidebar('payments')}
        <main class="admin-main">
          <div class="row-between wrap">
            <div><h1 style="font-size:2.3rem">Payments &amp; Bank Slips</h1><p class="small muted">Commercial Bank Acc 8011661999</p></div>
            <button type="button" class="btn-obsidian" style="padding:0.55rem 1.1rem;font-size:0.78rem" data-action="open-csv">Export Ledger CSV</button>
          </div>
          <div class="grid-3">
            <div class="card glass-1"><span class="xs muted">Confirmed This Month</span><span class="serif bold tabular" style="font-size:2.1rem">Rs ${(384000 + approved).toLocaleString()}</span></div>
            <div class="card glass-1"><span class="xs muted">Pending Transfers</span><span class="serif bold tabular" style="font-size:2.1rem;color:var(--rose)">${state.transfers.filter((t) => t.status === 'Pending').length}</span></div>
            <div class="card glass-1"><span class="xs muted">Active Paid Members</span><span class="serif bold tabular" style="font-size:2.1rem;color:var(--sage)">${412 + state.transfers.filter((t) => t.status === 'Approved').length}</span></div>
          </div>
          <section class="glass-1" style="border-radius:1.5rem;overflow:hidden"><div class="table-wrap"><table>
            <thead><tr><th>Ref</th><th>Member</th><th>Plan</th><th>Amount</th><th>Status</th><th>Slip</th></tr></thead>
            <tbody>${state.transfers.map((t) => `
              <tr>
                <td class="tabular"><strong>${esc(t.ref)}</strong><div class="xs muted">${esc(t.time)}</div></td>
                <td>${esc(t.name)}</td><td>${esc(t.plan)}</td><td class="tabular"><strong>Rs ${t.amount.toLocaleString()}</strong></td>
                <td><span class="pill ${t.status === 'Approved' ? 'pill-sage' : t.status === 'Declined' ? 'pill-rose' : 'pill-gold'}">${t.status}</span></td>
                <td><button type="button" class="btn-glass" style="padding:0.35rem 0.75rem;font-size:0.72rem" data-slip="${t.id}">View Slip</button></td>
              </tr>
            `).join('')}</tbody>
          </table></div></section>
        </main>
      </div>
    `;
  }

  function render() {
    applyTheme();
    const root = document.getElementById('app-root');
    const views = {
      landing: renderLanding,
      splash: renderSplash,
      login: renderLogin,
      discover: renderDiscover,
      matches: renderMatches,
      chat: renderChat,
      notifications: renderNotifications,
      safety: renderSafety,
      profile: renderProfile,
      membership: renderMembership,
      'admin-login': renderAdminLogin,
      admin: renderAdminPortal,
      'admin-payments': renderAdminPayments,
    };
    root.innerHTML = (views[state.route] || renderLanding)();
    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.onclick = () => navigate(el.dataset.nav, el.dataset.sub);
    });
    document.querySelectorAll('[data-file]').forEach((el) => {
      el.onclick = () => document.getElementById(el.dataset.file)?.click();
    });
    document.querySelectorAll('[data-lang]').forEach((el) => {
      el.onclick = () => { state.lang = el.dataset.lang; saveState(); render(); };
    });
    document.querySelectorAll('[data-seg]').forEach((el) => {
      el.onclick = () => { state.discoverSegment = el.dataset.seg; state.discoverIndex = 0; render(); };
    });
    document.querySelectorAll('[data-chat]').forEach((el) => {
      el.onclick = () => {
        const id = el.dataset.chat;
        const m = state.matches.find((x) => x.id === id);
        if (m) m.unread = false;
        navigate('chat', id);
      };
    });
    document.querySelectorAll('[data-react]').forEach((el) => {
      el.onclick = () => {
        const id = el.dataset.id;
        if (el.dataset.react === 'like') {
          state.likedIds = state.likedIds.includes(id) ? state.likedIds.filter((x) => x !== id) : [...state.likedIds, id];
          toast('Updated likes', 'pill-rose');
          state.discoverIndex++;
        } else {
          state.bookmarkedIds = state.bookmarkedIds.includes(id) ? state.bookmarkedIds.filter((x) => x !== id) : [...state.bookmarkedIds, id];
          toast('Saved to mindful list', 'pill-gold');
        }
        saveState(); render();
      };
    });
    document.querySelectorAll('[data-faq]').forEach((el) => {
      el.onclick = () => { const i = Number(el.dataset.faq); openFaq = openFaq === i ? null : i; render(); };
    });
    document.querySelectorAll('[data-authmode]').forEach((el) => {
      el.onclick = () => { state.authMode = el.dataset.authmode; render(); };
    });
    document.querySelectorAll('[data-mfilter]').forEach((el) => {
      el.onclick = () => { state.matchFilter = el.dataset.mfilter; render(); };
    });
    document.querySelectorAll('[data-nfilter]').forEach((el) => {
      el.onclick = () => { state.notifFilter = el.dataset.nfilter; render(); };
    });
    document.querySelectorAll('[data-open-notif]').forEach((el) => {
      el.onclick = () => {
        const n = state.notifications.find((x) => x.id === el.dataset.openNotif);
        if (!n) return;
        n.unread = false;
        navigate(n.route, n.matchId);
      };
    });
    document.querySelectorAll('[data-toggle]').forEach((el) => {
      el.onclick = () => { state[el.dataset.toggle] = !state[el.dataset.toggle]; saveState(); render(); };
    });
    document.querySelectorAll('[data-star]').forEach((el) => {
      el.onclick = () => { state.feedbackRating = Number(el.dataset.star); render(); };
    });
    document.querySelectorAll('[data-plan]').forEach((el) => {
      el.onclick = () => { state.selectedPlan = el.dataset.plan; render(); };
    });
    document.querySelectorAll('[data-arole]').forEach((el) => {
      el.onclick = () => { state.adminRole = el.dataset.arole; render(); };
    });
    document.querySelectorAll('[data-atab]').forEach((el) => {
      el.onclick = () => navigate('admin', el.dataset.atab);
    });
    document.querySelectorAll('[data-verify]').forEach((el) => {
      el.onclick = () => {
        const m = state.members.find((x) => x.id === el.dataset.verify);
        if (m) { m.status = 'Verified'; m.verified = true; toast('Member verified'); saveState(); render(); }
      };
    });
    document.querySelectorAll('[data-rstatus]').forEach((el) => {
      el.onclick = () => {
        const r = state.reports.find((x) => x.id === el.dataset.rid);
        if (r) { r.status = el.dataset.rstatus; toast(`Report marked ${r.status}`); saveState(); render(); }
      };
    });
    document.querySelectorAll('[data-ptoggle]').forEach((el) => {
      el.onclick = () => {
        const p = state.prompts.find((x) => x.id === el.dataset.ptoggle);
        if (p) { p.active = !p.active; saveState(); render(); }
      };
    });
    document.querySelectorAll('[data-starter]').forEach((el) => {
      el.onclick = () => {
        const input = document.getElementById('chat-input');
        state.coachOpen = false; render();
        const nextInput = document.getElementById('chat-input');
        if (nextInput) { nextInput.value = el.dataset.starter; nextInput.focus(); }
      };
    });
    document.querySelectorAll('[data-slip]').forEach((el) => {
      el.onclick = () => {
        const t = state.transfers.find((x) => x.id === el.dataset.slip);
        if (!t) return;
        openModal(`
          <div class="col" style="gap:0.9rem">
            <h2 style="font-size:1.9rem">${esc(t.ref)} · Transfer Slip</h2>
            <div class="glass-2 center col" style="padding:1.2rem;border-radius:1rem">
              <strong>${esc(t.slip)}</strong>
              <span class="xs muted">${esc(t.name)} · Rs ${t.amount.toLocaleString()}</span>
            </div>
            <div class="row" style="justify-content:flex-end">
              <button type="button" class="pill pill-rose" style="padding:0.55rem 1rem" id="modal-decline">Decline</button>
              <button type="button" class="btn-obsidian" style="padding:0.55rem 1.1rem" id="modal-approve">Approve</button>
            </div>
          </div>
        `);
        document.getElementById('modal-decline').onclick = () => { t.status = 'Declined'; saveState(); closeModal(); render(); toast('Transfer declined', 'pill-rose'); };
        document.getElementById('modal-approve').onclick = () => { t.status = 'Approved'; saveState(); closeModal(); render(); toast('Transfer approved'); };
      };
    });

    document.querySelectorAll('[data-action]').forEach((el) => {
      el.onclick = () => {
        const a = el.dataset.action;
        if (a === 'toggle-theme') { state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(); render(); }
        if (a === 'replay-growth') {
          const st = document.getElementById('hero-logo-stage');
          if (st) { st.classList.remove('logo-growing'); void st.offsetWidth; st.classList.add('logo-growing'); }
        }
        if (a === 'toggle-filters') { state.discoverFiltersOpen = !state.discoverFiltersOpen; render(); }
        if (a === 'toggle-porondam-filter') { state.filterPorondam = !state.filterPorondam; render(); }
        if (a === 'toggle-live') { state.discoverLive = !state.discoverLive; render(); }
        if (a === 'next-profile') { state.discoverIndex++; render(); }
        if (a === 'toggle-coach') { state.coachOpen = !state.coachOpen; render(); }
        if (a === 'mark-all-read') { state.notifications.forEach((n) => (n.unread = false)); saveState(); render(); toast('All alerts marked read'); }
        if (a === 'toggle-edit') { state.profileEditOpen = !state.profileEditOpen; render(); }
        if (a === 'toggle-porondam-vis') { state.user.porondamMatchesOnly = !state.user.porondamMatchesOnly; saveState(); render(); }
        if (a === 'toggle-fb') { state.feedbackOpen = !state.feedbackOpen; render(); }
        if (a === 'toggle-new-prompt') { state.newPromptOpen = !state.newPromptOpen; render(); }
        if (a === 'copy-acc') { navigator.clipboard?.writeText('8011661999').catch(() => {}); toast('Account 8011661999 copied', 'pill-gold'); }
        if (a === 'open-legal') {
          openModal(`
            <div class="col">
              <h2 style="font-size:1.9rem">Privacy &amp; Terms</h2>
              <p class="small muted">NIC &amp; Passport files are encrypted for verification only and never displayed publicly. Porondam charts remain opt-in and private.</p>
              <button type="button" class="btn-obsidian" style="align-self:flex-end;padding:0.55rem 1.2rem" id="close-legal">Understood</button>
            </div>
          `);
          document.getElementById('close-legal').onclick = closeModal;
        }
        if (a === 'open-csv') {
          const csv = 'Ref,Member,Plan,Amount,Status\n' + state.transfers.map((t) => `${t.ref},"${t.name}","${t.plan}",${t.amount},${t.status}`).join('\n');
          openModal(`
            <div class="col">
              <h2 style="font-size:1.9rem">Ledger CSV</h2>
              <pre class="glass-2 xs" style="padding:0.9rem;border-radius:1rem;overflow:auto">${esc(csv)}</pre>
              <button type="button" class="btn-obsidian" style="align-self:flex-end;padding:0.55rem 1.1rem" id="copy-csv">Copy CSV</button>
            </div>
          `);
          document.getElementById('copy-csv').onclick = () => { navigator.clipboard?.writeText(csv).catch(() => {}); toast('CSV copied'); closeModal(); };
        }
      };
    });

    const matchSearch = document.getElementById('match-search');
    if (matchSearch) matchSearch.oninput = (e) => { state.matchQuery = e.target.value; render(); document.getElementById('match-search')?.focus(); };

    document.querySelectorAll('[data-mark-intake]').forEach((el) => {
      el.onclick = () => {
        const log = state.intakeLogs.find((x) => x.id === el.dataset.markIntake);
        if (log) { log.status = 'Marked Sent'; saveState(); }
      };
    });

    document.querySelectorAll('[data-action]').forEach((el) => {
      if (el.dataset.action === 'finish-auth') {
        el.addEventListener('click', () => { lastSavedIntake = null; navigate('discover'); });
      }
    });

    document.getElementById('admin-phone-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = String(new FormData(e.target).get('phone') || '').trim();
      state.adminAlertPhone = val || '0766547997';
      saveState(); toast(`Saved admin phone: ${state.adminAlertPhone}`, 'pill-gold'); render();
    });

    document.getElementById('auth-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const isSignup = state.authMode === 'signup';
      const name = String(fd.get('fullName') || state.user.name).trim();
      if (isSignup) state.user.name = name;
      const log = {
        id: `in-${Date.now()}`,
        eventType: isSignup ? 'signup' : 'signin',
        authMethod: 'Email',
        fullName: name,
        email: String(fd.get('email') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        intention: String(fd.get('intent') || state.user.intent),
        city: String(fd.get('city') || 'Colombo'),
        time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
        status: 'Saved · Ready',
      };
      state.intakeLogs.unshift(log);
      lastSavedIntake = log;
      saveState();
      toast(`Details saved for admin (${state.adminAlertPhone})`);
      render();
    });

    document.getElementById('prompt-reply-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = new FormData(e.target).get('reply')?.toString().trim();
      if (!text) return;
      const id = e.target.dataset.id;
      const m = state.matches.find((x) => x.id === id);
      if (m) m.messages.push({ sender: 'me', text, time: 'Just now' });
      saveState(); toast('Reply sent!'); navigate('chat', id);
    });

    document.getElementById('chat-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = new FormData(e.target).get('text')?.toString().trim();
      if (!text) return;
      const thread = state.matches.find((m) => m.id === state.activeMatchId) || state.matches[0];
      thread.messages.push({ sender: 'me', text, time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) });
      saveState(); render();
    });

    document.getElementById('safety-report-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.reports.unshift({
        id: `r-${Date.now()}`, member: fd.get('member'), by: state.user.name,
        reason: fd.get('reason'), details: fd.get('details'), status: 'Open', time: 'Just now',
      });
      saveState(); toast('Report submitted to Trust & Safety'); render();
    });

    document.getElementById('profile-edit-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.user.name = String(fd.get('name') || state.user.name);
      state.user.role = String(fd.get('role') || state.user.role);
      state.profileEditOpen = false;
      saveState(); toast('Profile saved'); render();
    });

    document.getElementById('feedback-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = new FormData(e.target).get('comment')?.toString().trim();
      if (!text) return;
      state.feedbacks.unshift({
        id: `f-${Date.now()}`, author: state.user.name, cat: 'Member Note',
        rating: state.feedbackRating, text, time: 'Just now', avatar: state.user.avatar, status: 'New',
      });
      state.feedbackOpen = false;
      saveState(); toast('Feedback sent to Admin Portal!'); render();
    });

    document.getElementById('admin-login-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      toast(`Signed in as ${state.adminRole}`);
      navigate(state.adminRole === 'Finance' ? 'admin-payments' : 'admin', 'dashboard');
    });

    document.getElementById('new-prompt-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.prompts.unshift({
        id: `p-${Date.now()}`, title: String(fd.get('title')), cat: 'starter',
        body: String(fd.get('body')), uses: 0, active: true,
      });
      state.newPromptOpen = false;
      saveState(); toast('Published prompt'); render();
    });
  }

  // Global hidden file pickers
  document.getElementById('global-logo-input').onchange = (e) => {
    const f = e.target.files?.[0];
    if (f) { customLogoUrl = URL.createObjectURL(f); toast('Logo updated'); render(); }
  };
  document.getElementById('global-video-input').onchange = (e) => {
    const f = e.target.files?.[0];
    if (f) { customVideoUrl = URL.createObjectURL(f); toast('Background video updated'); render(); }
  };
  document.getElementById('global-cover-input').onchange = (e) => {
    const f = e.target.files?.[0];
    if (f) { state.user.cover = URL.createObjectURL(f); toast('Cover updated'); render(); }
  };
  document.getElementById('global-avatar-input').onchange = (e) => {
    const f = e.target.files?.[0];
    if (f) { state.user.avatar = URL.createObjectURL(f); toast('Portrait updated'); render(); }
  };
  document.getElementById('global-porondam-input').onchange = (e) => {
    const f = e.target.files?.[0];
    if (f) { state.user.porondamFile = `${f.name} · Uploaded`; saveState(); toast('Porondam chart uploaded'); render(); }
  };
  document.getElementById('global-slip-input').onchange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const plan = PLANS.find((p) => p.id === state.selectedPlan) || PLANS[1];
    state.lastSlipName = f.name;
    state.transfers.unshift({
      id: `t-${Date.now()}`, ref: `#HT-${Math.floor(9050 + Math.random() * 900)}`,
      name: state.user.name, email: 'claire@hitch.lk', plan: `${plan.name} (50% OFF)`,
      amount: plan.price, slip: f.name, time: 'Just now', status: 'Pending',
    });
    saveState(); toast('Transfer slip submitted!', 'pill-gold'); render();
  };

  window.addEventListener('hashchange', () => {
    const raw = window.location.hash.replace(/^#/, '');
    if (!raw) return;
    const [r, sub] = raw.split('/');
    state.route = r;
    if (r === 'admin' && sub) state.adminTab = sub;
    if (r === 'chat' && sub) state.activeMatchId = sub;
    render();
  });

  // Boot from initial hash if present
  const initRaw = window.location.hash.replace(/^#/, '');
  if (initRaw) {
    const [r, sub] = initRaw.split('/');
    state.route = r;
    if (r === 'admin' && sub) state.adminTab = sub;
    if (r === 'chat' && sub) state.activeMatchId = sub;
  }
  render();
})();
