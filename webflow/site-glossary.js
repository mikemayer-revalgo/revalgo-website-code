(function () {
  if (window.__rvqGlossary) return;
  window.__rvqGlossary = true;

  var P = {
    env: 'M3 6h18v12H3z M3 6l9 7 9-7',
    doc: 'M6 3h9l4 4v14H6z M9 12h7 M9 16h7',
    box: 'M3 8l9-5 9 5v9l-9 5-9-5z M3 8l9 5 9-5 M12 13v9',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z M16 16l5 5',
    check: 'M4 12l5 5L20 6',
    coin: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v10 M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4',
    db: 'M4 6c0-2 16-2 16 0v12c0 2-16 2-16 0z M4 12c0 2 16 2 16 0',
    lock: 'M6 11h12v10H6z M8 11V8a4 4 0 0 1 8 0v3',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4',
    card: 'M3 6h18v12H3z M3 10h18',
    users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20c0-4 3-6 6-6s6 2 6 6 M17 8a3 3 0 0 1 0 5',
    tri: 'M4 4h6v6H4z M14 4h6v6h-6z M9 14h6v6H9z',
    server: 'M4 5h16v5H4z M4 14h16v5H4z',
    grid: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z',
    arrow: 'M4 12h14 M13 7l5 5-5 5'
  };
  function ic(n, s) {
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="' + P[n] + '"/></svg>';
  }

  var CH = [
    { n: 1, c: '#c2410c', t: 'An order arrives', terms: ['Order desk', 'Sales order automation', 'Non-stock item', 'Bid automation'],
      scene: ['env', 'users', 'grid'],
      cap: 'Illustration: an order comes in by email, text or phone, the order desk (or automation) handles it, and it lands in the ERP.' },
    { n: 2, c: '#0f766e', t: 'Buying and paying', terms: ['Purchase order automation', 'AP automation', 'Three-way match', 'Early-payment discount'],
      scene: ['doc', 'box', 'tri', 'coin'],
      cap: 'Illustration: a purchase order goes out, goods arrive, the invoice is matched to both, and the payment goes out on time.' },
    { n: 3, c: '#1d4ed8', t: 'Where the data lives and why it is safe', terms: ['ERP', 'System of record', 'Single-tenant', 'SOC 2 Type 2', 'PCI DSS'],
      scene: ['db', 'server', 'shield'],
      cap: 'Illustration: your data sits in your system of record, in an environment of its own, behind audited security.' }
  ];
  var ICON = {
    'Order desk': 'users', 'Sales order automation': 'env', 'Non-stock item': 'box', 'Bid automation': 'search',
    'Purchase order automation': 'doc', 'AP automation': 'card', 'Three-way match': 'tri', 'Early-payment discount': 'coin',
    'ERP': 'grid', 'System of record': 'db', 'Single-tenant': 'server', 'SOC 2 Type 2': 'check', 'PCI DSS': 'lock'
  };
  var KEYS = {
    'AP automation': ['matches them to purchase orders and receiving', 'flags exceptions', 'posts approved invoices back to the ERP'],
    'Bid automation': ['crawling bid portals', 'run the whole bid process'],
    'Early-payment discount': ['paid ahead of its due date', 'capture these discounts'],
    'ERP': ['the system a distributor uses to run orders'],
    'Non-stock item': ['an item you do not normally carry', 'currently out of stock'],
    'Order desk': ['receives customer orders', 'enters them into the ERP'],
    'PCI DSS': ['Revalgo is PCI DSS certified'],
    'Purchase order automation': ['creating purchase orders', 'confirming them with suppliers'],
    'Sales order automation': ['creates sales orders in your ERP', 'your team reviewing'],
    'Single-tenant': ['each customer has an environment of their own', 'never a shared model'],
    'SOC 2 Type 2': ['over a period of time'],
    'System of record': ['official version of your business data']
  };

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  var css = '.rvq-wrap{max-width:980px;margin:0 auto}' +
    '.rvq-tool{margin:8px 0 28px;padding:16px 18px;background:#fbf7ef;border:1px solid #eadfca;border-radius:14px;max-width:640px}' +
    '.rvq-tool label{display:block;font-weight:700;font-size:16px;margin-bottom:8px}' +
    '.rvq-tool input{width:100%;box-sizing:border-box;font:inherit;font-size:17px;padding:11px 14px;border:2px solid #cdbf9f;border-radius:10px;background:#fff;color:#1a1a1a}' +
    '.rvq-tool input:focus{outline:3px solid #1d4ed8;outline-offset:2px}' +
    '.rvq-count{margin:8px 0 0;font-size:15px;color:#4a4a4a}' +
    '.rvq-ch{margin:0 0 44px}' +
    '.rvq-hd{display:flex;align-items:center;gap:14px;margin:0 0 6px}' +
    '.rvq-num{flex:none;width:44px;height:44px;border-radius:50%;color:#fff;font-weight:800;font-size:20px;display:flex;align-items:center;justify-content:center}' +
    '.rvq-hd h2{margin:0;font-size:30px;line-height:1.2}' +
    '.rvq-scene{display:flex;align-items:center;gap:6px;margin:14px 0 4px;flex-wrap:wrap}' +
    '.rvq-st{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:#fff;border:2px solid currentColor}' +
    '.rvq-ar{opacity:.55;display:flex}' +
    '.rvq-cap{margin:0 0 20px;font-size:15px;font-style:italic;color:#4a4a4a;max-width:640px;line-height:1.5}' +
    '.rvq-ch dl{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:0}' +
    '.rvq-card{display:flex;gap:16px;align-items:flex-start;background:#fff;border:1px solid #e6e0d6;border-left:6px solid currentColor;border-radius:14px;padding:20px 20px 20px 18px;margin:0;opacity:1;transform:none}' +
    '.rvq-card.rvq-pre{opacity:0;transform:translateY(14px)}' +
    '.rvq-card.rvq-in{opacity:1;transform:none;transition:opacity .6s ease,transform .6s ease}' +
    '.rvq-badge{flex:none;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:currentColor}' +
    '.rvq-badge svg{color:#fff}' +
    '.rvq-body{min-width:0;color:#1a1a1a}' +
    '.rvq-body dt{font-weight:800;font-size:21px;line-height:1.25;margin:0 0 6px}' +
    '.rvq-body dd{margin:0;font-size:17px;line-height:1.65;max-width:60ch}' +
    '.rvq-body mark{background:#fff1c2;color:inherit;font-weight:700;padding:0 2px;border-radius:3px;text-decoration:none}' +
    '.rvq-none{display:none;padding:18px;background:#fbf7ef;border-radius:12px;max-width:640px}' +
    '@media (max-width:820px){.rvq-ch dl{grid-template-columns:1fr}.rvq-hd h2{font-size:25px}}' +
    '@media (max-width:420px){.rvq-card{padding:16px 14px}.rvq-badge{width:40px;height:40px}.rvq-st{width:46px;height:46px}}' +
    '@media (prefers-reduced-motion:reduce){.rvq-card.rvq-pre{opacity:1;transform:none}.rvq-card.rvq-in{transition:none}}';

  function init() {
    var first = document.querySelector('dt');
    if (!first) return false;
    var dl = first.parentElement;
    var host = dl.parentElement;
    var map = {};
    var dts = dl.querySelectorAll('dt');
    for (var i = 0; i < dts.length; i++) {
      var dd = dts[i].nextElementSibling;
      map[dts[i].textContent.trim()] = { dt: dts[i], dd: dd };
    }
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var wrap = document.createElement('div');
    wrap.className = 'rvq-wrap';

    var tool = document.createElement('div');
    tool.className = 'rvq-tool';
    tool.innerHTML = '<label for="rvq-find">Find a term</label><input id="rvq-find" type="search" placeholder="Try ERP, invoice or SOC 2" autocomplete="off"><p class="rvq-count" id="rvq-count" aria-live="polite"></p>';
    wrap.appendChild(tool);

    var cards = [];
    var sections = [];
    var used = {};
    CH.forEach(function (ch) {
      var sec = document.createElement('section');
      sec.className = 'rvq-ch';
      sec.style.color = ch.c;
      var sc = '';
      ch.scene.forEach(function (s, k) {
        sc += '<span class="rvq-st">' + ic(s, 28) + '</span>';
        if (k < ch.scene.length - 1) sc += '<span class="rvq-ar">' + ic('arrow', 24) + '</span>';
      });
      sec.innerHTML = '<div class="rvq-hd"><span class="rvq-num" style="background:' + ch.c + '" aria-hidden="true">' + ch.n + '</span><h2 style="color:#1a1a1a">' + esc(ch.t) + '</h2></div>' +
        '<div class="rvq-scene" role="img" aria-label="' + esc(ch.cap) + '">' + sc + '</div><p class="rvq-cap">' + esc(ch.cap) + '</p>';
      var list = document.createElement('dl');
      ch.terms.forEach(function (name) {
        var m = map[name];
        if (!m) return;
        used[name] = 1;
        var card = document.createElement('div');
        card.className = 'rvq-card';
        var b = document.createElement('div');
        b.className = 'rvq-badge';
        b.setAttribute('aria-hidden', 'true');
        b.innerHTML = ic(ICON[name] || 'doc', 24);
        var body = document.createElement('div');
        body.className = 'rvq-body';
        var txt = m.dd.textContent.trim();
        var html = esc(txt);
        (KEYS[name] || []).forEach(function (k) {
          var ek = esc(k);
          var ix = html.indexOf(ek);
          if (ix > -1) html = html.slice(0, ix) + '<mark>' + ek + '</mark>' + html.slice(ix + ek.length);
        });
        m.dd.innerHTML = html;
        body.appendChild(m.dt);
        body.appendChild(m.dd);
        card.appendChild(b);
        card.appendChild(body);
        list.appendChild(card);
        cards.push({ el: card, text: (name + ' ' + txt).toLowerCase(), sec: sec });
      });
      sec.appendChild(list);
      wrap.appendChild(sec);
      sections.push(sec);
    });
    var rest = Object.keys(map).filter(function (k) { return !used[k]; });
    if (rest.length) {
      var s2 = document.createElement('section');
      s2.className = 'rvq-ch';
      s2.style.color = '#4a4a4a';
      s2.innerHTML = '<div class="rvq-hd"><h2 style="color:#1a1a1a">More terms</h2></div>';
      var l2 = document.createElement('dl');
      rest.forEach(function (name) {
        var card = document.createElement('div');
        card.className = 'rvq-card';
        var body = document.createElement('div');
        body.className = 'rvq-body';
        body.appendChild(map[name].dt);
        body.appendChild(map[name].dd);
        card.appendChild(body);
        l2.appendChild(card);
        cards.push({ el: card, text: (name + ' ' + map[name].dd.textContent).toLowerCase(), sec: s2 });
      });
      s2.appendChild(l2);
      wrap.appendChild(s2);
      sections.push(s2);
    }
    var none = document.createElement('p');
    none.className = 'rvq-none';
    none.textContent = 'No matching term. Try a shorter word, or clear the box to see all of them.';
    wrap.appendChild(none);

    host.insertBefore(wrap, dl);
    dl.style.display = 'none';
    dl.setAttribute('aria-hidden', 'true');
    var inp = tool.querySelector('input');
    var cnt = tool.querySelector('#rvq-count');
    function run() {
      var q = inp.value.trim().toLowerCase();
      var shown = 0;
      sections.forEach(function (s) { s.__n = 0; });
      cards.forEach(function (c) {
        var ok = !q || c.text.indexOf(q) > -1;
        c.el.style.display = ok ? '' : 'none';
        if (ok) { shown++; c.sec.__n++; }
      });
      sections.forEach(function (s) { s.style.display = s.__n ? '' : 'none'; });
      none.style.display = shown ? 'none' : 'block';
      cnt.textContent = q ? (shown + (shown === 1 ? ' term matches' : ' terms match')) : cards.length + ' terms in three chapters';
    }
    inp.addEventListener('input', run);
    run();
    function dedupe() {
      var g = document.querySelectorAll('.rvm-gs');
      for (var q = 1; q < g.length; q++) g[q].parentNode.removeChild(g[q]);
    }
    dedupe();
    var mo = new MutationObserver(dedupe);
    mo.observe(host, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 8000);

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('rvq-in');
            e.target.classList.remove('rvq-pre');
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.15 });
      cards.forEach(function (c) {
        var r = c.el.getBoundingClientRect();
        if (r.top > window.innerHeight) {
          c.el.classList.add('rvq-pre');
          io.observe(c.el);
        }
      });
    }
    return true;
  }

  if (!init()) {
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      if (init() || tries > 20) clearInterval(t);
    }, 250);
  }
})();
