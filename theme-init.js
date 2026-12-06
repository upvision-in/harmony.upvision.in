// Runs first, before React mounts (blocking same-origin script from index.html; CSP: script-src 'self').
//
// 1. Anti-framing: the UI is served by GitHub Pages, which can't send frame-ancestors /
//    X-Frame-Options headers (and browsers ignore frame-ancestors in a <meta> CSP). If another site
//    loads Harmony inside a frame (clickjacking), the page stays hidden and tries to break out.
//    A frame that blocks scripts (sandbox) can't run the app at all, so it shows nothing either.
(function () {
  if (window.top === window.self) return;
  document.documentElement.style.display = 'none';
  try { window.top.location = window.self.location.href; } catch (e) { }
})();

// 2. Applies the stored theme before React mounts to prevent a flash of the wrong theme.
(function () {
  try {
    var mode = localStorage.getItem('harmony-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle(
      'dark',
      mode === 'dark' || ((!mode || mode === 'system') && prefersDark)
    );
    var s = JSON.parse(localStorage.getItem('harmony_appearance') || '{}');
    var root = document.documentElement;
    if (s.colorScheme) root.dataset.colorScheme = s.colorScheme;
    if (s.density) root.dataset.density = s.density;
    // Text size sets the root font size (index.css), so apply it before the first paint too.
    if (['small', 'default', 'large', 'larger'].indexOf(s.textSize) >= 0) root.dataset.textSize = s.textSize;
    // Fonts and corners: index.css maps these attributes to the values (the only copy of them).
    var str = function (v) { return typeof v === 'string' && /^[a-z0-9-]+$/.test(v); };
    if (str(s.fontSans)) root.dataset.fontSans = s.fontSans;
    if (str(s.fontHeading)) root.dataset.fontHeading = s.fontHeading;
    if (str(s.radius)) root.dataset.radius = s.radius;
  } catch (e) { }
})();
