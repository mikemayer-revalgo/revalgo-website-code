/* Revalgo /ai-voice-agent: call transcript storyboard and icon badges */
(function () {
  if (location.pathname.replace(/\/$/, '') !== '/ai-voice-agent') return;
  function init() {
    var grid = document.querySelector('.rvv-in .rvv-grid');
    if (!grid || document.querySelector('.rvs-call')) return;
    var css = '' +
      '.rvs-ic{display:flex;width:44px;height:44px;border-radius:50%;background:#fff4e2;border:2px solid #f0b866;align-items:center;justify-content:center;margin:0 0 12px}' +
      '.rvs-ic svg{width:24px;height:24px;stroke:#b8660b;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
      '.rvs-call{max-width:760px;margin:36px 0 12px;padding:26px 24px 20px;background:#fff;border:1px solid #dfe5ec;border-radius:18px}' +
      '.rvs-call h2{margin:0 0 8px;font-size:30px;line-height:1.15}' +
      '.rvs-call .rvs-sub{margin:0 0 20px;max-width:560px;font-size:17px;line-height:1.5;color:#2b3a4a}' +
      '.rvs-call .rvs-sub b{background:linear-gradient(transparent 62%,#ffd9a0 62%)}' +
      '.rvs-thread{display:flex;flex-direction:column;gap:14px}' +
      '.rvs-b{max-width:82%;opacity:0;transform:translateY(10px);transition:opacity .5s ease,transform .5s ease}' +
      '.rvs-b.on{opacity:1;transform:none}' +
      '.rvs-b .rvs-who{display:block;font-size:13px;font-weight:700;margin:0 0 4px;color:#44586c}' +
      '.rvs-b .rvs-t{margin:0;padding:12px 16px;border-radius:16px;font-size:17px;line-height:1.45}' +
      '.rvs-b .rvs-tag{display:inline-block;margin:6px 0 0;padding:3px 10px;border-radius:999px;font-size:13px;font-weight:700;background:#e9f4ee;color:#1d6b46;border:1px solid #b9dcc8}' +
      '.rvs-c{align-self:flex-start}.rvs-c .rvs-t{background:#eef2f6;color:#14304a;border-top-left-radius:4px}' +
      '.rvs-a{align-self:flex-end;text-align:left}.rvs-a .rvs-who{text-align:right}.rvs-a .rvs-t{background:#1f4e79;color:#fff;border-top-right-radius:4px}' +
      '.rvs-a .rvs-tagw{text-align:right}' +
      '.rvs-b.act .rvs-t{box-shadow:0 0 0 3px #f0b866}' +
      '.rvs-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin:18px 0 0}' +
      '.rvs-btn{flex:none;border:2px solid #1f4e79;background:#fff;color:#1f4e79;border-radius:999px;padding:8px 18px;font:inherit;font-weight:700;font-size:15px;cursor:pointer;min-height:44px}' +
      '.rvs-btn:focus-visible{outline:3px solid #f0b866;outline-offset:2px}' +
      '.rvs-cap{flex:1 1 260px;margin:0;font-size:14px;line-height:1.45;color:#44586c}' +
      '@media (max-width:640px){.rvs-call{padding:20px 16px 16px}.rvs-call h2{font-size:25px}.rvs-b{max-width:94%}.rvs-b .rvs-t{font-size:16px}}' +
      '@media (prefers-reduced-motion:reduce){.rvs-b{opacity:1;transform:none;transition:none}}';
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    var ICONS = [
      '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M3 4h3l2.5 11h9L20 7H7"/><circle cx="10" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>'
    ];
    var cards = grid.children;
    for (var i = 0; i < cards.length && i < 3; i++) {
      if (cards[i].querySelector('.rvs-ic')) continue;
      var ic = document.createElement('span'); ic.className = 'rvs-ic'; ic.setAttribute('aria-hidden', 'true'); ic.innerHTML = ICONS[i];
      cards[i].insertBefore(ic, cards[i].firstChild);
    }

    var LINES = [
      { w: 'c', n: 'Customer', t: 'Hi, this is Dana at Midwest Electric. I need 200 feet of 12/2 MC cable and two boxes of 4 inch square covers.', g: 'Heard in plain speech' },
      { w: 'a', n: 'Voice agent', t: 'Got it, Dana. 200 feet of 12/2 MC cable and two boxes of 4 inch square covers. Anything else for this order?', g: 'Matched to your items' },
      { w: 'c', n: 'Customer', t: 'Yes, add twenty half inch connectors.', g: 'Change taken mid call' },
      { w: 'a', n: 'Voice agent', t: 'Added. Your order is entered and a confirmation is on its way.', g: 'Order sent to your ERP' }
    ];
    var sec = document.createElement('section');
    sec.className = 'rvs-call';
    sec.setAttribute('aria-label', 'Example phone call with the voice agent');
    var h = document.createElement('h2'); h.textContent = 'A call, one line at a time';
    var sub = document.createElement('p'); sub.className = 'rvs-sub';
    sub.innerHTML = 'No menus and no <b>press 1 for sales</b>. The customer just talks, and the agent <b>turns the call into an order</b>.';
    var th = document.createElement('div'); th.className = 'rvs-thread';
    var els = [];
    LINES.forEach(function (L) {
      var b = document.createElement('div'); b.className = 'rvs-b ' + (L.w === 'a' ? 'rvs-a' : 'rvs-c');
      var who = document.createElement('span'); who.className = 'rvs-who'; who.textContent = L.n;
      var p = document.createElement('p'); p.className = 'rvs-t'; p.textContent = L.t;
      var tw = document.createElement('div'); tw.className = 'rvs-tagw';
      var tg = document.createElement('span'); tg.className = 'rvs-tag'; tg.textContent = L.g;
      tw.appendChild(tg);
      b.appendChild(who); b.appendChild(p); b.appendChild(tw);
      th.appendChild(b); els.push(b);
    });
    var ctl = document.createElement('div'); ctl.className = 'rvs-ctl';
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'rvs-btn'; btn.textContent = 'Replay the call';
    var cap = document.createElement('p'); cap.className = 'rvs-cap';
    cap.textContent = 'What you are seeing: an example call, one line at a time. The green tag under each line shows what the agent did behind the scenes.';
    ctl.appendChild(btn); ctl.appendChild(cap);
    sec.appendChild(h); sec.appendChild(sub); sec.appendChild(th); sec.appendChild(ctl);
    grid.parentNode.insertBefore(sec, grid.nextSibling);

    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var timers = [], started = false;
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function showAll() { els.forEach(function (e) { e.classList.add('on'); e.classList.remove('act'); }); }
    function play() {
      clear();
      els.forEach(function (e) { e.classList.remove('on', 'act'); });
      if (reduce) { showAll(); return; }
      els.forEach(function (e, i) {
        timers.push(setTimeout(function () {
          els.forEach(function (x) { x.classList.remove('act'); });
          e.classList.add('on', 'act');
        }, 500 + i * 3200));
      });
      timers.push(setTimeout(function () { els.forEach(function (x) { x.classList.remove('act'); }); }, 500 + els.length * 3200));
    }
    btn.addEventListener('click', play);
    if (reduce || !('IntersectionObserver' in window)) { showAll(); return; }
    var io = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting && !started) { started = true; play(); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(sec);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
