/* Revalgo: latest-articles slider (home, /resources) and upcoming-events strip (/resources).
   Reads /blogs and /events at view time, so new posts and events appear on their own.
   Slider: auto-advances; on hover or focus the current slide finishes its time, holds until the
   mouse leaves, then advances. Pause button and reduced-motion respected (WCAG 2.2.2). No author shown. */
(function () {
  'use strict';
  var path = location.pathname.replace(/\/+$/, '') || '/';
  var isHome = path === '/';
  var isRes = path === '/resources';
  if (!isHome && !isRes) return;
  if (document.getElementById('rvb-sec')) return;

  var NAVY = '#1c3d52', AMBER = '#f4a24a', CREAM = '#fff7ec', BLUE = '#e3eef5';
  var DWELL = 6500;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = '' +
    '#rvb-sec{background:' + CREAM + ';padding:56px 0 64px;min-height:380px}' +
    '#rvb-sec .rvb-in{max-width:1180px;margin:0 auto;padding:0 24px}' +
    '#rvb-sec .rvb-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:24px}' +
    '#rvb-sec h2{margin:0;color:' + NAVY + ';font-size:clamp(28px,3.4vw,40px);line-height:1.15;font-weight:500}' +
    '#rvb-sec .rvb-all{color:#9a4f00;font-weight:700;text-decoration:none;font-size:16px}' +
    '#rvb-sec .rvb-all:hover,#rvb-sec .rvb-all:focus-visible{color:' + NAVY + '}' +
    '#rvb-sec a:focus-visible,#rvb-sec button:focus-visible{outline:3px solid ' + NAVY + ';outline-offset:3px;border-radius:6px}' +
    '#rvb-sec .rvb-view{overflow:hidden;margin:0 -10px}' +
    '#rvb-sec .rvb-track{display:flex;transition:transform .6s ease;will-change:transform}' +
    '#rvb-sec .rvb-slide{flex:0 0 calc(100% / var(--rvb-n,1));box-sizing:border-box;padding:0 10px}' +
    '#rvb-sec .rvb-card{display:flex;flex-direction:column;height:100%;box-sizing:border-box;background:#fff;border:1px solid ' + BLUE + ';border-top:5px solid ' + AMBER + ';border-radius:12px;padding:24px 24px 22px;text-decoration:none;color:' + NAVY + ';min-height:230px}' +
    '#rvb-sec .rvb-card:hover,#rvb-sec .rvb-card:focus-visible{box-shadow:0 6px 18px rgba(28,61,82,.14)}' +
    '#rvb-sec .rvb-date{font-size:14px;font-weight:700;color:#9a4f00;margin-bottom:10px}' +
    '#rvb-sec .rvb-t{font-size:20px;line-height:1.3;font-weight:700;margin:0 0 10px;color:' + NAVY + '}' +
    '#rvb-sec .rvb-s{font-size:16px;line-height:1.5;margin:0 0 14px;color:#2f4a5c;flex:1}' +
    '#rvb-sec .rvb-more{font-size:15px;font-weight:700;color:#9a4f00}' +
    '#rvb-sec .rvb-ctl{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px 14px;margin-top:22px}' +
    '#rvb-sec .rvb-btn{flex:none;width:44px;height:44px;border-radius:50%;border:2px solid ' + NAVY + ';background:#fff;color:' + NAVY + ';font-size:18px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0}' +
    '#rvb-sec .rvb-btn:hover{background:' + NAVY + ';color:#fff}' +
    '#rvb-sec .rvb-dots{display:flex;gap:4px}' +
    '#rvb-sec .rvb-dot{width:24px;height:24px;border:0;background:transparent;padding:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}' +
    '#rvb-sec .rvb-dot i{width:10px;height:10px;border-radius:50%;background:#b9ccd8;display:block}' +
    '#rvb-sec .rvb-dot[aria-current="true"] i{background:' + NAVY + ';transform:scale(1.25)}' +
    '#rvb-sec .rvb-ev{margin-top:56px}' +
    '#rvb-sec .rvb-evg{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:4px}' +
    '#rvb-sec .rvb-evc{display:block;background:' + BLUE + ';border-radius:12px;padding:18px 18px 16px;text-decoration:none;color:' + NAVY + '}' +
    '#rvb-sec .rvb-evc:hover,#rvb-sec .rvb-evc:focus-visible{box-shadow:0 6px 18px rgba(28,61,82,.14)}' +
    '#rvb-sec .rvb-evd{font-size:14px;font-weight:700;color:#9a4f00;margin-bottom:6px}' +
    '#rvb-sec .rvb-evn{font-size:18px;font-weight:700;line-height:1.3;margin-bottom:6px}' +
    '#rvb-sec .rvb-evl{font-size:15px;line-height:1.4;color:#2f4a5c}' +
    '@media (max-width:991px){#rvb-sec .rvb-evg{grid-template-columns:repeat(2,1fr)}}' +
    '@media (max-width:560px){#rvb-sec{padding:44px 0 52px}#rvb-sec .rvb-in{padding:0 16px}#rvb-sec .rvb-evg{grid-template-columns:1fr}#rvb-sec .rvb-slide{padding:0 4px}#rvb-sec .rvb-view{margin:0 -4px}}' +
    '@media (prefers-reduced-motion:reduce){#rvb-sec .rvb-track{transition:none}}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  var sec = el('section', '');
  sec.id = 'rvb-sec';
  sec.setAttribute('aria-labelledby', 'rvb-h');
  var inn = el('div', 'rvb-in');
  sec.appendChild(inn);

  var main = document.querySelector('main') || document.body;
  var foot = main.querySelector('.section.is-footer');
  var anchor = null;
  if (isHome) {
    var secs = [].slice.call(main.children);
    for (var i = 0; i < secs.length; i++) {
      var h = secs[i].querySelector('h2');
      if (h && /straight answers/i.test(h.textContent)) { anchor = secs[i]; break; }
    }
    if (!anchor) anchor = foot;
  } else {
    anchor = foot;
  }
  if (!anchor) return;
  anchor.parentNode.insertBefore(sec, anchor);

  var refH = document.querySelector('main h2');
  if (refH) { try { st.textContent += '#rvb-sec h2{font-family:' + getComputedStyle(refH).fontFamily.replace(/"/g, "'") + '}'; } catch (e) {} }

  var MN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  function fmtDate(s) {
    var m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? MN[+m[2] - 1] + ' ' + (+m[3]) + ', ' + m[1] : s;
  }

  function shorten(s) {
    s = (s || '').replace(/\s+/g, ' ').trim();
    var m = s.match(/^.*?[.!?](\s|$)/);
    var one = m ? m[0].trim() : s;
    if (one.length > 120) one = one.slice(0, 117).replace(/\s+\S*$/, '') + '...';
    return one;
  }

  function parse(html) {
    return new DOMParser().parseFromString(html, 'text/html');
  }

  var loaded = false;
  function load() {
    if (loaded) return;
    loaded = true;
    fetch('/blogs', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var d = parse(t);
      var posts = [].slice.call(d.querySelectorAll('a.link-block[href^="/post/"]')).slice(0, 6).map(function (a) {
        var dt = a.querySelector('.icons-wraps div');
        return {
          href: a.getAttribute('href'),
          title: (a.querySelector('.title-blogs') || {}).textContent || '',
          syn: shorten((a.querySelector('.paragraph') || {}).textContent),
          date: dt ? fmtDate(dt.textContent.trim()) : ''
        };
      }).filter(function (p) { return p.title; });
      if (posts.length) buildSlider(posts); else sec.style.display = 'none';
      if (isRes) loadEvents();
    }).catch(function () { sec.style.display = 'none'; });
  }

  function buildSlider(posts) {
    var head = el('div', 'rvb-head');
    var h2 = el('h2', '', 'From the blog');
    h2.id = 'rvb-h';
    var all = el('a', 'rvb-all', 'All blog posts');
    all.href = '/blogs';
    head.appendChild(h2); head.appendChild(all);
    inn.appendChild(head);

    var wrap = el('div', 'rvb-slider');
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-roledescription', 'carousel');
    wrap.setAttribute('aria-label', 'Latest blog articles');
    var view = el('div', 'rvb-view');
    var track = el('div', 'rvb-track');
    track.setAttribute('aria-live', 'off');
    var slides = posts.map(function (p, i) {
      var s = el('div', 'rvb-slide');
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', (i + 1) + ' of ' + posts.length);
      var a = el('a', 'rvb-card');
      a.href = p.href;
      a.appendChild(el('div', 'rvb-date', p.date));
      a.appendChild(el('div', 'rvb-t', p.title));
      a.appendChild(el('p', 'rvb-s', p.syn));
      a.appendChild(el('span', 'rvb-more', 'Read the post'));
      s.appendChild(a);
      track.appendChild(s);
      return s;
    });
    view.appendChild(track);
    wrap.appendChild(view);

    var ctl = el('div', 'rvb-ctl');
    var prev = el('button', 'rvb-btn', '‹'); prev.type = 'button'; prev.setAttribute('aria-label', 'Previous articles');
    var next = el('button', 'rvb-btn', '›'); next.type = 'button'; next.setAttribute('aria-label', 'Next articles');
    var pp = el('button', 'rvb-btn', reduce ? '▶' : '❚❚'); pp.type = 'button';
    pp.setAttribute('aria-label', reduce ? 'Start automatic rotation' : 'Pause automatic rotation');
    var dots = el('div', 'rvb-dots');
    ctl.appendChild(prev); ctl.appendChild(dots); ctl.appendChild(next); ctl.appendChild(pp);
    wrap.appendChild(ctl);
    inn.appendChild(wrap);

    var per = 1, page = 0, pages = 1, timer = null, hovered = false, due = false, playing = !reduce, dotEls = [];

    function calcPer() {
      var w = window.innerWidth;
      return w >= 992 ? 3 : (w >= 640 ? 2 : 1);
    }
    function layout() {
      per = calcPer();
      pages = Math.ceil(slides.length / per);
      if (page > pages - 1) page = pages - 1;
      track.style.width = (slides.length / per * 100) + '%';
      slides.forEach(function (s) { s.style.flex = '0 0 ' + (100 / slides.length) + '%'; });
      dots.innerHTML = ''; dotEls = [];
      for (var i = 0; i < pages; i++) {
        (function (i) {
          var b = el('button', 'rvb-dot'); b.type = 'button';
          b.setAttribute('aria-label', 'Show articles page ' + (i + 1) + ' of ' + pages);
          b.appendChild(document.createElement('i'));
          b.addEventListener('click', function () { go(i, true); });
          dots.appendChild(b); dotEls.push(b);
        })(i);
      }
      go(page, false);
    }
    function go(p, user) {
      page = (p + pages) % pages;
      var shift = Math.min(page * per, slides.length - per);
      track.style.transform = 'translateX(' + (-shift * (100 / slides.length)) + '%)';
      slides.forEach(function (s, i) {
        var vis = i >= shift && i < shift + per;
        if (vis) { s.removeAttribute('inert'); s.removeAttribute('aria-hidden'); }
        else { s.setAttribute('inert', ''); s.setAttribute('aria-hidden', 'true'); }
      });
      dotEls.forEach(function (b, i) { if (i === page) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      due = false;
      if (user) restart();
    }
    function tick() {
      timer = null;
      if (!playing) return;
      if (hovered) { due = true; return; }
      go(page + 1, false);
      schedule();
    }
    function schedule() {
      clearTimeout(timer);
      if (playing && pages > 1) timer = setTimeout(tick, DWELL);
    }
    function restart() { clearTimeout(timer); timer = null; schedule(); }

    wrap.addEventListener('mouseenter', function () { hovered = true; });
    wrap.addEventListener('mouseleave', function () {
      hovered = false;
      if (due && playing) { due = false; go(page + 1, false); schedule(); }
    });
    wrap.addEventListener('focusin', function () { hovered = true; });
    wrap.addEventListener('focusout', function () {
      if (!wrap.contains(document.activeElement)) {
        hovered = false;
        if (due && playing) { due = false; go(page + 1, false); schedule(); }
      }
    });
    prev.addEventListener('click', function () { go(page - 1, true); });
    next.addEventListener('click', function () { go(page + 1, true); });
    pp.addEventListener('click', function () {
      playing = !playing;
      pp.textContent = playing ? '❚❚' : '▶';
      pp.setAttribute('aria-label', playing ? 'Pause automatic rotation' : 'Start automatic rotation');
      if (playing) { due = false; schedule(); } else { clearTimeout(timer); }
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) clearTimeout(timer); else if (playing && !hovered) schedule();
    });
    var rz;
    window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(layout, 150); });
    layout();
    schedule();
  }

  var MONTHS = { january: 0, february: 1, march: 2, april: 3, may: 4, june: 5, july: 6, august: 7, september: 8, october: 9, november: 10, december: 11 };
  function endDate(s) {
    var y = (s.match(/(\d{4})\s*$/) || [])[1];
    if (!y) return null;
    var parts = s.replace(/,?\s*\d{4}\s*$/, '').split(/\s+to\s+/i);
    var last = parts[parts.length - 1].trim();
    var m = last.match(/^([A-Za-z]+)\s+(\d{1,2})$/);
    var mon, day;
    if (m) { mon = MONTHS[m[1].toLowerCase()]; day = +m[2]; }
    else if (/^\d{1,2}$/.test(last)) {
      var f = parts[0].match(/^([A-Za-z]+)/);
      mon = f ? MONTHS[f[1].toLowerCase()] : undefined; day = +last;
    }
    if (mon == null || !day) return null;
    return new Date(+y, mon, day, 23, 59, 59);
  }
  function loadEvents() {
    fetch('/events', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var d = parse(t), now = new Date(), seen = {}, out = [];
      [].slice.call(d.querySelectorAll('a.events-list')).forEach(function (a) {
        var href = a.getAttribute('href');
        if (seen[href]) return;
        seen[href] = 1;
        var nm = (a.querySelector('.event-name-listing') || {}).textContent || '';
        var dt = ((a.querySelector('.createds') || {}).textContent || '').trim();
        var lc = ((a.querySelector('.event-locations') || {}).textContent || '').trim();
        var e = endDate(dt);
        if (e && e < now) return;
        out.push({ href: href, name: nm.trim(), date: dt, loc: lc });
      });
      out = out.slice(0, 4);
      if (!out.length) return;
      var ev = el('div', 'rvb-ev');
      var head = el('div', 'rvb-head');
      var h = el('h2', '', 'Where to find us');
      var all = el('a', 'rvb-all', 'All events');
      all.href = '/events';
      head.appendChild(h); head.appendChild(all);
      ev.appendChild(head);
      var g = el('div', 'rvb-evg');
      out.forEach(function (o) {
        var c = el('a', 'rvb-evc');
        c.href = o.href;
        c.appendChild(el('div', 'rvb-evd', o.date));
        c.appendChild(el('div', 'rvb-evn', o.name));
        c.appendChild(el('div', 'rvb-evl', o.loc));
        g.appendChild(c);
      });
      ev.appendChild(g);
      inn.appendChild(ev);
    }).catch(function () {});
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); load(); }
    }, { rootMargin: '700px 0px' });
    io.observe(sec);
  } else { load(); }
})();
