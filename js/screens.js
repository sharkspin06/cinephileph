/* ==========================================================================
   The Cinephile — app screen mockups (HTML/CSS, no images needed)

   REAL APP SCREENSHOTS — automatic:
   Drop portrait PNGs (~1170x2532, status bar included) into assets/screens/
   named after the screen:  splash.png  home.png  detail.png  diary.png
   stats.png  discover.png  lists.png  review.png
   Any file that exists replaces that HTML mockup everywhere on the site;
   missing ones fall back to the mockup. To use another name or a .jpg,
   put its path in SCREEN_IMAGES below instead.
   ========================================================================== */
window.SCREEN_IMAGES = {
  splash:   '', // e.g. 'assets/screens/splash.png'
  home:     '',
  detail:   '',
  diary:    '',
  stats:    '',
  discover: '',
  lists:    '',
  review:   '',
};

(function () {
  const POSTERS = [
    { t: 'Neon Requiem',          s: 'sun',   g: 'linear-gradient(165deg,#ff3d6e,#3b0a45 58%,#0b0614)' },
    { t: 'The Quiet Orbit',       s: 'ring',  g: 'linear-gradient(200deg,#2a3c8f,#0a0f24 70%)' },
    { t: 'Paper Wolves',          s: 'mount', g: 'linear-gradient(170deg,#ead7b2,#8a5a2b 62%,#2b1a0e)' },
    { t: 'Saltwater Kings',       s: 'wave',  g: 'linear-gradient(180deg,#1b6b7d,#062a33 60%,#01090b)' },
    { t: 'Midnight Atlas',        s: 'grid',  g: 'linear-gradient(160deg,#6a3cff,#140a3a 62%)' },
    { t: 'Glass Harvest',         s: 'sun',   g: 'linear-gradient(170deg,#f5c26b,#c2410c 60%,#2a0a02)' },
    { t: 'Velvet Static',         s: 'lines', g: 'linear-gradient(190deg,#c0164a,#1a0410 72%)' },
    { t: 'Last Light on Ashbury', s: 'mount', g: 'linear-gradient(170deg,#fb923c,#7c2d12 52%,#0c0a09)' },
  ];

  const ICON = {
    home:   '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    plus:   '<path d="M12 5v14M5 12h14"/>',
    book:   '<path d="M6 3h12v18l-6-4-6 4z"/>',
    user:   '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    play:   '<path d="M7 4l13 8-13 8z"/>',
    heart:  '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    redo:   '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
    bell:   '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
    back:   '<path d="M15 5l-7 7 7 7"/>',
    dots:   '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  };
  const ic = (n, cls = '') => `<span class="ic ${cls}"><svg viewBox="0 0 24 24">${ICON[n]}</svg></span>`;

  const poster = (i, cls = '') => {
    const p = POSTERS[i % POSTERS.length];
    return `<div class="poster sh-${p.s} ${cls}" style="--g:${p.g}"><span>${p.t}</span></div>`;
  };
  const title = (i) => POSTERS[i % POSTERS.length].t;

  const sb = `<div class="sb"><span>9:41</span><span class="sb-r"><i></i><i></i><i></i><i></i><b></b></span></div>`;

  const tabs = (on) => `<nav class="tabs">
      ${ic('home', on === 0 ? 'on' : '')}${ic('search', on === 1 ? 'on' : '')}
      <span class="plus">${ic('plus')}</span>
      ${ic('book', on === 3 ? 'on' : '')}${ic('user', on === 4 ? 'on' : '')}
    </nav>`;

  const LOGO = `<svg class="logo-mark" viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="24" cy="13" r="4.5"/><circle cx="24" cy="35" r="4.5"/><circle cx="13" cy="24" r="4.5"/><circle cx="35" cy="24" r="4.5"/><circle cx="24" cy="24" r="2"/></svg>`;
  window.LOGO_SVG = LOGO;
  const LOGO_IMG = `<img class="logo-img" src="${'assets/logo2%20no%20bg%20white.png'}" alt="">`;

  const S = {};

  S.splash = () => `<div class="scr splash">${sb}
      <div class="splash-c">${LOGO_IMG}<p>Your life, in film.</p></div>
      <div class="splash-f"><div class="btn red">Get started</div><p class="muted">I already have an account</p></div>
    </div>`;

  S.home = () => `<div class="scr home">${sb}
      <div class="pad">
        <div class="row-between"><div><p class="muted">Good evening,</p><h3>Maya</h3></div>
          <div class="row-gap">${ic('bell', 'soft')}<div class="avatar"></div></div></div>
        <div class="feat">${poster(0, 'fill')}
          <div class="feat-meta"><span class="chip red">Now trending</span><h4>Neon Requiem</h4><p>2026 · Neo-noir · 2h 08m</p></div>
        </div>
        <div class="row-between sec"><h5>Because you loved <em>Paper Wolves</em></h5><span class="link">See all</span></div>
        <div class="hscroll">${[1, 3, 4, 5].map((i) => poster(i, 'sm')).join('')}</div>
        <div class="row-between sec"><h5>Friends are watching</h5><span class="link">See all</span></div>
        <div class="hscroll">${[6, 7, 2, 0].map((i) => poster(i, 'sm')).join('')}</div>
      </div>${tabs(0)}
    </div>`;

  S.detail = () => `<div class="scr detail">
      <div class="backdrop">${poster(0, 'fill')}</div>${sb}
      <div class="topbar">${ic('back', 'glass')}${ic('dots', 'glass')}</div>
      <div class="detail-body">
        <div class="d-head">${poster(0, 'xs')}
          <div><h3>Neon Requiem</h3><p class="muted">2026 · dir. Ilse Moreau</p>
          <div class="stars">★★★★<i>★</i><span>4.4</span></div></div></div>
        <div class="chips"><span class="chip">Neo-noir</span><span class="chip">Thriller</span><span class="chip">2h 08m</span></div>
        <p class="syn">A burned-out sound engineer hears a murder hidden inside an old film reel, and the city starts listening back.</p>
        <div class="btns"><div class="btn red">${ic('play')} Trailer</div><div class="btn ghost">${ic('plus')} Watchlist</div></div>
        <h5>Cast</h5>
        <div class="cast">${['Ada R.', 'Tomas K.', 'Lena V.', 'Idris O.', 'Mei S.']
          .map((n, i) => `<div><i style="--h:${i * 47}"></i>${n}</div>`).join('')}</div>
        <div class="friend-rev"><div class="avatar sm"></div><div><b>Jonah</b> <span class="stars sm">★★★★★</span>
          <p>“The sound design alone deserves an Oscar. Go see it loud.”</p></div></div>
      </div>
    </div>`;

  const ENTRIES = [
    ['08', 0, '★★★★★', true], ['06', 2, '★★★★', false], ['05', 4, '★★★½', false],
    ['03', 1, '★★★★½', true], ['01', 6, '★★★', false], ['29', 7, '★★★★', false],
  ];
  S.diary = () => `<div class="scr diary">${sb}
      <div class="pad">
        <div class="row-between"><h3 class="big">Diary</h3><span class="chip">Dec 2026 ▾</span></div>
        <div class="summary"><div><b>18</b><small>films</small></div><div><b>31h</b><small>watched</small></div><div><b>4.1</b><small>avg ★</small></div></div>
        ${ENTRIES.map(([d, p, st, fav]) => `<div class="entry">
            <div class="date"><b>${d}</b><small>${d === '29' ? 'NOV' : 'DEC'}</small></div>
            ${poster(p, 'tiny')}
            <div><h6>${title(p)}</h6><div class="stars sm">${st}</div></div>
            <div class="ent-ic">${fav ? ic('heart', 'red') : ic('redo', 'soft')}</div>
          </div>`).join('')}
      </div>${tabs(3)}
    </div>`;

  const BARS = [38, 52, 44, 70, 58, 46, 80, 64, 55, 72, 90, 66];
  S.stats = () => `<div class="scr stats">${sb}
      <div class="pad">
        <p class="eyebrow">Your year in film</p>
        <div class="bignum">214<small>films watched in 2026</small></div>
        <div class="mini3"><div><b>386</b><small>hours</small></div><div><b>92</b><small>reviews</small></div><div><b>17</b><small>rewatches</small></div></div>
        <div class="card"><div class="row-between"><h5>Films per month</h5><span class="muted">2026</span></div>
          <div class="bars">${BARS.map((h, i) => `<i style="height:${h}%" class="${i === 10 ? 'hi' : ''}"></i>`).join('')}</div>
          <div class="months">${'JFMAMJJASOND'.split('').map((m) => `<span>${m}</span>`).join('')}</div></div>
        <div class="card"><h5>Top genres</h5>
          ${[['Drama', 82], ['Thriller', 64], ['Sci-fi', 48], ['Romance', 31]].map(([g, v]) =>
            `<div class="genre"><span>${g}</span><div><i style="width:${v}%"></i></div><b>${v}</b></div>`).join('')}
        </div>
      </div>${tabs(4)}
    </div>`;

  const MOODS = [
    ['Melancholy', 'linear-gradient(135deg,#2a3c8f,#0a0f24)'],
    ['Edge of seat', 'linear-gradient(135deg,#ff4530,#3b0a0a)'],
    ['Comfort', 'linear-gradient(135deg,#f2c36b,#8a4b12)'],
    ['Mind-bending', 'linear-gradient(135deg,#6a3cff,#120632)'],
    ['Romantic', 'linear-gradient(135deg,#ff6fa1,#4a0b2a)'],
    ['Weird & wonderful', 'linear-gradient(135deg,#1b8a6b,#04211a)'],
  ];
  S.discover = () => `<div class="scr discover">${sb}
      <div class="pad">
        <h3 class="big">Discover</h3>
        <div class="searchbar">${ic('search')}<span>Search films, people, lists…</span></div>
        <div class="row-between sec"><h5>Browse by <em>mood</em></h5></div>
        <div class="moods">${MOODS.map(([m, g]) => `<div style="background:${g}"><span>${m}</span></div>`).join('')}</div>
        <div class="row-between sec"><h5>Hidden gems</h5><span class="link">See all</span></div>
        <div class="hscroll">${[7, 2, 6, 1].map((i) => poster(i, 'sm')).join('')}</div>
      </div>${tabs(1)}
    </div>`;

  const LISTS = [
    ['Films that feel like rain', [1, 3, 6], '24 films', '1.2k'],
    ['The perfect 90 minutes', [5, 0, 2], '31 films', '864'],
    ['Midnight movies', [4, 6, 7], '18 films', '2.4k'],
  ];
  S.lists = () => `<div class="scr lists">${sb}
      <div class="pad">
        <h3 class="big">Lists</h3>
        <div class="chips"><span class="chip red">Popular</span><span class="chip">Friends</span><span class="chip">Yours</span></div>
        ${LISTS.map(([t, ps, n, l]) => `<div class="list-card">
            <div class="stack">${ps.map((p) => poster(p, 'tiny')).join('')}</div>
            <div><h6>${t}</h6><p class="muted">by @maya · ${n}</p><p class="likes">${ic('heart', 'red')} ${l}</p></div>
          </div>`).join('')}
      </div>${tabs(3)}
    </div>`;

  S.review = () => `<div class="scr review">${sb}
      <div class="pad">
        <div class="row-between"><span class="muted">Cancel</span><b>Log film</b><span class="link">Save</span></div>
        <div class="rv-head">${poster(5, 'xs')}<div><h3>Glass Harvest</h3><p class="muted">Watched Dec 8, 2026</p></div></div>
        <p class="eyebrow">How was it?</p>
        <div class="rate">★★★★<i>★</i></div>
        <div class="textarea">“A quiet, devastating film about the things we leave unsaid. That final shot will live in my head rent-free.”<span class="caret"></span></div>
        <div class="chips"><span class="chip">#rewatch</span><span class="chip">#cried</span><span class="chip">#cinema</span></div>
        <div class="toggle-row"><span>Contains spoilers</span><span class="toggle"></span></div>
        <div class="btn red wide">Post review</div>
      </div>
    </div>`;

  window.renderScreen = function (name) {
    const img = (window.SCREEN_IMAGES || {})[name];
    if (img) return `<div class="scr shot"><img src="${img}" alt=""></div>`;
    // no HTML mockup for this name: it is a screenshot only
    if (!S[name]) return `<div class="scr shot"><img src="assets/screens/${name}.png" alt=""></div>`;
    // mockup underneath; the screenshot (if the file exists) covers it, otherwise it removes itself
    return S[name]().replace(/<\/div>\s*$/,
      `<img class="shot-img" src="assets/screens/${name}.png" alt="" onerror="this.remove()"></div>`);
  };

  window.phoneShell = function (inner, withBack = false) {
    return `<div class="face front"><div class="screen">${inner}<div class="island"></div><div class="glare"></div></div></div>
      ${withBack ? `<div class="face back"><div class="cam"><i></i><i></i><i></i><b></b></div><div class="back-logo">${LOGO_IMG}</div></div>` : ''}`;
  };

  window.posterHTML = poster;
  window.POSTER_COUNT = POSTERS.length;
})();
