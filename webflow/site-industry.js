/* Revalgo industry pages: animated product-card icons and a question-to-answer story strip.
   Runs only on the six industry pages. All copy in the strip comes from the page's own FAQ. */
(function () {
  var slugs = /^\/(pvf-plumbing-distributors|beverage-food-distributors|industrial-mro-distributors|building-materials-distributors|electrical-distributors|hvacr-distributors)\/?$/;
  if (!slugs.test(location.pathname)) return;
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  ready(function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var head = document.getElementById('rvx-h1');
    var faqH = document.getElementById('rvx-h2');
    var headFont = head ? getComputedStyle(head).fontFamily : 'inherit';
    var N = '#1c3d52', A = '#f4a24a', C = '#fff7ec', B = '#e3eef5';
    var st = 'fill="none" stroke="' + N + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';
    var icons = {
      'Sales Order Automation': {
        cap: 'An order arrives, Revalgo builds it, and it is ready to post.',
        svg: '<rect x="8" y="26" width="48" height="30" rx="5" fill="' + B + '" ' + st + '/><g class="rvm-up"><rect x="18" y="8" width="28" height="26" rx="3" fill="' + C + '" ' + st + '/><path d="M24 17h16M24 23h10" ' + st + '/><path d="M26 30l4 4 8-8" fill="none" stroke="' + A + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M8 30l24 16 24-16" ' + st + '/>'
      },
      'Purchasing Automation': {
        cap: 'A purchase order goes out and the supplier confirmation comes back.',
        svg: '<rect x="10" y="6" width="30" height="36" rx="3" fill="' + C + '" ' + st + '/><path d="M16 15h18M16 22h18M16 29h10" ' + st + '/><g class="rvm-drive"><rect x="22" y="44" width="22" height="11" rx="2" fill="' + A + '" ' + st + '/><path d="M44 47h6l4 4v4H44z" fill="' + B + '" ' + st + '/><circle cx="29" cy="57" r="3.5" fill="#fff" ' + st + '/><circle cx="49" cy="57" r="3.5" fill="#fff" ' + st + '/></g>'
      },
      'Bid Automation': {
        cap: 'Revalgo scans bid portals and finds the jobs that fit.',
        svg: '<rect x="8" y="8" width="34" height="44" rx="3" fill="' + C + '" ' + st + '/><path d="M15 18h20M15 26h20M15 34h12" ' + st + '/><g class="rvm-scan"><circle cx="40" cy="38" r="11" fill="' + B + '" fill-opacity=".85" ' + st + '/><path d="M48 46l9 9" stroke="' + A + '" stroke-width="5" stroke-linecap="round"/><path d="M35 38l4 4 6-8" fill="none" stroke="' + N + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>'
      },
      'AP Automation': {
        cap: 'The invoice is matched to the PO and receiving before it posts.',
        svg: '<rect x="6" y="10" width="24" height="34" rx="3" fill="' + C + '" ' + st + '/><path d="M11 19h14M11 26h14M11 33h8" ' + st + '/><rect x="34" y="20" width="24" height="34" rx="3" fill="' + B + '" ' + st + '/><path d="M39 29h14M39 36h14M39 43h8" ' + st + '/><g class="rvm-pulse"><circle cx="32" cy="32" r="9" fill="' + A + '" ' + st + '/><path d="M27.5 32l3.2 3.2 6-6.4" fill="none" stroke="' + N + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>'
      }
    };
    var css = '' +
      '.rvm-ic{display:flex;flex-direction:column;align-items:flex-start;gap:8px;margin:0 0 14px}' +
      '.rvm-ic svg{width:72px;height:72px;display:block;overflow:visible}' +
      '.rvm-ic span{font-size:14px;line-height:1.45;color:#4a4943;max-width:30ch;min-height:4.35em}' +
      '.rvm-up,.rvm-drive,.rvm-scan,.rvm-pulse{transform-box:fill-box;transform-origin:center}' +
      '.rvm-on .rvm-up{animation:rvmUp 3.6s ease-in-out infinite}' +
      '.rvm-on .rvm-drive{animation:rvmDrive 3.6s ease-in-out infinite}' +
      '.rvm-on .rvm-scan{animation:rvmScan 3.6s ease-in-out infinite}' +
      '.rvm-on .rvm-pulse{animation:rvmPulse 2.4s ease-in-out infinite}' +
      '@keyframes rvmUp{0%,15%{transform:translateY(14px)}50%,85%{transform:translateY(0)}100%{transform:translateY(14px)}}' +
      '@keyframes rvmDrive{0%{transform:translateX(-10px)}50%{transform:translateX(4px)}100%{transform:translateX(-10px)}}' +
      '@keyframes rvmScan{0%{transform:translate(-14px,-14px)}50%{transform:translate(0,0)}100%{transform:translate(-14px,-14px)}}' +
      '@keyframes rvmPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}' +
      '@media (prefers-reduced-motion:reduce){.rvm-on .rvm-up,.rvm-on .rvm-drive,.rvm-on .rvm-scan,.rvm-on .rvm-pulse{animation:none}}' +
      '.rvm-pain{max-width:1120px;margin:0 auto;padding:72px 24px 24px;box-sizing:border-box}' +
      '.rvm-pain h2{font-family:' + headFont + ';font-size:40px;line-height:1.15;color:#2b2a26;margin:0 0 14px;font-weight:400}' +
      '.rvm-pain .rvm-sub{font-size:18px;line-height:1.6;color:#68655a;max-width:560px;margin:0 0 32px}' +
      '.rvm-rows{list-style:none;margin:0;padding:0;display:grid;gap:20px}' +
      '.rvm-row{display:grid;grid-template-columns:1fr 56px 1fr;align-items:stretch;gap:0;opacity:0;transform:translateY(16px);transition:opacity .6s ease,transform .6s ease}' +
      '.rvm-row.rvm-in{opacity:1;transform:none}' +
      '.rvm-b,.rvm-a{background:#fff;border:1px solid #e7e4df;border-radius:18px;padding:24px}' +
      '.rvm-a{background:#fff7ec;border-color:#f4a24a}' +
      '.rvm-tag{display:block;font-size:14px;font-weight:600;color:#1c3d52;margin:0 0 10px}' +
      '.rvm-b p,.rvm-a p{margin:0;font-size:17px;line-height:1.6;color:#2b2a26;max-width:46ch}' +
      '.rvm-b p{font-family:' + headFont + ';font-size:22px;line-height:1.3}' +
      '.rvm-ar{display:flex;align-items:center;justify-content:center}' +
      '.rvm-ar svg{width:36px;height:36px}' +
      '.rvm-row.rvm-in .rvm-ar svg{animation:rvmNudge 1.8s ease-in-out infinite}' +
      '@keyframes rvmNudge{0%,100%{transform:translateX(-3px)}50%{transform:translateX(4px)}}' +
      '@media (prefers-reduced-motion:reduce){.rvm-row{transition:none;opacity:1;transform:none}.rvm-row.rvm-in .rvm-ar svg{animation:none}}' +
      '.rvm-pcap{font-size:14px;color:#4a4943;margin:20px 0 0}' +
      '@media (max-width:767px){.rvm-pain{padding:48px 16px 16px}.rvm-pain h2{font-size:30px}.rvm-row{grid-template-columns:1fr;gap:0}.rvm-ar{height:40px}.rvm-ar svg{transform:rotate(90deg)}.rvm-row.rvm-in .rvm-ar svg{animation:none}}';
    var s = document.createElement('style');
    s.textContent = css;
    document.head.appendChild(s);

    /* 1. Icons on the four product cards */
    document.querySelectorAll('.rvx-card').forEach(function (card) {
      var h = card.querySelector('h3');
      if (!h || card.querySelector('.rvm-ic')) return;
      var d = icons[h.textContent.trim()];
      if (!d) return;
      var w = document.createElement('div');
      w.className = 'rvm-ic';
      w.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' + d.svg + '</svg><span>' + d.cap + '</span>';
      card.insertBefore(w, card.firstChild);
    });
    var grid = document.querySelector('.rvx-grid');
    if (grid && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { e.target.classList.toggle('rvm-on', e.isIntersecting); });
      }, { threshold: 0.15 });
      io.observe(grid);
    } else if (grid) { grid.classList.add('rvm-on'); }

    /* 2. Question-to-answer strip, built from the page's own FAQ */
    if (!faqH) return;
    var sums = [].slice.call(document.querySelectorAll('summary'));
    var pairs = [];
    sums.forEach(function (sm) {
      var q = sm.textContent.replace(/\s+/g, ' ').trim();
      if (/top provider|best AI|which ERP|ERP system|integrat/i.test(q)) return;
      var det = sm.closest('details');
      if (!det) return;
      var a = det.textContent.replace(q, '').replace(/\s+/g, ' ').trim();
      var sent = a.match(/[^.!]+[.!]/g) || [a];
      var ans = sent.slice(0, 2).join(' ').trim();
      if (ans.length > 280) ans = sent[0].trim();
      if (q && ans) pairs.push([q, ans]);
    });
    pairs = pairs.slice(0, 3);
    if (pairs.length < 2) return;
    var sec = document.createElement('section');
    sec.className = 'rvm-pain';
    sec.setAttribute('aria-labelledby', 'rvm-pain-h');
    var arrow = '<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><path d="M6 18h22M20 9l9 9-9 9" fill="none" stroke="#f4a24a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var rows = pairs.map(function (p) {
      var li = document.createElement('li');
      li.className = 'rvm-row';
      var b = document.createElement('div'); b.className = 'rvm-b';
      b.innerHTML = '<span class="rvm-tag">Distributors ask</span>';
      var bp = document.createElement('p'); bp.textContent = p[0]; b.appendChild(bp);
      var ar = document.createElement('div'); ar.className = 'rvm-ar'; ar.innerHTML = arrow;
      var a = document.createElement('div'); a.className = 'rvm-a';
      a.innerHTML = '<span class="rvm-tag">Revalgo answers</span>';
      var ap = document.createElement('p'); ap.textContent = p[1]; a.appendChild(ap);
      li.appendChild(b); li.appendChild(ar); li.appendChild(a);
      return li;
    });
    sec.innerHTML = '<h2 id="rvm-pain-h">The questions we hear most, answered</h2><p class="rvm-sub">Three real challenges distributors raise, each with the short answer. The full list is below.</p>';
    var ol = document.createElement('ol'); ol.className = 'rvm-rows';
    rows.forEach(function (r) { ol.appendChild(r); });
    sec.appendChild(ol);
    var cap = document.createElement('p'); cap.className = 'rvm-pcap';
    cap.textContent = 'Each question on the left is paired with its answer on the right.';
    sec.appendChild(cap);
    var anchor = faqH.closest('section') || faqH.parentElement;
    anchor.parentNode.insertBefore(sec, anchor);
    if ('IntersectionObserver' in window && !reduce) {
      var queue = [];
      var io2 = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { io2.unobserve(e.target); queue.push(e.target); }
        });
        queue.forEach(function (t, i) { setTimeout(function () { t.classList.add('rvm-in'); }, i * 450); });
        queue = [];
      }, { threshold: 0.3 });
      rows.forEach(function (r) { io2.observe(r); });
    } else { rows.forEach(function (r) { r.classList.add('rvm-in'); }); }
  });
})();
