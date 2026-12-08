/* ==========================================================================
   The Cinephile — phone screens
   Every phone shows a real app screenshot: assets/screens/<name>.webp
   (portrait, 720px wide WebP, status bar included).
   ========================================================================== */
(function () {
  const LOGO_IMG = `<img class="logo-img" src="assets/logo2%20no%20bg%20white.png" alt="">`;

  window.renderScreen = function (name) {
    return `<div class="scr shot"><img src="assets/screens/${name}.webp" alt="" decoding="async"></div>`;
  };

  window.phoneShell = function (inner, withBack = false) {
    return `<div class="face front"><div class="screen">${inner}<div class="island"></div><div class="glare"></div></div></div>
      ${withBack ? `<div class="face back"><div class="cam"><i></i><i></i><i></i><b></b></div><div class="back-logo">${LOGO_IMG}</div></div>` : ''}`;
  };
})();
