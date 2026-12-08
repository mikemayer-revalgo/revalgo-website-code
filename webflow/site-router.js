/* Revalgo page script router: loads the page-specific script for the current path */
(function () {
  var B = 'https://cdn.jsdelivr.net/gh/mikemayer-revalgo/revalgo-website-code@';
  var M = {
    '/why-revalgo': 'c7c2c7d8fd3cd5edbcdceec3d5d39756b9e3b94e/webflow/site-why.js',
    '/ai-voice-agent': 'acf41e6b877e3e6d6170fc85b849a76037eda803/webflow/site-voice.js',
    '/security': 'd5c5e8063c59ada2f5d9f8cebcfe37a79b48a3de/webflow/site-security.js',
    '/glossary': '5f9379e1bebc4cf6128fc99947512a086c97f0b4/webflow/site-glossary.js', '/how-implementation-works': '69a8b239f47486bdee11aa2521dd5ab84d6a6d7e/webflow/site-implementation.js', '/integrations': '39cb10a0d4e1f98ffd4e3465a29cae42fc574fdb/webflow/site-integrations.js',
    '/post/': 'f43633d9a1592e89d07f1c01c249dbaf2a2c56ab/webflow/site-blog-post.js'
  };
  var p = location.pathname.replace(/\/$/, '') || '/';
  var u = M[p];
  if (!u && p.indexOf('/post/') === 0) u = M['/post/'];
  if (!u) return;
  var s = document.createElement('script');
  s.src = B + u;
  document.head.appendChild(s);
})();
