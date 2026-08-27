/**
 * accordion.js
 * Acordeón accesible para "Preguntas Frecuentes".
 * Solo un ítem permanece abierto a la vez.
 */
(function () {
  'use strict';

  var items = document.querySelectorAll('.accordion-item');

  items.forEach(function (item) {
    var trigger = item.querySelector('.accordion-trigger');
    var panel = item.querySelector('.accordion-panel');

    if (!trigger || !panel) return;

    trigger.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');

      // Cierra los demás ítems abiertos
      items.forEach(function (other) {
        if (other !== item) {
          other.classList.remove('is-open');
          var otherTrigger = other.querySelector('.accordion-trigger');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });
})();
