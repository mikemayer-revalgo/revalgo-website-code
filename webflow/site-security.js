/* Revalgo /security: safeguard stamps for "How we protect your data" */
(function () {
  if (location.pathname.replace(/\/$/, '') !== '/security') return;
  function init() {
    var wrap = document.querySelector('.rvs-how');
    var ul = wrap && wrap.querySelector('ul');
    if (!ul || ul.getAttribute('data-rvk')) return;
    ul.setAttribute('data-rvk', '1');
    var css = '' +
      '.rvk-list>li{display:flex;gap:14px;align-items:flex-start}' +
      '.rvk-b{flex:none;display:flex;width:46px;height:46px;border-radius:50%;background:#e9f4ee;border:2px solid #7cc09c;align-items:center;justify-content:center;transform:scale(1);transition:transform .5s cubic-bezier(.3,1.5,.5,1),opacity .4s}' +
      '.rvk-b svg{width:24px;height:24px;stroke:#1d6b46;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}' +
      '.rvk-t{flex:1 1 auto;min-width:0}' +
      '.rvk-t mark{background:linear-gradient(transparent 60%,#ffd9a0 60%);color:inherit;font-weight:700;padding:0}' +
      '.rvk-js .rvk-b{transform:scale(.4);opacity:0}' +
      '.rvk-js.rvk-on .rvk-b{transform:scale(1);opacity:1}' +
      '.rvk-cap{margin:6px 0 18px;max-width:560px;font-size:15px;line-height:1.5;color:#44586c}' +
      '@media (prefers-reduced-motion:reduce){.rvk-js .rvk-b{transform:none;opacity:1;transition:none}}';
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var I = {
      cloud: '<path d="M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5 4.8 4.8 0 0 1 17 18z"/>',
      lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
      key: '<circle cx="8" cy="15" r="3.5"/><path d="M10.5 12.5L20 3M16 7l3 3"/>',
      people: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 5a3 3 0 0 1 0 6M18 20a6 6 0 0 0-3-5"/>',
      eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'
    };
    var order = ['cloud', 'lock', 'key', 'people', 'eye', 'check'];
    var KEYS = ['Microsoft Azure', 'encrypted at rest', 'HTTPS', 'single sign-on', 'background checks', 'security awareness training', 'meets weekly', 'vulnerabilities', 'reviews and approves'];
    function esc(s) { return s.replace(/[.*+?^|()[\]\\{}$]/g, '\\$&'); }
    var re = new RegExp('(' + KEYS.map(esc).join('|') + ')', 'g');
    var lis = ul.children;
    for (var i = 0; i < lis.length; i++) {
      var li = lis[i];
      var kind = order[i % order.length];
      var b = document.createElement('span'); b.className = 'rvk-b'; b.setAttribute('aria-hidden', 'true');
      b.style.transitionDelay = (i * 0.15) + 's';
      b.innerHTML = '<svg viewBox="0 0 24 24">' + I[kind] + '</svg>';
      var t = document.createElement('div'); t.className = 'rvk-t';
      while (li.firstChild) t.appendChild(li.firstChild);
      /* highlight key phrases in plain text nodes only */
      var nodes = [], n;
      for (n = t.firstChild; n; n = n.nextSibling) { if (n.nodeType === 3) nodes.push(n); }
      nodes.forEach(function (tn) {
        if (!re.test(tn.nodeValue)) { re.lastIndex = 0; return; }
        re.lastIndex = 0;
        var span = document.createElement('span');
        span.innerHTML = tn.nodeValue.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(re, '<mark>$1</mark>');
        while (span.firstChild) t.insertBefore(span.firstChild, tn);
        t.removeChild(tn);
      });
      li.appendChild(b); li.appendChild(t);
    }
    ul.classList.add('rvk-list');
    var cap = document.createElement('p'); cap.className = 'rvk-cap';
    cap.textContent = 'What you are seeing: six safeguards, one stamp each, from where your data lives to who approves an order.';
    ul.parentNode.insertBefore(cap, ul);
    if ('IntersectionObserver' in window && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      ul.classList.add('rvk-js');
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { ul.classList.add('rvk-on'); io.disconnect(); }
      }, { threshold: 0.25 });
      io.observe(ul);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
