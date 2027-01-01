/* ==========================================================================
   VI-SAGE v4 — Accessible 5-Page Interactive Controller
   Curtain Intro · Smooth Page Veil · Theme/Lang Sync · Work Filters
   Hero Resonance Sculpture · Web Audio Sample · Accessible Pricing Details
   ========================================================================== */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isHome = document.body.classList.contains('page-home');
  var params = new URLSearchParams(window.location.search);

  var state = {
    lang: (function () {
      try { return localStorage.getItem('visage_v3_lang') === 'zh' ? 'zh' : 'en'; } catch (e) { return 'en'; }
    })(),
    theme: (function () {
      try { return localStorage.getItem('visage_v45_theme') === 'light' ? 'light' : 'dark'; } catch (e) { return 'dark'; }
    })(),
    rateMode: params.get('rate') === 'standard' ? 'standard' : 'founding',
    introFinished: !isHome,
    mobileOpen: false,
    rafId: null,
    timers: []
  };

  function dict() {
    var src = window.VISAGE_I18N || {};
    return src[state.lang] || src.en || {};
  }

  function t(key) {
    var d = dict();
    return d[key] !== undefined ? d[key] : ((window.VISAGE_I18N && window.VISAGE_I18N.en[key]) || key);
  }

  function syncBodyLock() {
    document.body.classList.toggle('is-locked', !state.introFinished || state.mobileOpen);
  }

  /* ------------------------------------------------------------------------
     TOAST
     ------------------------------------------------------------------------ */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 2200);
  }

  /* Safe sculpture hooks (populated on index.html only) */
  var triggerSculptPulse = function () {};
  var triggerSculptEmerge = function () {};
  var resetSculptEmerge = function () {};

  /* ------------------------------------------------------------------------
     1. PRESENTING APERTURE & TUNING LINE OPENING (index.html only)
     ------------------------------------------------------------------------ */
  var preloaderEl = document.getElementById('preloader');
  var skipBtn = document.getElementById('preloader-skip');
  var preloaderSoundBtn = document.getElementById('preloader-sound');

  function clearIntroTimers() {
    if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = null; }
    state.timers.forEach(function (id) { clearTimeout(id); });
    state.timers = [];
  }

  function finishIntro(instant) {
    if (state.introFinished) return;
    state.introFinished = true;
    clearIntroTimers();
    document.body.classList.add('intro-complete');
    syncBodyLock();

    if (!preloaderEl) return;
    if (instant || prefersReducedMotion) {
      preloaderEl.classList.add('is-splitting', 'is-done');
      preloaderEl.setAttribute('aria-hidden', 'true');
      triggerSculptEmerge(prefersReducedMotion);
      return;
    }

    preloaderEl.classList.add('is-splitting');
    triggerSculptEmerge(false);
    triggerSculptPulse(false);
    state.timers.push(setTimeout(function () {
      preloaderEl.classList.add('is-done');
      preloaderEl.setAttribute('aria-hidden', 'true');
    }, 1200));
  }

  function runIntro() {
    if (!preloaderEl) {
      state.introFinished = true;
      document.body.classList.add('intro-complete');
      syncBodyLock();
      return;
    }

    clearIntroTimers();
    state.introFinished = false;
    document.body.classList.remove('intro-complete');
    resetSculptEmerge();
    syncBodyLock();

    preloaderEl.removeAttribute('aria-hidden');
    preloaderEl.classList.remove('is-done', 'is-splitting', 'is-sheen', 'is-ready');

    if (prefersReducedMotion) {
      preloaderEl.classList.add('is-ready');
      state.timers.push(setTimeout(function () { finishIntro(false); }, 180));
      return;
    }

    requestAnimationFrame(function () {
      requestAnimationFrame(function () { preloaderEl.classList.add('is-ready'); });
    });

    state.timers.push(setTimeout(function () { preloaderEl.classList.add('is-sheen'); }, 880));
    state.timers.push(setTimeout(function () { finishIntro(false); }, 2450));
    state.timers.push(setTimeout(function () { finishIntro(false); }, 4600));
  }

  if (skipBtn) skipBtn.addEventListener('click', function () { finishIntro(false); });
  if (preloaderSoundBtn) {
    preloaderSoundBtn.addEventListener('click', function () {
      playSonicMotif();
      state.timers.push(setTimeout(function () { finishIntro(false); }, 320));
    });
  }

  var replayBtn = document.getElementById('replay-intro');
  if (replayBtn) {
    replayBtn.addEventListener('click', function () {
      if (isHome) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        runIntro();
      } else {
        window.location.href = 'index.html?intro=1';
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. CROSS-PAGE 4-COLUMN EDITORIAL WIPE
     ------------------------------------------------------------------------ */
  var veil = document.getElementById('page-veil');

  document.querySelectorAll('a[data-nav]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (!href || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === '_blank') return;

      try {
        sessionStorage.setItem('visage_v3_internal', '1');
        sessionStorage.setItem('visage_v4_wipe', '1');
      } catch (err) {}
      if (prefersReducedMotion || !veil) return;

      var targetPath = href.split('#')[0].split('?')[0];
      var currentPath = window.location.pathname.split('/').pop() || 'index.html';
      if (targetPath === currentPath && href.indexOf('#') !== -1) {
        try { sessionStorage.removeItem('visage_v4_wipe'); } catch (err) {}
        return;
      }

      e.preventDefault();
      veil.classList.remove('is-revealing');
      veil.classList.add('is-leaving');
      setTimeout(function () { window.location.href = href; }, 480);
    });
  });

  window.addEventListener('pageshow', function (ev) {
    if (ev && ev.persisted) {
      document.documentElement.classList.remove('is-page-entering');
      if (veil) veil.classList.remove('is-leaving', 'is-revealing');
    }
  });

  /* ------------------------------------------------------------------------
     3. THEME TOGGLE (Default: Venesse #4D5751 Sage-Slate, Light #F7FFF9 toggle)
     ------------------------------------------------------------------------ */
  var themeBtn = document.getElementById('theme-toggle');
  var headerThemeLabel = document.getElementById('header-theme-label');
  var footerThemeBtn = document.getElementById('footer-theme-toggle');
  var metaTheme = document.getElementById('meta-theme-color');

  function syncThemeLabel() {
    if (headerThemeLabel) headerThemeLabel.textContent = state.theme === 'dark' ? t('theme.toLight') : t('theme.toDark');
    if (footerThemeBtn) footerThemeBtn.textContent = state.theme === 'dark' ? t('foot.switchThemeLight') : t('foot.switchThemeDark');
  }

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    if (metaTheme) metaTheme.setAttribute('content', state.theme === 'light' ? '#F7FFF9' : '#161B18');
    syncThemeLabel();
    try { localStorage.setItem('visage_v45_theme', state.theme); } catch (e) {}
  }

  if (themeBtn) themeBtn.addEventListener('click', function () { applyTheme(state.theme === 'dark' ? 'light' : 'dark'); });
  if (footerThemeBtn) footerThemeBtn.addEventListener('click', function () { applyTheme(state.theme === 'dark' ? 'light' : 'dark'); });

  /* ------------------------------------------------------------------------
     4. MOBILE MENU
     ------------------------------------------------------------------------ */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');

  function setMobileMenu(open) {
    state.mobileOpen = Boolean(open);
    if (menuToggle) menuToggle.setAttribute('aria-expanded', state.mobileOpen ? 'true' : 'false');
    if (mobileMenu) {
      mobileMenu.setAttribute('aria-hidden', state.mobileOpen ? 'false' : 'true');
      mobileMenu.classList.toggle('is-open', state.mobileOpen);
    }
    syncBodyLock();
  }

  if (menuToggle) menuToggle.addEventListener('click', function () { setMobileMenu(!state.mobileOpen); });
  window.addEventListener('resize', function () { if (window.innerWidth >= 820 && state.mobileOpen) setMobileMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!state.introFinished) finishIntro(false);
    else if (state.mobileOpen) setMobileMenu(false);
  });

  /* ------------------------------------------------------------------------
     5. HERO 6-SHAPE BRAND-MEANINGFUL 3D MORPHING SCULPTURE (index.html only)
     VISAGE · VISUAL (Lens) · SAGE (Herb) · SAGE (Wisdom) · SOUND · CHING (呈)
     ------------------------------------------------------------------------ */
  var sculptCanvas = document.getElementById('hero-sculpture');
  var heroEl = document.querySelector('.home-hero');
  var pulseStart = -1;

  if (sculptCanvas && heroEl) {
    var sCtx = sculptCanvas.getContext('2d');
    var sw = 0, sh = 0, sdpr = 1, sVisible = true, drift = 0;
    var ptrX = 0, ptrY = 0, tgtX = 0, tgtY = 0;

    var CURVES = 22;
    var STEPS = 44;
    var HOLD_MS = 5200;
    var MORPH_MS = 2300;
    var EMERGE_MS = 1550;

    var SHAPE_META = [
      { en: 'VISAGE · Face of Every Group', zh: '面貌 · 塑造專屬形象' },
      { en: 'VISUAL · Clarity & Lens', zh: '視覺 · 焦點與視野' },
      { en: 'SAGE · Botanical Growth', zh: '鼠尾草 · 溫潤有機生長' },
      { en: 'SAGE · Wisdom & Order', zh: '智慧 · 秩序與平衡' },
      { en: 'SOUND · Acoustic Resonance', zh: '聲音 · 原創共鳴' },
      { en: 'CHING · Presenting the Stage', zh: '呈 · 舞台與呈獻' }
    ];

    function buildShape(fn) {
      var curves = [];
      for (var i = 0; i < CURVES; i++) {
        var u = i / CURVES;
        var pts = [];
        for (var j = 0; j <= STEPS; j++) {
          var t = (j / STEPS) * Math.PI * 2;
          pts.push(fn(u, t, i));
        }
        curves.push(pts);
      }
      return curves;
    }

    var SHAPES = [
      /* 0. VISAGE — Sculpted Classical Contour Portrait */
      buildShape(function (u, t, i) {
        var v = (i + 0.5) / CURVES;
        var y = Math.cos(v * Math.PI) * 0.96;
        var sinV = Math.sin(v * Math.PI);
        var tw = t > Math.PI ? t - Math.PI * 2 : t;
        var front = Math.max(0, Math.cos(tw));
        var rx = sinV * (0.62 + 0.1 * Math.sin(v * Math.PI * 1.45) - 0.08 * Math.pow(Math.max(0, v - 0.62), 1.4));
        var rz = sinV * (0.74 + 0.06 * Math.cos(v * Math.PI * 2));
        var brow = 0.075 * Math.exp(-Math.pow((v - 0.36) / 0.07, 2)) * Math.pow(front, 2.5);
        var eyeL = Math.exp(-Math.pow((tw - 0.44) / 0.22, 2));
        var eyeR = Math.exp(-Math.pow((tw + 0.44) / 0.22, 2));
        var eyes = -0.075 * Math.exp(-Math.pow((v - 0.44) / 0.055, 2)) * (eyeL + eyeR);
        var nose = 0.165 * Math.exp(-Math.pow((v - 0.55) / 0.085, 2)) * Math.exp(-Math.pow(tw / 0.15, 2));
        var lips = 0.065 * Math.exp(-Math.pow((v - 0.72) / 0.045, 2)) * Math.exp(-Math.pow(tw / 0.24, 2));
        var zSurf = rz + brow + eyes + nose + lips;
        return [rx * Math.sin(tw), y, zSurf * Math.cos(tw)];
      }),
      /* 1. VISUAL — Optical Lens / Eye Aperture */
      buildShape(function (u, t, i) {
        var r = 0.14 + 0.86 * (i / (CURVES - 1));
        var irisBlend = Math.max(0, Math.min(1, (r - 0.34) / 0.28));
        var sinT = Math.sin(t);
        var pinch = 0.64 * Math.pow(Math.abs(sinT), 1.38) * (sinT >= 0 ? 1 : -1);
        var x = r * 1.12 * Math.cos(t);
        var y = r * ((1 - irisBlend) * sinT + irisBlend * pinch);
        var z = (1 - r * r) * 0.42 + 0.06 * Math.sin(t * 2) * r;
        return [x, y, z];
      }),
      /* 2. SAGE — Botanical Herb Spray (7 veined 3D leaves unfolding upward = 22 closed curves) */
      buildShape(function (u, t, i) {
        var leafDefs = [
          /* Crown leaf (4 nested veins) */
          { y0: 0.08, len: 0.86, pitch: 0, yaw: 0.08, roll: 0, veins: 4 },
          /* Upper opposite pair (3 veins each) */
          { y0: -0.10, len: 0.76, pitch: 0.56, yaw: 0.24, roll: 0.14, veins: 3 },
          { y0: -0.10, len: 0.76, pitch: -0.56, yaw: -0.24, roll: -0.14, veins: 3 },
          /* Mid opposite pair (3 veins each) */
          { y0: -0.36, len: 0.84, pitch: 0.90, yaw: -0.20, roll: -0.12, veins: 3 },
          { y0: -0.36, len: 0.84, pitch: -0.90, yaw: 0.20, roll: 0.12, veins: 3 },
          /* Base opposite pair (3 veins each) */
          { y0: -0.64, len: 0.72, pitch: 1.16, yaw: 0.28, roll: 0.10, veins: 3 },
          { y0: -0.64, len: 0.72, pitch: -1.16, yaw: -0.28, roll: -0.10, veins: 3 }
        ];
        var acc = 0, def = leafDefs[0], vIdx = 0;
        for (var k = 0; k < leafDefs.length; k++) {
          if (i < acc + leafDefs[k].veins) { def = leafDefs[k]; vIdx = i - acc; break; }
          acc += leafDefs[k].veins;
        }
        var vScale = 1 - (vIdx / def.veins) * 0.52;
        var s = 0.5 - 0.5 * Math.cos(t);
        var side = Math.sin(t);
        var lx = Math.pow(s, 0.70) * Math.pow(1 - s * 0.86, 0.82) * 0.40 * def.len * vScale * side;
        var ly = s * def.len * vScale;
        var lz = -0.12 * s * s * def.len + 0.05 * (1 - Math.abs(side)) * Math.sin(s * Math.PI);
        var cp = Math.cos(def.pitch), sp = Math.sin(def.pitch);
        var px = lx * Math.cos(def.roll) - lz * Math.sin(def.roll);
        var pz0 = lx * Math.sin(def.roll) + lz * Math.cos(def.roll);
        var rx0 = px * cp + ly * sp;
        var ry0 = -px * sp + ly * cp;
        var cy0 = Math.cos(def.yaw), sy0 = Math.sin(def.yaw);
        return [rx0 * cy0 - pz0 * sy0, ry0 + def.y0, rx0 * sy0 + pz0 * cy0];
      }),
      /* 3. SAGE — Armillary Sphere of Wisdom */
      buildShape(function (u, t, i) {
        if (i < 12) {
          var a = (i / 12) * Math.PI;
          return [0.96 * Math.cos(t) * Math.cos(a), 0.96 * Math.sin(t), 0.96 * Math.cos(t) * Math.sin(a)];
        }
        if (i < 18) {
          var b = ((i - 12) / 6) * Math.PI;
          var x0 = 0.74 * Math.cos(t), y0 = 0.74 * Math.sin(t) * Math.cos(0.65), z0 = 0.74 * Math.sin(t) * Math.sin(0.65);
          return [x0 * Math.cos(b) - z0 * Math.sin(b), y0, x0 * Math.sin(b) + z0 * Math.cos(b)];
        }
        var c = ((i - 18) / 4) * Math.PI;
        return [0.38 * Math.cos(t) * Math.cos(c), 0.38 * Math.sin(t), 0.38 * Math.cos(t) * Math.sin(c)];
      }),
      /* 4. SOUND — Acoustic Handbell Resonance */
      buildShape(function (u, t, i) {
        var v = i / (CURVES - 1);
        var r = 0.14 + 0.18 * v + 0.68 * Math.pow(v, 3.1);
        var wave = 1 + 0.08 * Math.pow(v, 1.5) * Math.sin(t * 4);
        return [r * wave * Math.cos(t), 0.84 - v * 1.66, r * wave * Math.sin(t)];
      }),
      /* 5. CHING — Open Stage Pavilion (呈) */
      buildShape(function (u, t, i) {
        var v = i / (CURVES - 1);
        var archR = 0.28 + 0.72 * v;
        var sinT = Math.sin(t);
        var y = archR * 0.76 * sinT * (sinT >= 0 ? 1.15 : 0.38) - 0.14;
        var z = (v - 0.5) * 0.84 + 0.12 * Math.cos(t * 2) * v;
        return [archR * Math.cos(t), y, z];
      })
    ];

    var shapeIdx = 0;
    var nextShapeIdx = 1;
    var phaseStart = performance.now();
    var morphing = false;
    var emergeStart = -1;
    var emergeDone = prefersReducedMotion;

    resetSculptEmerge = function () {
      emergeStart = -1;
      emergeDone = false;
      shapeIdx = 0;
      nextShapeIdx = 1;
      morphing = false;
      phaseStart = performance.now();
      if (sCtx) sCtx.clearRect(0, 0, sw, sh);
    };

    triggerSculptEmerge = function (instant) {
      if (instant || prefersReducedMotion) {
        emergeDone = true;
        emergeStart = -1;
      } else {
        emergeDone = false;
        emergeStart = performance.now();
      }
      phaseStart = performance.now();
    };

    triggerSculptPulse = function (advanceShape) {
      pulseStart = performance.now();
      if (advanceShape && !morphing && !prefersReducedMotion) {
        nextShapeIdx = (shapeIdx + 1) % SHAPES.length;
        morphing = true;
        phaseStart = performance.now();
      }
    };

    function easeOutExpo(x) { return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x); }
    function easeInOutCubic(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }

    function resizeSculpt() {
      sdpr = Math.min(window.devicePixelRatio || 1, 2);
      sw = heroEl.clientWidth;
      sh = heroEl.clientHeight;
      sculptCanvas.width = Math.floor(sw * sdpr);
      sculptCanvas.height = Math.floor(sh * sdpr);
      sCtx.setTransform(sdpr, 0, 0, sdpr, 0, 0);
    }

    function cssRgb(name, fallback) {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return v || fallback;
    }

    function drawSculpture(now) {
      if (!sCtx) return;
      sCtx.clearRect(0, 0, sw, sh);

      var emerge = 0;
      if (emergeDone) {
        emerge = 1;
      } else if (emergeStart > 0) {
        var ep = Math.min((now - emergeStart) / EMERGE_MS, 1);
        emerge = easeOutExpo(ep);
        if (ep >= 1) emergeDone = true;
      }
      if (emerge <= 0.005) return;

      ptrX += (tgtX - ptrX) * 0.04;
      ptrY += (tgtY - ptrY) * 0.04;

      var morphT = 0;
      if (emerge > 0.85 && !prefersReducedMotion) {
        var elapsed = now - phaseStart;
        if (!morphing && elapsed >= HOLD_MS) {
          morphing = true;
          nextShapeIdx = (shapeIdx + 1) % SHAPES.length;
          phaseStart = now;
        } else if (morphing) {
          var mp = Math.min(elapsed / MORPH_MS, 1);
          morphT = easeInOutCubic(mp);
          if (mp >= 1) {
            shapeIdx = nextShapeIdx;
            nextShapeIdx = (shapeIdx + 1) % SHAPES.length;
            morphing = false;
            morphT = 0;
            phaseStart = now;
          }
        }
      }

      var isWide = sw >= 760;
      var headerSafeTop = isWide ? 94 : 84;
      var safeBottom = isWide ? sh - 58 : sh - 24;
      var availH = Math.max(220, safeBottom - headerSafeTop);
      var maxRByH = (availH * 0.5 - 16) / 1.14;
      var cx = isWide ? sw * 0.745 + ptrX * 20 : sw * 0.62;
      var fullR = isWide
        ? Math.max(110, Math.min(sw * 0.215, maxRByH, 275))
        : Math.max(95, Math.min(sw * 0.36, sh * 0.20, 150));
      var cy = isWide
        ? headerSafeTop + availH * 0.51 + ptrY * 12
        : Math.max(headerSafeTop + fullR * 1.14 + 6, sh * 0.31);
      var baseR = fullR * (0.06 + 0.94 * emerge);

      var inkRgb = cssRgb('--sculpt-ink', '247, 255, 249');
      var accRgb = cssRgb('--sculpt-accent', '146, 176, 154');
      var warmRgb = cssRgb('--sculpt-warm', '181, 208, 188');

      var grad = sCtx.createRadialGradient(cx, cy, baseR * 0.06, cx, cy, baseR * 1.65);
      grad.addColorStop(0, 'rgba(' + warmRgb + ', ' + (0.14 * emerge).toFixed(3) + ')');
      grad.addColorStop(0.45, 'rgba(' + accRgb + ', ' + (0.045 * emerge).toFixed(3) + ')');
      grad.addColorStop(1, 'rgba(' + accRgb + ', 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, sw, sh);

      var pulseAmt = 0, pulseWave = -1;
      if (pulseStart > 0) {
        var age = (now - pulseStart) / 1000;
        if (age < 3.1) {
          pulseAmt = Math.sin(Math.min(age / 0.4, 1) * Math.PI * 0.5) * Math.exp(-age * 0.9);
          pulseWave = age / 2.2;
        } else pulseStart = -1;
      }

      sCtx.save();
      sCtx.translate(cx, cy);

      /* Outer reference circle + cardinal print registration marks */
      var regR = baseR * 1.1;
      sCtx.strokeStyle = 'rgba(' + inkRgb + ', ' + (0.075 * emerge).toFixed(3) + ')';
      sCtx.lineWidth = 0.75;
      sCtx.beginPath();
      sCtx.arc(0, 0, regR, 0, Math.PI * 2);
      sCtx.stroke();

      var regSz = 5;
      sCtx.strokeStyle = 'rgba(' + warmRgb + ', ' + (0.42 * emerge).toFixed(3) + ')';
      sCtx.lineWidth = 0.9;
      [[0, -regR], [regR, 0], [0, regR], [-regR, 0]].forEach(function (pt) {
        sCtx.beginPath();
        sCtx.moveTo(pt[0] - regSz, pt[1]); sCtx.lineTo(pt[0] + regSz, pt[1]);
        sCtx.moveTo(pt[0], pt[1] - regSz); sCtx.lineTo(pt[0], pt[1] + regSz);
        sCtx.stroke();
      });

      /* Calm 3/4 Gallery-Portrait Sway + Perspective Projection */
      var rotY = Math.sin(drift * 0.48) * 0.62 + ptrX * 0.42;
      var rotX = 0.12 + Math.sin(drift * 0.31) * 0.14 + ptrY * 0.26;
      var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      var cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      var fov = 3.2;
      var shapeA = SHAPES[shapeIdx];
      var shapeB = SHAPES[nextShapeIdx];
      var rScale = baseR * (1 + pulseAmt * 0.06);

      function projectPoint(pA, pB) {
        var x = pA[0] + (pB[0] - pA[0]) * morphT;
        var y = pA[1] + (pB[1] - pA[1]) * morphT;
        var z = pA[2] + (pB[2] - pA[2]) * morphT;
        var xr = x * cosY - z * sinY;
        var zr = x * sinY + z * cosY;
        var yr = y * cosX - zr * sinX;
        var zf = y * sinX + zr * cosX;
        var sc = fov / (fov - zf);
        /* Negate Y so +Y points UP in standard 3D space (right-side-up Visage, upward Sage, upright Bell & Stage) */
        return [xr * rScale * sc, -yr * rScale * sc, zf];
      }

      for (var c = 0; c < CURVES; c++) {
        var cA = shapeA[c];
        var cB = shapeB[c];
        var isSage = c % 5 === 0;
        var isWarm = !isSage && c % 7 === 0;
        var strokeRgb = isSage ? accRgb : (isWarm ? warmRgb : inkRgb);
        var zSum = 0;
        var projected = [];

        for (var j = 0; j <= STEPS; j++) {
          var pr = projectPoint(cA[j], cB[j]);
          projected.push(pr);
          zSum += pr[2];
        }
        var zAvg = zSum / (STEPS + 1);
        var depthFactor = Math.max(0.45, Math.min(1.25, 0.85 + zAvg * 0.35));
        var baseAlpha = isSage ? 0.25 + pulseAmt * 0.22 : (isWarm ? 0.27 + pulseAmt * 0.22 : 0.085 + pulseAmt * 0.07);
        var alpha = Math.min(0.85, baseAlpha * depthFactor * emerge);

        sCtx.beginPath();
        sCtx.moveTo(projected[0][0], projected[0][1]);
        for (var k = 1; k <= STEPS; k++) sCtx.lineTo(projected[k][0], projected[k][1]);
        sCtx.strokeStyle = 'rgba(' + strokeRgb + ', ' + alpha.toFixed(3) + ')';
        sCtx.lineWidth = (isSage || isWarm) ? 1.15 : 0.72;
        sCtx.stroke();

        /* Silky-smooth sub-segment interpolated luminous bead */
        if (isSage || isWarm) {
          var fPos = ((drift * 4.2 + c * 7.3) % STEPS + STEPS) % STEPS;
          var i0 = Math.floor(fPos);
          var i1 = (i0 + 1) % STEPS;
          var frac = fPos - i0;
          var nx = projected[i0][0] + (projected[i1][0] - projected[i0][0]) * frac;
          var ny = projected[i0][1] + (projected[i1][1] - projected[i0][1]) * frac;
          var dotRgb = isWarm ? warmRgb : accRgb;
          var dotA = (0.72 + pulseAmt * 0.24) * emerge;
          sCtx.beginPath();
          sCtx.arc(nx, ny, 5.2 + pulseAmt * 2.2, 0, Math.PI * 2);
          sCtx.fillStyle = 'rgba(' + dotRgb + ', ' + (dotA * 0.18).toFixed(3) + ')';
          sCtx.fill();
          sCtx.beginPath();
          sCtx.arc(nx, ny, 2.2 + pulseAmt * 0.9, 0, Math.PI * 2);
          sCtx.fillStyle = 'rgba(' + dotRgb + ', ' + dotA.toFixed(3) + ')';
          sCtx.fill();
        }
      }

      /* Dual overtone pulse ripples */
      if (pulseWave >= 0 && pulseWave <= 1.2) {
        var rWave = baseR * (0.2 + pulseWave * 1.45);
        var waveAlpha = Math.max(0, (1 - pulseWave / 1.2) * 0.46);
        sCtx.beginPath();
        sCtx.arc(0, 0, rWave, 0, Math.PI * 2);
        sCtx.strokeStyle = 'rgba(' + warmRgb + ', ' + waveAlpha.toFixed(3) + ')';
        sCtx.lineWidth = 1.25;
        sCtx.stroke();
      }
      if (pulseWave >= 0.14 && pulseWave <= 1.34) {
        var w2 = pulseWave - 0.14;
        var rWave2 = baseR * (0.14 + w2 * 1.28);
        var waveAlpha2 = Math.max(0, (1 - w2 / 1.2) * 0.34);
        sCtx.beginPath();
        sCtx.arc(0, 0, rWave2, 0, Math.PI * 2);
        sCtx.strokeStyle = 'rgba(' + accRgb + ', ' + waveAlpha2.toFixed(3) + ')';
        sCtx.lineWidth = 0.95;
        sCtx.stroke();
      }
      sCtx.restore();

      /* Whisper-quiet museum-plaque caption on desktop */
      if (isWide && emerge > 0.25) {
        var capIdx = (morphing && morphT >= 0.5) ? nextShapeIdx : shapeIdx;
        var capFade = morphing ? (morphT < 0.5 ? 1 - morphT * 2 : (morphT - 0.5) * 2) : 1;
        var labelAlpha = Math.max(0, Math.min(1, capFade)) * emerge * 0.68;
        if (labelAlpha > 0.02) {
          var meta = SHAPE_META[capIdx] || SHAPE_META[0];
          var capText = state.lang === 'zh' ? meta.zh : meta.en;
          sCtx.save();
          sCtx.font = state.lang === 'zh' ? '400 12px "Noto Sans TC", sans-serif' : '500 11px "IBM Plex Mono", monospace';
          sCtx.textAlign = 'center';
          sCtx.textBaseline = 'top';
          sCtx.fillStyle = 'rgba(' + inkRgb + ', ' + labelAlpha.toFixed(3) + ')';
          sCtx.fillText(capText, cx, cy + regR + 22);
          sCtx.restore();
        }
      }
    }

    function sculptLoop(now) {
      if (sVisible) {
        drift += prefersReducedMotion ? 0 : 0.006;
        drawSculpture(now);
      }
      if (!prefersReducedMotion) requestAnimationFrame(sculptLoop);
    }

    resizeSculpt();
    window.addEventListener('resize', function () { resizeSculpt(); drawSculpture(performance.now()); });
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      window.addEventListener('pointermove', function (e) {
        if (!sVisible) return;
        tgtX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
        tgtY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      }, { passive: true });
    }
    if ('IntersectionObserver' in window) {
      var sObs = new IntersectionObserver(function (entries) { sVisible = entries[0].isIntersecting; }, { threshold: 0.05 });
      sObs.observe(heroEl);
    }
    if (!prefersReducedMotion) requestAnimationFrame(sculptLoop);
    else drawSculpture(performance.now());
  }

  /* ------------------------------------------------------------------------
     6. WEB AUDIO SAMPLE (Preloader ♪ Sound cue)
     ------------------------------------------------------------------------ */
  var audioCtx = null;

  function playSonicMotif() {
    var AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) { showToast(t('toast.audioUnavailable')); return; }

    try {
      if (!audioCtx) audioCtx = new AudioContextCtor();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      var now = audioCtx.currentTime;
      var master = audioCtx.createGain();
      var filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, now);
      filter.frequency.exponentialRampToValueAtTime(760, now + 3.0);

      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(0.22, now + 0.05);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
      filter.connect(master);
      master.connect(audioCtx.destination);

      var notes = [
        { freq: 293.66, offset: 0.00, dur: 2.7, gain: 0.34, type: 'sine' },
        { freq: 440.00, offset: 0.13, dur: 2.5, gain: 0.26, type: 'sine' },
        { freq: 554.37, offset: 0.26, dur: 2.4, gain: 0.20, type: 'triangle' },
        { freq: 659.25, offset: 0.39, dur: 2.3, gain: 0.16, type: 'sine' },
        { freq: 739.99, offset: 0.52, dur: 2.3, gain: 0.12, type: 'sine' },
        { freq: 1174.66, offset: 0.64, dur: 2.5, gain: 0.045, type: 'sine' }
      ];

      notes.forEach(function (n) {
        var osc = audioCtx.createOscillator();
        var g = audioCtx.createGain();
        var t0 = now + n.offset;
        osc.type = n.type;
        osc.frequency.setValueAtTime(n.freq, t0);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(n.gain, t0 + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + n.dur);
        osc.connect(g); g.connect(filter);
        osc.start(t0); osc.stop(t0 + n.dur + 0.05);
      });

      triggerSculptPulse(true);
    } catch (e) {
      showToast(t('toast.audioUnavailable'));
    }
  }

  /* ------------------------------------------------------------------------
     7. WORK CATEGORY FILTERS (work.html)
     ------------------------------------------------------------------------ */
  var filterBtns = document.querySelectorAll('[data-filter]');
  var workCards = document.querySelectorAll('#work-grid .work-card');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      workCards.forEach(function (card) {
        var cats = (card.getAttribute('data-category') || '').split(/\s+/);
        card.hidden = filter !== 'all' && cats.indexOf(filter) === -1;
      });
    });
  });

  /* ------------------------------------------------------------------------
     8. PRICING TOGGLE, ULTRA-MINIMAL ACCORDION & HANDOFF (pricing.html)
     ------------------------------------------------------------------------ */
  var ledgerTable = document.getElementById('ledger-table');
  var ledgerRows = document.querySelectorAll('[data-ledger-row]');
  var expandAllBtn = document.querySelector('[data-expand-all]');
  var rateButtons = document.querySelectorAll('[data-rate]');

  function syncDetailsLabels() {
    var allOpen = ledgerRows.length > 0;
    ledgerRows.forEach(function (row) {
      var trigger = row.querySelector('[data-ledger-trigger]');
      var isOpen = row.classList.contains('is-open');
      if (trigger) trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (!isOpen) allOpen = false;
    });
    if (expandAllBtn) {
      expandAllBtn.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
      expandAllBtn.textContent = allOpen ? t('price.collapseAll') : t('price.expandAll');
    }
  }

  function applyRateMode(mode) {
    state.rateMode = mode === 'standard' ? 'standard' : 'founding';
    if (ledgerTable) ledgerTable.setAttribute('data-rate-mode', state.rateMode);

    rateButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-rate') === state.rateMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll('.price-current, .price-ref').forEach(function (el) {
      var langKey = 'data-' + state.rateMode + '-' + state.lang;
      var plainKey = 'data-' + state.rateMode;
      var val = el.getAttribute(langKey) || el.getAttribute(plainKey);
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-select-link]').forEach(function (a) {
      a.setAttribute('href', 'contact.html?pack=' + encodeURIComponent(a.getAttribute('data-select-link')) + '&rate=' + state.rateMode);
    });
  }

  rateButtons.forEach(function (btn) {
    btn.addEventListener('click', function () { applyRateMode(btn.getAttribute('data-rate')); });
  });

  document.querySelectorAll('[data-ledger-trigger]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var row = btn.closest('[data-ledger-row]');
      if (!row) return;
      row.classList.toggle('is-open');
      syncDetailsLabels();
    });
  });

  if (expandAllBtn) {
    expandAllBtn.addEventListener('click', function () {
      var shouldClose = expandAllBtn.getAttribute('aria-expanded') === 'true';
      ledgerRows.forEach(function (row) {
        row.classList.toggle('is-open', !shouldClose);
      });
      syncDetailsLabels();
    });
  }

  /* ------------------------------------------------------------------------
     SERVICES 3-PART STEPPER (Four Services -> Schools & Arts -> Workflow)
     ------------------------------------------------------------------------ */
  var svcTabs = Array.prototype.slice.call(document.querySelectorAll('[data-svc-step]'));
  var svcPanels = Array.prototype.slice.call(document.querySelectorAll('[data-svc-panel]'));
  var svcTablist = document.querySelector('.svc-tabs');

  function setSvcStep(index, shouldScroll) {
    if (!svcTabs.length || !svcPanels.length) return;
    var idx = Math.max(0, Math.min(svcPanels.length - 1, Number(index) || 0));

    svcTabs.forEach(function (tab, i) {
      var active = i === idx;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('tabindex', active ? '0' : '-1');
    });

    svcPanels.forEach(function (panel, i) {
      var active = i === idx;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });

    if (shouldScroll && svcTablist) {
      var rect = svcTablist.getBoundingClientRect();
      if (rect.top < 76 || rect.top > window.innerHeight * 0.65) {
        var topY = window.scrollY + rect.top - 84;
        window.scrollTo({ top: Math.max(0, topY), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    }
  }

  if (svcTabs.length && svcPanels.length) {
    svcTabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { setSvcStep(i, false); });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          var next = (i + 1) % svcTabs.length;
          setSvcStep(next, false);
          svcTabs[next].focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          var prev = (i - 1 + svcTabs.length) % svcTabs.length;
          setSvcStep(prev, false);
          svcTabs[prev].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          setSvcStep(0, false);
          svcTabs[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          var last = svcTabs.length - 1;
          setSvcStep(last, false);
          svcTabs[last].focus();
        }
      });
    });

    document.querySelectorAll('[data-svc-go]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setSvcStep(Number(btn.getAttribute('data-svc-go')), true);
      });
    });

    var partParam = params.get('part');
    var hash = (window.location.hash || '').toLowerCase();
    var initialStep = 0;
    if (partParam === '2' || hash === '#groups' || hash === '#sectors') initialStep = 1;
    else if (partParam === '3' || hash === '#workflow' || hash === '#process') initialStep = 2;
    setSvcStep(initialStep, false);
  }

  /* ------------------------------------------------------------------------
     SERVICES PART 1: ASYMMETRIC SPOTLIGHT DISCIPLINE RAIL
     ------------------------------------------------------------------------ */
  var discTabs = Array.prototype.slice.call(document.querySelectorAll('[data-disc-step]'));
  var discPanels = Array.prototype.slice.call(document.querySelectorAll('[data-disc-panel]'));
  var activeDisc = 0;

  function setDiscStep(index) {
    if (!discTabs.length || !discPanels.length) return;
    var n = Number(index);
    if (!isFinite(n)) n = 0;
    activeDisc = ((n % discPanels.length) + discPanels.length) % discPanels.length;
    if (activeDisc < 0) activeDisc += discPanels.length;

    discTabs.forEach(function (tab, i) {
      var active = i === activeDisc;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('tabindex', active ? '0' : '-1');
    });

    discPanels.forEach(function (panel, i) {
      var active = i === activeDisc;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });
  }

  if (discTabs.length && discPanels.length) {
    discTabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { setDiscStep(i); });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          var next = (i + 1) % discTabs.length;
          setDiscStep(next);
          discTabs[next].focus();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var prev = (i - 1 + discTabs.length) % discTabs.length;
          setDiscStep(prev);
          discTabs[prev].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          setDiscStep(0);
          discTabs[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          var last = discTabs.length - 1;
          setDiscStep(last);
          discTabs[last].focus();
        }
      });
    });

    document.querySelectorAll('[data-disc-next]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setDiscStep((activeDisc + 1) % discPanels.length);
      });
    });

    var discHash = (window.location.hash || '').toLowerCase();
    var initialDisc = 0;
    if (discHash === '#s2') { initialDisc = 1; if (svcTabs.length) setSvcStep(0, false); }
    else if (discHash === '#s3') { initialDisc = 2; if (svcTabs.length) setSvcStep(0, false); }
    else if (discHash === '#s4') { initialDisc = 3; if (svcTabs.length) setSvcStep(0, false); }
    setDiscStep(initialDisc);
  }

  /* ------------------------------------------------------------------------
     9. CONTACT BRIEF COMPOSER & CLIPBOARD COPY
     ------------------------------------------------------------------------ */
  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast(msg); })
        .catch(function () { fallbackCopy(text, msg); });
    } else fallbackCopy(text, msg);
  }

  function fallbackCopy(text, msg) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast(msg); } catch (e) {}
    document.body.removeChild(ta);
  }

  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    btn.addEventListener('click', function () { copyText('justinchung.ck@gmail.com', t('toast.emailCopied')); });
  });

  var pkgSelect = document.getElementById('inq-package');
  var pkgField = document.getElementById('inq-package-field');
  var packParam = params.get('pack');

  if (pkgSelect && packParam) {
    var matched = Array.prototype.some.call(pkgSelect.options, function (opt) { return opt.value === packParam; });
    if (matched) {
      pkgSelect.value = packParam;
      if (pkgField) {
        pkgField.classList.add('is-highlighted');
        setTimeout(function () { pkgField.classList.remove('is-highlighted'); }, 1800);
      }
    }
  }

  function buildInquiryText() {
    var name = (document.getElementById('inq-name').value || '').trim();
    var org = (document.getElementById('inq-org').value || '').trim();
    var audSel = document.getElementById('inq-audience');
    var aud = audSel ? audSel.options[audSel.selectedIndex].text : '';
    var pkg = pkgSelect ? pkgSelect.options[pkgSelect.selectedIndex].text : '';
    var brief = (document.getElementById('inq-brief').value || '').trim();
    var rateLabel = state.rateMode === 'founding'
      ? (state.lang === 'zh' ? '2027 創始夥伴優惠' : '2027 Founding Partner')
      : (state.lang === 'zh' ? '標準收費' : 'Standard Rate');

    if (state.lang === 'zh') {
      return [
        '你好 Justin，我想查詢 VI-SAGE 呈工作室專案合作：',
        '・聯絡人：' + (name || '（待填）'),
        '・學校／機構：' + (org || '（待填）'),
        '・類別：' + aud,
        '・專案：' + pkg + '（' + rateLabel + '）',
        '・日程及備註：' + (brief || '希望預約簡短通話，詳談專案需要。')
      ].join('\n');
    }

    return [
      'Hi Justin, inquiring about a VI-SAGE project:',
      '- Name: ' + (name || '(TBC)'),
      '- School / Org: ' + (org || '(TBC)'),
      '- Type: ' + aud,
      '- Package: ' + pkg + ' (' + rateLabel + ')',
      '- Notes: ' + (brief || 'Happy to schedule a brief intro call.')
    ].join('\n');
  }

  var waBtn = document.getElementById('send-whatsapp-btn');
  if (waBtn) waBtn.addEventListener('click', function () {
    window.open('https://wa.me/85262139020?text=' + encodeURIComponent(buildInquiryText()), '_blank', 'noopener,noreferrer');
  });

  var emailBtn = document.getElementById('send-email-btn');
  if (emailBtn) emailBtn.addEventListener('click', function () {
    var org = (document.getElementById('inq-org').value || '').trim();
    var subject = state.lang === 'zh'
      ? 'VI-SAGE 呈工作室專案查詢' + (org ? ' — ' + org : '')
      : 'VI-SAGE Project Enquiry' + (org ? ' — ' + org : '');
    window.location.href = 'mailto:justinchung.ck@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(buildInquiryText());
  });

  var copyBriefBtn = document.getElementById('copy-brief-btn');
  if (copyBriefBtn) copyBriefBtn.addEventListener('click', function () {
    copyText(buildInquiryText(), t('toast.briefCopied'));
  });

  /* ------------------------------------------------------------------------
     10. BILINGUAL I18N SYNC ACROSS ALL 5 PAGES
     ------------------------------------------------------------------------ */
  var langButtons = document.querySelectorAll('.lang-btn');
  var footerLangBtn = document.getElementById('footer-lang-toggle');

  function applyLang(lang) {
    state.lang = lang === 'zh' ? 'zh' : 'en';
    document.documentElement.setAttribute('lang', state.lang === 'zh' ? 'zh-HK' : 'en');

    var pageFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var titles = {
      'index.html': ['VI-SAGE — Design, Web, Events & Original Music | Hong Kong', 'VI-SAGE 呈工作室 — 視覺、網站、活動與原創音樂 | 香港'],
      'work.html': ['Selected Work — VI-SAGE | Hong Kong', '精選案例 — VI-SAGE 呈工作室 | 香港'],
      'services.html': ['Services — VI-SAGE | Hong Kong', '服務範疇 — VI-SAGE 呈工作室 | 香港'],
      'pricing.html': ['2027 Pricing — VI-SAGE | Hong Kong', '2027 收費方案 — VI-SAGE 呈工作室 | 香港'],
      'contact.html': ['Contact — VI-SAGE | Hong Kong', '聯絡我們 — VI-SAGE 呈工作室 | 香港']
    };
    var pair = titles[pageFile] || titles['index.html'];
    document.title = state.lang === 'zh' ? pair[1] : pair[0];

    langButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    applyRateMode(state.rateMode);
    syncDetailsLabels();
    syncThemeLabel();

    try { localStorage.setItem('visage_v3_lang', state.lang); } catch (e) {}
  }

  langButtons.forEach(function (btn) { btn.addEventListener('click', function () { applyLang(btn.getAttribute('data-lang')); }); });
  if (footerLangBtn) footerLangBtn.addEventListener('click', function () { applyLang(state.lang === 'en' ? 'zh' : 'en'); });

  /* ------------------------------------------------------------------------
     SCROLL PROGRESS HAIRLINE (all 5 pages)
     ------------------------------------------------------------------------ */
  var scrollBar = document.getElementById('scroll-progress');
  if (scrollBar) {
    function updateScrollProgress() {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = docH > 8 ? Math.max(0, Math.min(1, window.scrollY / docH)) : 0;
      scrollBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      scrollBar.style.opacity = ratio > 0.01 ? '1' : '0';
    }
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  applyTheme(state.theme);
  applyLang(state.lang);

  var pendingWipe = false;
  try {
    pendingWipe = sessionStorage.getItem('visage_v4_wipe') === '1';
    sessionStorage.removeItem('visage_v4_wipe');
  } catch (e) {}

  if (document.documentElement.classList.contains('is-page-entering') || pendingWipe) {
    if (prefersReducedMotion || !veil) {
      document.documentElement.classList.remove('is-page-entering');
    } else {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          document.documentElement.classList.remove('is-page-entering');
          veil.classList.add('is-revealing');
          setTimeout(function () { veil.classList.remove('is-revealing'); }, 760);
        });
      });
    }
  }

  if (isHome) {
    var forceIntro = params.get('intro') === '1';
    var cameInternal = false;
    try {
      cameInternal = sessionStorage.getItem('visage_v3_internal') === '1';
      sessionStorage.removeItem('visage_v3_internal');
    } catch (e) {}
    if (cameInternal && !forceIntro) {
      finishIntro(true);
      triggerSculptEmerge(false);
    } else {
      runIntro();
    }
  }
})();
