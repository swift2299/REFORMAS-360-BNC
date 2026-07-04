# IMPLEMENTATION PLAN · F5 SPRINT i18n (001)

> **Plan de implementación: infraestructura i18n runtime + traducción completa es/ca/en para toda la landing Reformas 360 BNC.**
>
> Estado: **DRAFT v1** · Pendiente de aprobación.

| Campo | Valor |
|---|---|
| **PLAN-ID** | PLAN-F5-SPRINT-I18N-001 |
| **Spec** | [SPEC-F5-SPRINT-I18N-001.md](./SPEC-F5-SPRINT-I18N-001.md) |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-04 |
| **Autor** | IA · generado en sesión con input del usuario |
| **Sprint previo** | F5 Sprint 01 ✅ cerrado |
| **Sprint siguiente (tras este)** | Sprint 02 Header+Hero, sobre esta capa i18n |
| **Output** | 3 JSON de traducciones + `i18n.js` + selector header + hooks en JS existentes + SEO multiidioma + `VERIFICATION_REPORT-F5-SPRINT-I18N-001.md` |

---

## 1. PHASE 0 · SETUP & ROLLBACK MARKER

| # | Subtarea | Comando / acción | Salida verificable |
|---|---|---|---|
| T-00.1 | Working tree limpio | `git status` | `nothing to commit, working tree clean`. Si no → pedir al usuario |
| T-00.2 | Commit marker pre-trabajo | Usuario ejecuta: `git commit --allow-empty -m "chore: pre-i18n-001 rollback marker"` | Commit existente con hash 40-chars. **Agente NO hace git** (R12 AGENTS.md) |
| T-00.3 | Capturar hash | `git rev-parse HEAD` → guardar como `HASH_I18N` para §11 | Hash anotado |
| T-00.4 | Validar archivos Sprint 01 | `Test-Path landing/index.html`, `landing/css/styles.css`, `landing/js/main.js`, `landing/js/form-handler.js`, `landing/js/whatsapp.js` | 5 outputs `True` |

---

## 2. PHASE 1 · DATOS (3 JSON de traducciones)

| # | Subtarea | Path |
|---|---|---|
| T-01.1 | Crear `landing/i18n/mensajes-es.json` | source of truth en castellano (~40 keys) |
| T-01.2 | Crear `landing/i18n/mensajes-ca.json` | MOCK redactado en catalán |
| T-01.3 | Crear `landing/i18n/mensajes-en.json` | MOCK redactado en inglés |
| T-01.4 | Validar JSONs | `Get-Content 'landing\i18n\mensajes-*.json' -Raw \| ConvertFrom-Json` × 3 | 3 exit code 0 |
| T-01.5 | Misma estructura de keys entre los 3 archivos | `jq` keys sort | Diff solo en values y `_meta.nota` |

---

## 3. PHASE 2 · CÓDIGO i18n.js (cuarto archivo JS)

| # | Subtarea | Detalle |
|---|---|---|
| T-02.1 | Crear `landing/js/i18n.js` con API `window.AppI18n.t()` / `.setLocale()` / `.getLocale()` | Snippet abajo (§6) |
| T-02.2 | Hacer **PRIMER** `<script>` defer: insertar `<script src="/js/i18n.js" defer></script>` antes de los otros 3 en `index.html` | Ri5 |
| T-02.3 | `<html lang="es">` (sin sufijo) en `index.html` — `i18n.js` lo cambiará en runtime | WCAG SC 3.1.1 |
| T-02.4 | Hook en `landing/js/whatsapp.js` | Reemplazar `DEFAULT_MESSAGE` por `window.AppI18n.t('floating.whatsappDefaultMessage')`. Setear en `init()` (no const) |
| T-02.5 | Hook en `landing/js/form-handler.js` | Reemplazar 4 strings hardcoded: `'Este campo es obligatorio'`, `'Introduce un email válido'`, `'Introduce un teléfono válido (mín. 9 dígitos)'`, `'Te contactaremos en 24h.'` → `AppI18n.t('contacto.form.errors.{required,email,telefono}')` + `AppI18n.t('contacto.form.success')` |
| T-02.6 | Hook en `landing/js/main.js` | Añadir listener `app:localechange` que re-aplica `aria-label` del drawer (solo cuando hay un idioma activo distinto al por defecto) |

---

## 4. PHASE 3 · SELECTOR DE IDIOMA EN HEADER

| # | Subtarea | Detalle |
|---|---|---|
| T-03.1 | Añadir bloque `<div class="site-header__lang">` en `index.html` dentro de `<header>`, entre `<nav class="site-nav">` y `<button class="hamburger">` | Snippet §7 |
| T-03.2 | CSS en `landing/css/styles.css` (al final): `.site-header__lang`, `.lang-toggle`, `.lang-toggle__current`, `.lang-toggle__caret`, `.lang-menu`, `.lang-option` | §8 |
| T-03.3 | `initLangSelector()` en `landing/js/main.js` | Snippet §9 |
| T-03.4 | Validar accesibilidad | axe DevTools: 0 issues con selector abierto/cerrado en 3 viewports |

---

## 5. PHASE 4 · SEO MULTIIDIOMA

| # | Subtarea | Cambio en `index.html` |
|---|---|---|
| T-04.1 | 4 `<link rel="alternate" hreflang>` después del `<link rel="canonical">` | es / ca / en / x-default |
| T-04.2 | `"inLanguage": "<locale>"` en los 3 bloques `<script type="application/ld+json">` (Organization + LocalBusiness + FAQPage) | Sprint 01 los dejó sin `inLanguage` |
| T-04.3 | `i18n.js` aplica `inLanguage` en runtime leyendo `AppI18n.getLocale()` | tras cada `setLocale()` |

---

## 6. SNIPPET `landing/js/i18n.js` (completo)

```javascript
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
 * Invariantes (vinculados al AGENTS.md y LL del proyecto):
 *   - Sin frameworks JS (Ri2)
 *   - textContent SOLO (no innerHTML, anti-XSS)
 *   - Sin reload al cambiar idioma (Ri12)
 *   - Selector NO bloquea foco (Ri10) — distinto del drawer que sí lo hace
 */

(function () {
  'use strict';

  // ============= Config =
  var SUPPORTED_LOCALES = ['es', 'ca', 'en'];
  var DEFAULT_LOCALE = 'es';
  var STORAGE_KEY = 'reformas360bcn.locale';
  var BASE_PATH = '/landing/i18n/';

  // ============= Estado =
  var currentLocale = DEFAULT_LOCALE;
  var fallbackMessages = {}; // siempre DEFAULT_LOCALE
  var activeMessages = {};   // locale activo
  var subscribers = [];

  // ============= Utils =
  function log(level, key, extra) {
    if (window.console) {
      var args = ['[AppI18n]', level, key];
      if (extra) args.push(extra);
      (console[level] || console.log).apply(console, args);
    }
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
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored && SUPPORTED_LOCALES.indexOf(stored) !== -1) return stored;
    } catch (e) { log('warn', 'localStorage no disponible'); }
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

  // ============= Public API =============

  function t(key, params) {
    if (!key) return '';
    var raw = getNested(activeMessages, key);
    if (raw === undefined) {
      raw = getNested(fallbackMessages, key);
      if (raw === undefined) {
        log('warn', 'key no encontrada: ' + key);
        return key;
      }
      log('warn', 'usando fallback es para key: ' + key);
    }
    return interpolate(String(raw), params);
  }

  function applyToDOM() {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      var value = t(key);
      if (nodes[i].textContent !== value) nodes[i].textContent = value;
    }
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
      try { localStorage.setItem(STORAGE_KEY, locale); } catch (e) { /* ignore */ }
      document.documentElement.lang = locale;
      applyToDOM();
      // aria-selected en opciones del selector
      var options = document.querySelectorAll('.lang-option[data-locale]');
      for (var i = 0; i < options.length; i++) {
        options[i].setAttribute('aria-selected', options[i].getAttribute('data-locale') === locale ? 'true' : 'false');
      }
      var current = document.querySelector('.lang-toggle__current');
      if (current) current.textContent = locale.toUpperCase();
      // Avisar a subscriptores
      for (var s = 0; s < subscribers.length; s++) {
        try { subscribers[s](locale); } catch (e) { log('warn', 'subscriber error'); }
      }
      document.dispatchEvent(new CustomEvent('app:localechange', { detail: { locale: locale } }));
      return locale;
    });
  }

  function getLocale() { return currentLocale; }

  function onLocaleChange(cb) { subscribers.push(cb); }

  // ============= Init =

  function init() {
    var initial = detectInitialLocale();
    Promise.all([
      loadMessages(DEFAULT_LOCALE).then(function (m) { fallbackMessages = m; }),
      loadMessages(initial).then(function (m) {
        currentLocale = initial;
        activeMessages = m;
        activeMessages._loaded = initial;
        try { localStorage.setItem(STORAGE_KEY, initial); } catch (e) { /* ignore */ }
        document.documentElement.lang = initial;
      })
    ]).then(function () { applyToDOM(); });
  }

  // ============= Bootstrap =

  window.AppI18n = {
    t: t, setLocale: setLocale, getLocale: getLocale,
    onLocaleChange: onLocaleChange,
    SUPPORTED_LOCALES: SUPPORTED_LOCALES
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
```

---

## 7. SNIPPET SELECTOR DE IDIOMA (markup para `index.html`)

Insertar dentro de `<header id="site-header" class="site-header">`, **después** de `<nav class="site-nav">` y **antes** del `<button class="hamburger">`:

```html
<!-- Selector de idioma (Sprint i18n 001) -->
<div class="site-header__lang" data-component="lang-selector">
  <button type="button"
          class="lang-toggle"
          aria-haspopup="listbox"
          aria-expanded="false"
          aria-controls="lang-menu"
          data-i18n-attr="aria-label:header.langSelectorLabel">
    <span class="lang-toggle__current" aria-hidden="true">ES</span>
    <svg class="lang-toggle__caret" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="2" aria-hidden="true" width="16" height="16">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  </button>
  <ul class="lang-menu" id="lang-menu" role="listbox" aria-label="Idiomas disponibles" hidden>
    <li role="presentation">
      <button type="button" class="lang-option" role="option"
              data-locale="es" data-i18n="header.langOptionEs" aria-selected="true">Castellano</button>
    </li>
    <li role="presentation">
      <button type="button" class="lang-option" role="option"
              data-locale="ca" data-i18n="header.langOptionCa" aria-selected="false">Català</button>
    </li>
    <li role="presentation">
      <button type="button" class="lang-option" role="option"
              data-locale="en" data-i18n="header.langOptionEn" aria-selected="false">English</button>
    </li>
  </ul>
</div>
```

---

## 8. SNIPPET CSS DEL SELECTOR (añadir al final de `landing/css/styles.css`)

```css
/* ============================================================
   .site-header__lang — Selector de idioma (Sprint i18n 001)
   ============================================================ */
.site-header__lang { position: relative; }

.lang-toggle {
  display: inline-flex; align-items: center; gap: var(--space-1);
  padding: var(--space-2) var(--space-3);
  background: transparent;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-weight: var(--weight-semibold);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: border-color var(--duration-base) var(--ease-default);
}
.lang-toggle:hover { border-color: var(--border-neutral-l3); }
.lang-toggle:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}
.lang-toggle__current { letter-spacing: var(--tracking-wide); }
.lang-toggle__caret { transition: transform var(--duration-base) var(--ease-default); }
.lang-toggle[aria-expanded="true"] .lang-toggle__caret { transform: rotate(180deg); }

.lang-menu {
  position: absolute;
  top: calc(100% + var(--space-1));
  right: 0;
  min-width: 180px;
  background: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-input);
  box-shadow: var(--shadow-float);
  list-style: none; margin: 0; padding: var(--space-1);
  z-index: var(--z-dropdown);
}
.lang-menu[hidden] { display: none; }

.lang-option {
  display: block; width: 100%;
  padding: var(--space-2) var(--space-3);
  background: transparent; border: 0;
  border-radius: var(--radius-md);
  text-align: left;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--text-primary);
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-default);
}
.lang-option:hover { background: var(--bg-overlay-l1); }
.lang-option:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: -2px;
}
.lang-option[aria-selected="true"] {
  background: var(--bg-overlay-l2);
  font-weight: var(--weight-bold);
}

@media (max-width: 767px) { .site-header__lang { display: none; } }
@media (min-width: 768px) { .site-header__lang { display: block; } }

@media (prefers-reduced-motion: reduce) {
  .lang-toggle,
  .lang-toggle__caret,
  .lang-option { transition: none; }
}
```

---

## 9. SNIPPET `initLangSelector()` para añadir a `landing/js/main.js`

Insertar **antes** del bloque INIT y añadir `initLangSelector();` al final de `init()`:

```javascript
/* ============================================================
   SELECTOR DE IDIOMA (Sprint i18n 001)
   ============================================================ */
function initLangSelector() {
  var container = document.querySelector('[data-component="lang-selector"]');
  if (!container) return;
  var toggle = container.querySelector('.lang-toggle');
  var menu = container.querySelector('.lang-menu');
  if (!toggle || !menu) return;

  function openMenu() {
    toggle.setAttribute('aria-expanded', 'true');
    menu.removeAttribute('hidden');
  }
  function closeMenu(returnFocus) {
    toggle.setAttribute('aria-expanded', 'false');
    menu.setAttribute('hidden', '');
    if (returnFocus) toggle.focus();
  }
  function isOpen() { return toggle.getAttribute('aria-expanded') === 'true'; }

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    if (isOpen()) closeMenu(); else openMenu();
  });

  var options = container.querySelectorAll('.lang-option[data-locale]');
  for (var i = 0; i < options.length; i++) {
    options[i].addEventListener('click', function (e) {
      var locale = e.currentTarget.getAttribute('data-locale');
      if (window.AppI18n) {
        Promise.resolve(window.AppI18n.setLocale(locale)).then(function () {
          closeMenu(true);
        });
      } else { closeMenu(true); }
    });
  }

  document.addEventListener('click', function (e) {
    if (isOpen() && !container.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) closeMenu(true);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 1024 && isOpen()) closeMenu();
  });
}
```

Y en la función `init()` existente de `main.js`, añadir la llamada:

```javascript
function init() {
  initHeaderScroll();
  initDrawer();
  initSmoothScroll();
  initBackToTop();
  initLangSelector();   // <-- nuevo Sprint i18n
}
```

---

## 10. SNIPPET SEO MULTIIDIOMA en `index.html`

Añadir **después** del `<link rel="canonical">`:

```html
<!-- Multiidioma SEO (Sprint i18n 001) -->
<link rel="alternate" hreflang="es" href="https://reformas360bcn.com/">
<link rel="alternate" hreflang="ca" href="https://reformas360bcn.com/">
<link rel="alternate" hreflang="en" href="https://reformas360bcn.com/">
<link rel="alternate" hreflang="x-default" href="https://reformas360bcn.com/">
```

En cada uno de los 3 bloques `<script type="application/ld+json">`, añadir `"inLanguage": "es"` (Sprint 01 los dejó sin este campo). `i18n.js` lo actualiza a `"ca"` o `"en"` en runtime.

---

## 11. SNIPPET HOOKS EN `whatsapp.js`

Cambiar en `landing/js/whatsapp.js`:

```javascript
// ANTES
var DEFAULT_MESSAGE = 'Hola, me gustaría pedir información sobre reformas en Barcelona. ¿Podéis ayudarme?';

// DESPUÉS
var DEFAULT_MESSAGE = '';   // se setea en init() con AppI18n

function init() {
  var floats = document.querySelectorAll('.whatsapp-float');
  if (!floats.length) return;
  if (window.AppI18n) {
    DEFAULT_MESSAGE = window.AppI18n.t('floating.whatsappDefaultMessage');
  } else {
    DEFAULT_MESSAGE = 'Hola, me gustaría pedir información sobre reformas en Barcelona. ¿Podéis ayudarme?';
  }
  // resto del init() igual
}
```

---

## 12. SNIPPET HOOKS EN `form-handler.js`

En `landing/js/form-handler.js`, los strings a internacionalizar son 4. Cambios puntuales:

```javascript
// ANTES en validateField():
if (isRequired && !value) {
  setFieldError(field, 'Este campo es obligatorio');
  return false;
}
if (field.type === 'email' && value && !EMAIL_RE.test(value)) {
  setFieldError(field, 'Introduce un email válido');
  return false;
}
if (field.type === 'tel' && value && !TEL_RE.test(value)) {
  setFieldError(field, 'Introduce un teléfono válido (mín. 9 dígitos)');
  return false;
}

// DESPUÉS:
if (isRequired && !value) {
  setFieldError(field, window.AppI18n ? window.AppI18n.t('contacto.form.errors.required') : 'Este campo es obligatorio');
  return false;
}
if (field.type === 'email' && value && !EMAIL_RE.test(value)) {
  setFieldError(field, window.AppI18n ? window.AppI18n.t('contacto.form.errors.email') : 'Introduce un email válido');
  return false;
}
if (field.type === 'tel' && value && !TEL_RE.test(value)) {
  setFieldError(field, window.AppI18n ? window.AppI18n.t('contacto.form.errors.telefono') : 'Introduce un teléfono válido (mín. 9 dígitos)');
  return false;
}

// Y dentro del setTimeout de submit OK:
showSuccess(form, window.AppI18n ? window.AppI18n.t('contacto.form.success') : 'Te contactaremos en 24h.');
```

---

## 13. PHASE 5 · CLOSE

| # | Subtarea | Comando |
|---|---|---|
| T-13.1 | Volver al marcador: `git reset --hard <HASH_I18N>` si algo va mal | 1 comando |
| T-13.2 | Verificar que 0 strings hardcoded quedan en HTML/JS | `grep -rE "(Este campo|Introduce un email|Te contactaremos en 24h)" landing/` |
| T-13.3 | Commit (manual, R12) | `git add landing/i18n/ landing/js/i18n.js landing/index.html landing/js/*.js landing/css/styles.css DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n/` + commit con mensaje `feat(f5-i18n-001): i18n infra + es/ca/en translation` |
| T-13.4 | VERIFICATION_REPORT-F5-SPRINT-I18N-001.md | Tabla PASS/FAIL con los 25 AC del SPEC |

---

## 14. APPROVAL

| Rol | Estado |
|---|---|
| SPEC-F5-SPRINT-I18N-001 | ✅ Aprobado 2026-07-04 |
| **PLAN-F5-SPRINT-I18N-001** | ⏳ **Pendiente aprobación** (este doc, regenerado desde cero) |

> **Para aprobar:** responde **"APROBADO PLAN i18n"** y arranco con Phase 0 (Setup). Si quieres ajustar algo del SPEC, del PLAN o del naming antes, dímelo. Cero código se ha tocado.