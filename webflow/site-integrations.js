/* Revalgo /integrations: card icons and a four-panel order comic strip */
(function () {
  if (location.pathname.replace(/\/$/, '') !== '/integrations') return;
  function init() {
    var h2s = document.querySelectorAll('h2'), plug = null, i;
    for (i = 0; i < h2s.length; i++) { if (/Plug in your ERP/i.test(h2s[i].textContent)) { plug = h2s[i]; break; } }
    if (!plug || document.querySelector('.rvc-strip')) return;
    var css = '' +
      '.rvc-ic{display:flex;width:44px;height:44px;border-radius:50%;background:#e8f0f8;border:2px solid #8fb2d6;align-items:center;justify-content:center;margin:0 0 12px}' +
      '.rvc-ic svg{width:24px;height:24px;stroke:#1f4e79;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
      '.rvc-strip{margin:44px 0 40px;max-width:1100px}' +
      '.rvc-strip h2{margin:0 0 8px}' +
      '.rvc-sub{margin:0 0 20px;max-width:560px;font-size:17px;line-height:1.5;color:#2b3a4a}' +
      '.rvc-sub b{background:linear-gradient(transparent 62%,#ffd9a0 62%)}' +
      '.rvc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:0;padding:0;list-style:none}' +
      '.rvc-p{position:relative;background:#fff;border:2px solid #14304a;border-radius:14px;padding:16px 16px 18px;opacity:0;transform:translateY(12px);transition:opacity .55s ease,transform .55s ease}' +
      '.rvc-on .rvc-p{opacity:1;transform:none}' +
      '.rvc-n{position:absolute;top:-14px;left:14px;width:28px;height:28px;border-radius:50%;background:#e08a2e;color:#fff;font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:center}' +
      '.rvc-bub{position:relative;display:inline-block;margin:6px 0 14px;padding:6px 12px;background:#fff6e8;border:2px solid #14304a;border-radius:12px;font-size:14px;font-weight:700;color:#14304a}' +
      '.rvc-bub:after{content:"";position:absolute;left:18px;bottom:-9px;width:12px;height:12px;background:#fff6e8;border-right:2px solid #14304a;border-bottom:2px solid #14304a;transform:rotate(45deg)}' +
      '.rvc-sc{display:block;width:64px;height:64px;margin:0 0 10px}' +
      '.rvc-sc svg{width:64px;height:64px;stroke:#1f4e79;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
      '.rvc-cap{margin:0;font-size:16px;line-height:1.45;color:#14304a}' +
      '.rvc-cap b{background:linear-gradient(transparent 62%,#ffd9a0 62%)}' +
      '.rvc-note{margin:16px 0 0;max-width:560px;font-size:14px;line-height:1.45;color:#44586c}' +
      '@media (max-width:900px){.rvc-grid{grid-template-columns:repeat(2,1fr)}}' +
      '@media (max-width:560px){.rvc-grid{grid-template-columns:1fr}.rvc-strip{margin:36px 0 32px}}' +
      '@media (prefers-reduced-motion:reduce){.rvc-p{opacity:1;transform:none;transition:none}}';
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    /* icon badges on the three cards */
    var heads = document.querySelectorAll('h3'), ICON = {
      'data in': '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
      'orders out': '<path d="M12 20V9M7 13l5-5 5 5M5 4h14"/>',
      'you stay in control': '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'
    };
    for (i = 0; i < heads.length; i++) {
      var k = heads[i].textContent.trim().toLowerCase();
      if (ICON[k] && !heads[i].parentNode.querySelector('.rvc-ic')) {
        var ic = document.createElement('span'); ic.className = 'rvc-ic'; ic.setAttribute('aria-hidden', 'true');
        ic.innerHTML = '<svg viewBox="0 0 24 24">' + ICON[k] + '</svg>';
        heads[i].parentNode.insertBefore(ic, heads[i]);
      }
    }

    var P = [
      { b: '40 by Friday?', c: 'An order lands by <b>email, PDF, phone or text</b>.', s: '<rect x="8" y="16" width="48" height="34" rx="4"/><path d="M8 20l24 18 24-18"/>' },
      { b: 'Matched.', c: 'Revalgo reads it and <b>matches items and pricing</b> from your ERP.', s: '<rect x="12" y="8" width="30" height="40" rx="3"/><path d="M18 20h18M18 28h18M18 36h10"/><circle cx="44" cy="44" r="8"/><path d="M50 50l8 8"/>' },
      { b: 'Looks right.', c: 'Your team <b>reviews and approves</b> before anything is sent.', s: '<circle cx="32" cy="32" r="22"/><path d="M21 33l8 8 15-17"/>' },
      { b: 'Posted.', c: 'The order posts to your ERP, which <b>stays the system of record</b>.', s: '<ellipse cx="32" cy="16" rx="20" ry="8"/><path d="M12 16v14c0 4.4 9 8 20 8s20-3.6 20-8V16"/><path d="M12 30v14c0 4.4 9 8 20 8s20-3.6 20-8V30"/>' }
    ];
    var sec = document.createElement('section'); sec.className = 'rvc-strip';
    sec.setAttribute('aria-label', 'How an order moves between Revalgo and your ERP');
    var h = document.createElement('h2'); h.textContent = 'One order, four panels';
    var sub = document.createElement('p'); sub.className = 'rvc-sub';
    sub.innerHTML = 'Your ERP never changes. An order <b>arrives, gets read, gets approved</b> and lands where it always does.';
    var ol = document.createElement('ol'); ol.className = 'rvc-grid';
    P.forEach(function (p, n) {
      var li = document.createElement('li'); li.className = 'rvc-p'; li.style.transitionDelay = (n * 0.35) + 's';
      li.innerHTML = '<span class="rvc-n" aria-hidden="true">' + (n + 1) + '</span>' +
        '<span class="rvc-bub" aria-hidden="true">' + p.b + '</span>' +
        '<span class="rvc-sc" aria-hidden="true"><svg viewBox="0 0 64 64">' + p.s + '</svg></span>' +
        '<p class="rvc-cap">' + p.c + '</p>';
      ol.appendChild(li);
    });
    var note = document.createElement('p'); note.className = 'rvc-note';
    note.textContent = 'What you are seeing: the same order in four steps, left to right. The speech bubble in each panel is what you would hear at the counter.';
    sec.appendChild(h); sec.appendChild(sub); sec.appendChild(ol); sec.appendChild(note);
    plug.parentNode.insertBefore(sec, plug);
    if ('IntersectionObserver' in window && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { sec.classList.add('rvc-on'); io.disconnect(); }
      }, { threshold: 0.2 });
      io.observe(sec);
    } else { sec.classList.add('rvc-on'); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
