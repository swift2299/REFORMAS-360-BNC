# SPEC Â· F5 SPRINT i18n (001) â€” Infraestructura multiidioma

> **Infraestructura i18n runtime + traducciÃ³n completa es/ca/en para toda la landing Reformas 360 BNC.**
>
> Estado: **DRAFT v1** Â· Pendiente de aprobaciÃ³n Â· Antes de pasar a PLAN.

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-I18N-001 |
| **VersiÃ³n** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-04 |
| **Autor** | IA Â· generado en sesiÃ³n con input de brainstorming |
| **Framework** | SDD v1.2 ([sdd-framework-v1-2](file:///c:/Users/manue/.trae/Skills/sdd-framework-v1-2/SKILL.md)) |
| **Skill stack** | `sdd-framework-v1-2` + `brainstorming` + `systematic-debugging` |
| **Sprint previo** | F5 Sprint 01 âœ… (estructura base cerrada) |
| **Sprint siguiente (tras este)** | Sprint 02 original = Header+Hero, que ahora vivirÃ¡ sobre esta capa i18n |
| **Decisiones de brainstorming** | Multiidioma **SÃ** desde ya Â· selector visible en header Â· **traducciÃ³n completa** es/ca/en Â· sprint propio dedicado entre Sprint 01 y Sprint 02 |

---

## 1. DISCOVER

### 1.1 Problem statement

Reformas 360 BNC es una empresa de Barcelona â€” opera en un mercado **naturalmente bilingÃ¼e (castellano + catalÃ¡n)** y aspira a captar turismo residencial/cliente internacional en inglÃ©s. Una landing sÃ³lo en castellano:

- **Limita el alcance comercial** del SEO local (Google prioriza resultados en el idioma del usuario).
- **Excluye al pÃºblico catalÃ¡n** como mercado primario (gran parte de la poblaciÃ³n barcelonesa consulta primero en `ca-ES`).
- **Complica el futuro internacional** (no hay infraestructura para aÃ±adir `en` cuando llegue un cliente de fuera).
- **Obliga a rehacer** toda la landing desde cero si se decide i18n mÃ¡s tarde (coste x3).

**Sprint 01 dejÃ³ la landing monolingÃ¼e** (todo el texto en `index.html`, mensajes de validaciÃ³n en `form-handler.js` hardcoded en castellano). Esa decisiÃ³n es **estructuralmente incompatible** con multiidioma â€” cada Sprint futuro que aÃ±ada copy arrastra la deuda.

**Hoy se aprueba** que la landing serÃ¡ **multiidioma desde el inicio**: 3 idiomas (es / ca / en), con **selector visible en header** y **traducciÃ³n completa** de toda la copia de la landing (no parcial, no sÃ³lo â€œhero + seccionesâ€).

### 1.2 Goals (objetivos medibles)

| # | Goal | MÃ©trica de Ã©xito |
|---|---|---|
| G1 | Selector visible en header que permita cambiar idioma manualmente | Usuario hace click en â€œes / ca / enâ€ â†’ toda la UI actualiza sin recarga (< 200ms) |
| G2 | Cobertura de traducciÃ³n 100% (no parcial) | Toda cadena de UI extraÃ­da al sistema de traducciones. 0 strings hardcoded en `index.html` ni en `.js` |
| G3 | Persistencia de elecciÃ³n del usuario | SelecciÃ³n sobrevive a refresh + cierre de pestaÃ±a (`localStorage`) |
| G4 | SEO multiidioma fuerte | 3 variantes `<link rel="alternate" hreflang="es/ca/en">` + 1 `<link rel="alternate" hreflang="x-default">`. Canonical adaptado al idioma activo |
| G5 | Accesibilidad WCAG AA en el selector | `aria-current`, `aria-label`, navegable por teclado, contraste WCAG AA. `lang` attribute del `<html>` cambia al idioma activo (WCAG SC 3.1.1) |
| G6 | Compatibilidad con Sprint 02+ | Sprint 02 (Header+Hero) puede usar ya `data-i18n` y no hardcodear copy. PatrÃ³n estable para todos los sprints futuros |
| G7 | Sin impacto significativo en Performance | Hydration i18n aÃ±ade < 8 KB JS gzip. First Contentful Paint no aumenta > 100ms vs Sprint 01 baseline |

### 1.3 Constraints (limitaciones duras)

| # | Constraint | Origen |
|---|---|---|
| C1 | **Mantener el stack sin build step** heredado de Sprint 01 â€” no Tailwind, no frameworks JS, no npm | F4 decision + AGENTS.md |
| C2 | **i18n runtime puro JS** (no Astro/i18next/next-intl/lingui) â€” implementamos el sistema a mano sobre vanilla JS + JSON de mensajes | DecisiÃ³n arquitectÃ³nica cerrada esta sesiÃ³n |
| C3 | **El sistema i18n debe ser retrocompatible** con lo que ya existe â€” Sprint 01 NO se rompe | R5 (no saltarse fases) + DoD sprint cerrado |
| C4 | **Cero nuevas dependencias npm** â€” solo Google Fonts (ya estaba) | F4 + AGENTS.md R10 |
| C5 | **`prefers-reduced-motion` respetado** en el selector de idioma (transiciÃ³n de apariciÃ³n del menÃº), si la hubiera | R7 |
| C6 | **Mobile-first y los 3 breakpoints** (390 / 768 / 1024) â€” el selector debe ser usable a todos los tamaÃ±os | F4 `breakpoints.md` + AGENTS.md R9 |
| C7 | **WCAG AA accesibilidad** â€” el selector no debe ser una trampa de foco, debe tener contraste suficiente y ser anunciable a screen readers | WCAG 2.1 AA + R14/R15 |
| C8 | **Las traducciones iniciales son MOCKS** (los clientes reales vendrÃ¡n en F7) â€” `mensajes-es.json` / `mensajes-ca.json` / `mensajes-en.json` con copia redactada por nosotros, marcada como MOCK | DecisiÃ³n brainstorming 2026-07-04 |

### 1.4 Dependencies (dependencias tÃ©cnicas)

| # | Dependencia | Estado | Notas |
|---|---|---|---|
| D1 | Sprint 01 cerrado (`landing/index.html` + JS + CSS) | âœ… Cerrado | Base sobre la que aÃ±adimos i18n |
| D2 | `landing/css/styles.css` con clases section-level | âœ… Existe | Algunas clases necesitarÃ¡n extensiÃ³n (`.site-header__lang`) |
| D3 | JSON de traducciones por idioma (`mensajes-es.json`, `mensajes-ca.json`, `mensajes-en.json`) | âŒ Crear en este sprint | Snake_case por convenciÃ³n |
| D4 | Atributo `lang` del `<html>` (cambia en runtime) | âš ï¸ Modificar Sprint 01 | Ãšnico cambio al `index.html` de Sprint 01 â€” todo el resto se mantiene |
| D5 | Selector visible en header (`<select>` o `<ul>` con 3 banderitas/abreviaturas) | âŒ Crear | DecisiÃ³n de UX: `ES / CA / EN` con texto o `<select>` accesible |
| D6 | Atributos `data-i18n="key.path"` en todos los strings traducibles | âŒ Refactor Sprint 01 | Marcador en cada `<h1>`, `<p>`, `<a>`, `<span>`, `aria-label`, `placeholder`, `alt`, mensaje de validaciÃ³n, mensaje de success, meta description |
| D7 | FunciÃ³n `t(key, locale?)` global + cambio de locale | âŒ Implementar en `js/i18n.js` nuevo (cuarto archivo JS) | API: `window.AppI18n.t('hero.title')` |
| D8 | `localStorage` para persistir elecciÃ³n | âœ… Nativo, no requiere dep | Key: `reformas360bcn.locale` âˆˆ {`es`,`ca`,`en`} |
| D9 | `<link rel="alternate" hreflang>` para SEO | âš ï¸ AÃ±adir a `<head>` | Se generan 3 entradas + x-default |
| D10 | Schema JSON-LD `inLanguage` para SEO local | âš ï¸ AÃ±adir a los 3 blocks | Mejora el SEO multiidioma |
| D11 | Cliente para validaciÃ³n: navegadores reales (Chrome, Firefox, Safari, Edge) | âš ï¸ Pendiente manual | Comportamiento de `lang` y `dir` debe ser idÃ©ntico |

### 1.5 Edge cases identificados

| Escenario | Comportamiento esperado |
|---|---|
| `localStorage` no disponible (modo incognito Safari) | Fallback a cookie de sesiÃ³n + Ãºltimo idioma conocido. Si ninguno, default `es` |
| Idioma del navegador es `es-MX` o `en-GB` | Matching por prefijo: `es-*` â†’ `es`; `en-*` â†’ `en`; resto â†’ `es` |
| Usuario cambia de idioma a mitad de scroll | Scroll NO se resetea; solo cambia el texto |
| TraducciÃ³n falta una key en `mensajes-ca.json` | Fallback al `mensajes-es.json` + `console.warn` con la key faltante |
| TraducciÃ³n HTML incluye `<strong>` u otra marca | El sistema soporta interpolaciÃ³n con tokens `{name}` y NO toca markup; cada traducciÃ³n aporta su propia versiÃ³n sanitizada |
| `data-i18n` apunta a una key que no existe | Renderiza la key literal (`hero.title`) en su lugar + console.error (visible en dev, invisible en prod si console errors estÃ¡n suprimidos) |
| Cambio de idioma con formulario a medio rellenar | El form retiene valores; solo cambia los textos de labels/placeholder/error |
| Cambio de idioma con `<details>` del FAQ abierto | El estado abierto/cerrado se preserva; cambian las preguntas y respuestas |
| Cambio de idioma rÃ¡pido (5 clicks en 1s) | Las traducciones se aplican en orden; race conditions posibles â†’ usar cancelable promise o un sistema de versionado de locale |

### 1.6 Definition of Done (DoD)

Una tarea se considera DONE solo si cumple TODAS:

| Check | Criterio |
|---|---|
| âœ… DoD-1 | SPEC aprobada por Manuel |
| âœ… DoD-2 | PLAN aprobado por Manuel |
| âœ… DoD-3 | 3 archivos `mensajes-{es,ca,en}.json` creados y validados (JSON sin errores, todas las claves cubiertas) |
| âœ… DoD-4 | `landing/js/i18n.js` creado + integrado en `index.html` (`<script src="/js/i18n.js" defer>` ANTES de los otros JS para que expongan `window.AppI18n`) |
| âœ… DoD-5 | Selector de idioma visible en header con 3 opciones (es / ca / en) accesible |
| âœ… DoD-6 | Cambio de idioma actualiza todos los strings traducibles sin recarga de pÃ¡gina |
| âœ… DoD-7 | Persistencia de elecciÃ³n en `localStorage` (verificado: refresh mantiene idioma) |
| âœ… DoD-8 | `<html lang>` cambia en runtime al idioma activo (verificado en DevTools) |
| âœ… DoD-9 | SEO: `<link rel="alternate" hreflang="es">`, `ca`, `en`, `x-default` presente en `<head>` |
| âœ… DoD-10 | axe DevTools: 0 issues serious/critical con el selector abierto y cerrado, en 3 viewports |
| âœ… DoD-11 | Lighthouse Performance â‰¥ 90 (no rompemos lo que Sprint 01 tenÃ­a) |
| âœ… DoD-12 | NavegaciÃ³n por teclado completa en el selector (Tab, Enter, ESC, flechas si `<select>`) |
| âœ… DoD-13 | VERIFICATION_REPORT.md generado con tabla PASS/FAIL para todos los AC de i18n |
| âœ… DoD-14 | Sprint 01 sigue funcionando con el nuevo sistema (test de no-regresiÃ³n: consola vacÃ­a, drawer ok, form ok, scroll-y ok) |
| âœ… DoD-15 | Comando commit preparado (manual del usuario, R12) sin auto-git |

---

## 2. SPEC

### 2.1 Purpose (propÃ³sito)

Implementar la **capa de internacionalizaciÃ³n (i18n)** de la landing Reformas 360 BNC como infraestructura **estable y retrocompatible** sobre la que los sprints futuros (Sprint 02 Header+Hero, Sprint 03 secciones, etc.) puedan aÃ±adir contenido multiidioma sin rehacer el sistema. Resultado: la misma landing renderizable en castellano, catalÃ¡n e inglÃ©s, con cambio en runtime, SEO multiidioma fuerte, y persistencia de elecciÃ³n.

### 2.2 Scope (alcance)

#### 2.2.1 IN SCOPE

| Archivo / artefacto | Tipo | AcciÃ³n |
|---|---|---|
| `landing/i18n/mensajes-es.json` | Datos | Crear (es, source of truth de los strings) |
| `landing/i18n/mensajes-ca.json` | Datos | Crear (cat, mock) |
| `landing/i18n/mensajes-en.json` | Datos | Crear (en, mock) |
| `landing/js/i18n.js` | Runtime | Crear (loader + `t(key)` + cambio locale) |
| `landing/index.html` | Markup | Modificar: `<html lang>` dinÃ¡mico, atributos `data-i18n` en strings, 4 `<link rel="alternate">`, `<script src="/js/i18n.js" defer>` (el primero) |
| `landing/404.html` | Markup | Modificar: mismos `data-i18n`, fallback a `es` |
| `landing/css/styles.css` | Estilos | Modificar: estilos del selector `.site-header__lang` |
| `landing/js/main.js` | Runtime | Modificar: hook de hidrataciÃ³n post-i18n + preservar estado del drawer |
| `landing/js/form-handler.js` | Runtime | Modificar: mensajes de validaciÃ³n/success/error via `AppI18n.t()` |
| `landing/js/whatsapp.js` | Runtime | Modificar: mensaje pre-rellenado via `AppI18n.t('whatsapp.defaultMessage')` |
| `landing/graphic/icons/` | Assets | AÃ±adir icono `globe.svg` (o similar) para selector idioma, si el estilo lo requiere |
| 3 bloques `<script type="application/ld+json">` en `<head>` | SEO | AÃ±adir `"inLanguage": "es"` (y variantes cuando se sirva) |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n/` | Docs | Crear carpeta con PLAN + RED_REPORT + GREEN_REPORT + REFACTOR_REPORT + VERIFICATION_REPORT |
| `DOCS/F3/client-data.json` | Datos | NO modificar (los textos traducibles van al archivo de mensajes, no al JSON de empresa) |

#### 2.2.2 OUT OF SCOPE (explÃ­citamente excluido)

| Elemento | RazÃ³n | SPEC futuro |
|---|---|---|
| TraducciÃ³n a otros idiomas (francÃ©s, alemÃ¡n, italiano) | DecisiÃ³n: solo es+ca+en por ahora | `SPEC-F5-I18N-ADD-001` (cuando se necesite) |
| Detector de idioma de IP (geo-IP redirect) | Out of scope; el selector es manual y la detecciÃ³n solo del browser | F7 si se decide |
| i18n de los textos del **PROCESO**, **SERVICIOS**, **PORTFOLIO**, **TESTIMONIOS** â€” esos llegan en Sprint 03 y usarÃ¡n el sistema pero no se traducen en este sprint | Sprint 03 los aÃ±ade marcados con `data-i18n` | Sprint 03 |
| Traducciones profesionales certificadas | Las MOCKS son redactadas por nosotros. Cuando llegue cliente real, se contratan a un traductor profesional | F7 |
| Cambio de URL por idioma (`/es/`, `/ca/`, `/en/`) | DecisiÃ³n: selector + misma URL. Si en F7 se decide otro, se reabre | F7 si aplica |
| PluralizaciÃ³n avanzada (CLDR MessageFormat) | No necesario para los textos actuales. Si aparece, se reabre | F7 si aplica |
| InternacionalizaciÃ³n de nÃºmeros/moneda | Solo aplica si la landing muestra precios; Sprint 01 los omitiÃ³ | Sprint 03 o despuÃ©s |

### 2.3 Inputs

#### 2.3.1 Data inputs (los mensajes a traducir)

Lista exhaustiva de **claves i18n** que el sistema debe soportar tras Sprint 01. Estructura jerÃ¡rquica con paths con notaciÃ³n `seccion.campo`:

```jsonc
// Estructura tipo de mensajes-{es,ca,en}.json
{
  "meta": {
    "siteTitle": "...",
    "siteSubtitle": "..."
  },
  "header": {
    "skipLink": "Saltar al contenido principal",
    "logoName": "Reformas 360 BNC",
    "logoAriaLabel": "Reformas 360 BNC â€” Inicio",
    "nav": {
      "segmentos": "Soluciones",
      "servicios": "Servicios",
      "portfolio": "Proyectos",
      "proceso": "Proceso",
      "faq": "FAQ",
      "contacto": "Contacto"
    },
    "ctaLabel": "Presupuesto gratis",
    "hamburgerOpen": "Abrir menÃº",
    "hamburgerClose": "Cerrar menÃº",
    "drawerLabel": "MenÃº de navegaciÃ³n",
    "drawerEmpty": "Sprint 02: drawer poblado",
    "langSelectorLabel": "Cambiar idioma",
    "langOptionEs": "Castellano",
    "langOptionCa": "CatalÃ ",
    "langOptionEn": "English"
  },
  "hero": {
    "title": "Hero",
    "empty": "Sprint 02: H1 + subclaim + 2 CTAs + imagen placeholder 16/9"
  },
  "segmentos": {
    "title": "Soluciones para cada tipo de cliente",
    "subtitle": "Sprint 03: 3 cards (Particulares / Comunidades destacado / Empresas)"
  },
  "servicios": {
    "title": "Nuestros servicios"
  },
  "stats": {
    "title": "Nuestra trayectoria",
    "anos_experiencia": "aÃ±os de experiencia",
    "reformas_completadas": "reformas completadas",
    "clientes_satisfechos": "clientes satisfechos",
    "profesionales": "profesionales"
  },
  "proceso": {
    "title": "CÃ³mo trabajamos"
  },
  "portfolio": {
    "title": "Proyectos realizados"
  },
  "testimonios": {
    "title": "Lo que dicen nuestros clientes"
  },
  "faq": {
    "title": "Preguntas frecuentes",
    "items": [
      { "question": "...", "answer": "..." },
      { "question": "...", "answer": "..." },
      // ... 8 items
    ]
  },
  "contacto": {
    "title": "Solicita tu presupuesto gratis",
    "subtitle": "Te contactamos en menos de 24h. Sin compromiso.",
    "form": {
      "help": "Los campos marcados con * son obligatorios.",
      "labels": {
        "nombre": "Nombre",
        "telefono": "TelÃ©fono",
        "email": "Email",
        "tipo": "Tipo de proyecto",
        "mensaje": "Mensaje"
      },
      "placeholders": {
        "mensaje": "CuÃ©ntanos brevemente sobre tu proyecto (opcional)"
      },
      "errors": {
        "required": "Este campo es obligatorio",
        "email": "Introduce un email vÃ¡lido",
        "telefono": "Introduce un telÃ©fono vÃ¡lido (mÃ­n. 9 dÃ­gitos)"
      },
      "success": "Te contactaremos en 24h.",
      "submitLabel": "Enviar solicitud",
      "privacidadLabel": "Acepto la {link}polÃ­tica de privacidad{closeLink} {asterisk}",
      "tipoOptions": [
        { "value": "", "label": "Selecciona..." },
        { "value": "integral", "label": "Reforma integral" },
        { "value": "cocina", "label": "Reforma de cocina" },
        { "value": "bano", "label": "Reforma de baÃ±o" },
        { "value": "comunidad", "label": "Reforma de comunidad" },
        { "value": "empresa", "label": "Reforma de local / oficina" },
        { "value": "otro", "label": "Otro" }
      ]
    }
  },
  "footer": {
    "copyright": "Â© 2026 Reformas 360 BNC. Todos los derechos reservados."
  },
  "floating": {
    "backToTop": "Volver arriba",
    "whatsappLabel": "Contactar por WhatsApp",
    "whatsappDefaultMessage": "Hola, me gustarÃ­a pedir informaciÃ³n sobre reformas en Barcelona. Â¿PodÃ©is ayudarme?"
  },
  "404": {
    "title": "404",
    "subtitle": "PÃ¡gina no encontrada. La URL que buscas no existe o ha sido movida.",
    "back": "Volver al inicio",
    "contact": "O contÃ¡ctanos"
  },
  "formSubmit": {
    "tracking": "form_submit (mock)"
  },
  "whatsappClick": {
    "tracking": "whatsapp_click"
  },
  "metaDescription": "Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantÃ­a escrita. Expertos en Comunidades. Presupuesto gratis.",
  "ogTitle": "Reformas Integrales en Barcelona | Reformas 360 BNC",
  "ogDescription": "Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantÃ­a escrita."
}
```

#### 2.3.2 Configuration inputs (heredados de Sprint 01)

- Selector `data-i18n` se aplica en **TODO string traducible**: texto visible, `aria-label`, `placeholder`, `alt`, `title`.
- Schema JSON-LD: aÃ±adir `"inLanguage": "es"` (default). Para SEO mÃ¡ximo, se podrÃ­an aÃ±adir 3 schemas distintos pero esto es out of scope (un Ãºnico schema con `inLanguage` es suficiente para Sprint i18n).
- `<link rel="alternate">` en `<head>`:
  ```html
  <link rel="alternate" hreflang="es" href="https://reformas360bnc.com/">
  <link rel="alternate" hreflang="ca" href="https://reformas360bnc.com/">
  <link rel="alternate" hreflang="en" href="https://reformas360bnc.com/">
  <link rel="alternate" hreflang="x-default" href="https://reformas360bnc.com/">
  ```

#### 2.3.3 External inputs

- No hay nuevas CDN (no i18next, no Google Translate).
- 3 archivos JSON locales son la dependencia Ãºnica.

### 2.4 Outputs

#### 2.4.1 AnatomÃ­a de `i18n.js` (cuarto archivo JS)

```javascript
// pseudocÃ³digo
(function () {
  'use strict';
  const SUPPORTED_LOCALES = ['es', 'ca', 'en'];
  const DEFAULT_LOCALE = 'es';
  let currentLocale = DEFAULT_LOCALE;
  let messages = {}; // cargadas dinÃ¡micamente segÃºn locale

  async function loadMessages(locale) { /* fetch JSON */ }
  function detectInitialLocale() { /* navigator.language + localStorage */ }
  function t(key, params) { /* lookup + interpolate {tokens} */ }
  function applyToDOM() { /* lee [data-i18n] y setea textContent / aria-label / etc */ }
  function setLocale(locale) {
    /* valida, guarda en localStorage, aplica <html lang>, recarga messages, repinta DOM */
  }

  // Public API
  window.AppI18n = { t, setLocale, getLocale: () => currentLocale, onLocaleChange: cb => ... };

  // Init
  document.addEventListener('DOMContentLoaded', async () => {
    await loadMessages(detectInitialLocale());
    applyToDOM();
  });
})();
```

#### 2.4.2 AnatomÃ­a del selector de idioma en `header`

```html
<div class="site-header__lang" data-component="lang-selector">
  <button class="lang-toggle"
          aria-haspopup="listbox"
          aria-expanded="false"
          aria-label="Cambiar idioma">
    <span class="lang-toggle__current">ES</span>
    <svg class="lang-toggle__caret" viewBox="0 0 24 24" aria-hidden="true">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  </button>
  <ul class="lang-menu" role="listbox" hidden>
    <li><button class="lang-option" role="option" data-locale="es" aria-selected="true">Castellano</button></li>
    <li><button class="lang-option" role="option" data-locale="ca">CatalÃ </button></li>
    <li><button class="lang-option" role="option" data-locale="en">English</button></li>
  </ul>
</div>
```

#### 2.4.3 Sistema en runtime

```
[Carga index.html]
    â†“
[<script src="/js/i18n.js" defer> es el PRIMERO de los 4 scripts]
    â†“
[DOMContentLoaded]
    â†“
[AppI18n.detectInitialLocale()]
    â”œâ”€â†’ localStorage reformas360bcn.locale? â†’ usar
    â”œâ”€â†’ sino navigator.language â†’ matching por prefijo
    â””â”€â†’ sino DEFAULT_LOCALE='es'
    â†“
[AppI18n.loadMessages(locale)] â†’ fetch /landing/i18n/mensajes-{locale}.json
    â†“
[AppI18n.applyToDOM()] â†’ actualiza todos los [data-i18n]
    â†“
[DespuÃ©s se carga main.js + form-handler.js + whatsapp.js con AppI18n ya disponible]
```

### 2.5 Behavior

#### 2.5.1 Selector de idioma

| Estado | Comportamiento |
|---|---|
| Inicial | `aria-expanded="false"`, `<ul>` hidden |
| Click en `.lang-toggle` | Toggle: abre/cierra menÃº. `aria-expanded` se actualiza |
| Click en `.lang-option` | Llama `AppI18n.setLocale(locale)`, cierra menÃº, foco vuelve al toggle |
| Tab | Cicla por `.lang-toggle` â†’ opciones â†’ fuera |
| ESC con menÃº abierto | Cierra menÃº, foco vuelve al toggle |
| Click fuera del menÃº | Cierra menÃº (sin cambiar foco) |
| Cambio de resize a â‰¥1024 | El menÃº se mantiene en su posiciÃ³n (al lado del CTA) |

#### 2.5.2 Cambio de idioma

| Trigger | AcciÃ³n |
|---|---|
| `AppI18n.setLocale('ca')` | 1. Valida `ca âˆˆ SUPPORTED_LOCALES`. 2. `localStorage.setItem('reformas360bcn.locale', 'ca')`. 3. `document.documentElement.lang = 'ca'`. 4. `await loadMessages('ca')`. 5. `applyToDOM()`. 6. Actualiza `aria-selected` en opciones. 7. Actualiza `<span class="lang-toggle__current">CA</span>` |
| Concurrencia | Si llega otro `setLocale` antes de terminar el anterior, cancelar el anterior |
| Error 404 al cargar JSON | Catch + log + fallback a `es` + console.error |

#### 2.5.3 Hooks de hidrataciÃ³n

```js
// main.js, despuÃ©s de definir init():
document.addEventListener('app:localechange', () => {
  // Re-aplica hidrataciÃ³n de drawer y smooth scroll si la nueva locale afecta aria-labels
});

// form-handler.js, dentro de setFieldError():
field.setAttribute('aria-invalid', 'true');
errorEl.textContent = window.AppI18n.t('contacto.form.errors.required');
```

#### 2.5.4 SEO

| Cambio | Comportamiento |
|---|---|
| `<html lang>` | Cambia dinÃ¡micamente al locale activo |
| `<link rel="canonical">` | Se queda fijo en `https://reformas360bnc.com/` (misma URL para todos los idiomas; SEO sin prefijos es vÃ¡lido y mÃ¡s simple) |
| `<link rel="alternate" hreflang>` | 4 links estÃ¡ticos en `<head>` apuntando a la misma URL con `hreflang` distinto. NO necesitan cambiar en runtime |
| Meta `description` | Cambia en runtime si tiene traducciÃ³n o se queda fija (decisiÃ³n Sprint) |
| Schema JSON-LD `inLanguage` | `"es"` por defecto; en runtime se cambia al locale activo |

### 2.6 Acceptance Criteria

Cada AC se marca como PASS/FAIL durante VERIFY. Total estimado: 25 AC.

#### 2.6.1 Infraestructura (10 AC)

| # | Criterio | CÃ³mo verificar |
|---|---|---|
| AC-i18n-01 | 3 archivos `mensajes-{es,ca,en}.json` existen en `landing/i18n/` | `Get-ChildItem landing\i18n` |
| AC-i18n-02 | Los 3 JSON parsean sin errores | `ConvertFrom-Json` en PowerShell |
| AC-i18n-03 | `landing/js/i18n.js` existe | `Test-Path` |
| AC-i18n-04 | `i18n.js` es el PRIMER `<script defer>` en `index.html` | grep orden |
| AC-i18n-05 | `AppI18n.t('header.logoName')` funciona (devuelve string) | DevTools console |
| AC-i18n-06 | `AppI18n.setLocale('ca')` cambia `<html lang="ca">` | DevTools Elements |
| AC-i18n-07 | Cambio de idioma NO recarga la pÃ¡gina | Network tab: 0 doc requests |
| AC-i18n-08 | Cambio de idioma actualiza todos los `data-i18n` | Visual: textos cambian |
| AC-i18n-09 | Persistencia en `localStorage` sobrevive a refresh | Refresh despuÃ©s de cambiar |
| AC-i18n-10 | Fallback a `es` si `navigator.language` no es `ca` ni `en` | DevTools simulate `navigator.language = 'fr-FR'` |

#### 2.6.2 UI del selector (5 AC)

| # | Criterio | CÃ³mo verificar |
|---|---|---|
| AC-i18n-11 | Selector visible en header en todos los viewports | Visual |
| AC-i18n-12 | 3 opciones en el menÃº (es / ca / en) | Visual |
| AC-i18n-13 | Click en opciÃ³n cambia idioma en < 200ms | DevTools Performance |
| AC-i18n-14 | Navegable por teclado (Tab + Enter + ESC) | Manual QA teclado |
| AC-i18n-15 | `aria-current="true"` en la opciÃ³n activa | DevTools Accessibility |

#### 2.6.3 SEO + accesibilidad (5 AC)

| # | Criterio | CÃ³mo verificar |
|---|---|---|
| AC-i18n-16 | 4 `<link rel="alternate" hreflang>` en `<head>` | View source |
| AC-i18n-17 | `<html lang>` cambia dinÃ¡micamente | DevTools Elements |
| AC-i18n-18 | axe DevTools: 0 issues en el selector | axe scan |
| AC-i18n-19 | Schema JSON-LD `inLanguage` presente | schema.org validator |
| AC-i18n-20 | Contraste WCAG AA del selector | DevTools Accessibility |

#### 2.6.4 Cobertura de traducciÃ³n (3 AC)

| # | Criterio | CÃ³mo verificar |
|---|---|---|
| AC-i18n-21 | 0 strings hardcoded en HTML/JS de Sprint 01 (excepto schema JSON-LD keys internas) | grep audit |
| AC-i18n-22 | Las 3 traducciones tienen la MISMA estructura de keys | json diff |
| AC-i18n-23 | Default locale es `es` (castellano) si localStorage vacÃ­o y navegador desconocido | set localStorage vacÃ­o + reload |

#### 2.6.5 No regresiÃ³n (2 AC)

| # | Criterio | CÃ³mo verificar |
|---|---|---|
| AC-i18n-24 | Sprint 01 sigue funcionando con el nuevo sistema: drawer, form, scroll, back-to-top, WhatsApp | Manual QA |
| AC-i18n-25 | Lighthouse Performance â‰¥ 90 (no rompemos el baseline de Sprint 01) | DevTools Lighthouse |

### 2.7 Validation strategy

Manual + DevTools, sin test runner JS. Detallado en PLAN.

### 2.8 Out of scope

Ver Â§2.2.2.

---

## 3. ARTIFACTS TRACEABILITY

| Artefacto | Path | Estado |
|---|---|---|
| **SPEC** (este doc) | `DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n/SPEC.md` | â³ Pendiente aprobaciÃ³n |
| AGENTS.md | `AGENTS.md` | âœ… v1.0 |
| **SPEC Sprint 01** | `DOCS/05_Proyecto/Implementacion_F5_Sprint_01/SPEC.md` | âœ… Aprobado |
| **CLASSES-REFERENCE** | `DOCS/05_Proyecto/Implementacion_F5_Sprint_01/CLASSES-REFERENCE.md` | âœ… Creado tras Sprint 01 |
| PLAN (prÃ³ximo) | `DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n/implementation-plan-...md` | â³ Por crear tras aprobaciÃ³n |
| VERIFICATION_REPORT (Ãºltimo) | `DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n/VERIFICATION_REPORT-...md` | â³ Por crear al final |

### IDs SDD

- `SPEC-F5-SPRINT-I18N-001` â³ Este doc
- `PLAN-F5-SPRINT-I18N-001` â³ PrÃ³ximo
- `TEST-F5-SPRINT-I18N-AC01..25` â³ En fase VERIFY
- `COMMIT-F5-SPRINT-I18N-001` â³ Al cierre

---

## 4. CONSIDERACIONES DE IMPLEMENTACIÃ“N

### 4.1 Skills que se invocarÃ¡n

| Fase | Skills activas | RazÃ³n |
|---|---|---|
| PLAN | `sdd-framework-v1-2`, `brainstorming` | Estructura plan + decisiones UX |
| RED | `sdd-framework-v1-2`, `verification-before-completion` | Setup baseline |
| GREEN | `verification-before-completion` | ImplementaciÃ³n |
| REFACTOR | `verification-before-completion`, `TRAE-code-review` | Code review |
| VERIFY | `verification-before-completion`, `TRAE-code-review` | QA |

### 4.2 Reglas del AGENTS.md aplicables

R1 (cero hex), R4 (no inventar datos â€” los mocks CA/EN estÃ¡n documentados), R5 (no saltarse fases), R6 (no emojis), R7 (reduced-motion), R8 (breakpoints), R9 (tabindex), R10 (no inline styles/scripts), R13 (sitemap), R14 (landmarks ARIA), R15 (skip-link).

### 4.3 Anti-patrones a evitar

- âŒ Mezclar i18n con lÃ³gica de negocio en el mismo JS (separation of concerns)
- âŒ Strings en espaÃ±ol hardcoded en `i18n.js` (todo debe venir de los JSON)
- âŒ Recarga completa de la pÃ¡gina al cambiar idioma (debe ser instantÃ¡neo)
- âŒ Marcar el switcher de idioma con bandera del paÃ­s (delicado geopolÃ­ticamente; usar cÃ³digos `es/ca/en`)
- âŒ Usar `Intl` (no estÃ¡ en PS5 legacy, complica fallback)

---

## 5. APPROVAL

| Rol | Nombre | Estado | Fecha |
|---|---|---|---|
| Autor | IA | Draft | 2026-07-04 |
| Revisor tÃ©cnico | Manuel (humano) | â³ Pendiente | â€” |
| Aprobador final | Manuel | â³ Pendiente | â€” |

> **Para aprobar:** responde **"APROBADO"** o indica quÃ© secciÃ³n ajustar (selector, alcance de traducciones, persistencia, etc.). Mientras tanto, el ciclo se mantiene en **SPEC** y NO se toca cÃ³digo de Sprint 01 ni se crea ningÃºn archivo JS nuevo.
>
> **Al aprobar**, el siguiente paso es crear `implementation-plan.md` con fases, tareas atÃ³micas, y rollback plan (al estilo del Panel Administrador).

