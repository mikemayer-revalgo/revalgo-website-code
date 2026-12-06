/* Revalgo site footer scripts. Source of truth for the Webflow footer custom code. */
/* Deferred loader for tracking: runs on first interaction or shortly after page load, during idle time. */
window.rvIdle=function(fn){var done=false,ev=['pointerdown','keydown','scroll','touchstart'];function run(){if(done)return;done=true;ev.forEach(function(e){window.removeEventListener(e,trig,true)});(window.requestIdleCallback||function(f){setTimeout(f,1)})(fn,{timeout:2000})}function trig(){run()}ev.forEach(function(e){window.addEventListener(e,trig,{capture:true,passive:true})});function arm(){setTimeout(run,3500)}if(document.readyState==='complete')arm();else window.addEventListener('load',arm)};
window.$H=function(e){return document.head.appendChild(e)};window.$A=s=>{return document.querySelectorAll(s)};window.$Q=s=>{return document.querySelector(s)};window.$C=t=>{return document.createElement(t)};try{var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = new Lenis({
lerp: 0.075,
wheelMultiplier: 0.75,
});
function raf(time) {
lenis.raf(time);
requestAnimationFrame(raf);
}
if (prefersReducedMotion) {
lenis.destroy();
} else {
requestAnimationFrame(raf);
$("[data-lenis-start]").on("click", function () {
lenis.start();
});
$("[data-lenis-stop]").on("click", function () {
lenis.stop();
});
$("[data-lenis-toggle]").on("click", function () {
$(this).toggleClass("stop-scroll");
if ($(this).hasClass("stop-scroll")) {
lenis.stop();
} else {
lenis.start();
}
});
}
}catch(e){};
(function () {
var KEY   = 'revalgo_cookie_consent';
var GA_ID = 'G-4V9485YRMB';
var HS_ID = '22363245';
var loaded = { ga: false, hs: false };
function inject(src, attrs) {
var s = $C('script');
s.src = src;
s.async = true;
if (attrs) Object.keys(attrs).forEach(function (k) { s.setAttribute(k, attrs[k]); });
$H(s);
return s;
}
function loadGA4() {
if (loaded.ga) return;
loaded.ga = true;
window.dataLayer = window.dataLayer || [];
window.gtag = function () { window.dataLayer.push(arguments); };
window.gtag('js', new Date());
window.gtag('config', GA_ID);
inject('https://www.googletagmanager.com/gtag/js?id=' + GA_ID);
}
function loadHubSpot() {
if (loaded.hs) return;
loaded.hs = true;
inject('https://js.hs-scripts.com/' + HS_ID + '.js',
{ id: 'hs-script-loader', defer: 'defer' });
}
function clearTrackingCookies() {
var names = [
'_ga', '_ga_' + GA_ID.replace('G-', ''), '_gid', '_gat',
'__hstc', '__hssc', '__hssrc', 'hubspotutk',
'__hs_opt_out', '__hs_initial_opt_in', '__hs_cookie_cat_pref'
];
var host = location.hostname.replace(/^www\./, '');
var scopes = ['', host, '.' + host];
names.forEach(function (n) {
scopes.forEach(function (d) {
document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'
+ (d ? '; domain=' + d : '');
});
});
}
function read()  { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
function write(v){ try { localStorage.setItem(KEY, v); } catch (e) {} }
var api = {
key: KEY,
get: read,
hasConsent: function () { return read() === 'accepted'; },
load:   function () { loadGA4(); loadHubSpot(); },
accept: function () { write('accepted'); api.load(); },
reject: function (value) { write(value || 'rejected'); clearTrackingCookies(); },
};
window.revalgoConsent = api;
;
if(api.hasConsent())window.rvIdle(api.load);
})();
;

(function () {
function init() {
var emailInput = document.getElementById('footer-demo-email');
var cta = document.getElementById('footer-demo-cta');
if (!emailInput || !cta) return;
if (!emailInput.getAttribute('placeholder')) {
emailInput.setAttribute('placeholder', 'Work email');
}
function go() {
var email = emailInput.value.trim();
var base = cta.getAttribute('href') || '/book-a-demo';
if (!email) {
window.location.href = base;
return;
}
var sep = base.indexOf('?') > -1 ? '&' : '?';
window.location.href = base + sep + 'email=' + encodeURIComponent(email);
}
cta.addEventListener('click', function (e) {
e.preventDefault();
go();
});
emailInput.addEventListener('keydown', function (e) {
if (e.key === 'Enter') {
e.preventDefault();
go();
}
});
}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', init);
} else {
init();
}
})();
;

(function () {
var mq = window.matchMedia('(max-width: 991px)');
var docEl = document.documentElement;
var LOCK_CLASS = 'u-nav-open';
function init() {
var navWrap = $Q('.nav-menu-wrap');
if (!navWrap) return;
function sync() {
var isOpen = mq.matches && getComputedStyle(navWrap).display !== 'none';
docEl.classList.toggle(LOCK_CLASS, isOpen);
}
new MutationObserver(sync).observe(navWrap, {
attributes: true,
attributeFilter: ['style', 'class']
});
if (mq.addEventListener) {
mq.addEventListener('change', sync);
} else {
mq.addListener(sync);
}
window.addEventListener('resize', sync);
sync();
}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', init);
} else {
init();
}
})();
;
(function () {
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function ready(fn) {
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
else fn();
}
function initCountUp() {
if (reduce || !('IntersectionObserver' in window)) return;
var els = $A('.text-size-88, .customer-no-text, .hours-text');
var io = new IntersectionObserver(function (entries) {
entries.forEach(function (entry) {
if (!entry.isIntersecting) return;
var el = entry.target;
io.unobserve(el);
var m = el.textContent.trim().match(/^([\d,]+(?:\.\d+)?)(.*)$/);
if (!m) return;
var raw = m[1], suffix = m[2], hasComma = raw.indexOf(',') > -1;
var end = parseFloat(raw.replace(/,/g, ''));
var decimals = (raw.split('.')[1] || '').length;
var start = null, dur = 1400;
function fmt(v) {
var s = v.toFixed(decimals);
return hasComma ? Number(s).toLocaleString('en-US') : s;
}
function step(t) {
if (!start) start = t;
var p = Math.min((t - start) / dur, 1);
var eased = 1 - Math.pow(1 - p, 3);
el.textContent = fmt(end * eased) + suffix;
if (p < 1) requestAnimationFrame(step);
else el.textContent = raw + suffix;
}
requestAnimationFrame(step);
});
}, { threshold: 0.6 });
els.forEach(function (el) {
if (/^[\d,]+(\.\d+)?\D*$/.test(el.textContent.trim())) io.observe(el);
});
}
function initParallax() {
if (reduce) return;
var bgs = $A('.hero-bg');
if (!bgs.length) return;
var ticking = false;
function update() {
var y = Math.min(window.scrollY, 900);
bgs.forEach(function (bg) { bg.style.translate = '0 ' + (y * 0.12).toFixed(1) + 'px'; });
ticking = false;
}
window.addEventListener('scroll', function () {
if (!ticking) { ticking = true; requestAnimationFrame(update); }
}, { passive: true });
}
function initProgress() {
var body = document.getElementById('post-body');
if (!body) return;
var bar = $C('div');
bar.className = 'rv-progress';
bar.setAttribute('aria-hidden', 'true');
document.body.appendChild(bar);
var ticking = false;
function update() {
var r = body.getBoundingClientRect();
var total = r.height - window.innerHeight * 0.6;
var p = total > 0 ? Math.min(Math.max(-r.top / total, 0), 1) : 0;
bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
ticking = false;
}
window.addEventListener('scroll', function () {
if (!ticking) { ticking = true; requestAnimationFrame(update); }
}, { passive: true });
update();
}
function initCardReveal() {
if (reduce || !('IntersectionObserver' in window)) return;
var cards = $A('.collection-item .blog');
if (!cards.length) return;
var io = new IntersectionObserver(function (entries) {
entries.forEach(function (entry) {
if (!entry.isIntersecting) return;
var el = entry.target;
io.unobserve(el);
setTimeout(function () { el.classList.add('is-in'); }, (+el.dataset.rvIndex % 3) * 120);
});
}, { threshold: 0.15 });
cards.forEach(function (c, i) {
c.dataset.rvIndex = i;
c.classList.add('rv-reveal');
io.observe(c);
});
}
ready(function () { initCountUp(); initParallax(); initProgress(); initCardReveal(); });
})();
;

(function () {
var api = window.revalgoConsent;
if (!api) return;
var STRICT = /^(Europe\/|Africa\/Ceuta$|Asia\/(Nicosia|Famagusta)$|Atlantic\/(Azores|Canary|Faroe|Madeira|Reykjavik)$|America\/(Sao_Paulo|Bahia|Belem|Fortaleza|Recife|Maceio|Araguaina|Cuiaba|Campo_Grande|Manaus|Porto_Velho|Boa_Vista|Rio_Branco|Noronha|Eirunepe|Santarem|Toronto|Montreal|Nipigon|Thunder_Bay|Iqaluit|Pangnirtung)$)/;
var tz = '';
try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
var strict = !tz || STRICT.test(tz);
var gpc = navigator.globalPrivacyControl === true;
var state = api.get();
var card = null;
var css = $C('style');
css.textContent =
'.rv-consent{position:fixed;left:16px;bottom:16px;z-index:2147483000;width:min(320px,calc(100% - 32px));box-sizing:border-box;padding:14px 16px;background:#fff;color:#2b2a26;border:1px solid #d9d6cc;border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.12);font:400 13px/1.45 Figtree,system-ui,sans-serif}' +
'.rv-consent p{margin:0 0 10px;font-size:13px;line-height:1.45;color:#2b2a26}' +
'.rv-consent a{color:#0d5786;text-decoration:underline}' +
'.rv-consent .rv-row{display:flex;gap:8px;justify-content:flex-end}' +
'.rv-consent button{font:600 13px/1 Figtree,system-ui,sans-serif;padding:8px 14px;border-radius:6px;cursor:pointer;border:1px solid #0d5786;background:#fff;color:#0d5786}' +
'.rv-consent button.rv-primary{background:#0d5786;color:#fff}' +
'.rv-consent button:focus-visible{outline:2px solid #0d5786;outline-offset:2px}';
$H(css);
function close() { if (card && card.parentNode) card.parentNode.removeChild(card); card = null; }
function show(html, buttons) {
close();
card = $C('div');
card.className = 'rv-consent';
card.setAttribute('role', 'dialog');
card.setAttribute('aria-label', 'Cookie notice');
card.innerHTML = '<p>' + html + '</p>';
var row = $C('div');
row.className = 'rv-row';
buttons.forEach(function (b) {
var el = $C('button');
el.type = 'button';
el.textContent = b.label;
if (b.primary) el.className = 'rv-primary';
el.addEventListener('click', b.run);
row.appendChild(el);
});
card.appendChild(row);
document.body.appendChild(card);
}
function optInBanner() {
show('We use analytics cookies to understand how this site is used. <a href="/privacy-policy">Privacy policy</a>', [
{ label: 'Decline', run: function () { api.reject('rejected'); close(); } },
{ label: 'Accept', primary: true, run: function () { api.accept(); close(); } }
]);
}
function choicesPanel() {
var on = api.hasConsent() || (!strict && state !== 'rejected' && !gpc);
if (gpc && !strict) {
show('Your browser is sending a Global Privacy Control signal, so analytics cookies are off. <a href="/privacy-policy">Privacy policy</a>', [
{ label: 'Close', primary: true, run: close }
]);
return;
}
show('Analytics cookies are currently ' + (on ? 'on' : 'off') + '. <a href="/privacy-policy">Privacy policy</a>', [
{ label: 'Close', run: close },
on
? { label: 'Turn off', primary: true, run: function () { api.reject('rejected'); location.reload(); } }
: { label: 'Turn on', primary: true, run: function () { api.accept(); close(); state = 'accepted'; } }
]);
}
document.addEventListener('click', function (e) {
var t = e.target.closest ? e.target.closest('[data-consent-open], a[href="#privacy-choices"]') : null;
if (t) { e.preventDefault(); choicesPanel(); }
});
function start() {
if (strict) {
if (state !== 'accepted' && state !== 'rejected') optInBanner();
} else if (state !== 'rejected' && !gpc) {
window.rvIdle(api.load);
}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
})();
;
window.addEventListener('load',()=>{$A('script[type="application/ld+json"]').forEach(s=>{try{var j=JSON.parse(s.textContent);var f=v=>{var d=new Date(v+' UTC');return isNaN(d)?v:d.toISOString().slice(0,10)};['startDate','endDate','datePosted'].forEach(k=>{if(j[k])j[k]=f(j[k])});s.textContent=JSON.stringify(j)}catch(e){}})});
window.addEventListener('load',()=>{var add=o=>{var s=$C('script');s.type='application/ld+json';s.text=JSON.stringify(o);$H(s)};var p=location.pathname;$A('script[type="application/ld+json"]').forEach(s=>{try{var j=JSON.parse(s.textContent);if(j['@type']==='BlogPosting'){j.author={'@type':'Person','name':'Mike Mayer'};s.textContent=JSON.stringify(j)}}catch(e){}});if(/^\/(products|solutions)\//.test(p)){var q=[];$A('a.h-tab-block').forEach(a=>{var h=a.querySelector('h3');if(!h)return;var t=h.textContent.trim();var r=a.textContent.replace(h.textContent,'').trim();if(t&&r)q.push({'@type':'Question','name':t,'acceptedAnswer':{'@type':'Answer','text':r}})});if(q.length)add({'@context':'https://schema.org','@type':'FAQPage','mainEntity':q})}});
window.addEventListener('load',()=>{try{var m={},h=null;$A('script[type="application/ld+json"]').forEach(s=>{var j;try{j=JSON.parse(s.textContent)}catch(e){return}var g=j['@graph'];if(g){var k=g.filter(n=>{if(n['@type']==='Organization'){Object.assign(m,n);return false}return true});if(k.length!==g.length){j['@graph']=k;s.textContent=JSON.stringify(j)}}else if(j['@type']==='Organization'){Object.assign(m,j);if(!h)h=s;else s.remove()}});if(h){m.legalName='Revalgo, Inc.';m.founder={'@type':'Person','name':'Ajay Kamble'};h.textContent=JSON.stringify(m)}}catch(e){}try{var b=$Q('.w-nav-button');if(b&&!b.getAttribute('aria-label'))b.setAttribute('aria-label','Menu')}catch(e){}try{var el=$Q('.flex-dates');if(el&&/^\/events\/[^\/]+$/.test(location.pathname)){var M={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};var x=el.textContent.match(/([A-Za-z]{3})[a-z]*\s+(\d+)(?:\s+to\s+(?:([A-Za-z]{3})[a-z]*\s+)?(\d+))?(?:,?\s*(\d{4}))?/);if(x){var end=new Date(x[5]?+x[5]:new Date().getFullYear(),M[(x[3]||x[1]).toLowerCase()],+(x[4]||x[2]),23,59,59);if(end<new Date()){var r=$C('meta');r.name='robots';r.content='noindex,follow';$H(r);$A('script[type="application/ld+json"]').forEach(s=>{if(s.textContent.indexOf('"Event"')>-1)s.remove()});$A('a').forEach(a=>{if(/book a time/i.test(a.textContent)){var t=a.querySelector('div')||a;t.textContent='See upcoming events';a.href='/events';a.removeAttribute('target')}})}}}}catch(e){}});
window.addEventListener('load',()=>{var b=$Q('.menu_btn');if(b){b.setAttribute('role','button');b.setAttribute('aria-label','Menu');b.setAttribute('tabindex','0');b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}})}});
$A('img[loading="lazy"]').forEach(i=>{var r=i.getBoundingClientRect();if(r.width>0&&r.top<window.innerHeight*1.5){i.loading='eager';i.setAttribute('fetchpriority','high')}});
(()=>{var A={SOC:1,ERP:1,AP:1,AI:1,EDI:1,PO:1,RFQ:1,B2B:1,API:1,NAW:1,ISA:1,HARDI:1,FAQs:1,SKU:1,OCR:1,CRM:1,ROI:1,KPI:1,US:1,USA:1};function sc(t){var first=true;return t.split(/(\s+)/).map(x=>{if(!x.trim())return x;var c=x.replace(/[^A-Za-z0-9]/g,'');if(c.toLowerCase()==='revalgo')return x.toLowerCase().replace('revalgo','Revalgo');if(A[c]||/\d/.test(c))return x;var r=x.toLowerCase();if(first)r=r.charAt(0).toUpperCase()+r.slice(1);first=false;return r}).join('')}function run(){$A('div,span,p,h6').forEach(e=>{if(e.closest('a,button,nav,footer,.w-nav'))return;if(e.textContent.trim().length>60)return;if(getComputedStyle(e).textTransform!=='uppercase')return;var hit=false;e.childNodes.forEach(n=>{if(n.nodeType===3){var t=n.nodeValue.trim();if(t.length>2&&t.length<46){hit=true;if(t===t.toUpperCase()&&/[A-Z]{3}/.test(t))n.nodeValue=n.nodeValue.replace(t,sc(t))}}});if(hit)e.style.textTransform='none'})}if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run)})();
(()=>{var R=[[/Convert your efficiencies into additional revenues\./g,'Turn the hours you save into additional revenue.'],[/more revenues, not just make you efficient/g,'more revenue, not just save time'],[/Automate And Optimize/g,'Automate and improve'],[/Turn Efficiency Into Growth/g,'Turn saved time into growth'],[/THE WORK FALLS ON YOUR PEOPLE/g,'The work falls on your people'],[/REVALGO DOES THE WORK/g,'Revalgo does the work'],[/\btyping\b/g,'keying'],[/instead of optimizing cash/g,'instead of managing cash'],[/SEO and metadata optimization/g,'SEO and metadata tuning'],[/optimized for both/g,'tuned for both'],[/improve efficiency/g,'save time']];function run(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))continue;var t=n.nodeValue,o=t;for(var i=0;i<R.length;i++)t=t.replace(R[i][0],R[i][1]);if(t!==o)n.nodeValue=t}}if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run)})();
(()=>{function run(){$A('h5').forEach(e=>{if(e.closest('nav,footer,a,button'))return;if(getComputedStyle(e).textTransform!=='uppercase')return;var t=e.textContent.trim();if(t.length>60)return;e.style.textTransform='none';if(t===t.toUpperCase())e.textContent=t.charAt(0).toUpperCase()+t.slice(1).toLowerCase()})}if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run)})();
(()=>{var R=[[/Your closers shouldn.t be your (typists|keyers)\./g,'Your best sellers should be selling, not keying orders.'],[/\btypists\b/g,'keyers'],[/\btype faster\b/g,'key faster'],[/Straight Answers For Your Business\. No Marketing Talk\./g,'Straight answers for your business. No marketing talk.'],[/How Is Our Data Protected\?/g,'How is our data protected?']];function run(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))continue;var t=n.nodeValue,o=t;for(var i=0;i<R.length;i++)t=t.replace(R[i][0],R[i][1]);if(t!==o)n.nodeValue=t}}if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run)})();
(()=>{var R=[[/Straight Answers For Your Business\./g,'Straight answers for your business.'],[/No Marketing Talk\./g,'No marketing talk.']];function run(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))continue;var t=n.nodeValue,o=t;for(var i=0;i<R.length;i++)t=t.replace(R[i][0],R[i][1]);if(t!==o)n.nodeValue=t}}if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run)})();
(()=>{function run(){$A('.w-dyn-item img').forEach(i=>{if((i.getAttribute('alt')||'').trim())return;var c=i.closest('.w-dyn-item');var h=c&&c.querySelector('h1,h2,h3,h4,h5,h6');var t=h&&h.textContent.trim();if(t)i.setAttribute('alt',t)})}if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run)})();
(()=>{if(!/^\/blogs\/?$/.test(location.pathname))return;function init(){var list=$Q('.blog-list .w-dyn-items');var row=$Q('.filter-tags-row');if(!list||!row)return;var items=[].slice.call(list.children);var sel=$C('select');sel.setAttribute('aria-label','Sort articles');sel.style.cssText='margin-left:auto;padding:8px 12px;border:1px solid #d9d6cc;border-radius:8px;background:#fff;font:inherit;font-size:14px;color:#2b2a26;min-height:44px;cursor:pointer';[['new','Sort: Newest first'],['old','Sort: Oldest first'],['az','Sort: Title A to Z']].forEach(o=>{var op=$C('option');op.value=o[0];op.textContent=o[1];sel.appendChild(op)});row.appendChild(sel);var dates=null;function getDates(){if(dates)return Promise.resolve(dates);return Promise.all(items.map(e=>{var a=e.querySelector('a');return fetch(a.getAttribute('href')).then(r=>{return r.text()}).then(t=>{var m=t.match(/datePublished"\s*:\s*"([^"]+)/);return m?Date.parse(m[1]):0}).catch(()=>{return 0})})).then(d=>{dates=d;return d})}sel.addEventListener('change',()=>{getDates().then(d=>{var arr=items.map((e,i)=>{var t=e.querySelector('.title-blogs');return{e:e,d:d[i],t:t?t.textContent.trim().toLowerCase():''}});if(sel.value==='az')arr.sort((a,b)=>{return a.t<b.t?-1:a.t>b.t?1:0});else if(sel.value==='old')arr.sort((a,b)=>{return a.d-b.d});else arr.sort((a,b)=>{return b.d-a.d});arr.forEach(x=>{list.appendChild(x.e)})})})}if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init)})();
(()=>{if(!/^\/(book-a-demo|demo)\/?$/.test(location.pathname))return;function f(){var i=$Q('input[autocomplete="given-name"],input[name*="first" i],input[id*="first" i],input[placeholder*="first" i]');if(i)i.focus()}if(document.readyState==='complete')f();else window.addEventListener('load',f)})();
(()=>{if(!/^\/about-us\/?$/.test(location.pathname))return;function init(){var g=$Q('.a-s4-cards');if(!g||g.dataset.slider)return;g.dataset.slider='1';var st=$C('style');st.textContent='.a-s4-cards[data-slider]{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:24px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.a-s4-cards[data-slider]::-webkit-scrollbar{display:none}.a-s4-cards[data-slider]>*{flex:0 0 calc((100% - 24px)/2);scroll-snap-align:start;min-width:0}@media(max-width:767px){.a-s4-cards[data-slider]>*{flex-basis:100%}}';$H(st);var s2=$C('style');s2.textContent='.rv-sl{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:24px}.rv-sl button{width:44px;height:44px;border-radius:50%;border:1px solid #d9d6cc;background:#fff;color:#2b2a26;font-size:20px;line-height:1;cursor:pointer}.rv-sl button:disabled{opacity:.4;cursor:default}.rv-dots{display:flex;gap:8px}.rv-dots i{width:8px;height:8px;border-radius:50%;background:#d9d6cc;display:block}.rv-dots i.on{background:#2b2a26}';$H(s2);g.setAttribute('role','region');g.setAttribute('aria-label','Our guiding ideas');g.tabIndex=0;var kids=[].slice.call(g.children);var bar=$C('div');bar.className='rv-sl';var pv=$C('button');pv.type='button';pv.setAttribute('aria-label','Previous');pv.textContent='<';var nx=$C('button');nx.type='button';nx.setAttribute('aria-label','Next');nx.textContent='>';var dots=$C('div');dots.className='rv-dots';var pages=kids.map(()=>{var d=$C('i');dots.appendChild(d);return d});bar.appendChild(pv);bar.appendChild(dots);bar.appendChild(nx);g.parentNode.insertBefore(bar,g.nextSibling);var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;function step(){return kids[0].getBoundingClientRect().width+24}function upd(){var i=Math.round(g.scrollLeft/step());var max=g.scrollWidth-g.clientWidth;pages.forEach((d,k)=>{d.className=k===i?'on':''});pv.disabled=g.scrollLeft<=2;nx.disabled=g.scrollLeft>=max-2}pv.onclick=()=>{g.scrollBy({left:-step(),behavior:rm?'auto':'smooth'})};nx.onclick=()=>{g.scrollBy({left:step(),behavior:rm?'auto':'smooth'})};g.addEventListener('scroll',()=>{requestAnimationFrame(upd)});g.addEventListener('keydown',e=>{if(e.key==='ArrowRight')nx.onclick();if(e.key==='ArrowLeft')pv.onclick()});upd()}if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init)})();
(()=>{if(!/^\/about-us\/?$/.test(location.pathname))return;function go(){var g=$Q('.a-s4-cards[data-slider]');var bar=$Q('.rv-sl');if(!g||!bar){setTimeout(go,200);return}var st=$C('style');st.textContent='.a-s4-cards[data-slider]>*{flex:0 0 100%!important;flex-direction:row!important;align-items:center;gap:32px;opacity:.35;transform:scale(.97);transition:opacity .6s,transform .6s}.a-s4-cards[data-slider]>.rv-act{opacity:1;transform:none}.a-s4-cards[data-slider] .why-card-img{flex:0 0 46%;height:auto!important;max-height:260px;overflow:hidden}.a-s4-cards[data-slider] .why-card-img img,.a-s4-cards[data-slider] .why-card-img svg{width:100%;max-height:260px;object-fit:contain}.a-s4-cards[data-slider] .why-card-content{flex:1;height:auto!important}@media(max-width:767px){.a-s4-cards[data-slider]>*{flex-direction:column!important;gap:16px}.a-s4-cards[data-slider] .why-card-img{flex:none;width:100%;max-height:170px}}.rv-w{background:linear-gradient(currentColor,currentColor) 0 100%/0 2px no-repeat;transition:background-size .25s}.rv-w.rv-d{background-size:100% 2px}.rv-pp{height:44px;width:44px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;border:1px solid #d9d6cc;background:#fff;color:#2b2a26;font-size:14px;cursor:pointer}';$H(st);var cards=[].slice.call(g.children);cards.forEach(c=>{var p=c.querySelector('p');var ws=p.textContent.trim().split(/\s+/);p.textContent='';c._w=ws.map((w,k)=>{var s=$C('span');s.className='rv-w';s.textContent=w;p.appendChild(s);if(k<ws.length-1)p.appendChild(document.createTextNode(' '));return s})});var cur=-1,t=null,paused=false,hover=false,vis=false,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;function show(i){clearTimeout(t);cur=i;cards.forEach((c,k)=>{c.classList.toggle('rv-act',k===i);c._w.forEach(s=>{s.classList.remove('rv-d')})});if(rm)return;var ws=cards[i]._w,n=0;var k=0,h=0;(function tick(){if(paused||!vis){t=setTimeout(tick,300);return}if(n<ws.length){ws[n++].classList.add('rv-d');t=setTimeout(tick,360)}else{if(hover)h=1;if(hover||!h&&++k<14)t=setTimeout(tick,300);else move((cur+1)%cards.length)}})()}function move(i){g.scrollTo({left:cards[i].offsetLeft-cards[0].offsetLeft,behavior:rm?'auto':'smooth'});show(i)}var pp=$C('button');pp.type='button';pp.className='rv-pp';pp.innerHTML='<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"currentColor\" aria-hidden=\"true\"><rect x=\"3\" y=\"2\" width=\"3.5\" height=\"12\" rx=\"1\"/><rect x=\"9.5\" y=\"2\" width=\"3.5\" height=\"12\" rx=\"1\"/></svg>';pp.setAttribute('aria-label','Pause');pp.setAttribute('aria-pressed','false');pp.onclick=()=>{paused=!paused;pp.innerHTML=paused?'<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M4 2.5v11a.8.8 0 0 0 1.2.7l9-5.5a.8.8 0 0 0 0-1.4l-9-5.5A.8.8 0 0 0 4 2.5z\"/></svg>':'<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"currentColor\" aria-hidden=\"true\"><rect x=\"3\" y=\"2\" width=\"3.5\" height=\"12\" rx=\"1\"/><rect x=\"9.5\" y=\"2\" width=\"3.5\" height=\"12\" rx=\"1\"/></svg>';pp.setAttribute('aria-label',paused?'Play':'Pause');pp.setAttribute('aria-pressed',String(paused))};if(!rm)bar.appendChild(pp);g.addEventListener('mouseenter',()=>{hover=true});g.addEventListener('mouseleave',()=>{hover=false});var dbt=null;g.addEventListener('scroll',()=>{clearTimeout(dbt);dbt=setTimeout(()=>{var i=Math.round(g.scrollLeft/(cards[1].offsetLeft-cards[0].offsetLeft));if(i!==cur)show(i)},180)});if('IntersectionObserver' in window){new IntersectionObserver(e=>{vis=e[0].isIntersecting},{threshold:.5}).observe(g)}else{vis=true}show(0)}go()})();
(()=>{if(location.pathname.replace(/\/$/,'')!=='')return;var g=$Q('.why-card-flex');if(!g||g.getAttribute('data-rv'))return;g.setAttribute('data-rv','1');var cards=[].slice.call(g.children),cur=0,paused=false,vis=true,hov=false,t=null,n=0,ws=[];var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var st=$C('style');st.textContent='.why-card-flex[data-rv]{display:flex!important;flex-direction:row!important;gap:0!important;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none}.why-card-flex[data-rv]::-webkit-scrollbar{display:none}.why-card-flex[data-rv]>.why-card{flex:0 0 100%!important;scroll-snap-align:start;display:flex!important;flex-direction:row;align-items:center;gap:32px;opacity:.35;transition:opacity .4s}.why-card-flex[data-rv]>.why-card.rv-act{opacity:1}.why-card-flex[data-rv] .why-card-img{width:42%;max-height:300px;flex:0 0 42%}.why-card-flex[data-rv] .why-card-content{flex:1}.rv-w{background:linear-gradient(currentColor,currentColor) 0 100%/0 2px no-repeat;transition:background-size .25s}.rv-w.rv-d{background-size:100% 2px}.rv-sl2{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:20px}.rv-sl2 button{height:44px;min-width:44px;border-radius:50%;border:1px solid #d9d6cc;background:#fff;color:#2b2a26;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;font-size:18px;padding:0}.rv-dots2{display:flex;gap:8px}.rv-dots2 button{width:10px;height:10px;min-width:0;padding:0;border:0;background:#cfcbbf;border-radius:50%}.rv-dots2 button.on{background:#2b2a26}@media(max-width:767px){.why-card-flex[data-rv]>.why-card{flex-direction:column;align-items:stretch;gap:16px}.why-card-flex[data-rv] .why-card-img{width:100%;flex:none;max-height:200px}}';$H(st);var PI='<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" rx="1"/><rect x="9.5" y="2" width="3.5" height="12" rx="1"/></svg>',LI='<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11a.8.8 0 0 0 1.2.7l9-5.5a.8.8 0 0 0 0-1.4l-9-5.5A.8.8 0 0 0 4 2.5z"/></svg>';cards.forEach(c=>{var ul=c.querySelector('.why-list');if(!ul)return;var w=document.createTreeWalker(ul,NodeFilter.SHOW_TEXT),a=[],x;while((x=w.nextNode()))if(x.textContent.trim())a.push(x);a.forEach(function(tn){var f=document.createDocumentFragment();tn.textContent.split(/(\s+)/).forEach(s=>{if(!s)return;if(/^\s+$/.test(s)){f.appendChild(document.createTextNode(s));return}var sp=$C('span');sp.className='rv-w';sp.textContent=s;f.appendChild(sp)});tn.parentNode.replaceChild(f,tn)})});var bar=$C('div');bar.className='rv-sl2';var pv=$C('button');pv.type='button';pv.textContent='<';pv.setAttribute('aria-label','Previous');var nx=$C('button');nx.type='button';nx.textContent='>';nx.setAttribute('aria-label','Next');var dots=$C('div');dots.className='rv-dots2';var ds=cards.map((c,i)=>{var b=$C('button');b.type='button';b.setAttribute('aria-label','Go to tile '+(i+1));b.onclick=()=>{move(i)};dots.appendChild(b);return b});var pp=$C('button');pp.type='button';pp.innerHTML=PI;pp.setAttribute('aria-label','Pause');pp.setAttribute('aria-pressed','false');pp.onclick=()=>{paused=!paused;pp.innerHTML=paused?LI:PI;pp.setAttribute('aria-label',paused?'Play':'Pause');pp.setAttribute('aria-pressed',String(paused))};if(rm)pp.style.display='none';bar.appendChild(pv);bar.appendChild(dots);bar.appendChild(nx);bar.appendChild(pp);g.insertAdjacentElement('afterend',bar);pv.onclick=()=>{move((cur+cards.length-1)%cards.length)};nx.onclick=()=>{move((cur+1)%cards.length)};function show(i){clearTimeout(t);cur=i;cards.forEach((c,k)=>{c.classList.toggle('rv-act',k===i);ds[k].classList.toggle('on',k===i)});[].forEach.call(g.querySelectorAll('.rv-w'),e=>{e.classList.remove('rv-d')});ws=[].slice.call(cards[i].querySelectorAll('.rv-w'));n=0;if(rm){ws.forEach(e=>{e.classList.add('rv-d')});return}tick()}function tick(){if(paused||hov||!vis){t=setTimeout(tick,300);return}if(n<ws.length){ws[n++].classList.add('rv-d');t=setTimeout(tick,300)}else{t=setTimeout(()=>{move((cur+1)%cards.length)},4200)}}function move(i){g.scrollTo({left:cards[i].offsetLeft-cards[0].offsetLeft,behavior:'smooth'});if(i!==cur)show(i)}var sd;g.addEventListener('scroll',()=>{clearTimeout(sd);sd=setTimeout(()=>{var i=Math.round(g.scrollLeft/g.clientWidth);if(i!==cur&&i>=0&&i<cards.length)show(i)},180)});g.addEventListener('mouseenter',()=>{hov=true});g.addEventListener('mouseleave',()=>{hov=false});if('IntersectionObserver' in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting},{threshold:.5}).observe(g);show(0)})();;
(()=>{if(!/^\/events\/[^\/]+/.test(location.pathname))return;var h=$Q('.heading-name'),tb=$Q('.events-details-section .text-block');if(!h||!tb||document.getElementById('rv-ev'))return;var name=h.textContent.trim();var fd=$Q('.flex-dates');var ps=fd?fd.innerText.split(/\n+/).map(s=>{return s.trim()}).filter(Boolean):[];var date=ps[0]||'',loc=ps[1]||'';var td=/to be announced/i.test(date),tl=/to be announced/i.test(loc);var past=false,m=date.match(/([A-Z][a-z]+)\s+(\d{1,2})[^,]*,\s*(\d{4})/);if(m){var d=new Date(m[1]+' '+m[2]+', '+m[3]);past=d<new Date()}var q=[];q.push(['When is '+name+'?',td?'Dates for '+name+' have not been announced yet. Check this page for updates.':name+(past?' took place ':' takes place ')+date+'.']);q.push(['Where is '+name+' held?',tl?'The location for '+name+' has not been announced yet. Check this page for updates.':name+(past?' was held at ':' is held at ')+loc+'.']);q.push(['What is Revalgo?','Revalgo is the autopilot for wholesale distribution. It runs order, bid, purchasing, and AP workflows so your team does not have to touch them.']);q.push([past?'How can I see Revalgo in action?':'How can I meet the Revalgo team around '+name+'?',past?'Book a demo at revalgo.ai/book-a-demo and the Revalgo team will show the product running on real distributor data.':'Use the Book a time with us button on this page, or book a demo at revalgo.ai/book-a-demo.']);var st=$C('style');st.textContent='.rv-ev{margin-top:40px}.rv-ev h2{font-size:26px;line-height:1.2;margin:0 0 12px}.rv-ev h3{font-size:18px;line-height:1.3;margin:20px 0 6px}.rv-ev p{margin:0}';$H(st);var s=$C('section');s.id='rv-ev';s.className='rv-ev';var h2=$C('h2');h2.textContent='Frequently asked questions about '+name;s.appendChild(h2);q.forEach(x=>{var a=$C('h3');a.textContent=x[0];var b=$C('p');b.textContent=x[1];s.appendChild(a);s.appendChild(b)});tb.insertAdjacentElement('afterend',s);var j=$C('script');j.type='application/ld+json';j.text=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:q.map(x=>{return{'@type':'Question',name:x[0],acceptedAnswer:{'@type':'Answer',text:x[1]}}})});$H(j)})();;
(()=>{if(location.pathname.indexOf('/products/sales-order-automation')!==0)return;document.documentElement.classList.add('rv-soa');var wrap=$Q('.challenge-cards');if(!wrap||wrap.getAttribute('data-rv'))return;wrap.setAttribute('data-rv','1');var st=$C('style');st.textContent='.rv-soa .hero-bg img{-webkit-mask-image:linear-gradient(100deg,rgba(0,0,0,.4) 0%,#000 30%,#000 70%,rgba(0,0,0,.4) 100%);mask-image:linear-gradient(100deg,rgba(0,0,0,.4) 0%,#000 30%,#000 70%,rgba(0,0,0,.4) 100%);-webkit-mask-size:260% 100%;mask-size:260% 100%;animation:rvDriftR 11s ease-in-out infinite alternate,rvSheen 8s ease-in-out infinite alternate}.rv-soa .hero-bg.left img{animation:rvDriftL 11s ease-in-out infinite alternate,rvSheen 8s ease-in-out infinite alternate-reverse}@keyframes rvDriftR{from{transform:translate3d(0,0,0)}to{transform:translate3d(-22px,-8px,0)}}@keyframes rvDriftL{from{transform:translate3d(0,0,0)}to{transform:translate3d(22px,8px,0)}}@keyframes rvSheen{from{-webkit-mask-position:0 0;mask-position:0 0}to{-webkit-mask-position:100% 0;mask-position:100% 0}}@media(prefers-reduced-motion:reduce){.rv-soa .hero-bg img{animation:none!important}}.rv-cw{opacity:.3;transition:opacity .25s,background-color .25s;border-radius:4px}.rv-cw.rv-on{opacity:1}.rv-cw.rv-cur{opacity:1;background-color:#f4e3a0}';$H(st);var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var all=[];[].forEach.call(wrap.querySelectorAll('.challenge-card p'),p=>{var w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),a=[],x;while((x=w.nextNode()))if(x.textContent.trim())a.push(x);a.forEach(function(tn){var f=document.createDocumentFragment();tn.textContent.split(/(\s+)/).forEach(s=>{if(!s)return;if(/^\s+$/.test(s)){f.appendChild(document.createTextNode(s));return}var sp=$C('span');sp.className='rv-cw';sp.textContent=s;f.appendChild(sp);all.push(sp)});tn.parentNode.replaceChild(f,tn)})});var i=0,t=null,vis=true;function clear(){all.forEach(e=>{e.className='rv-cw'})}function step(){if(!vis){t=setTimeout(step,300);return}if(i>0)all[i-1].className='rv-cw rv-on';if(i>=all.length){t=setTimeout(()=>{clear();i=0;step()},3500);return}all[i].className='rv-cw rv-cur';var last=all[i].parentElement!==(all[i+1]&&all[i+1].parentElement);i++;t=setTimeout(step,last?900:300)}if(rm){all.forEach(e=>{e.className='rv-cw rv-on'});return}if('IntersectionObserver' in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting},{threshold:.35}).observe(wrap);step()})();;
(()=>{if(location.pathname.indexOf('/about-us')!==0)return;var r=$Q('.a-s5-lright');if(!r||r.querySelector('.rv-ajay'))return;var ps=r.querySelectorAll('p');var p=ps[1];if(!p)return;var st=$C('style');st.textContent='.rv-ajay{align-self:flex-start;width:170px;height:auto;margin:0;border-radius:14px;object-fit:cover}@media(max-width:767px){.rv-ajay{width:120px;margin-right:16px}}.a-s5-lright:after{content:"";display:block;clear:both}';$H(st);var i=$C('img');i.className='rv-ajay';i.src='https://cdn.prod.website-files.com/6a796dfea95bef2172e81ec6/6affe018c1d95b12782f7f80_ajay-kamble-naw-innovators.jpg';i.alt='Ajay Kamble, Founder and CEO of Revalgo, speaking at the NAW Innovators Summit';i.width=170;i.height=255;i.loading='lazy';p.parentNode.insertBefore(i,p)})();
;
(()=>{var n=0,t=setInterval(()=>{var i=$Q(".rv-ajay"),l=[].slice.call($A('.a-s2-left')).filter(e=>{return /Leadership/.test(e.textContent)})[0];if(i&&l){if(i.parentNode!==l)l.appendChild(i);clearInterval(t)}else if(++n>40)clearInterval(t)},250);var m=0,u=setInterval(()=>{var d=$Q(".rv-sl .rv-dots");if(d){clearInterval(u);var s=$C("span");s.className="rv-ct";s.setAttribute("aria-live","polite");d.parentNode.appendChild(s);var up=()=>{var k=[].slice.call(d.children),x=0;k.forEach((e,j)=>{if(e.classList.contains("on"))x=j});s.textContent=(x+1)+" of "+k.length};up();new MutationObserver(up).observe(d,{attributes:true,subtree:true,attributeFilter:["class"]})}else if(++m>40)clearInterval(u)},250)})();
(()=>{var K=/^(Revalgo|Epicor|Infor|SAP|NetSuite|Oracle|Microsoft|Dynamics|Acumatica|Prophet|Eclipse|Canals|Excel|Google|Salesforce|HubSpot|PDF|PDFs)\b/;function sc(s){var a=s.split(' ');return a.map((x,i)=>{if(i==0||/[.?!]$/.test(a[i-1]))return x;if(/^[A-Z0-9]{2,}[^a-z]*$/.test(x)||K.test(x))return x;return /^[A-Z][a-z]/.test(x)?x.charAt(0).toLowerCase()+x.slice(1):x}).join(' ')}function run(){$A('.h-tab-block h3').forEach(h=>{if(h.dataset.sc)return;h.dataset.sc=1;h.textContent=sc(h.textContent)})}document.addEventListener('DOMContentLoaded',run);window.addEventListener('load',()=>{run();setTimeout(run,1500)})})();
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;setInterval(()=>{$A('.w-slider').forEach(s=>{if(s.matches(':hover')||s.contains(document.activeElement))return;var r=s.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var d=[].slice.call(s.querySelectorAll('.w-slider-dot'));if(d.length>1){var i=d.findIndex(x=>{return x.classList.contains('w-active')});d[(i+1)%d.length].click()}else{var n=s.querySelector('.w-slider-arrow-right');if(n)n.click()}})},3500)})();
(()=>{var P=['60-70% of orders','No new system of record','No double entry','No portal, no login','before the invoice arrives','three way match','Your ERP stays the system of record','Clean invoices move forward on their own','Duplicates and variances caught before payment'];var st=$C('style');st.textContent='.rv-k,.rv-kb{font-weight:700;background:linear-gradient(transparent 60%,rgba(245,194,66,.45) 60%)}';$H(st);function run(){$A('main p').forEach(p=>{if(p.dataset.kb||p.textContent.length<120||p.closest('.h-tab-block,footer,nav'))return;var w=[].slice.call(p.querySelectorAll('.rv-w'));P.some(k=>{if(w.length){var n=k.split(' ').length;for(var i=0;i+n<=w.length;i++){if(w.slice(i,i+n).map(s=>{return s.textContent}).join(' ').toLowerCase().replace(/[.,]$/,'')==k.toLowerCase()){w.slice(i,i+n).forEach(s=>{s.classList.add('rv-k')});p.dataset.kb=1;return 1}}}else if(p.children.length==0){var j=p.textContent.toLowerCase().indexOf(k.toLowerCase());if(j>-1){var t=p.textContent;p.innerHTML='';p.append(t.slice(0,j));var b=$C('strong');b.className='rv-kb';b.textContent=t.slice(j,j+k.length);p.append(b,t.slice(j+k.length));p.dataset.kb=1;return 1}}})})}window.addEventListener('load',()=>{setTimeout(run,2200);setTimeout(run,4800)})})();
(()=>{var b=0;window.__dq=()=>{var q=window.__q;if(b||!q||!q.length)return;var p=q.shift();b=1;p.classList.add('rv-in');var n=p.querySelectorAll('.rv-w').length;setTimeout(()=>{b=0;window.__dq()},Math.min(n*160,5200)+600)};window.__dq()})();
var hs=$C('style');hs.textContent='.section_hero{padding-bottom:72px!important}@media(max-width:600px){.section_hero{padding-bottom:48px!important}}.benefit-card-flex{justify-content:center!important}.challenge-card img{max-height:min(200px,25vh)!important;width:100%!important;height:auto!important;object-fit:contain!important}.challenge-card{padding:20px!important}.challenge-card .challenge-img{height:auto!important}.nav_flex{padding-top:8px!important;padding-bottom:8px!important}.nav_fixed{background:#f1f6f9;border-bottom:1px solid #c9dbe6;border-radius:0 0 14px 14px;box-shadow:0 3px 10px rgba(0,50,80,.08)}.rv-pb{position:absolute;left:0;right:0;bottom:0;height:48px;display:flex;justify-content:safe center;gap:6px;overflow-x:auto;padding:0 12px;background:#e3eef5}.rv-pb a{display:flex;align-items:center;gap:8px;padding:0 12px 0 6px;height:44px;align-self:center;font:500 14px Figtree,sans-serif;color:#2b2a26;text-decoration:none;white-space:nowrap;border:1.5px solid transparent;border-radius:10px}.rv-pb svg{width:22px;height:22px;fill:var(--c);fill-opacity:.22;stroke:var(--c);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.rv-cur .nav-header{background:#e3eef5;color:#1c3d52!important;padding:4px 14px;position:relative}@media(min-width:992px){.rv-cur .nav-header{border-radius:8px 8px 0 0}.rv-cur .nav-header::after{content:"";position:absolute;left:0;right:0;top:100%;height:14px;background:#e3eef5}.nav_menu-link{transform:translateX(-67px)}}.rv-cur,.rv-pb a[aria-current]{cursor:default}.rv-pb a:hover{color:#005b8a;text-decoration:underline}.rv-pb a[aria-current]{background:#cfe3ef;color:#1c3d52;font-weight:600;border-radius:0;pointer-events:none}.rv-pb a:focus-visible{outline:2px solid #005b8a;outline-offset:-4px}.rv-sk{position:absolute;left:8px;top:-60px;background:#fff;padding:8px 12px;z-index:9999}.rv-sk:focus{top:8px}.events-details-section .text-block,.events-details-section .text-block *{text-transform:none!important}@media(min-width:992px){.events-details-section .container{display:grid;grid-template-columns:1fr 1fr;column-gap:56px;align-items:start;grid-template-rows:repeat(8,auto) 1fr}.events-details-section .container>*{grid-column:1}.events-details-section .rv-hero{grid-column:2;grid-row:1/7;margin:0}.events-details-section .link-wraps{grid-row:6}.events-details-section .full--image-events{grid-column:2;grid-row:7}.events-details-section .image-events{width:100%;max-height:320px;object-fit:contain}.events-details-section #rv-show{grid-column:1;grid-row:7/10}.events-details-section #rv-ev{grid-column:2;grid-row:8}.events-details-section #rv-show .rv-layout{display:block}.events-details-section #rv-show .rv-toc{position:static;display:flex;flex-wrap:wrap;gap:4px 18px;width:auto;margin-bottom:20px}.events-details-section #rv-show .rv-toc a{padding:0;height:auto}.events-details-section #rv-show .rv-body p{max-width:none}}.events-image-wrapper{aspect-ratio:16/10;height:auto!important}.events-image-wrapper img{width:100%;height:100%!important;object-fit:cover}.nav-dropdown .nav-header{font-family:Figtree,sans-serif;font-weight:500}.platform-content{flex:1}.rv-more{margin-top:auto}@media(min-width:992px){.nav-menu-wrap .button.nav{top:-4px!important;margin:0!important;height:auto!important;padding:8px 22px!important}}';$H(hs);
addEventListener('load',()=>{function P(s){return(s.match(/[\d.]+/g)||[]).map(Number)}function L(c){var a=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}function B(e){var l=[];while(e&&e.nodeType==1){var c=P(getComputedStyle(e).backgroundColor);if(c.length&&(c.length<4||c[3]>0)){l.push(c);if(c.length<4||c[3]>=1)break}e=e.parentElement}var b=[245,244,239];for(var i=l.length-1;i>=0;i--){var c=l[i],a=c.length<4?1:c[3];b=[0,1,2].map(k=>{return c[k]*a+b[k]*(1-a)})}return b}function R(a,b){var x=L(a),y=L(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)}function F(){$A('h1,h2,h3,h4,p,a,span,div,li,button,strong').forEach(e=>{if(e.children.length||!e.textContent.trim()||e.closest('.rv-st,.rv-sub'))return;if(!e.getBoundingClientRect().width)return;var s=getComputedStyle(e),f=P(s.color),b=B(e);if(f.length>3&&f[3]<1)f=[0,1,2].map(k=>{return f[k]*f[3]+b[k]*(1-f[3])});if(R(f,b)<(parseFloat(s.fontSize)>=24?3:4.5)){var d=L(b)<.4,cd=d?[245,210,138]:[28,26,20];if(R(cd,b)<4.5)cd=d?[255,255,255]:[0,0,0];e.style.setProperty('color','rgb('+cd+')','important')}})}setTimeout(F,2500);document.addEventListener('click',()=>{setTimeout(F,700)})});
addEventListener('load',()=>{$A('[class*=tag]').forEach(e=>{var s=e.textContent.trim();if(!e.children.length&&/^[A-Z]{3,}\b/.test(s)&&/[a-z]/.test(s))e.textContent=s.charAt(0)+s.slice(1).toLowerCase()})});
if(/^\/resources\/?$/.test(location.pathname))addEventListener('load',()=>{$A('main h1,main h2,main p').forEach(e=>{var s=e.textContent;if(/^Smarter Automation/.test(s))e.textContent='Product one-pagers';if(/^Explore how Revalgo/.test(s))e.textContent='One-page PDF overviews of each Revalgo product. Download and share.'});$A('.resources_card').forEach(a=>{var t=a.querySelector('.resources_title'),n=t.textContent.trim(),u=a.querySelector('.resources_author');if(u)u.innerHTML='<strong style="color:#005b8a">Download the one-page PDF \u2193</strong>';a.setAttribute('aria-label',n+' one-pager, PDF, opens in a new tab');t.textContent=n+' one-pager'})});
addEventListener('load',()=>{setTimeout(()=>{var L=$A('.u-tab-link');L.forEach((l,i)=>{var b=l.querySelector('.u-image-block'),s=l.querySelector('.rv-st'),h=l.querySelector('.header-wrapper'),p=l.querySelector('.tab-para-hide');if(!b||!s||!h||!p)return;var t=h.textContent.replace(/^\s*\d+/,'').trim(),x=(p.textContent.trim().match(/^[^.!?]+[.!?]/)||[p.textContent])[0].trim();var d=$C('div');d.className='rv-ln';d.innerHTML='<b>Step '+(i+1)+' of '+L.length+': '+t+'</b>'+x;b.insertBefore(d,b.firstChild);var r=$C('button');r.className='rv-rp';r.type='button';r.textContent='Replay';r.onclick=()=>{s.classList.remove('on');setTimeout(()=>{s.classList.add('on')},150)};b.appendChild(r)})},3000)});
(()=>{var n=$Q('.nav_fixed'),D=[].slice.call($A('.nav-menu-wrap .nav-dropdown'));if(!n||D.length<3)return;var H=D[0].querySelector('.nav-header');if(H)H.textContent='Automation Products';[].forEach.call(D[0].querySelectorAll('a,a *'),e=>{e.children.length||(e.textContent=e.textContent.replace(/ Automation$/,''))});addEventListener('keydown',e=>{var x=$Q('.w-nav-button.w--open');e.key=='Escape'&&x&&x.click()});var I={d:'<path d="M6 3h8l5 5v13H6z"/><path fill="none" d="M14 3v5h5M9 15l2 2 4-4"/>',c:'<path fill="none" d="M3 4h3l2.5 11h9.5l2-8H7"/><circle cx="10" cy="19.5" r="1.6"/><circle cx="17" cy="19.5" r="1.6"/>',t:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5" fill="none"/><circle cx="12" cy="12" r="1.6" style="fill-opacity:1"/>',r:'<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path fill="none" d="M9 8h6M9 12h6M9 16h3"/>',l:'<path d="M12 3l9 5-9 5-9-5z"/><path fill="none" d="M3 12.5l9 5 9-5M3 17l9 5 9-5"/>',u:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6z"/>',i:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>'},S=[[['/products/sales-order-automation','Sales Order','d'],['/products/purchasing-automation','Purchasing','c'],['/products/bid-automation','Bid','t'],['/products/ap-automation','AP','r'],['/products/content-automation','Content','l']],[['/solutions/sales-teams','For Sales Teams','u'],['/solutions/purchasing-teams','For Purchasing Teams','u']],[['/resources','Product sheets','r'],['/customers-and-results','Customer stories','u'],['/blogs','Blog','d'],['/events','Events','l']],[['/why-revalgo','Why Revalgo','u'],['/about-us','About Us','i'],['/contact-us','Contact Us','i'],['/careers','Careers','u'],['/faq','FAQ','i']]],p=location.pathname.replace(/\/$/,''),b=$C('nav');b.className='rv-pb';n.appendChild(b);function sel(k){b.setAttribute('aria-label',D[k].querySelector('.nav-header').textContent.trim());b.innerHTML=S[k].map((x,j)=>{return '<a style="--c:'+['#005b8a','#d9622b','#0e9aa7','#7a4fd1','#2e9e5b'][j]+'" href="'+x[0]+'"'+(p==x[0]?' aria-current="page"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+I[x[2]]+'</svg>'+x[1]+'</a>'}).join('');D.forEach((d,i)=>{d.classList.toggle('rv-cur',i==k);d.classList.toggle('rv-o',i==k)})}var k=/^\/(solutions)/.test(p)?1:/^\/(about-us|events|contact-us|careers|blogs|post)/.test(p)?2:0;D.forEach((d,i)=>{['click','keydown'].forEach(function(ev){d.addEventListener(ev,e=>{if(ev=='keydown'){var A=e.key=='ArrowRight'?1:e.key=='ArrowLeft'?2:0;if(A){var j=(i+A)%3;(D[j].querySelector('a,button,[tabindex]')||D[j]).focus();sel(j);return}if(e.key!='Enter'&&e.key!=' ')return}e.preventDefault();e.stopPropagation();sel(i)},true)})});sel(k);$A('.events-image-wrapper img').forEach(i=>{function c(){if(i.naturalWidth/i.naturalHeight>1.9)i.style.objectFit='contain'}c();i.onload=c})})();$A('.icons-wraps div').forEach(e=>{let s=e.textContent.trim();!e.children.length&&/^\d{4}-/.test(s)&&(e.textContent=new Date(s+'T12:00').toLocaleDateString('en-US',{dateStyle:'long'}))})
