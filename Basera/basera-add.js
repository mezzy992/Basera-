/* ============================================================
   basera-add.js  — drop-in features for every Basera page
   No changes to your existing HTML needed except:
   1. <link rel="stylesheet" href="basera-add.css"> in <head>
   2. <script src="basera-add.js"></script> before </body>
   ============================================================ */

(function () {

  /* ── PROPERTY DATA (edit here as your listings grow) ── */
  var PROPS = [
    { name:'WestSky Apartments', loc:'Andheri West, Mumbai', price:'5',  bhk:2, area:1200, type:'apartment', url:'westsky.html' },
    { name:'Krishna Residency',  loc:'Bandra, Mumbai',       price:'4',  bhk:2, area:1100, type:'apartment', url:'krishna.html' },
    { name:'Supriya Heights',    loc:'Powai, Mumbai',        price:'3.5',bhk:3, area:1500, type:'apartment', url:'supriya.html' },
    { name:'Sun Heights',        loc:'Goregaon, Mumbai',     price:'2',  bhk:1, area:900,  type:'apartment', url:'#' },
    { name:'Willow Creek Villa', loc:'Lonavala',             price:'15', bhk:3, area:1200, type:'villa', url:'willowcreek.html' },
    { name:'Serendipity Villa',  loc:'Mahabaleshwar',        price:'12', bhk:4, area:5000, type:'villa', url:'serendipity.html' },
    { name:'Wildflower Villa',   loc:'Pune',                 price:'8',  bhk:3, area:2260, type:'villa', url:'wildflower.html' },
    { name:'Hearthstone Villa',  loc:'Mahabaleshwar',        price:'10', bhk:3, area:2100, type:'villa', url:'hearthstone.html' },
  ];

  /* ── STATE ── */
  var isDark = localStorage.getItem('b-dark') === '1';
  var lang   = localStorage.getItem('b-lang') || 'en';
  var chatOpen = false;

  /* ════════════════════════════════
     1. INJECT NAVBAR BUTTONS
     Appends to existing navbar —
     works on ALL your pages
  ════════════════════════════════ */
  function injectNav() {
    var navbar = document.querySelector('header.navbar, .navbar');
    if (!navbar) return;

    /* Dark button */
    var darkBtn = document.createElement('button');
    darkBtn.id = 'b-dark';
    darkBtn.innerHTML = isDark ? '&#9728; <span class="b-label">Light</span>' : '&#9790; <span class="b-label">Dark</span>';
    darkBtn.title = 'Toggle dark mode';
    darkBtn.onclick = toggleDark;
    navbar.appendChild(darkBtn);

    /* Lang button */
    var langBtn = document.createElement('button');
    langBtn.id = 'b-lang';
    langBtn.textContent = lang === 'en' ? 'हि' : 'EN';
    langBtn.title = 'Switch language';
    langBtn.onclick = toggleLang;
    navbar.appendChild(langBtn);

    /* Hamburger */
    var ham = document.createElement('button');
    ham.id = 'b-ham';
    ham.setAttribute('aria-label', 'Menu');
    ham.innerHTML = '<span></span><span></span><span></span>';
    ham.onclick = toggleMenu;
    navbar.appendChild(ham);
  }

  /* ════════════════════════════════
     2. DARK MODE
  ════════════════════════════════ */
  function applyDark() {
    document.body.classList.toggle('dark', isDark);
    var btn = document.getElementById('b-dark');
    if (btn) btn.innerHTML = isDark
      ? '&#9728; <span class="b-label">Light</span>'
      : '&#9790; <span class="b-label">Dark</span>';
  }

  function toggleDark() {
    isDark = !isDark;
    localStorage.setItem('b-dark', isDark ? '1' : '0');
    applyDark();
  }

  /* ════════════════════════════════
     3. LANGUAGE TOGGLE
     Uses data-en / data-hi on any
     element you want translated.
     Also handles common selectors
     automatically.
  ════════════════════════════════ */
  var LABELS = {
    en: {
      heroH1:       'Find ur own Basera',
      searchPH:     'Search for properties...',
      catH2:        'Property Categories',
      aboutH2:      'About Us',
      servicesH2:   'Our Services',
      propsH2:      'Featured Properties',
      contactH2:    'Contact Us',
      contactBtn:   'Send Message',
      enquireH2:    'Enquire Now',
      enquireSub:   'Get best deals & offers',
      enquireBtn:   'Request Callback',
      stat0: 'Properties Sold', stat1: 'Happy Clients',
      stat2: 'Awards Won',      stat3: 'Years of Experience',
      chatPH:       'Ask about budget, location, BHK...',
      listApt:      'Luxury Apartments',
      listVilla:    'Luxury Villa',
    },
    hi: {
      heroH1:       'अपना बसेरा खोजें',
      searchPH:     'संपत्ति खोजें...',
      catH2:        'संपत्ति श्रेणियां',
      aboutH2:      'हमारे बारे में',
      servicesH2:   'हमारी सेवाएं',
      propsH2:      'चुनिंदा संपत्तियां',
      contactH2:    'संपर्क करें',
      contactBtn:   'संदेश भेजें',
      enquireH2:    'अभी पूछताछ करें',
      enquireSub:   'सर्वोत्तम डील पाएं',
      enquireBtn:   'कॉलबैक अनुरोध करें',
      stat0: 'बेची गई संपत्तियां', stat1: 'संतुष्ट ग्राहक',
      stat2: 'पुरस्कार जीते',      stat3: 'वर्षों का अनुभव',
      chatPH:       'बजट, स्थान, BHK पूछें...',
      listApt:      'लक्जरी अपार्टमेंट',
      listVilla:    'लक्जरी विला',
    }
  };

  function applyLang() {
    var t = LABELS[lang];
    var btn = document.getElementById('b-lang');
    if (btn) btn.textContent = lang === 'en' ? 'हि' : 'EN';

    /* data-en / data-hi attributes — works on ANY element you tag */
    document.querySelectorAll('[data-en]').forEach(function(el) {
      var val = lang === 'en' ? el.dataset.en : (el.dataset.hi || el.dataset.en);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = val;
      else el.textContent = val;
    });

    /* Auto selectors */
    function setText(sel, key) {
      var el = document.querySelector(sel);
      if (el && t[key]) el.textContent = t[key];
    }
    function setPH(sel, key) {
      var el = document.querySelector(sel);
      if (el && t[key]) el.placeholder = t[key];
    }

    setText('.hero h1',          'heroH1');
    setText('.categories h2',    'catH2');
    setText('.about-left h2',    'aboutH2');
    setText('.services h2',      'servicesH2');
    setText('.properties h2',    'propsH2');
    setText('.contact h2',       'contactH2');
    setText('.listing-hero h1',  window.location.href.includes('villa') ? 'listVilla' : 'listApt');
    setText('.sidebar h2',       'enquireH2');

    var sideP = document.querySelector('.sidebar > p');
    if (sideP) sideP.textContent = t.enquireSub;

    var sideBtn = document.querySelector('.sidebar > button');
    if (sideBtn) sideBtn.textContent = t.enquireBtn;

    var submitBtn = document.querySelector('.contact-form button[type="submit"]');
    if (submitBtn) submitBtn.textContent = t.contactBtn;

    var statPs = document.querySelectorAll('.stat-item p');
    statPs.forEach(function(p, i) { if (t['stat'+i]) p.textContent = t['stat'+i]; });

    setPH('.search input',                          'searchPH');
    setPH('.contact-form input[type="text"]',       'contactName');
    setPH('.contact-form input[type="email"]',      'contactEmail');
    setPH('.contact-form textarea',                 'contactMsg');
    setPH('#bcp-input',                             'chatPH');
  }

  function toggleLang() {
    lang = lang === 'en' ? 'hi' : 'en';
    localStorage.setItem('b-lang', lang);
    applyLang();
  }

  /* ════════════════════════════════
     4. HAMBURGER MENU
  ════════════════════════════════ */
  function toggleMenu() {
    var menu = document.querySelector('.nav-menu');
    var ham  = document.getElementById('b-ham');
    if (menu) menu.classList.toggle('b-open');
    if (ham)  ham.classList.toggle('open');
  }

  /* ════════════════════════════════
     5. CHATBOT
  ════════════════════════════════ */
  function injectChatbot() {
    /* Bubble */
    var bubble = document.createElement('button');
    bubble.id = 'b-bubble';
    bubble.setAttribute('aria-label', 'Chat');
    bubble.innerHTML = '&#127968;<div id="b-notif"></div>';
    bubble.onclick = toggleChat;
    document.body.appendChild(bubble);

    setTimeout(function() {
      var n = document.getElementById('b-notif');
      if (n && !chatOpen) n.style.display = 'block';
    }, 3000);

    /* Panel */
    var panel = document.createElement('div');
    panel.id = 'b-panel';
    panel.innerHTML =
      '<div class="bcp-head">' +
        '<div class="bcp-avatar">&#127968;</div>' +
        '<div>' +
          '<div class="bcp-title">Basera AI Assistant</div>' +
          '<div class="bcp-sub"><span class="bcp-dot"></span> Online</div>' +
        '</div>' +
        '<button class="bcp-close" id="bcp-close">&#10005;</button>' +
      '</div>' +
      '<div class="bcp-msgs" id="bcp-msgs"></div>' +
      '<div class="bcp-foot">' +
        '<input type="text" id="bcp-input" placeholder="Ask about budget, location, BHK...">' +
        '<button class="bcp-send" id="bcp-send">&#10148;</button>' +
      '</div>';
    document.body.appendChild(panel);

    document.getElementById('bcp-close').onclick = toggleChat;
    document.getElementById('bcp-send').onclick  = sendMsg;
    document.getElementById('bcp-input').addEventListener('keydown', function(e) {
      if (e.key === 'Enter') sendMsg();
    });

    /* Welcome */
    setTimeout(function() {
      addBot(
        'Namaste! &#127917; I\'m your Basera assistant.<br>Tell me your <b>budget</b>, <b>city</b> &amp; <b>BHK</b> and I\'ll find you the perfect property!',
        null,
        ['Apartments in Mumbai', 'Villas under ₹12 Cr', '2 BHK options']
      );
    }, 700);
  }

  function toggleChat() {
    chatOpen = !chatOpen;
    var panel = document.getElementById('b-panel');
    if (panel) panel.classList.toggle('open', chatOpen);
    var n = document.getElementById('b-notif');
    if (n) n.style.display = 'none';
    if (chatOpen) setTimeout(function() {
      var i = document.getElementById('bcp-input');
      if (i) i.focus();
    }, 300);
  }

  function ts() {
    return new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' });
  }

  function addBot(text, props, qrs) {
    var msgs = document.getElementById('bcp-msgs');
    if (!msgs) return;
    var d = document.createElement('div');
    d.className = 'bcm bot';
    var h = '<div class="bcm-bub">' + text + '</div>';
    if (props && props.length) {
      h += props.map(function(p) {
        return '<div class="bcm-prop"><a href="' + p.url + '">' + p.name + ' &rarr;</a>' +
               '<p>&#8377;' + p.price + ' Cr &middot; ' + p.loc + ' &middot; ' + p.bhk + ' BHK &middot; ' + p.area + ' sqft</p></div>';
      }).join('');
    }
    if (qrs && qrs.length) {
      h += '<div class="bcm-qr">' + qrs.map(function(q) {
        return '<button onclick="window.__bqr(\'' + q.replace(/'/g,"\\'") + '\')">' + q + '</button>';
      }).join('') + '</div>';
    }
    h += '<div class="bcm-time">' + ts() + '</div>';
    d.innerHTML = h;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function addUser(text) {
    var msgs = document.getElementById('bcp-msgs');
    if (!msgs) return;
    var d = document.createElement('div');
    d.className = 'bcm user';
    d.innerHTML = '<div class="bcm-bub">' + text + '</div><div class="bcm-time">' + ts() + '</div>';
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function showTyping() {
    var msgs = document.getElementById('bcp-msgs');
    if (!msgs) return;
    var d = document.createElement('div');
    d.className = 'bcm bot'; d.id = 'bcp-typing';
    d.innerHTML = '<div class="bcp-typing"><span class="bct-dot"></span><span class="bct-dot"></span><span class="bct-dot"></span></div>';
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function hideTyping() {
    var t = document.getElementById('bcp-typing');
    if (t) t.remove();
  }

  window.__bqr = function(text) {
    var i = document.getElementById('bcp-input');
    if (i) { i.value = text; sendMsg(); }
  };

  function filterProps(msg) {
    var m = msg.toLowerCase();
    var r = PROPS.slice();

    if (m.includes('villa'))                          r = r.filter(function(p){ return p.type==='villa'; });
    else if (m.includes('apart')||m.includes('flat')) r = r.filter(function(p){ return p.type==='apartment'; });

    var bhk = m.match(/(\d)\s*bhk/);
    if (bhk) r = r.filter(function(p){ return p.bhk === parseInt(bhk[1]); });

    if (m.includes('mumbai'))      r = r.filter(function(p){ return p.loc.toLowerCase().includes('mumbai'); });
    if (m.includes('pune'))        r = r.filter(function(p){ return p.loc.toLowerCase().includes('pune'); });
    if (m.includes('lonavala'))    r = r.filter(function(p){ return p.loc.toLowerCase().includes('lonavala'); });
    if (m.includes('mahabaleshwar')) r = r.filter(function(p){ return p.loc.toLowerCase().includes('mahabaleshwar'); });

    var crMatch = m.match(/under\s*[₹rs.\s]*(\d+)\s*cr/i);
    if (crMatch) {
      var max = parseFloat(crMatch[1]);
      r = r.filter(function(p){ return parseFloat(p.price) <= max; });
    }

    return r.slice(0, 3);
  }

  function getReply(msg) {
    var m = msg.toLowerCase();
    var hi = lang === 'hi';
    var found = filterProps(msg);

    if (/^(hi|hello|hey|namaste|नमस्ते)$/.test(m.trim())) {
      return {
        text: hi ? 'नमस्ते! 🙏 अपना बजट, शहर और BHK बताएं।'
                 : 'Namaste! 🙏 Tell me your budget, city and BHK — I\'ll find the best match!',
        qrs: ['Apartments in Mumbai','Villas under ₹12 Cr','2 BHK options','Ready to move']
      };
    }
    if (m.includes('emi') || m.includes('loan')) {
      return {
        text: hi ? 'हर प्रॉपर्टी पेज पर EMI calculator है! कौन सी प्रॉपर्टी देखना है?'
                 : 'Every property page has a built-in EMI calculator! Which property are you interested in?',
        qrs: ['WestSky Apartments','Willow Creek Villa','View all']
      };
    }
    if (m.includes('contact') || m.includes('call') || m.includes('number')) {
      return {
        text: hi ? 'हमें +91 456367272 पर कॉल करें।'
                 : 'Call us directly at +91 456367272 or fill the contact form on this page!',
        qrs: ['View Apartments','View Villas']
      };
    }
    if (found.length > 0) {
      return {
        text: hi ? found.length + ' संपत्तियां मिलीं:'
                 : 'Here are ' + found.length + ' properties matching your search:',
        props: found,
        qrs: ['Schedule site visit','Different budget?','More options']
      };
    }
    return {
      text: hi ? 'शहर, बजट या BHK बताएं — मैं सबसे अच्छी संपत्ति खोजूंगा!'
               : 'Try telling me a city (Mumbai, Pune), budget (under ₹5 Cr) or BHK type (2 BHK)!',
      qrs: ['2 BHK in Mumbai','Villas under ₹12 Cr','Affordable options','Ready to move']
    };
  }

  function sendMsg() {
    var input = document.getElementById('bcp-input');
    if (!input) return;
    var msg = input.value.trim();
    if (!msg) return;
    input.value = '';
    addUser(msg);
    showTyping();
    setTimeout(function() {
      hideTyping();
      var reply = getReply(msg);
      addBot(reply.text, reply.props || null, reply.qrs || null);
    }, 800);
  }

  /* ════════════════════════════════
     6. INIT
  ════════════════════════════════ */
  function init() {
    injectNav();
    applyDark();
    applyLang();
    injectChatbot();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
