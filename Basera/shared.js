/* ============================================================
   shared.js — Basera Realtors
   Drop this ONE file into every page and add the one-liner below.
   Adds: Dark Mode (purple), Hindi/English toggle, AI Chatbot
   ============================================================ */

(function () {

  /* ──────────────────────────────────────────
     1. CSS — injected into <head> automatically
     Keeps your existing colors in light mode.
     Dark mode uses purple undertones as requested.
  ────────────────────────────────────────── */
  const css = `
    /* ── DARK MODE VARIABLES ── */
    body.dark-mode {
      background: #0f0d1a !important;
      color: #e8e6f0 !important;
    }
    body.dark-mode .navbar,
    body.dark-mode header.navbar {
      background: #12101f !important;
      border-bottom: 1px solid rgba(123,124,255,0.2);
    }
    body.dark-mode .section,
    body.dark-mode .sidebar,
    body.dark-mode .categories,
    body.dark-mode .about,
    body.dark-mode .price-card {
      background: #1a1628 !important;
      color: #e8e6f0 !important;
    }
    body.dark-mode .property-content {
      background: #1a1628 !important;
      color: #e8e6f0 !important;
    }
    body.dark-mode .stat-item {
      background: #231e35 !important;
    }
    body.dark-mode .card {
      background: #1a1628 !important;
    }
    body.dark-mode .sidebar input {
      background: #231e35 !important;
      color: #e8e6f0 !important;
      border-color: rgba(123,124,255,0.3) !important;
    }
    body.dark-mode .tabs {
      border-color: rgba(123,124,255,0.2) !important;
    }
    body.dark-mode .section hr {
      border-color: rgba(123,124,255,0.15) !important;
    }
    body.dark-mode .footer,
    body.dark-mode footer.footer {
      background: #080610 !important;
    }
    body.dark-mode .about-left p,
    body.dark-mode .about-left h2 {
      color: #e8e6f0 !important;
    }
    body.dark-mode .location,
    body.dark-mode .meta,
    body.dark-mode .listing-hero p {
      color: #a89cc0 !important;
    }
    body.dark-mode .contact-form input,
    body.dark-mode .contact-form textarea {
      background: #1a1628 !important;
      color: #e8e6f0 !important;
      border-color: rgba(123,124,255,0.3) !important;
    }

    /* ── DARK MODE TOGGLE BUTTON ── */
    #basera-dark-btn {
      background: transparent;
      border: 1.5px solid rgba(123,124,255,0.5);
      border-radius: 20px;
      padding: 5px 12px;
      cursor: pointer;
      font-size: 14px;
      color: #f2f1ef;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: all 0.2s;
      white-space: nowrap;
    }
    #basera-dark-btn:hover {
      background: rgba(123,124,255,0.15);
      border-color: #7b7cff;
    }

    /* ── LANGUAGE TOGGLE ── */
    #basera-lang-btn {
      background: transparent;
      border: 1.5px solid rgba(123,124,255,0.5);
      border-radius: 20px;
      padding: 5px 12px;
      cursor: pointer;
      font-size: 13px;
      color: #f2f1ef;
      font-weight: 600;
      transition: all 0.2s;
      white-space: nowrap;
    }
    #basera-lang-btn:hover {
      background: rgba(123,124,255,0.15);
      border-color: #7b7cff;
    }

    /* ── NAVBAR CONTROLS WRAPPER ── */
    #basera-controls {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-left: 16px;
    }

    /* ── HAMBURGER (mobile) ── */
    #basera-hamburger {
      display: none;
      background: transparent;
      border: none;
      cursor: pointer;
      flex-direction: column;
      gap: 5px;
      padding: 4px;
    }
    #basera-hamburger span {
      display: block;
      width: 24px;
      height: 2px;
      background: #f2f1ef;
      border-radius: 2px;
      transition: all 0.3s;
    }
    #basera-hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
    #basera-hamburger.open span:nth-child(2) { opacity: 0; }
    #basera-hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

    @media (max-width: 768px) {
      #basera-hamburger { display: flex !important; }
      .nav-menu {
        display: none !important;
        position: fixed !important;
        top: 70px !important;
        left: 0 !important;
        width: 100% !important;
        background: #191b2a !important;
        flex-direction: column !important;
        padding: 20px 8% !important;
        gap: 20px !important;
        z-index: 999 !important;
        border-top: 1px solid rgba(123,124,255,0.2) !important;
      }
      .nav-menu.mobile-open { display: flex !important; }
      body.dark-mode .nav-menu { background: #12101f !important; }
      #basera-controls { gap: 6px; }
      #basera-dark-btn span.btn-label { display: none; }
      #basera-lang-btn { padding: 5px 8px; font-size: 12px; }
      .btn-call { display: none; }
    }

    /* ── CHATBOT BUBBLE ── */
    #basera-chat-bubble {
      position: fixed;
      bottom: 28px;
      right: 28px;
      width: 56px;
      height: 56px;
      background: #7b7cff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 9999;
      box-shadow: 0 4px 20px rgba(123,124,255,0.5);
      transition: transform 0.2s, box-shadow 0.2s;
      border: none;
      font-size: 24px;
    }
    #basera-chat-bubble:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 28px rgba(123,124,255,0.7);
    }
    #basera-chat-bubble .chat-badge {
      position: absolute;
      top: -4px;
      right: -4px;
      width: 16px;
      height: 16px;
      background: #ff5c3a;
      border-radius: 50%;
      border: 2px solid #0f0d1a;
      display: none;
    }
    #basera-chat-bubble .chat-badge.visible { display: block; }

    /* ── CHATBOT PANEL ── */
    #basera-chat-panel {
      position: fixed;
      bottom: 94px;
      right: 28px;
      width: 340px;
      height: 500px;
      background: #fff;
      border-radius: 18px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.2);
      display: flex;
      flex-direction: column;
      z-index: 9998;
      overflow: hidden;
      transform: scale(0.85) translateY(20px);
      opacity: 0;
      pointer-events: none;
      transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
      border: 1px solid rgba(123,124,255,0.2);
    }
    #basera-chat-panel.open {
      transform: scale(1) translateY(0);
      opacity: 1;
      pointer-events: all;
    }
    body.dark-mode #basera-chat-panel {
      background: #1a1628;
      border-color: rgba(123,124,255,0.3);
    }
    .bc-header {
      background: linear-gradient(135deg, #191b2a, #231845);
      padding: 14px 16px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .bc-avatar {
      width: 34px;
      height: 34px;
      background: #7b7cff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      flex-shrink: 0;
    }
    .bc-title { font-size: 14px; font-weight: 600; color: #fff; }
    .bc-sub { font-size: 11px; color: #a89cc0; display: flex; align-items: center; gap: 5px; margin-top: 1px; }
    .bc-dot { width: 6px; height: 6px; background: #4ade80; border-radius: 50%; display: inline-block; }
    .bc-close {
      margin-left: auto;
      background: transparent;
      border: none;
      color: #a89cc0;
      cursor: pointer;
      font-size: 18px;
      line-height: 1;
      padding: 0 4px;
    }
    .bc-close:hover { color: #fff; }
    .bc-msgs {
      flex: 1;
      overflow-y: auto;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      scroll-behavior: smooth;
    }
    .bc-msgs::-webkit-scrollbar { width: 4px; }
    .bc-msgs::-webkit-scrollbar-thumb { background: rgba(123,124,255,0.3); border-radius: 2px; }
    .bc-msg { max-width: 90%; }
    .bc-msg.bot { align-self: flex-start; }
    .bc-msg.user { align-self: flex-end; }
    .bc-bubble {
      padding: 9px 13px;
      border-radius: 12px;
      font-size: 13px;
      line-height: 1.5;
    }
    .bc-msg.bot .bc-bubble {
      background: #f2f1ef;
      color: #23283c;
      border-bottom-left-radius: 3px;
    }
    body.dark-mode .bc-msg.bot .bc-bubble {
      background: #231e35;
      color: #e8e6f0;
    }
    .bc-msg.user .bc-bubble {
      background: #7b7cff;
      color: #fff;
      border-bottom-right-radius: 3px;
    }
    .bc-time { font-size: 10px; color: #aaa; margin-top: 3px; padding: 0 3px; }
    .bc-msg.user .bc-time { text-align: right; }
    .bc-qr {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 7px;
    }
    .bc-qr-btn {
      background: #fff;
      border: 1px solid rgba(123,124,255,0.4);
      border-radius: 14px;
      padding: 4px 10px;
      font-size: 11px;
      color: #7b7cff;
      cursor: pointer;
      transition: all 0.2s;
    }
    body.dark-mode .bc-qr-btn { background: #231e35; }
    .bc-qr-btn:hover { background: #7b7cff; color: #fff; border-color: #7b7cff; }
    .bc-prop-card {
      background: rgba(123,124,255,0.08);
      border: 1px solid rgba(123,124,255,0.2);
      border-radius: 8px;
      padding: 8px 10px;
      margin-top: 5px;
    }
    .bc-prop-name { font-size: 12px; font-weight: 600; color: #7b7cff; }
    .bc-prop-detail { font-size: 11px; color: #888; margin-top: 2px; }
    .bc-typing {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 10px 14px;
      background: #f2f1ef;
      border-radius: 12px;
      border-bottom-left-radius: 3px;
      width: fit-content;
    }
    body.dark-mode .bc-typing { background: #231e35; }
    .bc-typing-dot {
      width: 6px; height: 6px;
      background: #7b7cff;
      border-radius: 50%;
      animation: bcBlink 1.2s infinite;
    }
    .bc-typing-dot:nth-child(2) { animation-delay: 0.2s; }
    .bc-typing-dot:nth-child(3) { animation-delay: 0.4s; }
    @keyframes bcBlink {
      0%,80%,100% { opacity: 0.3; transform: scale(0.9); }
      40% { opacity: 1; transform: scale(1); }
    }
    .bc-input-area {
      padding: 12px;
      border-top: 1px solid rgba(123,124,255,0.15);
      display: flex;
      gap: 8px;
      align-items: center;
    }
    .bc-input-area input {
      flex: 1;
      background: #f2f1ef;
      border: 1px solid rgba(123,124,255,0.2);
      border-radius: 20px;
      padding: 8px 14px;
      font-size: 13px;
      outline: none;
      color: #23283c;
      font-family: 'Segoe UI', sans-serif;
    }
    body.dark-mode .bc-input-area input {
      background: #231e35;
      color: #e8e6f0;
    }
    .bc-input-area input:focus { border-color: #7b7cff; }
    .bc-send {
      width: 34px; height: 34px;
      background: #7b7cff;
      border: none;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      color: #fff;
      flex-shrink: 0;
      transition: background 0.2s, transform 0.1s;
    }
    .bc-send:hover { background: #5a5cff; }
    .bc-send:active { transform: scale(0.93); }

    @media (max-width: 480px) {
      #basera-chat-panel { width: calc(100vw - 40px); right: 20px; }
      #basera-chat-bubble { right: 20px; bottom: 20px; }
    }
  `;

  const styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  /* ──────────────────────────────────────────
     2. PROPERTY DATA — used by chatbot
     Add/edit properties here as you grow
  ────────────────────────────────────────── */
  const PROPERTIES = [
    { name: 'WestSky Apartments', location: 'Andheri West, Mumbai', price: '₹5 Cr', type: 'apartment', bhk: 2, area: 1200, url: 'westsky.html', tags: ['Sea View', 'Under Construction'] },
    { name: 'Krishna Residency',  location: 'Bandra, Mumbai',       price: '₹4 Cr', type: 'apartment', bhk: 2, area: 1100, url: 'krishna.html', tags: ['Ready to Move'] },
    { name: 'Supriya Heights',    location: 'Powai, Mumbai',        price: '₹3.5 Cr', type: 'apartment', bhk: 3, area: 1500, url: 'supriya.html', tags: ['Prime Location'] },
    { name: 'Sun Heights',        location: 'Goregaon, Mumbai',     price: '₹2 Cr', type: 'apartment', bhk: 1, area: 900,  url: '#', tags: ['Affordable'] },
    { name: 'Willow Creek Villa', location: 'Lonavala, Maharashtra', price: '₹15 Cr', type: 'villa', bhk: 3, area: 1200, url: 'willowcreek.html', tags: ['Ready to Move', 'Nature'] },
    { name: 'Serendipity Villa',  location: 'Mahabaleshwar, Maharashtra', price: '₹12 Cr', type: 'villa', bhk: 4, area: 5000, url: 'serendipity.html', tags: ['Luxury'] },
    { name: 'Wildflower Villa',   location: 'Pune, Maharashtra',    price: '₹8 Cr',  type: 'villa', bhk: 3, area: 2260, url: 'wildflower.html', tags: ['Modern'] },
    { name: 'Hearthstone Villa',  location: 'Mahabaleshwar, Maharashtra', price: '₹10 Cr', type: 'villa', bhk: 3, area: 2100, url: 'hearthstone.html', tags: ['Scenic'] },
  ];

  /* ──────────────────────────────────────────
     3. TRANSLATIONS — Hindi / English
  ────────────────────────────────────────── */
  const TRANSLATIONS = {
    en: {
      heroH1:        'Find ur own Basera',
      heroSearch:    'Search for properties...',
      categoriesH2:  'Property Categories',
      aboutH2:       'About Us',
      aboutP:        'Basera Realtors is a premier real estate company dedicated to helping you find your perfect home. With years of experience in the industry, we pride ourselves on our commitment to customer satisfaction and our extensive portfolio of properties.',
      servicesH2:    'Our Services',
      propertiesH2:  'Featured Properties',
      contactH2:     'Contact Us',
      contactName:   'Name',
      contactEmail:  'Email',
      contactMsg:    'Message',
      contactBtn:    'Send Message',
      statSold:      'Properties Sold',
      statClients:   'Happy Clients',
      statAwards:    'Awards Won',
      statYears:     'Years of Experience',
      enquireH2:     'Enquire Now',
      enquireSub:    'Get best deals & offers',
      enquireBtn:    'Request Callback',
      chatPlaceholder: 'Ask about budget, location, BHK...',
      listingHeroApt: 'Luxury Apartments',
      listingHeroVilla: 'Luxury Villa',
      listingSubApt: 'Find your perfect home in Mumbai',
      listingSubVilla: 'Discover the perfect luxury villa in Maharashtra',
      footerTagline: 'Helping you find premium homes with trust and transparency.',
      callBtn:       '+91 456367272',
    },
    hi: {
      heroH1:        'अपना बसेरा खोजें',
      heroSearch:    'संपत्ति खोजें...',
      categoriesH2:  'संपत्ति श्रेणियां',
      aboutH2:       'हमारे बारे में',
      aboutP:        'बसेरा रियल्टर्स एक अग्रणी रियल एस्टेट कंपनी है जो आपको आपका सपनों का घर दिलाने के लिए समर्पित है। हम ग्राहक संतुष्टि और विस्तृत संपत्ति पोर्टफोलियो के लिए प्रतिबद्ध हैं।',
      servicesH2:    'हमारी सेवाएं',
      propertiesH2:  'चुनिंदा संपत्तियां',
      contactH2:     'संपर्क करें',
      contactName:   'नाम',
      contactEmail:  'ईमेल',
      contactMsg:    'संदेश',
      contactBtn:    'संदेश भेजें',
      statSold:      'बेची गई संपत्तियां',
      statClients:   'संतुष्ट ग्राहक',
      statAwards:    'पुरस्कार',
      statYears:     'वर्षों का अनुभव',
      enquireH2:     'अभी पूछताछ करें',
      enquireSub:    'सर्वोत्तम डील पाएं',
      enquireBtn:    'कॉलबैक अनुरोध करें',
      chatPlaceholder: 'बजट, स्थान, BHK पूछें...',
      listingHeroApt: 'लक्जरी अपार्टमेंट',
      listingHeroVilla: 'लक्जरी विला',
      listingSubApt: 'मुंबई में अपना सही घर खोजें',
      listingSubVilla: 'महाराष्ट्र में अपना विला खोजें',
      footerTagline: 'विश्वास और पारदर्शिता के साथ प्रीमियम घर दिलाते हैं।',
      callBtn:       '+91 456367272',
    }
  };

  let currentLang = localStorage.getItem('basera-lang') || 'en';

  /* ──────────────────────────────────────────
     4. INJECT CONTROLS INTO NAVBAR
  ────────────────────────────────────────── */
  function injectNavbarControls() {
    const navbar = document.querySelector('.navbar, header.navbar');
    if (!navbar) return;

    // Hamburger button
    const ham = document.createElement('button');
    ham.id = 'basera-hamburger';
    ham.setAttribute('aria-label', 'Menu');
    ham.innerHTML = '<span></span><span></span><span></span>';
    ham.addEventListener('click', () => {
      const menu = navbar.querySelector('.nav-menu');
      if (menu) menu.classList.toggle('mobile-open');
      ham.classList.toggle('open');
    });
    navbar.appendChild(ham);

    // Controls wrapper (dark + lang)
    const controls = document.createElement('div');
    controls.id = 'basera-controls';

    // Dark mode button
    const darkBtn = document.createElement('button');
    darkBtn.id = 'basera-dark-btn';
    darkBtn.innerHTML = '🌙 <span class="btn-label">Dark</span>';
    darkBtn.title = 'Toggle dark mode';
    darkBtn.addEventListener('click', toggleDark);
    controls.appendChild(darkBtn);

    // Language button
    const langBtn = document.createElement('button');
    langBtn.id = 'basera-lang-btn';
    langBtn.textContent = currentLang === 'en' ? 'हि' : 'EN';
    langBtn.title = 'Switch language';
    langBtn.addEventListener('click', toggleLang);
    controls.appendChild(langBtn);

    navbar.appendChild(controls);

    // Apply saved dark mode
    if (localStorage.getItem('basera-dark') === '1') {
      document.body.classList.add('dark-mode');
      darkBtn.innerHTML = '☀️ <span class="btn-label">Light</span>';
    }

    // Apply saved language
    applyLang(currentLang);
  }

  /* ──────────────────────────────────────────
     5. DARK MODE
  ────────────────────────────────────────── */
  function toggleDark() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('basera-dark', isDark ? '1' : '0');
    const btn = document.getElementById('basera-dark-btn');
    if (btn) btn.innerHTML = isDark ? '☀️ <span class="btn-label">Light</span>' : '🌙 <span class="btn-label">Dark</span>';
  }

  /* ──────────────────────────────────────────
     6. LANGUAGE TOGGLE
     Uses data-en / data-hi attributes if present,
     otherwise applies smart selector-based swaps
  ────────────────────────────────────────── */
  function toggleLang() {
    currentLang = currentLang === 'en' ? 'hi' : 'en';
    localStorage.setItem('basera-lang', currentLang);
    const btn = document.getElementById('basera-lang-btn');
    if (btn) btn.textContent = currentLang === 'en' ? 'हि' : 'EN';
    applyLang(currentLang);
  }

  function applyLang(lang) {
    const t = TRANSLATIONS[lang];

    // data-en / data-hi attributes (you can add these manually to any element)
    document.querySelectorAll('[data-en]').forEach(el => {
      el.textContent = lang === 'en' ? el.dataset.en : (el.dataset.hi || el.dataset.en);
    });

    // Smart automatic swaps by selector for home.html
    function setText(sel, key) {
      const el = document.querySelector(sel);
      if (el && t[key]) el.textContent = t[key];
    }
    function setPlaceholder(sel, key) {
      const el = document.querySelector(sel);
      if (el && t[key]) el.placeholder = t[key];
    }

    setText('.hero h1', 'heroH1');
    setText('.categories h2', 'categoriesH2');
    setText('.about-left h2', 'aboutH2');
    setText('.about-left > p', 'aboutP');
    setText('.services h2', 'servicesH2');
    setText('.properties h2', 'propertiesH2');
    setText('.contact h2', 'contactH2');
    setText('.listing-hero h1', lang === 'en'
      ? (window.location.href.includes('villa') ? 'listingHeroVilla' : 'listingHeroApt')
      : (window.location.href.includes('villa') ? 'listingHeroVilla' : 'listingHeroApt'));

    setPlaceholder('.search input', 'heroSearch');
    setPlaceholder('.contact-form input[type="text"]', 'contactName');
    setPlaceholder('.contact-form input[type="email"]', 'contactEmail');
    setPlaceholder('.contact-form textarea', 'contactMsg');
    setPlaceholder('#bc-input', 'chatPlaceholder');

    const submitBtn = document.querySelector('.contact-form button[type="submit"]');
    if (submitBtn) submitBtn.textContent = t.contactBtn;

    // Sidebar enquire
    setText('.sidebar h2', 'enquireH2');
    setText('.sidebar > p', 'enquireSub');
    const sideBtn = document.querySelector('.sidebar > button');
    if (sideBtn) sideBtn.textContent = t.enquireBtn;

    // Stat items
    const statPs = document.querySelectorAll('.stat-item p');
    const statKeys = ['statSold', 'statClients', 'statAwards', 'statYears'];
    statPs.forEach((p, i) => { if (t[statKeys[i]]) p.textContent = t[statKeys[i]]; });

    // Footer tagline
    setText('.footer-container > div:first-child p', 'footerTagline');
  }

  /* ──────────────────────────────────────────
     7. AI CHATBOT
  ────────────────────────────────────────── */
  function injectChatbot() {
    // Bubble button
    const bubble = document.createElement('button');
    bubble.id = 'basera-chat-bubble';
    bubble.setAttribute('aria-label', 'Chat with us');
    bubble.innerHTML = '🏠<div class="chat-badge" id="bc-badge"></div>';
    bubble.addEventListener('click', toggleChat);
    document.body.appendChild(bubble);

    // Show badge after 3s to hint at chatbot
    setTimeout(() => {
      const badge = document.getElementById('bc-badge');
      if (badge) badge.classList.add('visible');
    }, 3000);

    // Panel
    const panel = document.createElement('div');
    panel.id = 'basera-chat-panel';
    panel.innerHTML = `
      <div class="bc-header">
        <div class="bc-avatar">🏠</div>
        <div>
          <div class="bc-title">Basera AI Assistant</div>
          <div class="bc-sub"><span class="bc-dot"></span> Online — Ask me anything</div>
        </div>
        <button class="bc-close" onclick="document.getElementById('basera-chat-panel').classList.remove('open')" aria-label="Close">✕</button>
      </div>
      <div class="bc-msgs" id="bc-msgs"></div>
      <div class="bc-input-area">
        <input type="text" id="bc-input" placeholder="Ask about budget, location, BHK..." />
        <button class="bc-send" id="bc-send" aria-label="Send">➤</button>
      </div>
    `;
    document.body.appendChild(panel);

    document.getElementById('bc-send').addEventListener('click', sendChatMsg);
    document.getElementById('bc-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') sendChatMsg();
    });

    // Welcome message
    setTimeout(() => {
      addBotMsg(
        'Namaste! 🙏 I'm your Basera AI assistant.\n\nTell me your <b>budget</b>, preferred <b>location</b>, and <b>BHK type</b> — I\'ll find the best match for you!',
        ['Apartments in Mumbai', 'Villas under ₹12 Cr', '2 BHK options', 'Ready to move']
      );
    }, 800);
  }

  function toggleChat() {
    const panel = document.getElementById('basera-chat-panel');
    panel.classList.toggle('open');
    const badge = document.getElementById('bc-badge');
    if (badge) badge.classList.remove('visible');
    if (panel.classList.contains('open')) {
      setTimeout(() => document.getElementById('bc-input').focus(), 300);
    }
  }

  let chatHistory = [];

  function addBotMsg(text, quickReplies, propResults) {
    const msgs = document.getElementById('bc-msgs');
    const div = document.createElement('div');
    div.className = 'bc-msg bot';

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let html = `<div class="bc-bubble">${text.replace(/\n/g, '<br>')}</div>`;

    if (propResults && propResults.length) {
      html += propResults.map(p => `
        <div class="bc-prop-card">
          <div class="bc-prop-name"><a href="${p.url}" style="color:#7b7cff;text-decoration:none;">${p.name} →</a></div>
          <div class="bc-prop-detail">${p.price} · ${p.location} · ${p.bhk} BHK · ${p.area} sq ft</div>
        </div>
      `).join('');
    }

    if (quickReplies && quickReplies.length) {
      html += `<div class="bc-qr">${quickReplies.map(q =>
        `<button class="bc-qr-btn" onclick="window.__baseraQR('${q}')">${q}</button>`
      ).join('')}</div>`;
    }

    html += `<div class="bc-time">${time}</div>`;
    div.innerHTML = html;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function addUserMsg(text) {
    const msgs = document.getElementById('bc-msgs');
    const div = document.createElement('div');
    div.className = 'bc-msg user';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    div.innerHTML = `<div class="bc-bubble">${text}</div><div class="bc-time">${time}</div>`;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function showTyping() {
    const msgs = document.getElementById('bc-msgs');
    const div = document.createElement('div');
    div.className = 'bc-msg bot';
    div.id = 'bc-typing';
    div.innerHTML = `<div class="bc-typing"><span class="bc-typing-dot"></span><span class="bc-typing-dot"></span><span class="bc-typing-dot"></span></div>`;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function hideTyping() {
    const t = document.getElementById('bc-typing');
    if (t) t.remove();
  }

  // Quick reply handler — exposed globally
  window.__baseraQR = function (text) {
    document.getElementById('bc-input').value = text;
    sendChatMsg();
  };

  function filterProperties(msg) {
    const m = msg.toLowerCase();
    let results = [...PROPERTIES];

    if (m.includes('villa')) results = results.filter(p => p.type === 'villa');
    else if (m.includes('apartment') || m.includes('flat') || m.includes('bhk')) {
      if (!m.includes('villa')) results = results.filter(p => p.type === 'apartment');
    }

    const bhkMatch = m.match(/(\d)\s*bhk/);
    if (bhkMatch) results = results.filter(p => p.bhk === parseInt(bhkMatch[1]));

    if (m.includes('mumbai')) results = results.filter(p => p.location.toLowerCase().includes('mumbai'));
    if (m.includes('pune')) results = results.filter(p => p.location.toLowerCase().includes('pune'));
    if (m.includes('lonavala')) results = results.filter(p => p.location.toLowerCase().includes('lonavala'));
    if (m.includes('mahabaleshwar')) results = results.filter(p => p.location.toLowerCase().includes('mahabaleshwar'));

    // Budget parsing
    const crMatch = m.match(/(\d+)\s*cr/);
    const lacMatch = m.match(/(\d+)\s*(lac|lakh)/);
    if (crMatch) {
      const maxCr = parseInt(crMatch[1]);
      results = results.filter(p => {
        const priceNum = parseFloat(p.price.replace('₹', '').replace('Cr', '').trim());
        return priceNum <= maxCr;
      });
    }

    if (m.includes('ready') || m.includes('move')) {
      results = results.filter(p => p.tags.some(t => t.toLowerCase().includes('ready')));
    }

    return results.slice(0, 3);
  }

  async function sendChatMsg() {
    const input = document.getElementById('bc-input');
    const msg = input.value.trim();
    if (!msg) return;
    input.value = '';

    addUserMsg(msg);
    chatHistory.push({ role: 'user', content: msg });

    showTyping();

    const filteredProps = filterProperties(msg);
    const propsContext = PROPERTIES.map(p =>
      `${p.name} | ${p.location} | ${p.price} | ${p.bhk} BHK | ${p.area} sqft | ${p.type} | tags: ${p.tags.join(', ')}`
    ).join('\n');

    const systemPrompt = `You are a friendly real estate assistant for Basera Realtors, a Mumbai-based property company. 
You help clients find properties based on their budget, location preference, and BHK requirement.
Available properties:
${propsContext}

Keep responses SHORT (2-3 sentences max). Be warm and helpful. 
If the user mentions a budget or location, suggest matching properties from the list.
Always end with a follow-up question to understand their needs better.
Do NOT make up properties not in the list. Respond in the same language the user writes in (Hindi or English).`;

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 300,
          system: systemPrompt,
          messages: chatHistory.slice(-6) // keep last 3 exchanges
        })
      });

      const data = await response.json();
      hideTyping();

      const reply = data.content?.[0]?.text || "I'm having trouble connecting. Please call us at +91 456367272!";
      chatHistory.push({ role: 'assistant', content: reply });

      const qr = filteredProps.length
        ? ['Schedule site visit', 'More details', 'Other budget?']
        : ['Apartments in Mumbai', 'Villas under ₹12 Cr', 'Ready to move'];

      addBotMsg(reply, qr, filteredProps.length ? filteredProps : null);

    } catch (err) {
      hideTyping();
      addBotMsg(
        "Sorry, I'm having trouble right now. Please call us directly at <b>+91 456367272</b> and we'll be happy to help!",
        ['View Apartments', 'View Villas']
      );
    }
  }

  /* ──────────────────────────────────────────
     8. MOBILE RESPONSIVE FIXES
     (for pages that don't have media queries)
  ────────────────────────────────────────── */
  const responsiveCSS = `
    @media (max-width: 900px) {
      .container {
        grid-template-columns: 1fr !important;
      }
      .sidebar {
        position: relative !important;
        top: 0 !important;
      }
    }
    @media (max-width: 768px) {
      .hero { border-radius: 0 !important; }
      .about {
        flex-direction: column !important;
        gap: 30px !important;
        padding: 30px !important;
      }
      .about-right { height: 260px !important; width: 100% !important; }
      .category-list { flex-direction: column !important; }
      .Property-items { flex-direction: column !important; }
      .service-list { flex-direction: column !important; }
      .stats { grid-template-columns: 1fr 1fr !important; }
      .contact-form input,
      .contact-form textarea { width: 90% !important; }
      .card { flex-direction: column !important; }
      .card img { width: 100% !important; height: 200px !important; }
      .grid { grid-template-columns: 1fr !important; }
      .search { width: 90% !important; }
    }
    @media (max-width: 600px) {
      .apartment-grid {
        grid-template-columns: 1fr !important;
      }
      .property-content {
        position: relative !important;
        bottom: 0 !important;
        left: 0 !important;
        transform: none !important;
        width: 100% !important;
        border-radius: 0 0 20px 20px !important;
      }
      .hero-overlay h1 { font-size: 24px !important; }
      .about-left h2 { font-size: 26px !important; }
    }
  `;
  const respStyle = document.createElement('style');
  respStyle.textContent = responsiveCSS;
  document.head.appendChild(respStyle);

  /* ──────────────────────────────────────────
     9. INIT — runs when DOM is ready
  ────────────────────────────────────────── */
  function init() {
    injectNavbarControls();
    injectChatbot();

    // Re-apply dark if saved
    if (localStorage.getItem('basera-dark') === '1') {
      document.body.classList.add('dark-mode');
    }

    // Re-apply language if saved
    if (currentLang === 'hi') applyLang('hi');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
