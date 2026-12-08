(function () {
  if (window.__rvlTrail) return;
  window.__rvlTrail = true;

  var P = {
    user: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20c0-4 3-6 6-6s6 2 6 6 M17 8a3 3 0 0 1 0 5',
    map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14',
    plug: 'M9 3v5 M15 3v5 M6 8h12v4a6 6 0 0 1-12 0z M12 18v3',
    cap: 'M2 9l10-5 10 5-10 5z M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5',
    rocket: 'M5 19l3-1 M5 19l1-3 M14 4c4 0 6 2 6 6-3 5-6 7-9 7l-4-4c0-3 2-6 7-9z M14 10h.01',
    chart: 'M4 20V4 M4 20h16 M8 16v-5 M12 16V8 M16 16v-3',
    flag: 'M5 21V4 M5 4h12l-2 4 2 4H5',
    check: 'M4 12l5 5L20 6'
  };
  var ICONS = ['user', 'map', 'plug', 'cap', 'rocket', 'chart'];
  var KEYS = [
    ['technical project manager', 'stays with your account for its lifetime'],
    ['value stream mapping'],
    ['securely loaded', 'Your ERP stays the system of record'],
    ['Forward Deployed Engineers'],
    ['the product that fits your biggest pain', 'Pricing is by usage'],
    ['accuracy at the customer, salesperson and line level']
  ];
  function ic(n, s) {
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="' + P[n] + '"/></svg>';
  }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  var css = '.rvl-trail{position:relative;margin:0;padding:0;list-style:none}' +
    '.rvl-flag{position:relative;display:flex;align-items:center;gap:12px;margin:0 0 18px;font-weight:800;font-size:17px;color:#1c3d52}' +
    '.rvl-flag span.rvl-fi{width:44px;height:44px;border-radius:50%;background:#fff;border:3px solid #1c3d52;display:flex;align-items:center;justify-content:center}' +
    '.rvl-flag.rvl-end{margin:6px 0 0}' +
    '.rvl-flag.rvl-end span.rvl-fi{background:#1c3d52;color:#fff}' +
    '.rvl-line{position:absolute;left:21px;top:0;bottom:0;width:4px;border-radius:2px;background:repeating-linear-gradient(to bottom,#c9d3da 0,#c9d3da 8px,transparent 8px,transparent 14px);pointer-events:none}' +
    '.rvl-fill{position:absolute;left:21px;top:0;width:4px;height:0;border-radius:2px;background:#e07a1f;pointer-events:none;transition:height .5s ease}' +
    '.rvh li.rvh-s::before{content:none!important;display:none!important}' +
    '.rvh li.rvh-s.rvl-s{padding:0 0 36px 76px}' +
    '.rvl-b{position:absolute;left:0;top:0;width:46px;height:46px;border-radius:50%;background:#fff;color:#1c3d52;border:3px solid #c9d3da;display:flex;align-items:center;justify-content:center;transition:background .4s ease,border-color .4s ease,color .4s ease}' +
    '.rvl-s.rvl-on .rvl-b{background:#1c3d52;border-color:#1c3d52;color:#fff}' +
    '.rvl-n{display:inline-block;font-size:13px;font-weight:800;letter-spacing:.02em;color:#a85a0f;margin:0 0 4px}' +
    '.rvl-s p mark{background:#fff1c2;color:inherit;font-weight:700;padding:0 2px;border-radius:3px;text-decoration:none}' +
    '.rvl-cap{margin:10px 0 0 0;font-size:15px;font-style:italic;color:#4a4a4a;max-width:640px;line-height:1.5}' +
    '@media (max-width:480px){.rvh li.rvh-s.rvl-s{padding-left:64px}.rvl-b{width:40px;height:40px}.rvl-line,.rvl-fill{left:18px}}' +
    '@media (prefers-reduced-motion:reduce){.rvl-fill,.rvl-b{transition:none}}';

  function init() {
    var li0 = document.querySelector('li.rvh-s');
    if (!li0) return false;
    var ol = li0.parentElement;
    var items = ol.querySelectorAll('li.rvh-s');
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    ol.classList.add('rvl-trail');
    var line = document.createElement('span');
    line.className = 'rvl-line';
    line.setAttribute('aria-hidden', 'true');
    var fill = document.createElement('span');
    fill.className = 'rvl-fill';
    fill.setAttribute('aria-hidden', 'true');
    ol.insertBefore(line, ol.firstChild);
    ol.insertBefore(fill, ol.firstChild);

    var wrapFlag = function (cls, icon, text) {
      var d = document.createElement('div');
      d.className = 'rvl-flag ' + cls;
      d.innerHTML = '<span class="rvl-fi">' + ic(icon, 22) + '</span><span>' + esc(text) + '</span>';
      return d;
    };
    var top = wrapFlag('rvl-start', 'flag', 'Kickoff');
    ol.parentNode.insertBefore(top, ol);
    var end = wrapFlag('rvl-end', 'check', 'Live in two to four weeks');
    ol.parentNode.insertBefore(end, ol.nextSibling);
    var cap = document.createElement('p');
    cap.className = 'rvl-cap';
    cap.textContent = 'Illustration: a trail with six stops from kickoff to live. Each stop fills in as you scroll past it.';
    end.parentNode.insertBefore(cap, end.nextSibling);

    for (var i = 0; i < items.length; i++) {
      var li = items[i];
      li.classList.add('rvl-s');
      var b = document.createElement('span');
      b.className = 'rvl-b';
      b.setAttribute('aria-hidden', 'true');
      b.innerHTML = ic(ICONS[i] || 'check', 22);
      li.insertBefore(b, li.firstChild);
      var n = document.createElement('span');
      n.className = 'rvl-n';
      n.textContent = 'Stop ' + (i + 1) + ' of ' + items.length;
      var h = li.querySelector('h2');
      if (h) li.insertBefore(n, h);
      var p = li.querySelector('p');
      if (p && KEYS[i]) {
        var html = esc(p.textContent);
        KEYS[i].forEach(function (k) {
          var ek = esc(k);
          var ix = html.indexOf(ek);
          if (ix > -1) html = html.slice(0, ix) + '<mark>' + ek + '</mark>' + html.slice(ix + ek.length);
        });
        p.innerHTML = html;
      }
    }

    function update() {
      var olr = ol.getBoundingClientRect();
      var mid = window.innerHeight * 0.6;
      var reached = 0;
      for (var j = 0; j < items.length; j++) {
        var r = items[j].getBoundingClientRect();
        if (r.top < mid) {
          items[j].classList.add('rvl-on');
          reached = j + 1;
        } else {
          items[j].classList.remove('rvl-on');
        }
      }
      var h2 = 0;
      if (reached) {
        var last = items[reached - 1].getBoundingClientRect();
        h2 = Math.max(0, Math.min(olr.height, last.top - olr.top + 23));
      }
      fill.style.height = h2 + 'px';
    }
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick) return;
      tick = true;
      requestAnimationFrame(function () { tick = false; update(); });
    }, { passive: true });
    window.addEventListener('resize', update);
    update();

    var moved = false;
    function moveStrip() {
      if (moved) return true;
      var s = document.querySelector('.rvt-strip');
      if (!s) return false;
      s.parentNode.removeChild(s);
      ol.parentNode.insertBefore(s, top);
      s.style.margin = '8px 0 36px';
      moved = true;
      return true;
    }
    if (!moveStrip()) {
      var tries = 0;
      var t = setInterval(function () {
        tries++;
        if (moveStrip() || tries > 24) clearInterval(t);
      }, 250);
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
