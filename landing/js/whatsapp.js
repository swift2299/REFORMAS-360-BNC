/**
 * whatsapp.js — Reformas 360 BNC Landing · Sprint 01
 * SPEC: SPEC-F5-SPRINT-01
 * PLAN: implementation-plan-F5-SPRINT-01-PART-B.md (Phase 5 / T-05)
 * Autor: IA · 2026-07-04
 *
 * Funcionalidad:
 *   - Construye href dinamico wa.me/<numero>?text=<mensaje>
 *   - Stub de tracking console.info
 *
 * Invariantes:
 *   - Sin frameworks JS (R-implícito)
 *   - Sin emojis decorativos (R6)
 *   - Sin hex hardcoded (no aplica aquí, todo dinámico)
 */

(function () {
  'use strict';

  // R3: no inventar datos. Si el JSON tiene el numero real, se inyecta aqui
  // o via <script> const. Sprint 01 usa el mock de client-data.json.
  // Sprint F7 lo reemplaza por el numero real del cliente.
  var WAPP_NUMBER = '+34600123456'; // MOCK Sprint 01, derivado de "+34 600 123 456"
  var DEFAULT_MESSAGE = 'Hola, me gustaria pedir informacion sobre reformas en Barcelona. ¿Podeis ayudarme?';

  function buildWhatsAppLink(phone, message) {
    return 'https://wa.me/' + phone.replace(/[^0-9]/g, '') + '?text=' + encodeURIComponent(message);
  }

  function trackClick(location, href) {
    if (window.console && console.info) {
      console.info('whatsapp_click', { location: location, href: href, timestamp: Date.now() });
    }
  }

  function init() {
    var floats = document.querySelectorAll('.whatsapp-float');
    if (!floats.length) return;

    var link = buildWhatsAppLink(WAPP_NUMBER, DEFAULT_MESSAGE);

    floats.forEach(function (el) {
      el.href = link;
      el.addEventListener('click', function () {
        trackClick('float', el.href);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
