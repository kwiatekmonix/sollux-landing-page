// menu.js - header: drawer menu (below 1280 px) and submenu buttons. Design: .claude/docs/ux/header-menu.md (8).
// Classic script, no timers or observers: the drawer waits for `transitionend`. prefers-reduced-motion is
// handled in CSS (transition: none), so the script reads the computed duration instead of matchMedia.
(function () {
  'use strict';

  var header = document.querySelector('.header');
  if (!header) return;

  var burger = header.querySelector('.nav-toggle');
  var toggles = Array.prototype.slice.call(header.querySelectorAll('.nav__sub-toggle'));
  var drawer = document.getElementById('site-menu');
  var overlay = header.querySelector('.header__overlay');
  var root = document.documentElement;
  var desktop = window.matchMedia('(min-width: 1280px)');
  var inerted = []; // elements made inert by the open drawer, restored on close

  function isMenuOpen() {
    return header.classList.contains('is-open');
  }

  function openSubToggle() {
    for (var i = 0; i < toggles.length; i++) {
      if (toggles[i].getAttribute('aria-expanded') === 'true') return toggles[i];
    }
    return null;
  }

  function setSub(toggle, open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.closest('.nav__item').classList.toggle('is-sub-open', open);
    header.classList.toggle('has-sub-open', openSubToggle() !== null);
  }

  function closeSubs() {
    toggles.forEach(function (t) {
      setSub(t, false);
    });
  }

  function setInert(el, on) {
    if (on) el.setAttribute('inert', '');
    else el.removeAttribute('inert');
  }

  // Page content and the bar items that sit behind the overlay (8.2); the X, the drawer and the overlay stay live.
  function collectInert() {
    var list = [];
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el !== header && !/^(SCRIPT|STYLE|LINK|NOSCRIPT|svg)$/i.test(el.tagName)) list.push(el);
    });
    var bar = header.querySelectorAll('.logo, .icon-btn');
    Array.prototype.forEach.call(bar, function (el) {
      list.push(el);
    });
    return list;
  }

  // Closed drawer below 1280 is inert (off-screen but otherwise still tabbable); at 1280+ nothing is ever inert.
  function syncDrawer() {
    if (!drawer) return;
    setInert(drawer, !desktop.matches && !isMenuOpen());
  }

  function transitionSeconds(el) {
    var max = 0;
    getComputedStyle(el).transitionDuration.split(',').forEach(function (v) {
      var n = parseFloat(v) || 0;
      if (v.indexOf('ms') !== -1) n /= 1000;
      if (n > max) max = n;
    });
    return max;
  }

  // opts.focus: return focus to the X button; opts.instant: no animation, no waiting for transitionend.
  function setMenu(open, opts) {
    opts = opts || {};
    if (open) {
      if (drawer) setInert(drawer, false);
      inerted = collectInert();
      inerted.forEach(function (el) {
        setInert(el, true);
      });
      root.classList.add('menu-open');
    } else {
      inerted.forEach(function (el) {
        setInert(el, false);
      });
      inerted = [];
      root.classList.remove('menu-open');
    }
    header.classList.toggle('is-open', open);
    if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) return;
    closeSubs();
    if (opts.focus && burger) burger.focus();
    // No transitionend without a transition (reduced motion), so inert is applied right away in that case.
    if (drawer && !desktop.matches && (opts.instant || transitionSeconds(drawer) === 0)) syncDrawer();
  }

  function closeAll() {
    setMenu(false);
    closeSubs();
  }

  // Crossing 1280 resets everything with no animation and no focus move (8.8).
  function onBreakpoint() {
    header.classList.add('is-instant');
    setMenu(false, { instant: true });
    syncDrawer();
    if (drawer) void drawer.offsetWidth; // flush styles while transitions are off
    header.classList.remove('is-instant');
  }

  if (drawer) {
    drawer.addEventListener('transitionend', function (e) {
      // transitionend bubbles from the chevrons inside the drawer, hence the target and property checks.
      if (e.target === drawer && e.propertyName === 'transform' && !isMenuOpen()) syncDrawer();
    });
  }
  syncDrawer();

  if (burger) {
    burger.addEventListener('click', function () {
      setMenu(!isMenuOpen(), { focus: true });
    });
  }

  if (overlay) {
    overlay.addEventListener('click', function () {
      setMenu(false, { focus: true });
    });
  }

  function toggleSub(toggle) {
    var open = toggle.getAttribute('aria-expanded') !== 'true';
    closeSubs(); // one submenu at a time
    if (open) setSub(toggle, true);
  }

  toggles.forEach(function (toggle) {
    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      toggleSub(toggle);
    });
  });

  // Links in the panel: an expandable item (Lampy, Kolory, Pomieszczenia) never navigates, its text toggles the
  // submenu like the chevron, at every width. Any other link closes the menu, except `href="#"` placeholders
  // (Nowości, Bestsellery, Promocje): they go nowhere, so they only close an open submenu and keep the menu open
  // (real addresses will close it on their own).
  header.addEventListener('click', function (e) {
    var link = e.target.closest('a');
    if (!link || !header.contains(link) || !link.closest('.header__panel')) return;
    var item = link.closest('.nav__item--has-sub');
    if (item) {
      e.preventDefault();
      toggleSub(item.querySelector('.nav__sub-toggle'));
      return;
    }
    if (link.getAttribute('href') !== '#') closeAll();
    else closeSubs();
  });

  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) closeAll();
  });

  // Escape closes the open submenu first (focus goes back to its button), then the menu itself.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = openSubToggle();
    if (open) {
      setSub(open, false);
      open.focus();
    } else if (isMenuOpen()) {
      setMenu(false, { focus: true });
    }
  });

  // Focus trap while the drawer is open: the ring is the drawer's controls, then the X (8.6).
  // Everything else is inert, so the browser handles the middle of the ring on its own.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !isMenuOpen() || !drawer || !burger) return;
    var ring = Array.prototype.filter.call(
      drawer.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])'),
      function (el) {
        return el.getClientRects().length > 0;
      }
    );
    if (!ring.length) return;
    if (!e.shiftKey && document.activeElement === burger) {
      e.preventDefault();
      ring[0].focus();
    } else if (e.shiftKey && document.activeElement === ring[0]) {
      e.preventDefault();
      burger.focus();
    }
  });

  // Keyboard focus leaving an open submenu item closes it. A null relatedTarget (window blur,
  // click on empty space) is ignored: the outside-click handler covers the latter.
  header.addEventListener('focusout', function (e) {
    var item = e.target.closest('.nav__item--has-sub');
    if (!item || !item.classList.contains('is-sub-open')) return;
    // Chevrons are skipped: the click handler manages exclusivity, and closing here on mousedown
    // collapses the accordion, shifting layout between mousedown and mouseup (the click is lost).
    var next = e.relatedTarget;
    if (next && !item.contains(next) && !next.closest('.nav__sub-toggle')) {
      setSub(item.querySelector('.nav__sub-toggle'), false);
    }
  });

  // Crossing the desktop breakpoint resets the menu: mobile and desktop states must not mix.
  if (desktop.addEventListener) desktop.addEventListener('change', onBreakpoint);
  else desktop.addListener(onBreakpoint);
})();
