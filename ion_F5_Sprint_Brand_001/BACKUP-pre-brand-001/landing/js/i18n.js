/**
 * i18n.js — Reformas 360 BNC · Sprint i18n (001)
 * SPEC: SPEC-F5-SPRINT-I18N-001
 * PLAN: implementation-plan-F5-SPRINT-I18N-001.md (Phase 2 / T-02.1)
 * Autor: IA · 2026-07-04
 *
 * API:
 *   window.AppI18n.t(key, params?)    -> string
 *   window.AppI18n.setLocale(locale)  -> Promise
 *   window.AppI18n.getLocale()        -> 'es' | 'ca' | 'en'
 *   window.AppI18n.onLocaleChange(cb)
 *
 * Invariantes (vinculados al AGENTS.md del proyecto):
 *   - Sin frameworks JS (Ri2)
 *   - textContent SOLO (no innerHTML, anti-XSS)
 *   - Sin reload al cambiar idioma (Ri12)
 *   - Selector NO bloquea foco (Ri10) — distinto del drawer que sí lo hace
 *   - Sin emojis en el código (Ri6)
 *   - Sin hex hardcoded (Ri1)
 *   - Sin !important (Ri10)
 *   - Sin tabindex > 0 (Ri9)
 */

(function () {
  'use strict';

  // ============= Config =============
  var SUPPORTED_LOCALES = ['es', 'ca', 'en'];
  var DEFAULT_LOCALE = 'es';
  var STORAGE_KEY = 'reformas360bnc.locale';
  var BASE_PATH = './i18n/';
  // Sprint 06: BCP-47 mapping para <html lang>
  var HTML_LANG_MAP = { es: 'es-ES', ca: 'ca-ES', en: 'en' };

  // ============= Estado =============
  var currentLocale = DEFAULT_LOCALE;
  var fallbackMessages = {}; // siempre DEFAULT_LOCALE cargado
  var activeMessages = {};   // locale activo cargado
  var subscribers = [];

  // ============= Utils =============
  function log(level, key, extra) {
    if (!window.console) return;
    var args = ['[AppI18n]', level, key];
    if (extra) args.push(extra);
    if (console[level]) console[level].apply(console, args);
    else console.log.apply(console, args);
  }

  function getNested(obj, path) {
    return path.split('.').reduce(function (acc, k) {
      return (acc && acc[k] !== undefined) ? acc[k] : undefined;
    }, obj);
  }

  function interpolate(str, params) {
    if (!params) return str;
    return str.replace(/\{(\w+)\}/g, function (m, key) {
      return params[key] !== undefined ? String(params[key]) : m;
    });
  }

  function detectInitialLocale() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && SUPPORTED_LOCALES.indexOf(stored) !== -1) return stored;
    } catch (e) {
      log('warn', 'localStorage no disponible, fallback a navigator.language');
    }
    var nav = (navigator.language || navigator.userLanguage || '').toLowerCase();
    if (nav.indexOf('es') === 0) return 'es';
    if (nav.indexOf('ca') === 0) return 'ca';
    if (nav.indexOf('en') === 0) return 'en';
    return DEFAULT_LOCALE;
  }

  function loadMessages(locale) {
    return fetch(BASE_PATH + 'mensajes-' + locale + '.json', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status + ' al cargar ' + locale);
        return r.json();
      })
      .catch(function (err) {
        log('error', 'loadMessages(' + locale + ')', err);
        if (locale !== DEFAULT_LOCALE) return loadMessages(DEFAULT_LOCALE);
        return {};
      });
  }

  // ============= API pública =============

  function t(key, params) {
    if (!key) return '';
    var raw = getNested(activeMessages, key);
    if (raw === undefined) {
      raw = getNested(fallbackMessages, key);
      if (raw === undefined) {
        log('warn', 'key no encontrada: ' + key);
        return key; // fallback a la key literal (visible en dev)
      }
      log('warn', 'usando fallback es para key: ' + key);
    }
    return interpolate(String(raw), params);
  }

  function applyToDOM() {
    // data-i18n -> textContent
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      var value = t(key);
      if (nodes[i].textContent !== value) nodes[i].textContent = value;
    }
    // data-i18n-attr="attr:key" -> setAttribute(attr, t(key))
    var attrNodes = document.querySelectorAll('[data-i18n-attr]');
    for (var j = 0; j < attrNodes.length; j++) {
      var spec = attrNodes[j].getAttribute('data-i18n-attr');
      var sep = spec.indexOf(':');
      if (sep < 1) continue;
      var attrName = spec.slice(0, sep);
      var attrKey = spec.slice(sep + 1);
      var attrValue = t(attrKey);
      if (attrNodes[j].getAttribute(attrName) !== attrValue) {
        attrNodes[j].setAttribute(attrName, attrValue);
      }
    }
    applySchemaLang();
  }

  function applySchemaLang() {
    var locale = currentLocale;
    var scripts = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < scripts.length; i++) {
      try {
        var json = JSON.parse(scripts[i].textContent);
        json.inLanguage = locale;
        scripts[i].textContent = JSON.stringify(json);
      } catch (e) { /* malformed, skip */ }
    }
  }

  function setLocale(locale) {
    if (SUPPORTED_LOCALES.indexOf(locale) === -1) {
      log('warn', 'locale no soportado: ' + locale);
      return Promise.resolve();
    }
    if (locale === currentLocale && activeMessages._loaded === locale) {
      return Promise.resolve();
    }
    return loadMessages(locale).then(function (msgs) {
      activeMessages = msgs;
      activeMessages._loaded = locale;
      currentLocale = locale;
      try { window.localStorage.setItem(STORAGE_KEY, locale); } catch (e) { /* ignore */ }
      // Sprint 06: lang BCP-47 (es-ES, ca-ES, en)
      document.documentElement.lang = HTML_LANG_MAP[locale] || locale;
      applyToDOM();
      // aria-selected en opciones del selector
      var options = document.querySelectorAll('.lang-option[data-locale]');
      for (var i = 0; i < options.length; i++) {
        options[i].setAttribute(
          'aria-selected',
          options[i].getAttribute('data-locale') === locale ? 'true' : 'false'
        );
      }
      // Texto del toggle (ES / CA / EN)
      var current = document.querySelector('.lang-toggle__current');
      if (current) current.textContent = locale.toUpperCase();
      // Avisar a subscriptores
      for (var s = 0; s < subscribers.length; s++) {
        try { subscribers[s](locale); } catch (e) { log('warn', 'subscriber error'); }
      }
      // Evento custom para hooks de terceros
      document.dispatchEvent(new CustomEvent('app:localechange', { detail: { locale: locale } }));
      return locale;
    });
  }

  function getLocale() { return currentLocale; }
  function onLocaleChange(cb) { subscribers.push(cb); }

  // ============= Init =============

  function init() {
    var initial = detectInitialLocale();
    Promise.all([
      loadMessages(DEFAULT_LOCALE).then(function (m) { fallbackMessages = m; }),
      loadMessages(initial).then(function (m) {
        currentLocale = initial;
        activeMessages = m;
        activeMessages._loaded = initial;
        try { window.localStorage.setItem(STORAGE_KEY, initial); } catch (e) { /* ignore */ }
        // Sprint 06: lang BCP-47
        document.documentElement.lang = HTML_LANG_MAP[initial] || initial;
      })
    ]).then(function () { applyToDOM(); });
  }

  // ============= Bootstrap =============

  window.AppI18n = {
    t: t,
    setLocale: setLocale,
    getLocale: getLocale,
    onLocaleChange: onLocaleChange,
    SUPPORTED_LOCALES: SUPPORTED_LOCALES
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
