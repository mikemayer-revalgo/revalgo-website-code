/* Revalgo /why-revalgo: icon bullets, bold key phrases, and one captioned animated scene per card. */
(function () {
  'use strict';
  if ((location.pathname.replace(/\/+$/, '') || '/') !== '/why-revalgo') return;
  var NAVY = '#1c3d52', AMBER = '#f4a24a', CREAM = '#fff7ec', BLUE = '#e3eef5', TEAL = '#2f8f9d';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var I = {
    doc: 'M7 3h8l4 4v14H7z M15 3v4h4 M10 12h6 M10 16h6',
    scale: 'M12 4v16 M7 20h10 M5 7h14 M5 7l-3 7a3 3 0 006 0z M19 7l-3 7a3 3 0 006 0z',
    truck: 'M2 7h11v9H2z M13 10h5l3 3v3h-8z M6 18m-2 0a2 2 0 104 0a2 2 0 10-4 0 M17 18m-2 0a2 2 0 104 0a2 2 0 10-4 0',
    search: 'M11 11m-6 0a6 6 0 1012 0a6 6 0 10-12 0 M16 16l5 5',
    layers: 'M12 3l9 5-9 5-9-5z M3 13l9 5 9-5',
    phone: 'M6 3h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z',
    tag: 'M3 12V3h9l9 9-9 9z M7.5 7.5m-1.5 0a1.5 1.5 0 103 0a1.5 1.5 0 10-3 0',
    bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 00-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 00-4-10z',
    chart: 'M4 20V4 M4 20h16 M8 16v-5 M12 16V8 M16 16v-3',
    mail: 'M3 7a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z M3 7l9 7 9-7',
    person: 'M12 8m-4 0a4 4 0 108 0a4 4 0 10-8 0 M4 21a8 8 0 0116 0',
    map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4',
    lock: 'M5 11h14v9H5z M8 11V8a4 4 0 018 0v3',
    check: 'M12 12m-9 0a9 9 0 1018 0a9 9 0 10-18 0 M8 12l3 3 5-6',
    cent: 'M12 12m-9 0a9 9 0 1018 0a9 9 0 10-18 0 M15 9a3.5 3.5 0 100 6 M12 6v12',
    sliders: 'M4 7h10 M18 7h2 M4 17h2 M10 17h10 M16 7m-2 0a2 2 0 104 0a2 2 0 10-4 0 M8 17m-2 0a2 2 0 104 0a2 2 0 10-4 0',
    gear: 'M12 12m-3 0a3 3 0 106 0a3 3 0 10-6 0 M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M19 5l-2 2 M7 17l-2 2',
    link: 'M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1 M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1',
    image: 'M3 6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 10m-2 0a2 2 0 104 0a2 2 0 10-4 0 M21 16l-5-5-8 9',
    globe: 'M12 12m-9 0a9 9 0 1018 0a9 9 0 10-18 0 M3 12h18 M12 3a14 14 0 010 18 M12 3a14 14 0 000 18'
  };
  var RULES = [
    [/project manager/, 'person'], [/value stream/, 'map'], [/cios|ctos|built revalgo/, 'shield'],
    [/five inputs/, 'scale'], [/cost effective/, 'truck'], [/non-stock|logging into/, 'search'],
    [/accepts any input/, 'layers'], [/voice agent/, 'phone'], [/no part numbers/, 'doc'],
    [/price levels/, 'tag'], [/learns from/, 'bulb'], [/analytics/, 'chart'], [/outlook/, 'mail'],
    [/does not wait|keyword/, 'search'], [/full bid|reads the full/, 'doc'], [/whole bid|run the whole/, 'check'],
    [/root cause|confirmations/, 'check'], [/mailbox/, 'mail'], [/per-vendor/, 'gear'], [/three-way/, 'link'],
    [/variances|duplicates/, 'search'], [/early-pay/, 'cent'], [/autopilot|thresholds/, 'sliders'],
    [/green, yellow/, 'shield'], [/pair with/, 'link'], [/ingests/, 'layers'], [/normalizes/, 'sliders'],
    [/fills missing/, 'image'], [/publishes/, 'globe'], [/data layer/, 'layers'],
    [/digital twin|one platform/, 'layers'], [/single-tenant/, 'lock'], [/erp you already/, 'gear'],
    [/by usage/, 'cent'], [/soc 2/, 'shield']
  ];
  var BOLD = [
    'technical project manager', 'Value Stream Mapping', 'CIOs and CTOs', 'builds the order', 'five inputs',
    'most cost effective way', 'non-stock items', 'any input', 'AI voice agent', 'no part numbers',
    'several price levels', 'learns from customer feedback', 'Outlook widget', 'no new portal to learn',
    'does not wait for customers', 'whole bid process', 'root cause', 'PO confirmations', 'AP mailbox',
    'Per-vendor extraction rules', 'three-way match', 'to the cent', 'Early-pay discounts', 'thresholds by value, vendor or exception type',
    'audit trail', 'your taxonomy', 'confidence score', 'same clean record', 'data layer', 'digital twin',
    'single-tenant environment', 'Pricing is by usage', 'SOC 2 Type 2', 'system of record'
  ];

  function svg(paths, size, cls) {
    var s = '<svg class="' + (cls || '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">';
    paths.split(' M').forEach(function (p, i) { s += '<path d="' + (i ? 'M' : '') + p + '"/>'; });
    return s + '</svg>';
  }
  function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function bolden(text) {
    var low = text.toLowerCase(), hits = [];
    BOLD.forEach(function (b) {
      var k = low.indexOf(b.toLowerCase());
      if (k > -1) hits.push([k, k + b.length]);
    });
    hits.sort(function (a, b) { return a[0] - b[0]; });
    var out = '', pos = 0;
    hits.forEach(function (h) {
      if (h[0] < pos) return;
      out += esc(text.slice(pos, h[0])) + '<strong>' + esc(text.slice(h[0], h[1])) + '</strong>';
      pos = h[1];
    });
    return out + esc(text.slice(pos));
  }

  /* scenes: 600x120 viewBox */
  var P = 'fill="none" stroke="' + NAVY + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';
  function docG(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="#fff" ' + P + '/><path d="M' + (x + 8) + ' ' + (y + 12) + 'h' + (w - 16) + 'M' + (x + 8) + ' ' + (y + 22) + 'h' + (w - 16) + 'M' + (x + 8) + ' ' + (y + 32) + 'h' + (w - 28) + '" ' + P + ' stroke-width="2"/>'; }
  var SCENES = {
    leaders: {
      cap: 'A team that ran distribution IT built it, and a technical project manager stays with you.',
      svg: '<g ' + P + '><circle cx="170" cy="48" r="13" fill="' + BLUE + '"/><path d="M148 92a22 22 0 0144 0"/><circle cx="430" cy="48" r="13" fill="' + BLUE + '"/><path d="M408 92a22 22 0 0144 0"/></g>' +
        '<path class="rvx-shield" d="M300 14l42 14v28c0 26-18 40-42 48-24-8-42-22-42-48V28z" fill="' + AMBER + '" ' + P + '/><path class="rvx-tick" d="M282 62l13 13 24-28" ' + P + ' stroke="#fff" stroke-width="5"/>' +
        '<path class="rvx-flow" d="M196 64h46M358 64h46" ' + P + ' stroke="' + TEAL + '" stroke-dasharray="6 8"/>'
    },
    order: {
      cap: 'Five inputs flow into one order, then it picks the best way to fill it.',
      svg: [30, 48, 66, 84, 102].map(function (y, i) { return '<circle class="rvx-dot" style="animation-delay:' + (i * .25) + 's" cx="50" cy="' + (y - 10) + '" r="9" fill="' + (i % 2 ? AMBER : TEAL) + '"/><path class="rvx-flow" d="M60 ' + (y - 10) + 'C140 ' + (y - 10) + ' 150 60 230 60" ' + P + ' stroke="' + NAVY + '" stroke-opacity=".35" stroke-width="2" stroke-dasharray="5 7"/>'; }).join('') +
        docG(230, 30, 64, 60) + '<path d="M300 60h60" class="rvx-flow" ' + P + ' stroke-dasharray="6 8"/><circle cx="378" cy="60" r="14" fill="' + AMBER + '" ' + P + '/>' +
        '<g ' + P + '><path class="rvx-flow" d="M392 56L470 24M392 60h78M392 64L470 96" stroke-dasharray="6 8"/><rect x="474" y="12" width="94" height="24" rx="12" fill="#fff"/><rect x="474" y="48" width="94" height="24" rx="12" fill="#fff"/><rect x="474" y="84" width="94" height="24" rx="12" fill="#fff"/></g>' +
        '<g font-size="12" font-weight="700" fill="' + NAVY + '" text-anchor="middle"><text x="521" y="29">Closest ship</text><text x="521" y="65">Transfer</text><text x="521" y="101">Supplier PO</text></g>'
    },
    bid: {
      cap: 'It searches portals, reads the specs, builds the order and submits the bid.',
      svg: '<rect x="30" y="14" width="150" height="92" rx="8" fill="#fff" ' + P + '/><path d="M30 34h150" ' + P + '/><g fill="' + BLUE + '"><rect x="42" y="44" width="126" height="12" rx="3"/><rect x="42" y="62" width="126" height="12" rx="3"/><rect x="42" y="80" width="126" height="12" rx="3"/></g>' +
        '<g class="rvx-scan"><circle cx="150" cy="50" r="13" fill="none" stroke="' + AMBER + '" stroke-width="4"/><path d="M160 60l12 12" stroke="' + AMBER + '" stroke-width="4" stroke-linecap="round"/></g>' +
        '<path class="rvx-flow" d="M190 60h60" ' + P + ' stroke-dasharray="6 8"/>' + docG(256, 30, 64, 60) +
        '<path class="rvx-flow" d="M326 60h50" ' + P + ' stroke-dasharray="6 8"/><rect x="380" y="32" width="84" height="56" rx="8" fill="' + BLUE + '" ' + P + '/><text x="422" y="66" text-anchor="middle" font-size="16" font-weight="700" fill="' + NAVY + '">ERP</text>' +
        '<path class="rvx-flow" d="M470 60h40" ' + P + ' stroke-dasharray="6 8"/><circle class="rvx-pulse" cx="540" cy="60" r="26" fill="' + AMBER + '" ' + P + '/><path d="M528 60l9 9 16-18" ' + P + ' stroke="#fff" stroke-width="5"/>'
    },
    purchasing: {
      cap: 'The supplier confirms the PO, and any difference is flagged before the invoice arrives.',
      svg: docG(70, 24, 90, 72) + '<text x="115" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="' + NAVY + '">Your PO</text>' +
        docG(440, 24, 90, 72) + '<text x="485" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="' + NAVY + '">Supplier confirmation</text>' +
        '<path class="rvx-flow" d="M170 48h110M430 72H320" ' + P + ' stroke="' + TEAL + '" stroke-dasharray="6 8"/><circle class="rvx-pulse" cx="300" cy="60" r="26" fill="' + AMBER + '" ' + P + '/><path d="M288 60l9 9 16-18" ' + P + ' stroke="#fff" stroke-width="5"/>'
    },
    ap: {
      cap: 'Every invoice is checked. Green posts on its own, yellow and red come to you.',
      svg: docG(30, 28, 70, 64) + '<path class="rvx-flow" d="M108 60h70" ' + P + ' stroke-dasharray="6 8"/>' +
        '<rect x="186" y="14" width="64" height="92" rx="12" fill="' + NAVY + '"/><circle class="rvx-l1" cx="218" cy="36" r="12" fill="#3fae6a"/><circle class="rvx-l2" cx="218" cy="62" r="12" fill="#f2c14e"/><circle class="rvx-l3" cx="218" cy="88" r="12" fill="#d9534f"/>' +
        '<path class="rvx-flow" d="M258 36h110" ' + P + ' stroke="#3fae6a" stroke-dasharray="6 8"/><path d="M258 62h60M258 88h60" ' + P + ' stroke-opacity=".5" stroke-dasharray="3 7"/>' +
        '<rect x="372" y="14" width="84" height="44" rx="8" fill="' + BLUE + '" ' + P + '/><text x="414" y="42" text-anchor="middle" font-size="15" font-weight="700" fill="' + NAVY + '">ERP</text>' +
        '<rect x="330" y="68" width="150" height="40" rx="20" fill="' + CREAM + '" ' + P + ' stroke-width="2"/><text x="405" y="93" text-anchor="middle" font-size="13" font-weight="700" fill="' + NAVY + '">You review these</text>'
    },
    content: {
      cap: 'Messy supplier data in, one clean record out, everywhere you sell.',
      svg: '<g ' + P + ' stroke-width="2"><rect x="40" y="26" width="52" height="38" rx="4" fill="#fff" transform="rotate(-12 66 45)"/><rect x="104" y="58" width="56" height="40" rx="4" fill="' + BLUE + '" transform="rotate(9 132 78)"/><rect x="70" y="70" width="46" height="34" rx="4" fill="#fff" transform="rotate(-4 93 87)"/><rect x="130" y="18" width="48" height="36" rx="4" fill="' + CREAM + '" transform="rotate(14 154 36)"/></g>' +
        '<path class="rvx-flow" d="M196 60h110" ' + P + ' stroke-dasharray="6 8"/>' +
        [0, 1, 2, 3, 4, 5].map(function (n) { var x = 330 + (n % 3) * 50, y = 28 + Math.floor(n / 3) * 44; return '<rect class="rvx-cell" style="animation-delay:' + (n * .18) + 's" x="' + x + '" y="' + y + '" width="40" height="34" rx="5" fill="' + (n % 2 ? AMBER : TEAL) + '" fill-opacity=".85"/>'; }).join('') +
        '<g font-size="12" font-weight="700" fill="' + NAVY + '"><text x="505" y="42">ERP</text><text x="505" y="62">Webstore</text><text x="505" y="82">Marketplaces</text><text x="505" y="102">Print catalog</text></g>'
    },
    suite: {
      cap: 'Five products on one platform, running on top of the ERP you already have.',
      svg: '<rect x="30" y="86" width="540" height="26" rx="13" fill="' + BLUE + '" ' + P + '/><text x="300" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="' + NAVY + '">Your ERP stays the system of record</text>' +
        '<circle class="rvx-pulse" cx="300" cy="40" r="26" fill="' + NAVY + '"/><text x="300" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">Revalgo</text>' +
        [['Sales', 90], ['Bid', 195], ['Purch.', 405], ['AP', 510]].map(function (n) { return '<circle cx="' + n[1] + '" cy="40" r="26" fill="' + AMBER + '" ' + P + ' stroke-width="2"/><text x="' + n[1] + '" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="' + NAVY + '">' + n[0] + '</text>'; }).join('') +
        [[116, 169], [221, 274], [326, 379], [431, 484]].map(function (g) { return '<path class="rvx-flow" d="M' + g[0] + ' 40H' + g[1] + '" ' + P + ' stroke-dasharray="5 7" stroke-opacity=".6"/>'; }).join('') + '<path d="M300 66v20" ' + P + '/>'
    }
  };
  var MAP = [[/built by/i, 'leaders'], [/builds the order/i, 'order'], [/goes looking/i, 'bid'], [/root cause/i, 'purchasing'], [/clear themselves/i, 'ap'], [/clean product data/i, 'content'], [/one platform/i, 'suite']];

  var css = '' +
    '.rvwx ul{padding-top:6px!important}.rvwx li{list-style:none!important;position:relative;padding-left:42px!important;margin-bottom:14px}' +
    '.rvwx li::before,.rvwx li::marker{display:none!important;content:none!important}' +
    '.rvwx .rvx-ic{position:absolute;left:0;top:3px;width:30px;height:30px;border-radius:50%;background:' + CREAM + ';border:1.5px solid ' + AMBER + ';color:' + NAVY + ';display:flex;align-items:center;justify-content:center}' +
    '.rvwx .rvx-ic svg{width:18px;height:18px}' +
    '.rvwx li strong{font-weight:700;color:' + NAVY + ';background:linear-gradient(transparent 62%,rgba(244,162,74,.35) 0)}' +
    '.rvx-fig{margin:6px 0 22px;padding:14px 16px 12px;background:' + CREAM + ';border:1px solid ' + BLUE + ';border-radius:14px;max-width:760px}' +
    '.rvx-fig svg{display:block;width:100%;height:auto;max-height:150px}' +
    '.rvx-fig figcaption{margin:8px 0 0;text-align:center;font-size:15px;line-height:1.4;font-weight:600;color:' + NAVY + '}' +
    '.rvx-flow{stroke-dashoffset:0}' +
    '.rvx-on .rvx-flow{animation:rvxflow 1.4s linear infinite}' +
    '.rvx-on .rvx-pulse{transform-box:fill-box;transform-origin:center;animation:rvxpulse 2.2s ease-in-out infinite}' +
    '.rvx-on .rvx-dot{animation:rvxblink 1.6s ease-in-out infinite}' +
    '.rvx-on .rvx-scan{animation:rvxscan 3.2s ease-in-out infinite}' +
    '.rvx-on .rvx-cell{animation:rvxblink 2.4s ease-in-out infinite}' +
    '.rvx-on .rvx-l1{animation:rvxlight 3s infinite}.rvx-on .rvx-l2{animation:rvxlight 3s 1s infinite}.rvx-on .rvx-l3{animation:rvxlight 3s 2s infinite}' +
    '.rvx-on .rvx-shield{transform-box:fill-box;transform-origin:center;animation:rvxpulse 2.6s ease-in-out infinite}' +
    '.rvx-light{opacity:1}' +
    '@keyframes rvxflow{to{stroke-dashoffset:-28}}' +
    '@keyframes rvxpulse{50%{transform:scale(1.08)}}' +
    '@keyframes rvxblink{50%{opacity:.45}}' +
    '@keyframes rvxscan{0%,100%{transform:translateY(0)}50%{transform:translateY(32px)}}' +
    '@keyframes rvxlight{0%,60%,100%{opacity:.3}20%,40%{opacity:1}}' +
    '@media (prefers-reduced-motion:reduce){.rvx-on *{animation:none!important}}' +
    '@media (max-width:640px){.rvx-fig svg text{display:none}.rvwx li{padding-left:38px!important}.rvx-fig{padding:10px}.rvx-fig figcaption{font-size:14px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var cards = document.querySelectorAll('.rvw-grid .rvw-card');
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle('rvx-on', e.isIntersecting && !reduce); });
  }, { rootMargin: '80px' }) : null;

  [].forEach.call(cards, function (card) {
    card.classList.add('rvwx');
    [].forEach.call(card.querySelectorAll('li'), function (li) {
      if (li.children.length) return;
      var t = li.textContent, low = t.toLowerCase(), icon = 'check';
      for (var i = 0; i < RULES.length; i++) { if (RULES[i][0].test(low)) { icon = RULES[i][1]; break; } }
      li.innerHTML = '<span class="rvx-ic">' + svg(I[icon], 18) + '</span>' + bolden(t);
    });
    var h = card.querySelector('h2'); if (!h) return;
    var key = null;
    for (var j = 0; j < MAP.length; j++) { if (MAP[j][0].test(h.textContent)) { key = MAP[j][1]; break; } }
    if (!key) return;
    var sc = SCENES[key];
    var fig = document.createElement('figure'); fig.className = 'rvx-fig';
    fig.innerHTML = '<svg viewBox="0 0 600 120" role="img" aria-label="' + esc(sc.cap) + '">' + sc.svg + '</svg><figcaption>' + esc(sc.cap) + '</figcaption>';
    var ul = card.querySelector('ul');
    if (ul) ul.parentNode.insertBefore(fig, ul); else h.insertAdjacentElement('afterend', fig);
    if (io) io.observe(fig); else if (!reduce) fig.classList.add('rvx-on');
  });
})();
