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
// Font stacks and radius values must be kept in sync with AppearanceContext.tsx.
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
    var fonts = {
      'inter': "'Inter Variable', 'Inter', sans-serif",
      'geist': "'Geist Variable', 'Geist', sans-serif",
      'jakarta': "'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', sans-serif",
      'dm-sans': "'DM Sans Variable', 'DM Sans', sans-serif",
      'ibm-plex-sans': "'IBM Plex Sans Variable', 'IBM Plex Sans', sans-serif",
      'manrope': "'Manrope Variable', 'Manrope', sans-serif",
      'source-serif-4': "'Source Serif 4 Variable', 'Source Serif 4', serif",
      'jetbrains-mono': "'JetBrains Mono Variable', 'JetBrains Mono', monospace",
      'oswald': "'Oswald Variable', 'Oswald', sans-serif"
    };
    var radius = { 'sharp': '0rem', 'default': '0.5rem', 'rounded': '0.75rem', 'pill': '1.5rem' };
    if (s.fontSans && fonts[s.fontSans]) root.style.setProperty('--app-font-sans', fonts[s.fontSans]);
    if (s.fontHeading && fonts[s.fontHeading]) root.style.setProperty('--app-font-heading', fonts[s.fontHeading]);
    if (s.radius && radius[s.radius]) root.style.setProperty('--radius', radius[s.radius]);
  } catch (e) { }
})();
