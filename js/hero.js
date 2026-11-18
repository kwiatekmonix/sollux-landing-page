// hero.js - the lamps in the hero are toggle buttons ("turn the light on"). The look of the "on"
// state lives in CSS ([aria-pressed="true"]); the script only flips the attribute.
(function () {
  'use strict';

  var lamps = document.querySelectorAll('.lamp');
  Array.prototype.forEach.call(lamps, function (lamp) {
    // The buttons ship disabled so that without JS they are inert and not in the tab order.
    lamp.disabled = false;
    lamp.addEventListener('click', function () {
      lamp.setAttribute('aria-pressed', lamp.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    });
  });
})();
