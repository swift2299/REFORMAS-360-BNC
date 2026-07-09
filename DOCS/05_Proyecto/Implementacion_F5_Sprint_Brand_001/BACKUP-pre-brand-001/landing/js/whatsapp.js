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
  // Sprint i18n: el mensaje por defecto viene de AppI18n (i18n.js carga primero).
  // Si AppI18n no está disponible (race condition en carga), fallback al texto es estático.
  var DEFAULT_MESSAGE = ''; // se setea en init() con AppI18n.t('floating.whatsappDefaultMessage')

  function buildWhatsAppLink(phone, message) {
    return 'https://wa.me/' + phone.replace(/[^0-9]/g, '') + '?text=' + encodeURIComponent(message);
  }

  function trackClick(location, href) {
    if (window.console && console.info) {
      console.info('whatsapp_click', { location: location, href: href, timestamp: Date.now() });
    }
  }

  // Sprint i18n 001: helper que SOLO consulta AppI18n si esta listo.
  // AppI18n.t() emite un warn cuando la key no se encuentra (porque ni activeMessages
  // ni fallbackMessages estan cargados todavia). Para evitarlo en la ventana de race
  // condition entre carga del JS y del JSON, este helper devuelve el fallback SIN
  // consultar AppI18n si AppI18n no ha emitido el evento app:ready todavia.
  var i18nReady = false;
  document.addEventListener('app:localechange', function () { i18nReady = true; });

  function t(key, fallback) {
    if (i18nReady && window.AppI18n && typeof window.AppI18n.t === 'function') {
      return window.AppI18n.t(key);
    }
    return fallback;
  }

  function refreshLinks() {
    var floats = document.querySelectorAll('.whatsapp-float');
    if (!floats.length) return;
    DEFAULT_MESSAGE = t(
      'floating.whatsappDefaultMessage',
      'Hola, me gustaría pedir información sobre reformas en Barcelona. ¿Podéis ayudarme?'
    );
    var link = buildWhatsAppLink(WAPP_NUMBER, DEFAULT_MESSAGE);
    floats.forEach(function (el) {
      el.href = link;
      el.addEventListener('click', function () {
        trackClick('float', el.href);
      });
    });
  }

  function init() {
    refreshLinks();

    // Escuchar cambios de idioma (y el primer dispatch tras init de i18n.js).
    document.addEventListener('app:localechange', function () {
      refreshLinks();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
