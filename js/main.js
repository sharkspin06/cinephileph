/* ==========================================================================
   The Cinephile — scroll choreography
   One pinned stage, one master timeline:
     A  hero phone  → fans out into a 5-phone lineup
     B  lineup      → tilts into an isometric wall of 25 phones
     C  wall        → columns drift past each other (parallax)
     D  wall        → snaps flat, zooms back to a single phone
     E  phone       → slides aside; screens swap with 4 different transitions
     F  outro       → "Now showing."
   ========================================================================== */
(function () {
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- smooth scroll ---------- */
  if (window.Lenis && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const lenis = new Lenis({ lerp: 0.085 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach((a) =>
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id.length > 1) { e.preventDefault(); lenis.scrollTo(id); }
      })
    );
  }


  /* ---------- fit the 300x620 phone world to the viewport ---------- */
  let FIT = 1;
  // "stacked" layout (phone above, copy below): phones, and tablets held upright (iPad portrait)
  const STACK_MQ = matchMedia('(max-width: 559px), (orientation: portrait) and (max-width: 1100px)');
  const isMobile = () => STACK_MQ.matches;
  // mobile browsers resize the viewport when the address bar shows/hides — don't rebuild the pin for that
  ScrollTrigger.config({ ignoreMobileResize: true });
  STACK_MQ.addEventListener?.('change', () => ScrollTrigger.refresh());
  function setFit() {
    FIT = Math.min(innerHeight / 820, innerWidth / 420, 1.15);
    document.documentElement.style.setProperty('--fit', FIT.toFixed(4));
  }
  setFit();
  ScrollTrigger.addEventListener('refreshInit', setFit);

  /* ---------- build the phone wall ---------- */
  const COLS = 5, CW = 340, RH = 660;
  // screenshot file names in assets/screens/ (without .png)
  const MID = ['discover', 'detail', 'home', 'diary', 'profile-light']; // the 5-phone lineup (centre = hero)
  const OTHERS = [ // the rest of the wall, light and dark interleaved
    'signup', 'profile-darkmode', 'signup1', 'editprofile2-dark', 'login',
    'signup2', 'swipe-darkmode', 'signup3', 'editprofile1-dark', 'signup4',
    'editprofile3-dark', 'signup5', 'home', 'signup6', 'editprofile2-light',
    'stats', 'editprofile1-light', 'detail', 'editprofile3-light', 'diary',
  ];
  // feature-tour step → screenshot shown in the hero phone
  const FEATURES = ['home', 'detail', 'diary', 'stats', 'discover'];
  const FEATURE_SRC = { home: 'home', detail: 'detail', diary: 'diary', stats: 'profile-light', discover: 'editprofile3-light' };
  let other = 0;

  const wall = document.getElementById('wall');
  const cols = [];
  for (let c = 0; c < COLS; c++) {
    const col = document.createElement('div');
    col.className = 'col';
    for (let r = -2; r <= 2; r++) {
      const ph = document.createElement('div');
      ph.className = 'phone ' + (r === 0 ? 'mid' : 'off');
      if (c === 2 && r === 0) {
        ph.id = 'hero-phone';
        ph.innerHTML = phoneShell(
          FEATURES.map((f) => `<div class="layer" data-k="${f}">${renderScreen(FEATURE_SRC[f])}</div>`).join(''),
          true
        );
      } else {
        const name = r === 0 ? MID[c] : OTHERS[other++ % OTHERS.length];
        ph.innerHTML = phoneShell(renderScreen(name));
      }
      gsap.set(ph, { y: r * RH });
      col.appendChild(ph);
    }
    wall.appendChild(col);
    cols.push(col);
  }
  const L = {};
  document.querySelectorAll('#hero-phone .layer').forEach((el) => (L[el.dataset.k] = el));

  // start: every column stacked behind the hero phone
  cols.forEach((col, c) => gsap.set(col, { x: 0, z: -Math.abs(c - 2) * 6, scale: c === 2 ? 1 : 0.94 }));
  gsap.set('.phone.off', { autoAlpha: 0 });

  /* ---------- split hero words into characters ---------- */
  document.querySelectorAll('[data-split]').forEach((el) => {
    el.innerHTML = [...el.textContent].map((ch) => `<span class="ch"><span>${ch}</span></span>`).join('');
  });

  /* ---------- intro (on load) ---------- */
  gsap.timeline({ delay: 0.15 })
    .from('.hero-type .ch > span', { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.035 })
    .from('.eyebrow-top', { opacity: 0, y: 10, duration: 0.8 }, 0.4)
    .from('.intro', { y: () => innerHeight / FIT, rotationX: -35, duration: 1.8, ease: 'expo.out' }, 0.25)
    .from('.hero-meta > *', { opacity: 0, y: 20, duration: 0.8, stagger: 0.1 }, 1)
    .from('.nav', { opacity: 0, y: -20, duration: 0.8 }, 0.8);

  // idle float + pointer parallax on the whole 3D world
  gsap.to('.mouse', { y: -12, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  const rotX = gsap.quickTo('.mouse', 'rotationX', { duration: 0.9, ease: 'power3' });
  const rotY = gsap.quickTo('.mouse', 'rotationY', { duration: 0.9, ease: 'power3' });
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    rotY((e.clientX / innerWidth - 0.5) * 12);
    rotX(-(e.clientY / innerHeight - 0.5) * 9);
  });

  /* ---------- feature-mode placement ---------- */
  const featX = () => (isMobile() ? 0 : (innerWidth * 0.21) / FIT);
  const featY = () => (isMobile() ? -(innerHeight * 0.15) / FIT : 0);
  const featS = () => (isMobile() ? 0.66 : 1);

  /* ---------- the master timeline ---------- */
  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: '#stage',
      start: 'top top',
      end: '+=9600',
      scrub: 1,
      pin: '.stage-pin',
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  // A — fan out into the lineup (on mobile the hero phone starts lower/smaller, under the title)
  tl.fromTo('.shift',
    { y: () => (isMobile() ? (innerHeight * 0.13) / FIT : 0), scale: () => (isMobile() ? 0.8 : 1) },
    { y: () => (isMobile() ? 0 : (innerHeight * 0.07) / FIT), scale: 1, duration: 1, ease: 'power3.inOut' }, 0);
  // the big title shrinks up into a heading above the lineup, then leaves when the wall tilts in
  const heroY = () => (isMobile() ? -70 : -innerHeight * 0.37);
  const heroS = () => (isMobile() ? 0.6 : 0.36);
  tl.to('.hero-type', { y: heroY, scale: heroS, duration: 1.1, ease: 'power3.inOut' }, 0.05)
    .fromTo('.hero-type .eyebrow-top', { opacity: 1 }, { opacity: 0, duration: 0.4, immediateRender: false }, 0)
    .to('.hero-type', { y: () => heroY() - 60, opacity: 0, duration: 0.5, ease: 'power2.in' }, 1.75)
    .to('.hero-meta', { opacity: 0, y: 30, duration: 0.5 }, 0)
    .to('.wall', { scale: 0.84, duration: 1.2, ease: 'power3.inOut' }, 0.1);
  cols.forEach((col, c) => {
    const d = c - 2;
    tl.to(col, { x: d * CW, rotationY: -d * 16, z: -Math.abs(d) * 170, scale: 1, duration: 1.2, ease: 'power3.inOut' }, 0.1);
  });

  // B — tilt into the isometric wall
  tl.to('.shift', { y: 0, duration: 1.6, ease: 'power3.inOut' }, 2.0)
    .to('.tilt', { rotationX: 54, duration: 1.6, ease: 'power3.inOut' }, 2.0)
    .to('.wall', { rotation: -32, scale: 0.74, duration: 1.6, ease: 'power3.inOut' }, 2.0)
    .to('.lb', { scaleY: 1, duration: 0.9 }, 2.0);
  cols.forEach((col, c) => {
    tl.to(col, { rotationY: 0, z: 0, y: (c % 2 ? 1 : -1) * 260, duration: 1.6, ease: 'power3.inOut' }, 2.0);
  });
  tl.to('.phone.off', { autoAlpha: 1, duration: 0.7, stagger: { each: 0.025, from: 'center' } }, 2.25);

  // C — columns drift in opposite directions
  cols.forEach((col, c) => {
    tl.to(col, { y: (c % 2 ? -1 : 1) * 560, duration: 2.2, ease: 'none' }, 3.6);
  });
  // "Cinephile ka ba?" then, on the next scroll, "If yes, join na!"
  // each line rises out of its own mask, then exits upward — a title-card reveal
  const capIn = (sel, t) => tl
    .fromTo(sel, { opacity: 0 }, { opacity: 1, duration: 0.3 }, t)
    .fromTo(`${sel} .ln > *`, { yPercent: 110 }, { yPercent: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, t + 0.05);
  const capOut = (sel, t) => tl
    .to(`${sel} .ln > *`, { yPercent: -110, duration: 0.35, stagger: 0.06, ease: 'power2.in' }, t)
    .to(sel, { opacity: 0, duration: 0.3 }, t + 0.15);
  capIn('.cap-q', 3.7);  capOut('.cap-q', 4.45);
  capIn('.cap-a', 4.8);  capOut('.cap-a', 5.4);

  // D — snap flat and zoom back to one phone
  tl.to('.tilt', { rotationX: 0, duration: 1.4, ease: 'power3.inOut' }, 5.8)
    .to('.wall', { rotation: 0, scale: 1, duration: 1.4, ease: 'power3.inOut' }, 5.8)
    .to('.lb', { scaleY: 0, duration: 0.8 }, 5.9)
    .to('.phone.off', { autoAlpha: 0, duration: 0.6 }, 5.8);
  cols.forEach((col, c) => {
    const d = c - 2;
    tl.to(col, { y: 0, x: d * CW * 1.8, autoAlpha: d === 0 ? 1 : 0, duration: 1.4, ease: 'power3.inOut' }, 5.8);
  });

  // E — feature tour
  const hero = cols[2];
  tl.to(hero, { x: featX, y: featY, scale: featS, duration: 1, ease: 'power3.inOut' }, 7.0);

  const fts = gsap.utils.toArray('.ft');
  const ftIn = (i, t) => tl.fromTo(fts[i], { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }, t);
  const ftOut = (i, t) => tl.to(fts[i], { opacity: 0, y: -50, duration: 0.45, ease: 'power2.in' }, t);

  ftIn(0, 7.4);

  // 1 → detail: poster "opens" into the full page
  ftOut(0, 8.6); ftIn(1, 9.2);
  // the clip starts exactly on the home screen's featured card
  gsap.set(L.detail, { autoAlpha: 0 });
  tl.set(L.detail, { autoAlpha: 1 }, 8.7)
    .fromTo(L.detail,
      { clipPath: 'inset(28% 9% 38% 9% round 18px)', scale: 1 },
      { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1, ease: 'power3.inOut' }, 8.7)
    .to(L.home, { scale: 0.9, filter: 'brightness(.3)', duration: 1 }, 8.7)
    .to(hero, { rotationY: -8, duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 8.7);

  // 2 → diary: push up, card-stack style
  ftOut(1, 10.2); ftIn(2, 10.8);
  tl.fromTo(L.diary, { yPercent: 100 }, { yPercent: 0, duration: 0.9, ease: 'power3.inOut' }, 10.3)
    .to(L.detail, { yPercent: -22, scale: 0.94, filter: 'brightness(.3)', duration: 0.9, ease: 'power3.inOut' }, 10.3)
    .to(hero, { rotationX: 10, duration: 0.45, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 10.3);

  // 3 → stats: the whole phone spins 360°, showing its back mid-turn
  ftOut(2, 11.8); ftIn(3, 12.4);
  gsap.set(L.stats, { autoAlpha: 0 });
  tl.to(hero, { rotationY: 360, duration: 1.2, ease: 'power2.inOut' }, 11.9)
    .to(hero, { scale: () => featS() * 0.86, duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 11.9)
    .set(L.stats, { autoAlpha: 1 }, 12.5);

  // 4 → discover: circular iris reveal from the tab bar
  ftOut(3, 13.4); ftIn(4, 14.0);
  tl.fromTo(L.discover,
      { clipPath: 'circle(0% at 30% 93%)' },
      { clipPath: 'circle(150% at 30% 93%)', duration: 1, ease: 'power2.in' }, 13.5)
    .to(L.stats, { scale: 1.08, filter: 'blur(3px) brightness(.5)', duration: 1 }, 13.5);

  // F — outro
  ftOut(4, 15.0);
  // the lineup re-forms: hero back to the welcome screen, the other four phones swing back in,
  // and the small title returns above them (same frame as the opening lineup)
  tl.to(hero, { x: 0, y: 0, scale: 1, duration: 1.2, ease: 'power3.inOut' }, 15.1)
    .to([L.detail, L.diary, L.stats, L.discover], { autoAlpha: 0, duration: 0.5 }, 15.1)
    .to(L.home, { scale: 1, filter: 'brightness(1)', duration: 0.5 }, 15.1)
    .to('.wall', { scale: 0.84, duration: 1.2, ease: 'power3.inOut' }, 15.1)
    .to('.shift', { y: () => (isMobile() ? 0 : (innerHeight * 0.07) / FIT), duration: 1.2, ease: 'power3.inOut' }, 15.1);
  cols.forEach((col, c) => {
    const d = c - 2;
    if (d === 0) return;
    tl.to(col, { x: d * CW, rotationY: -d * 16, z: -Math.abs(d) * 170, autoAlpha: 1, duration: 1.2, ease: 'power3.inOut' }, 15.2);
  });
  tl.to('.hero-type', { y: heroY, scale: heroS, opacity: 1, duration: 0.9, ease: 'power3.out' }, 15.5)
    .to({}, { duration: 0.6 }); // hold

  /* ---------- swipeable lineup (touch screens) ----------
     While the 5-phone lineup is on screen, a sideways swipe slides the row like a carousel.
     The scroll timeline owns each column's transform, so we move the phone *inside* each
     column instead: from its own slot to the slot it should take, expressed in the column's
     rotated space. */
  const TOUCH = matchMedia('(pointer: coarse)');
  const LINEUP = [[1.0, 1.95], [16.0, Infinity]]; // timeline times when the lineup is fanned out
  const inLineup = () => LINEUP.some(([a, b]) => tl.time() >= a && tl.time() <= b);
  let focus = 0; // -2 … 2, which phone is in front (0 = hero)

  function setFocus(f) {
    focus = Math.max(-2, Math.min(2, f));
    const slot = (d) => ({ x: d * CW, z: -Math.abs(d) * 170, ry: -d * 16 }); // lineup layout (see A)
    cols.forEach((col, c) => {
      const d = c - 2, from = slot(d), to = slot(d - focus);
      const a = (-from.ry * Math.PI) / 180;                       // undo the column's own turn
      const vx = to.x - from.x, vz = to.z - from.z;
      gsap.to(col.querySelector('.phone.mid'), {
        x: vx * Math.cos(a) + vz * Math.sin(a),
        z: -vx * Math.sin(a) + vz * Math.cos(a),
        rotationY: to.ry - from.ry,
        duration: 0.7, ease: 'power3.out', overwrite: 'auto',
      });
    });
    // swipe hint: active dot + arrows greyed out at either end
    dots.forEach((dot, i) => dot.classList.toggle('on', i === focus + 2));
    arrows.forEach((b) => (b.disabled = focus + +b.dataset.step < -2 || focus + +b.dataset.step > 2));
  }

  // swipe hint under the lineup: fades in with the lineup, out before the wall tilts
  const dots = [...document.querySelectorAll('.sh-dots i')];
  const arrows = [...document.querySelectorAll('.sh-arrow')];
  arrows.forEach((b) => b.addEventListener('click', () => setFocus(focus + +b.dataset.step)));
  tl.fromTo('.swipe-hint', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, 1.15)
    .to('.swipe-hint', { autoAlpha: 0, y: 12, duration: 0.2 }, 1.75)
    .fromTo('.swipe-hint', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, 16.3);
  // scrolling away from the lineup puts the hero phone back in front
  tl.eventCallback('onUpdate', () => { if (focus !== 0 && !inLineup()) setFocus(0); });

  const pin = document.querySelector('.stage-pin');
  let sx = 0, sy = 0, swiping = false;
  pin.addEventListener('touchstart', (e) => {
    swiping = TOUCH.matches && inLineup();
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive: true });
  pin.addEventListener('touchend', (e) => {
    if (!swiping) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) setFocus(focus + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ---------- poster wall background ---------- */
  const POSTER_FILES = ["1CfIdJEAm3m1bgZ0jgjmZRxiCi5.webp", "1mPdNJrn1okqgAtLv1Q71anvpPQ.webp", "3bhkrj58Vtu7enYsRolD1fZdja1.webp", "5ffVOGY3x3Sn3jovzvycJeizpks.webp", "5rhTDKUhPYvpdQIijFIs5VoWsON.webp", "6izwz7rsy95ARzTR3poZ8H6c5pp.webp", "8BgGbbWiLNhPtkMkN0gGTnbtvBv.webp", "9cqNxx0GxF0bflZmeSMuL5tnGzr.webp", "aviJMFZSnnCAsCVyJGaPNx4Ef3i.webp", "bRwnj8WEKBCvmfeUNOukJPwB43K.webp", "evKz85EKouVbIr51zy5fOtpNRPg.webp", "g5IoYeudx9XBEfwNL0fHvSckLBz.webp", "gpolv26K8s0zZSfnwaS8gEbwjrr.webp", "iFM8bcQnyBPlzd0JItgWNn6TjT2.webp", "iOb2fjXLbpJgyQXe46n1WtGCnaa.webp", "jrq1NoKvsxWCcffVOjegiYwloFN.webp", "ljsZTbVsrQSqZgWeep2B1QiDKuh.webp", "qJ2tW6WMUDux911r6m7haRef0WH.webp", "sDYKSV8EXFwZRbJyaZVaFhWtmSc.webp", "sJFouUfCgHFSUh5OKVSQBSfrfA1.webp", "vbeyOZm2bvBXcbgPD3v6o94epPX.webp"];
  const pbg = document.getElementById('pbgGrid');
  // phones/tablets: fewer, larger posters (less to draw and animate while scrolling)
  const LITE = matchMedia('(pointer: coarse)').matches;
  const PCOLS = LITE ? 7 : 14, PROWS = LITE ? 7 : 11;
  for (let c = 0; c < PCOLS; c++) {
    const col = document.createElement('div');
    col.className = 'pbg-col';
    col.innerHTML = Array.from({ length: PROWS }, (_, r) =>
      `<img src="assets/posters/${POSTER_FILES[(c * 8 + r * 5) % POSTER_FILES.length]}" alt="" decoding="async">`).join('');
    pbg.appendChild(col);
    // columns drift in opposite directions over the whole page
    gsap.fromTo(col, { yPercent: c % 2 ? -6 : 6 }, {
      yPercent: c % 2 ? 6 : -6, ease: 'none',
      scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 1.5 },
    });
  }

  /* ---------- beta-program poster strip ---------- */
  const BETA_URL = 'https://cinephileph.com';
  const BETA_POSTERS = [
    // [style, credit line, title, tagline]
    ['navy',   'Cinephile Pictures presents',      'Join the Beta',              'Now casting film lovers.'],
    ['red',    'A Cubao love story',               'Date tayo sa Gateway?',      'Ikaw pipili ng sine, ako sa popcorn.'],
    ['ticket', 'Admit one',                        'Beta Tester',                'Limited slots available.'],
    ['spot',   'Isang pelikulang pang-kilig',      'Same top 4? Soulmate na ’yan.', 'Join na para malaman mo.'],
    ['red',    'A love story told in top 4s',      'Cinephile ka ba?',           'If yes, join na!'],
    ['navy',   'Now showing',                      'Pa-Letterboxd mo naman',     'Follow mo ’ko, tapos join na.'],
    ['spot',   'Now showing',                      'Your Next Match',            'Get early access.'],
    ['ticket', 'Rated K for kilig',                'Sana all may ka-sine',       'Join na para ikaw na ang next.'],
    ['navy',   'Coming soon to a phone near you',  'The Cinephile',              'Be first in line.'],
    ['red',    'Plot twist',                       'Red flag: ayaw sa subtitles', 'Hanapin mo na ang green flag mo.'],
    ['red',    'Limited screening',                'Beta slots filling up',      'Reserve yours today.'],
    ['spot',   'Walang spoilers',                  'G ka ba manood?',            'Movie date, pero make it Cinephile.'],
    ['ticket', 'Starring you',                     'Ano top 4 mo?',              'Tell us in the beta.'],
    ['navy',   'Early access',                     'Roll the Credits',           'Sign up for the beta.'],
  ];
  const betaPoster = ([style, credit, title, tag], hidden) => `
    <a class="bp bp-${style}" href="${BETA_URL}" target="_blank" rel="noopener"${hidden ? ' tabindex="-1" aria-hidden="true"' : ''}>
      <img class="bp-mark" src="assets/${style === 'ticket' ? 'black' : 'white'}.png" alt="">
      <small class="bp-credit">${credit}</small>
      <span class="bp-title${title.length > 18 ? ' long' : ''}">${title}</span>
      <span class="bp-tag">${tag}</span>
      <span class="bp-billing">Cinephile Pictures · a film-lovers production · starring you and your top 4 ·
        beta program now open · limited slots<b>cinephileph.com</b></span>
    </a>`;
  const mq = document.getElementById('marquee');
  mq.innerHTML = BETA_POSTERS.map((p) => betaPoster(p, false)).join('') +
                 BETA_POSTERS.map((p) => betaPoster(p, true)).join(''); // duplicate set for the seamless loop

  /* ---------- CTA phones ---------- */
  const cta = document.getElementById('ctaPhones');
  cta.innerHTML = ['swipe-darkmode', 'profile-darkmode', 'home']
    .map((n) => `<div class="phone">${phoneShell(renderScreen(n))}</div>`).join('');
  gsap.from('.cta-copy > *', {
    opacity: 0, y: 60, stagger: 0.1, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '.cta', start: 'top 65%' },
  });
  gsap.fromTo(cta, { y: 160, rotationX: 25 }, {
    y: 0, rotationX: 0, ease: 'none',
    scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom bottom', scrub: 1 },
  });
})();
