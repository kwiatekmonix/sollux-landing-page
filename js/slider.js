// slider.js - section 5: two slides (the hero and a bare photo), autoplay driven by the progress bar.
// Design: .claude/docs/ux/slider.md. The look (fade, zoom, bar) is all CSS; this script only switches classes.
// Autoplay is the end of the bar animation ("animationend"), so the bar and the slide change never drift apart.
// Under prefers-reduced-motion the CSS removes animations, so animationend never comes and nothing autoplays.
(function () {
  'use strict';

  var hero = document.querySelector('.hero');
  var box = document.getElementById('hero-slides');
  var controls = hero && hero.querySelector('.slider__controls');
  if (!hero || !box || !controls) return;

  var slides = Array.prototype.slice.call(box.querySelectorAll('.hero__slide'));
  var segs = Array.prototype.slice.call(hero.querySelectorAll('.slider__seg'));
  var prevBtn = hero.querySelector('.slider__btn--prev');
  var nextBtn = hero.querySelector('.slider__btn--next');
  var stopBtn = hero.querySelector('.slider__stop');
  var photo = slides[1] && slides[1].querySelector('img');
  if (slides.length !== 2 || segs.length !== 2 || !prevBtn || !nextBtn || !photo) return;

  var current = 0;
  var stopped = false;                      // the visitor interacted: no autoplay until reload
  var pauses = { hover: false, focus: false, offscreen: false, hiddenTab: false };   // temporary

  function applyPause() {
    var p = pauses.hover || pauses.focus || pauses.offscreen || pauses.hiddenTab;
    hero.classList.toggle('is-paused', p);
  }
  function setPause(name, on) {
    if (pauses[name] === on) return;
    pauses[name] = on;
    applyPause();
  }

  function go(i) {
    if (i === current) return;
    var out = slides[current];
    var inn = slides[i];
    // inert would drop the focus onto <body>
    if (out.contains(document.activeElement)) nextBtn.focus();
    out.classList.remove('is-active', 'is-entering');
    out.setAttribute('inert', '');
    inn.removeAttribute('inert');
    inn.classList.remove('is-entering');
    void inn.offsetWidth;                   // restart the zoom animation
    inn.classList.add('is-active', 'is-entering');
    segs[current].classList.remove('is-active');
    segs[i].classList.add('is-active');
    current = i;
  }

  function stop() {
    if (stopped) return;
    stopped = true;
    hero.classList.add('is-stopped');
    // While it autoplays the changes would only chatter at a screen reader; after the visitor takes over they should be announced
    box.setAttribute('aria-live', 'polite');
  }

  function start() {
    box.setAttribute('aria-live', 'off');
    controls.hidden = false;
    if (stopBtn) stopBtn.hidden = false;
    hero.classList.add('is-ready');

    hero.addEventListener('animationend', function (e) {
      if (e.animationName === 'slider-progress' && !stopped) go((current + 1) % 2);
    });

    prevBtn.addEventListener('click', function () { go((current + 1) % 2); });
    nextBtn.addEventListener('click', function () { go((current + 1) % 2); });
    if (stopBtn) stopBtn.addEventListener('click', stop);
    // Any click or tap in the slider (also on the lamps, the arrows, the CTA) stops it for good
    hero.addEventListener('click', stop);

    // Swipe: a horizontal move of at least 40 px that wins over the vertical one. Passive: scrolling is not touched.
    var sx = 0;
    var sy = 0;
    hero.addEventListener('touchstart', function (e) {
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0];
      var dx = t.clientX - sx;
      var dy = t.clientY - sy;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
        go((current + 1) % 2);
        stop();
      }
    }, { passive: true });

    // Temporary pauses
    hero.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse') setPause('hover', true);
    });
    hero.addEventListener('pointerleave', function () { setPause('hover', false); });
    hero.addEventListener('focusin', function (e) {
      var visible = false;
      try { visible = e.target.matches(':focus-visible'); } catch (err) { /* old browser: no pause */ }
      setPause('focus', visible);
    });
    hero.addEventListener('focusout', function () { setPause('focus', false); });
    document.addEventListener('visibilitychange', function () { setPause('hiddenTab', document.hidden); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var en = entries[entries.length - 1];
        // "enough on screen": 30% of the hero, or 30% of the window when the hero is taller than it
        var need = Math.min(0.3 * en.boundingClientRect.height, 0.3 * window.innerHeight);
        setPause('offscreen', en.intersectionRect.height < need);
      }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] }).observe(hero);
    }
  }

  // Start only when slide 2 is in memory; if its file is missing the page stays a plain hero (no dead controls)
  function whenReady() {
    var d = photo.decode ? photo.decode() : Promise.resolve();
    d.then(start, start);
  }
  if (photo.complete && photo.naturalWidth > 0) whenReady();
  else photo.addEventListener('load', whenReady, { once: true });
})();
