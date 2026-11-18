// footer.js - below 700 px the footer link columns become an accordion (collapsed by default,
// at most one column open at a time). Without JS the columns stay open in two columns (see footer.less).
(function () {
  'use strict';
  var nav = document.querySelector('.footer__nav');
  if (!nav || !window.matchMedia) return;

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var mq = window.matchMedia('(max-width: 699px)');
  var cols = Array.prototype.slice.call(nav.querySelectorAll('.footer__col'));

  function enhance() {
    cols.forEach(function (col, i) {
      var heading = col.querySelector('.footer__heading');
      var list = col.querySelector('.footer__list');
      if (heading.querySelector('button')) return;
      var id = 'footer-col-' + (i + 1);

      var label = document.createElement('span');
      label.textContent = heading.textContent;
      var svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('width', '8');
      svg.setAttribute('height', '5');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      var use = document.createElementNS(SVG_NS, 'use');
      use.setAttribute('href', '#i-chevron');
      svg.appendChild(use);

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'footer__toggle';
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-controls', id);
      button.appendChild(label);
      button.appendChild(svg);

      heading.textContent = '';
      heading.appendChild(button);
      list.id = id;
      list.hidden = true;
    });
  }

  function restore() {
    cols.forEach(function (col) {
      var heading = col.querySelector('.footer__heading');
      var list = col.querySelector('.footer__list');
      var button = heading.querySelector('button');
      if (!button) return;
      heading.textContent = button.querySelector('span').textContent;
      list.hidden = false;
      list.removeAttribute('id');
    });
  }

  function sync() {
    if (mq.matches) enhance();
    else restore();
  }

  nav.addEventListener('click', function (e) {
    var button = e.target.closest ? e.target.closest('.footer__toggle') : null;
    if (!button) return;
    var open = button.getAttribute('aria-expanded') === 'true';
    // Collapse every column first, then toggle the clicked one (clicking the open one leaves none open).
    Array.prototype.forEach.call(nav.querySelectorAll('.footer__toggle'), function (b) {
      b.setAttribute('aria-expanded', 'false');
      document.getElementById(b.getAttribute('aria-controls')).hidden = true;
    });
    if (!open) {
      button.setAttribute('aria-expanded', 'true');
      document.getElementById(button.getAttribute('aria-controls')).hidden = false;
    }
  });

  if (mq.addEventListener) mq.addEventListener('change', sync);
  else mq.addListener(sync);
  sync();
})();
