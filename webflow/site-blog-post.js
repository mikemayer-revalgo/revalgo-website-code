/* Revalgo blog article page: search box above table of contents, and a lead takeaway callout */
(function () {
  if (!/^\/post\//.test(location.pathname)) return;
  var PICKS = {
    'single-tenant': "In a shared AI model, the corrections your team makes today can become the next customer's advantage, and that customer may be your competitor.",
    'non-stock': "A single non-stock line can easily take 30 to 45 minutes of a rep's time.",
    'order-entry-doc': 'Document conversion is useful, but it is less than 15% of what your sales team actually does to get an order out the door.',
    'why-order-automation': 'Most order automation projects at distributors fail because the tool only works when customers send orders in a fixed format.',
    'rexel-usa': 'Customers send orders in every format imaginable: email threads, PDFs, spreadsheets, images and even handwritten notes.',
    '5-signs': 'Most distribution sales teams did not sign up to be data entry clerks.'
  };
  var css = '.rvp-lead{margin:0 0 28px;padding:18px 22px 18px 24px;border-left:5px solid #e08a2e;background:#fff6e8;border-radius:0 12px 12px 0}' +
    '.rvp-lead .rvp-k{display:block;font-size:13px;font-weight:700;letter-spacing:.02em;color:#8a4b0f;margin:0 0 6px}' +
    '.rvp-lead .rvp-q{margin:0;font-size:22px;line-height:1.35;font-weight:700;color:#14304a}' +
    '.left-wraps .rvp-search{width:100%;margin:0 0 18px;box-sizing:border-box}' +
    '.left-wraps .rvp-search .rvp-row{display:flex;gap:6px;flex-wrap:wrap}' +
    '.left-wraps .rvp-search input{flex:1 1 120px;min-width:0;width:auto}' +
    '.left-wraps .rvp-search .rvp-lab{display:block;margin-bottom:6px}' +
    '@media (max-width:640px){.rvp-lead .rvp-q{font-size:19px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function firstSentence(t) {
    t = (t || '').replace(/^Short answer:\s*/i, '').replace(/\s+/g, ' ').trim();
    var m = t.match(/^(.{30,230}?[.!?])(\s|$)/);
    return m ? m[1] : t.slice(0, 200);
  }
  function lead() {
    var c = document.querySelector('.blog-details .contrnts');
    if (!c || c.querySelector('.rvp-lead')) return;
    var slug = location.pathname.replace(/^\/post\//, '').replace(/\/$/, '');
    var text = '';
    for (var k in PICKS) { if (slug.indexOf(k) !== -1) { text = PICKS[k]; break; } }
    if (!text) {
      var ps = c.querySelectorAll('p'), p = null;
      for (var i = 0; i < ps.length; i++) {
        if (/^\s*Short answer/i.test(ps[i].textContent)) { p = ps[i]; break; }
      }
      if (!p) { for (var j = 0; j < ps.length; j++) { if (ps[j].textContent.trim().length > 60) { p = ps[j]; break; } } }
      if (p) text = firstSentence(p.textContent);
    }
    if (!text) return;
    var box = document.createElement('div');
    box.className = 'rvp-lead';
    box.setAttribute('role', 'note');
    var lab = document.createElement('span'); lab.className = 'rvp-k'; lab.textContent = 'The key point';
    var q = document.createElement('p'); q.className = 'rvp-q'; q.textContent = text;
    box.appendChild(lab); box.appendChild(q);
    c.insertBefore(box, c.firstChild);
  }
  function moveSearch() {
    var f = document.querySelector('.rvp-search'), l = document.querySelector('.blog-details .left-wraps');
    if (!f || !l) return false;
    if (l.offsetWidth > 0 && getComputedStyle(l).display !== 'none' && f.parentNode !== l) l.insertBefore(f, l.firstChild);
    return true;
  }
  function run() {
    lead();
    var n = 0, t = setInterval(function () { if (moveSearch() || ++n > 40) clearInterval(t); }, 250);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
