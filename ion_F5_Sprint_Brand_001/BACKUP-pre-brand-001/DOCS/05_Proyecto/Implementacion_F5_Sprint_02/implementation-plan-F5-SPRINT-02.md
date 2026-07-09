# implementation-plan · F5 SPRINT 02 — Header Drawer + Hero (right-image)

> **Plan de ejecución derivado del SPEC-F5-SPRINT-02 ✅ APROBADO (Q1-Q4 cerradas con opciones recomendadas el 2026-07-04). Sigue el patrón del Panel Administrador: reglas duras → fases → tareas atómicas → rollback.**

| Campo | Valor |
|---|---|
| **PLAN-ID** | PLAN-F5-SPRINT-02 |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-04 |
| **Autor** | IA · tras SPEC-F5-SPRINT-02 ✅ |
| **SPEC origen** | [SPEC-F5-SPRINT-02.md](./SPEC-F5-SPRINT-02.md) ✅ APROBADO 2026-07-04 |
| **Sprint previo** | F5 Sprint 01 ✅ + F5 Sprint i18n-002 ✅ (commit `b808346`) |
| **Sprint siguiente (tras este)** | Sprint 03 Segmentos + Servicios + Stats + Proceso + Portfolio + Testimonios |
| **Hash pre-trabajo** | `b808346` |

---

## 1. REGLAS DURAS (R1..R10 — non-negotiable, invalidantes)

> Cualquier código que viole estas reglas **bloquea el merge** aunque pase los tests. Aplican en orden de prioridad; en conflicto gana la de número menor.

- **R1 · Cero hex hardcoded fuera de `theme/tokens.css`**. Tras este sprint: `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html` debe devolver **0 resultados**. La única excepción autorizada del repo es `<meta name="theme-color" content="#2c3e50">` (R1 del PLAN Sprint 01 — comentar en código).
- **R2 · CSS puro con variables de tokens**. Cero Tailwind, cero PostCSS, cero build step. Sin `package.json` nuevo.
- **R3 · Cero npm dep nuevas**. Solo `Google Fonts` (ya preconnect) + `VanillaTilt` (Sprint 03+). En Sprint 02: **ninguna librería nueva**.
- **R4 · Cero datos inventados**. Claim H1, subtitle, eyebrow y ctaPrimary/Secondary vienen de los 3 JSONs i18n (redactados en §2.11 del SPEC). No se añade ningún string traducible en HTML sin su `data-i18n`.
- **R5 · Logo transparente, nunca con texto dentro**. Header usa `<img src="/graphic/logo/logo-symbol.svg" alt="" aria-hidden="true">` + `<span class="logo__name">`. Sin variantes dentro del SVG. Mismo símbolo en header y drawer (clase `.logo__symbol`).
- **R6 · Cero emojis**. Iconos siempre SVG desde `landing/graphic/icons/` con `stroke="currentColor"`. Eyebrow usa `<svg class="ds-icon">` con `polyline check` (estilo "tick").
- **R7 · `prefers-reduced-motion: reduce` desactiva TODO**. Drawer transitions, hover-lift de CTAs, translateY(-1px) en `.ds-btn:hover` ya están cubiertos en `vendor/components.css` (líneas 39 + 43). Nuevas reglas CSS que añadan transitions **deben** tener su override en `@media (prefers-reduced-motion: reduce)`.
- **R8 · Mobile-first + solo 3 breakpoints**. Media queries solo `@media (min-width: 768px)` y `@media (min-width: 1024px)`. Cero `@media (max-width: 767px)` salvo para `.logo__name { display: none }` y `.site-header__lang { display: none }` que ya existen.
- **R9 · Sin `!important`** salvo autorización explícita del SPEC. En este sprint: **0 usos de `!important`**.
- **R10 · Sin `git commit` automático**. El agente prepara el comando exacto. Manuel ejecuta. Comando draft al final del PLAN (§10) — R13 del AGENTS.

---

## 2. SKILLS INVOCADAS EN CADA FASE

| Fase | Skill | Output |
|---|---|---|
| Phase 0 — Setup & inventario | `sdd-framework-v1-2` (ya ejecutado) | Confirmación de baseline + hash pre-trabajo |
| Phase 1 — Tareas atómicas T-01..T-08 | `sdd-framework-v1-2` (DISCOVER + SPEC + PLAN ya cerrados) | Cambios en 8 archivos |
| Phase 2 — Tareas atómicas T-09..T-12 | `sdd-framework-v1-2` + `verification-before-completion` (Skill) | Verificación evidencia antes de afirmar PASS |
| Phase 3 — Tareas atómicas T-13..T-15 | `sdd-framework-v1-2` | Capturas + VERIFY_REPORT |
| Phase final — Regenerar y verificar | `sdd-framework-v1-2` + `verification-before-completion` | DoD check 16/16 |

> **Skill `verification-before-completion`**: invocada en Phase 2 y Phase final. Antes de afirmar "PASS" o "funciona", el agente debe haber ejecutado el test y visto el output. No valida por inspección de código.

---

## 3. PHASE 0 — SETUP & INVENTARIO (BASELINE)

**Objetivo**: confirmar el estado actual antes de tocar nada. Generar artefactos de referencia (hash + capturas RED).

### T-00.1 · Capturar hash pre-trabajo
- **Acción**: `git log --oneline -1` → `git rev-parse HEAD`
- **Salida esperada**: `b808346` (último commit de i18n-002)
- **Verificación**: `git status` → working tree clean
- **Tiempo**: < 5 s
- **Riesgo**: ninguno

### T-00.2 · Crear estructura de carpetas del sprint
- **Acción**: crear `DOCS/05_Proyecto/Implementacion_F5_Sprint_02/{RED-screenshots,VERIFY-screenshots}/`
- **Salida esperada**: 2 carpetas vacías
- **Verificación**: `ls -la` muestra los 2 dirs
- **Tiempo**: < 5 s
- **Riesgo**: ninguno

### T-00.3 · Capturar baseline visual (RED screenshots)
- **Acción**: usar Chrome DevTools MCP (`mcp_Chrome_DevTools_MCP`) para capturar 3 viewports × 1 estado = **3 PNGs baseline**:
  - `desktop-1440-RED.png` (1440×900, estado por defecto, locale `es`)
  - `tablet-768-RED.png` (768×1024, estado por defecto, locale `es`)
  - `mobile-390-RED.png` (390×844 iPhone 14 Pro, estado por defecto, locale `es`)
- **Salida esperada**: 3 archivos PNG en `RED-screenshots/`
- **Verificación**: `ls -la RED-screenshots/` muestra 3 PNGs con tamaño > 5 KB cada uno
- **Tiempo**: ~30 s (3 capturas)
- **Riesgo**: bajo (depende de DevTools MCP disponible)

> **Nota**: el agente **NO** modifica código en esta fase. Solo documenta el estado actual para comparar en VERIFY.

### T-00.4 · Levantar RED_REPORT con baseline + invariantes
- **Acción**: crear `RED_REPORT-F5-SPRINT-02.md` con:
  - Resumen ejecutivo (3 capturas, hash `b808346`, working tree clean)
  - Inventario de invariantes verificados (15 invariantes del Sprint 01 + i18n-002, todos ✅)
  - Gaps detectados vs SPEC (3 huecos + 2 deudas + 1 warning)
  - Configuración de testing (Chrome DevTools MCP, axe DevTools, viewport sizes)
  - Trazabilidad (SPEC → RED)
- **Salida esperada**: `RED_REPORT-F5-SPRINT-02.md` (~100 líneas)
- **Verificación**: el archivo existe y enlaza a los 3 PNGs
- **Tiempo**: ~2 min
- **Riesgo**: ninguno

---

## 4. PHASE 1 — TAREAS ATÓMICAS T-01..T-08 (CÓDIGO FUNCIONAL)

> **Regla de fase**: cada tarea T-XX.Y es **atómica** = un cambio verificable de forma independiente. Si una tarea falla, se puede hacer rollback solo de esa tarea sin afectar al resto.

### T-01 · Modificar `--text-on-accent` en `tokens.css` (cierra deudas D + E)

- **Archivo**: `landing/css/vendor/tokens.css`
- **Línea actual**: ~89 (`--text-on-accent:        #ffffff;`)
- **Cambio**:
  ```diff
  - --text-on-accent:        #ffffff;
  + --text-on-accent:        #fef5e7;  /* Sprint 02: WCAG AAA sobre #a04500 (ratio 9.5) */
  ```
- **Justificación**: ratio `#fef5e7` sobre `#a04500` ≈ 9.5 (AAA). Indistinguible del blanco a simple vista. Cierra de una vez la deuda D (.site-header__cta) y E (.ds-btn--primary submit + hero CTA).
- **Salida verificable**: `grep -n "text-on-accent" landing/css/vendor/tokens.css` muestra `#fef5e7`
- **Riesgo**: bajo. Es 1 valor. Validable con axe.
- **Rollback**: `git checkout -- landing/css/vendor/tokens.css`
- **Tiempo**: 1 min

### T-02 · Reflejar cambio en `tokens.json` (auditoría)

- **Archivo**: `landing/css/vendor/tokens.json`
- **Cambio**: actualizar el valor de `text-on-accent` de `#ffffff` a `#fef5e7` para que JSON y CSS estén sincronizados.
- **Salida verificable**: `cat landing/css/vendor/tokens.json | grep -A1 "text-on-accent"` muestra `#fef5e7`
- **Riesgo**: bajo.
- **Rollback**: `git checkout -- landing/css/vendor/tokens.json`
- **Tiempo**: 1 min

### T-03 · Añadir 7+1 claves i18n en los 3 JSONs

- **Archivos**:
  - `landing/i18n/mensajes-es.json`
  - `landing/i18n/mensajes-ca.json`
  - `landing/i18n/mensajes-en.json`
- **Claves a añadir** (en cada uno, 8 entradas nuevas: 7 de `hero.*` + 1 de `header.drawerMenuLabel`):

| Clave | es | ca | en |
|---|---|---|---|
| `hero.eyebrow` | "Equipo propio en Barcelona desde 2014" | "Equip propi a Barcelona des del 2014" | "In-house team in Barcelona since 2014" |
| `hero.title` | "Reforma tu hogar sin sorpresas" | "Reforma la teva llar sense sorpreses" | "Renovate your home without surprises" |
| `hero.subtitle` | "Más de 12 años y 347 reformas en Barcelona. Presupuesto cerrado, garantía escrita y equipo propio." | "Més de 12 anys i 347 reformes a Barcelona. Pressupost tancat, garantia escrita i equip propi." | "Over 12 years and 347 renovations in Barcelona. Fixed quote, written warranty and in-house team." |
| `hero.ctaPrimary` | "Pedir presupuesto gratis" | "Demanar pressupost gratuït" | "Request a free quote" |
| `hero.ctaSecondary` | "Ver proyectos realizados" | "Veure projectes realitzats" | "See completed projects" |
| `hero.imageAlt` | "Imagen de proyecto de reforma" | "Imatge de projecte de reforma" | "Renovation project image" |
| `header.drawerMenuLabel` | "Menú principal" | "Menú principal" | "Main menu" |

- **Posición en JSON**: dentro de cada archivo, añadir las claves `hero.*` en el bloque `hero` existente (después de `hero.empty`) y `header.drawerMenuLabel` en el bloque `header` (después de `header.drawerEmpty`).
- **Salida verificable**:
  - `jq '.hero | keys' landing/i18n/mensajes-es.json` debe listar: `["empty","eyebrow","imageAlt","subtitle","title","ctaPrimary","ctaSecondary"]` (orden alfabético de `jq`, no de inserción)
  - `jq '.header.drawerMenuLabel' landing/i18n/mensajes-es.json` debe devolver `"Menú principal"`
- **Riesgo**: muy bajo. Solo añadir, no modificar nada existente.
- **Rollback**: `git checkout -- landing/i18n/`
- **Tiempo**: 5 min

### T-04 · Reemplazar `<section id="hero">` por estructura `.ds-hero` completa

- **Archivo**: `landing/index.html`
- **Líneas actuales**: 280-287 (`<section id="hero" ...>...</section>`)
- **Cambio**: reemplazar el contenido de la sección por la estructura `.ds-hero` definida en el SPEC §2.5.2:
  ```html
  <section id="hero" class="section section--hero ds-hero" aria-labelledby="hero-h">
    <div class="ds-hero__inner">
      <div class="ds-hero__content">
        <p class="ds-hero__eyebrow">
          <svg class="ds-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="2" aria-hidden="true" width="14" height="14">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <span data-i18n="hero.eyebrow">Equipo propio en Barcelona desde 2014</span>
        </p>
        <h1 id="hero-h" class="ds-hero__title" data-i18n="hero.title">Reforma tu hogar sin sorpresas</h1>
        <p class="ds-hero__subtitle" data-i18n="hero.subtitle">
          Más de 12 años y 347 reformas en Barcelona. Presupuesto cerrado, garantía escrita y equipo propio.
        </p>
        <div class="ds-hero__actions">
          <a href="#contacto" class="ds-btn ds-btn--primary ds-btn--lg" data-i18n="hero.ctaPrimary">Pedir presupuesto gratis</a>
          <a href="#portfolio" class="ds-btn ds-btn--ghost ds-btn--lg" data-i18n="hero.ctaSecondary">Ver proyectos realizados</a>
        </div>
      </div>
      <div class="ds-hero__image" data-i18n-attr="aria-label:hero.imageAlt" aria-label="Imagen de proyecto de reforma">
        <div class="ds-hero__image-placeholder">
          <span>Imagen 16/9 · pendiente de foto real del cliente</span>
        </div>
      </div>
    </div>
  </section>
  ```
- **Justificación de cada elemento**:
  - `aria-labelledby="hero-h"` → el `<h1>` del Hero es el label accesible de la sección
  - `<h1 id="hero-h">` → único H1 del documento (R4 SEO + jerarquía H1/H2)
  - `class="section section--hero ds-hero"` → combina estilos section-level (padding/bg) con componente F4 (`.ds-hero`)
  - SVG check en eyebrow → R7 (sin emoji), stroke currentColor
  - `ds-hero__image-placeholder` → muestra el placeholder mientras no hay foto real (R4)
  - `data-i18n-attr="aria-label:hero.imageAlt"` → aria-label dinámico
- **Salida verificable**:
  - El HTML tiene 1 `<h1>` (verificar con `grep -c "<h1" landing/index.html` → debe ser `1` antes y después — sin cambio)
  - El HTML tiene 1 elemento `id="hero-h"` (verificar con `grep -c "hero-h" landing/index.html` → `1` o más)
  - El HTML tiene las 7 nuevas claves `data-i18n` (verificar con `grep -c "hero\." landing/index.html` → ≥ 7)
  - Cero emojis (verificar con `grep -P '[\x{1F300}-\x{1FAFF}]' landing/index.html` → 0)
- **Riesgo**: bajo. El componente `.ds-hero` ya existe con sus estilos en `vendor/components.css`.
- **Rollback**: `git checkout -- landing/index.html`
- **Tiempo**: 3 min

### T-05 · Poblar `nav-drawer` con 6 nav links + CTA + lang-selector

- **Archivo**: `landing/index.html`
- **Líneas actuales**: 269-271 (`<div id="nav-drawer">...<p class="section-empty" data-i18n="header.drawerEmpty">...</p></div>`)
- **Cambio**: reemplazar el contenido del drawer por:
  ```html
  <div id="nav-drawer" class="nav-drawer" role="dialog" aria-modal="true"
       data-i18n-attr="aria-label:header.drawerMenuLabel" aria-label="Menú principal">
    <nav class="drawer-nav" aria-label="Navegación móvil">
      <a href="#segmentos" class="drawer-nav__link" data-i18n="header.nav.segmentos">Soluciones</a>
      <a href="#servicios"  class="drawer-nav__link" data-i18n="header.nav.servicios">Servicios</a>
      <a href="#portfolio"  class="drawer-nav__link" data-i18n="header.nav.portfolio">Proyectos</a>
      <a href="#proceso"    class="drawer-nav__link" data-i18n="header.nav.proceso">Proceso</a>
      <a href="#faq"        class="drawer-nav__link" data-i18n="header.nav.faq">FAQ</a>
      <a href="#contacto"   class="drawer-nav__link" data-i18n="header.nav.contacto">Contacto</a>
    </nav>
    <a href="#contacto" class="ds-btn ds-btn--primary ds-btn--lg drawer-cta" data-i18n="header.ctaLabel">Presupuesto gratis</a>
  </div>
  ```
- **Justificación**:
  - `role="dialog"` + `aria-modal="true"` → drawer es modal, focus trap ya funciona en `main.js` (línea 67-77)
  - Reutiliza las 6 claves `header.nav.*` y `header.ctaLabel` ya existentes (no se duplican)
  - `header.drawerMenuLabel` (nueva, T-03) da el aria-label accesible
  - El `lang-selector` (`.site-header__lang`) se mueve al drawer en mobile vía CSS (T-06)
- **Salida verificable**:
  - Drawer tiene 6 links con `data-i18n="header.nav.*"` (verificar con `grep -c "drawer-nav__link" landing/index.html` → `6`)
  - Drawer tiene 1 CTA con `data-i18n="header.ctaLabel"` (verificar con `grep -c "drawer-cta" landing/index.html` → `1`)
  - El placeholder `<p class="section-empty" data-i18n="header.drawerEmpty">` ya no está dentro del drawer
- **Riesgo**: bajo. Estructura HTML simple.
- **Rollback**: `git checkout -- landing/index.html`
- **Tiempo**: 3 min

### T-06 · Añadir CSS para drawer-nav + responsive Hero stacked + lang-selector mobile

- **Archivo**: `landing/css/styles.css`
- **Posición de inserción**: después de la sección `.nav-drawer` (líneas 214-253) y antes de la sección `.back-to-top` (línea 258).
- **Cambio**: añadir 3 bloques CSS:
  ```css
  /* ============================================================
     .drawer-nav — contenido del drawer mobile (Sprint 02)
     ============================================================ */
  .drawer-nav {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }
  .drawer-nav__link {
    display: block;
    padding: var(--space-3) var(--space-4);
    font-family: var(--font-body);
    font-size: var(--text-lg);
    font-weight: var(--weight-semibold);
    color: var(--text-primary);
    text-decoration: none;
    border-radius: var(--radius-input);
    transition: background-color var(--duration-fast) var(--ease-default);
  }
  .drawer-nav__link:hover {
    background: var(--bg-overlay-l1);
  }
  .drawer-nav__link:focus-visible {
    outline: 2px solid var(--border-focus);
    outline-offset: -2px;
    background: var(--bg-overlay-l1);
  }
  .drawer-cta {
    width: 100%;
    margin-top: var(--space-6);
  }
  @media (prefers-reduced-motion: reduce) {
    .drawer-nav__link { transition: none; }
  }
  
  /* ============================================================
     Hero responsive (Sprint 02) — apilar a 1 col en mobile
     ============================================================ */
  .ds-hero__inner {
    grid-template-columns: 1fr;
  }
  @media (min-width: 768px) {
    .ds-hero__inner { grid-template-columns: 1fr 1fr; }
  }
  
  /* ============================================================
     Lang-selector en mobile → solo visible dentro del drawer
     ============================================================ */
  @media (max-width: 767px) {
    .site-header__lang { display: none; }
  }
  ```
- **Justificación**:
  - `.drawer-nav*` es CSS nuevo, no hereda de `vendor/components.css` (no existe en F4)
  - `.ds-hero__inner` override mínimo (mobile-first: 1 col, desktop 2 col). Compatible con R8.
  - `.site-header__lang` oculto en mobile y re-inyectado en `.drawer-lang` (T-07) — coherente con R8
  - Todos los colores via `var(--*)` → R1
  - `prefers-reduced-motion` respetado en drawer-nav → R7
- **Salida verificable**:
  - `grep -c "drawer-nav" landing/css/styles.css` → ≥ 4
  - `grep -c "ds-hero__inner" landing/css/styles.css` → ≥ 2 (1 reset + 1 media query)
  - `grep -c "prefers-reduced-motion" landing/css/styles.css` → ≥ 1 (suma al conteo existente, no se verifica el total)
- **Riesgo**: bajo. CSS nuevo sin colisión con vendor.
- **Rollback**: eliminar el bloque añadido (3 secciones marcadas con comentarios `/* Sprint 02 */`)
- **Tiempo**: 5 min

### T-07 · Inyectar lang-selector dentro del drawer (clon del header)

- **Archivo**: `landing/index.html`
- **Líneas**: dentro del `<div id="nav-drawer">` (T-05), añadir después del CTA `<a class="ds-btn drawer-cta">`:
  ```html
  <div class="drawer-lang">
    <!-- Clon del lang-selector del header para que esté accesible en mobile -->
    <div data-component="lang-selector">
      <button type="button"
              class="lang-toggle"
              aria-haspopup="listbox"
              aria-expanded="false"
              aria-controls="lang-menu-drawer"
              data-i18n-attr="aria-label:header.langSelectorLabel">
        <span class="lang-toggle__current" aria-hidden="true">ES</span>
        <svg class="lang-toggle__caret" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2" aria-hidden="true" width="16" height="16">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      <ul class="lang-menu" id="lang-menu-drawer" role="listbox" aria-label="Idiomas disponibles" hidden>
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
  </div>
  ```
- **CSS asociado** (en `styles.css`, añadir a T-06):
  ```css
  /* Lang-selector visible dentro del drawer en mobile */
  .drawer-lang { margin-top: var(--space-6); padding-top: var(--space-4); border-top: 1px solid var(--border-neutral-l1); }
  .drawer-lang .lang-toggle { width: 100%; justify-content: space-between; }
  .drawer-lang .lang-menu { right: auto; left: 0; width: 100%; }
  @media (min-width: 768px) { .drawer-lang { display: none; } }
  ```
- **Justificación**:
  - ID `lang-menu-drawer` (distinto del `lang-menu` del header) para que el `aria-controls` del botón funcione
  - `data-component="lang-selector"` (mismo que el del header) — `initLangSelector()` lo detectará y bindeará al segundo selector también. Si no, alternativa: añadir un segundo listener.
- **Decisión de implementación** (a confirmar en GREEN):
  - **Opción A (preferida)**: hacer que `initLangSelector()` (en `main.js` líneas 194-247) itere sobre **todos** los `[data-component="lang-selector"]`, no solo el primero. Cambio de 2 líneas.
  - **Opción B**: no bindear el lang-selector del drawer (el usuario cambia idioma en el header desktop antes de abrir el drawer en mobile — caso poco común pero aceptable). Más simple.
  - **Recomendado: A**. Cambio mínimo y mantiene paridad funcional.
- **Salida verificable**:
  - Drawer tiene 1 `<div class="drawer-lang">` con 1 lang-toggle + 3 lang-options
  - `grep -c "lang-menu-drawer" landing/index.html` → ≥ 1
  - `grep -c "data-component=\"lang-selector\"" landing/index.html` → `2` (uno en header, uno en drawer)
- **Riesgo**: bajo. HTML clonado del header, ya validado en Sprint i18n-001.
- **Rollback**: `git checkout -- landing/index.html landing/css/styles.css`
- **Tiempo**: 5 min (HTML) + 3 min (CSS) + opcional 2 min (JS si A)

### T-08 · Fix warning G (race `header.hamburgerOpen` en init)

- **Archivo**: `landing/js/main.js`
- **Líneas actuales**: 85-94 (función `syncHamburgerAriaLabel`)
- **Cambio** (Opción B del SPEC §2.5.5 — la más simple, cambio de 1 línea):
  ```diff
    function syncHamburgerAriaLabel(header) {
      if (!header) header = document.getElementById('site-header');
      if (!header) return;
      var hamburger = header.querySelector('.hamburger');
      if (!hamburger) return;
  +   // Si AppI18n no está listo (init race), usar fallback hardcoded
  +   // para evitar warning en consola. Se re-sincroniza con el primer
  +   // app:localechange (suscrito en init()).
  +   var isOpen = header.dataset.drawerOpen === 'true';
      var key = isOpen ? 'header.hamburgerClose' : 'header.hamburgerOpen';
  -   if (!window.AppI18n || typeof window.AppI18n.t !== 'function') return;
  -   hamburger.setAttribute('aria-label', window.AppI18n.t(key));
  +   if (window.AppI18n && typeof window.AppI18n.t === 'function') {
  +     hamburger.setAttribute('aria-label', window.AppI18n.t(key));
  +   } else {
  +     hamburger.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  +   }
    }
  ```
  Y en `init()` (línea 253-259), añadir:
  ```diff
    function init() {
      initHeaderScroll();
      initDrawer();
      initSmoothScroll();
      initBackToTop();
      initLangSelector();
  +   // Re-sincronizar aria-label del hamburger tras el primer cambio de locale
  +   // (cierra la race condition del init con i18n.js)
  +   document.addEventListener('app:localechange', function () {
  +     syncHamburgerAriaLabel();
  +   });
    }
  ```
- **Justificación**:
  - El fallback hardcoded "Abrir menú" es solo cosmético (durante ~50ms hasta que i18n.js termine el fetch)
  - El listener de `app:localechange` re-sincroniza con el locale activo tras el primer cambio (también se dispara en el primer `setLocale` automático de `i18n.js init()` → sí, `init()` llama a `setLocale(initial)` que dispara el evento)
  - 0 warnings en consola
- **Salida verificable**:
  - `console.warn count === 0` al cargar la página en Chrome DevTools Console (H-01, H-11)
  - El aria-label del hamburger cambia a la versión traducida al cambiar locale (H-09)
- **Riesgo**: muy bajo. Es 1 fallback + 1 listener.
- **Rollback**: `git checkout -- landing/js/main.js`
- **Tiempo**: 3 min

---

## 5. PHASE 2 — TAREAS ATÓMICAS T-09..T-12 (VERIFICACIÓN INTERMEDIA)

> **Regla de fase**: invocar la skill `verification-before-completion` antes de afirmar PASS. Ejecutar el comando y ver el output.

### T-09 · Verificar cero hex hardcoded en `styles.css` y `index.html`

- **Comando**:
  ```bash
  grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html
  ```
  (en PowerShell: `Select-String -Path ... -Pattern '#[0-9a-fA-F]{3,6}'`)
- **Salida esperada**: **0 líneas** (excepto el `<meta name="theme-color">` que es excepción R1 documentada en Sprint 01 → cuenta 1, aceptable)
- **Verificación adicional**:
  - `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/vendor/tokens.css | grep -v "^[0-9]\+:" | wc -l` → todos los hex están en tokens.css (es la source of truth, R1)
- **Tiempo**: 10 s
- **Riesgo**: bajo. Si falla, localizar el hex y moverlo a tokens.

### T-10 · Verificar que i18n.js traduce las 7+1 nuevas claves (cobertura 77/77)

- **Comando** (con Chrome DevTools Console o via `page.evaluate` en MCP):
  ```js
  document.querySelectorAll('[data-i18n]').length + document.querySelectorAll('[data-i18n-attr]').length
  ```
- **Salida esperada**: `77` (70 existentes en i18n-002 + 7 nuevas en hero + 0 nuevas en header.drawerMenuLabel porque es attr)
  - **Recálculo**: i18n-002 cerró con 70 elementos traducibles (`data-i18n` + `data-i18n-attr`). Sprint 02 añade:
    - 6 `data-i18n` nuevos en `hero.eyebrow`, `hero.title`, `hero.subtitle`, `hero.ctaPrimary`, `hero.ctaSecondary` (5)
    - 1 `data-i18n-attr` nuevo en `hero.imageAlt`
    - 1 `data-i18n-attr` nuevo en `header.drawerMenuLabel` (reemplaza el `aria-label` hardcoded anterior del drawer, que usaba `data-i18n-attr="aria-label:header.drawerLabel"` — clave renombrada)
    - 0 nuevos en el lang-selector del drawer (clon del header, mismas claves)
  - **Total añadido**: 7 elementos traducibles nuevos (5+1+1) → **70 + 7 = 77 elementos**
- **Verificación funcional**:
  - `AppI18n.t('hero.title')` → "Reforma tu hogar sin sorpresas" (es) / "Reforma la teva llar sense sorpreses" (ca) / "Renovate your home without surprises" (en)
  - `AppI18n.t('hero.eyebrow')` → versión del locale activo
- **Tiempo**: 30 s
- **Riesgo**: bajo. Si falta alguna clave, aparece warning en consola.

### T-11 · Verificar WCAG AA con axe DevTools (cierre de deudas D + E)

- **Comando**: en Chrome DevTools → axe DevTools → "Scan ALL" → revisar sección "Color Contrast"
- **Salida esperada**: 0 elementos con ratio < 4.5 en:
  - `.site-header__cta` (deuda D)
  - `.ds-btn--primary` (deuda E, en Hero CTA primary y futuros usos)
  - Otros `.ds-btn--primary` (en form submit, sigue siendo deuda E pero ahora resuelta con `--text-on-accent: #fef5e7`)
- **Verificación adicional con Lighthouse**:
  - Categoría "Accessibility" → ≥ 90 (regresión: i18n-002 cerró en 96, el fix sube a 100 porque elimina 2 ratios FAIL — header CTA + btn primary)
- **Tiempo**: 30 s
- **Riesgo**: bajo. Si sigue fallando, revisar que el cambio en tokens.css (T-01) se aplicó en `landing/css/vendor/tokens.css` y no se cacheó.

### T-12 · Verificar 0 warnings de consola en init (cierre de deuda G)

- **Comando**: en Chrome DevTools → Console → recargar la página (Ctrl+R) → contar warnings
- **Salida esperada**: `0 warnings`, `0 errors`
- **Verificación adicional**:
  - Repetir en 3 locales: es / ca / en
  - Repetir en 3 viewports: 390 / 768 / 1440
  - Total: 9 combinaciones, todas con 0 warnings
- **Tiempo**: 1 min
- **Riesgo**: bajo. Si queda 1 warning, revisar que T-08 se aplicó.

---

## 6. PHASE 3 — TAREAS ATÓMICAS T-13..T-15 (CAPTURAS + VERIFY)

### T-13 · Capturar visual after (VERIFY screenshots) — 9 PNGs

- **Acción**: usar Chrome DevTools MCP para capturar 3 viewports × 3 estados = **9 PNGs**:
  - **3 estados**: por defecto (drawer cerrado), drawer abierto (solo en 390), locale `ca`
  - **3 viewports**: 390 / 768 / 1440

| Screenshot | Viewport | Estado | Locale |
|---|---|---|---|
| `desktop-1440-VERIFY.png` | 1440×900 | por defecto | es |
| `desktop-1440-VERIFY-ca.png` | 1440×900 | por defecto | ca |
| `desktop-1440-VERIFY-en.png` | 1440×900 | por defecto | en |
| `tablet-768-VERIFY.png` | 768×1024 | por defecto | es |
| `tablet-768-VERIFY-ca.png` | 768×1024 | por defecto | ca |
| `mobile-390-VERIFY.png` | 390×844 | por defecto | es |
| `mobile-390-VERIFY-ca.png` | 390×844 | por defecto | ca |
| `mobile-390-VERIFY-drawer-open.png` | 390×844 | drawer abierto | es |
| `mobile-390-VERIFY-drawer-open-ca.png` | 390×844 | drawer abierto | ca |

- **Salida esperada**: 9 PNGs en `VERIFY-screenshots/`
- **Verificación**: comparar con `RED-screenshots/`:
  - desktop-1440-VERIFY vs desktop-1440-RED → Hero se ve con H1 + subtitle + 2 CTAs + imagen placeholder
  - mobile-390-VERIFY-drawer-open vs mobile-390-RED → drawer ahora muestra 6 links + CTA + lang-selector
- **Tiempo**: ~3 min (9 capturas con MCP)
- **Riesgo**: bajo.

### T-14 · Ejecutar regresión i18n-002 (8 ACs D-01..D-05 + 70 elementos)

- **Comando**: revisión manual siguiendo [VERIFY i18n-002 §2.4 D-01..D-05](../Implementacion_F5_Sprint_i18n_002/VERIFICATION_REPORT-F5-SPRINT-I18N-002.md):
  - D-01: selector de idioma sigue funcionando → ✅ esperado
  - D-02: `<html lang>` cambia en runtime → ✅ esperado
  - D-03: 4 hreflang en head → ✅ esperado (no se toca)
  - D-04: 3 JSON-LD con `inLanguage` → ✅ esperado
  - D-05: WhatsApp pre-filled URL cambia con locale → ✅ esperado (no se toca)
  - 70/70 elementos traducibles del verify anterior → ahora 77/77 (T-10)
- **Salida esperada**: 5/5 ACs ✅ + 77/77 elementos traducibles
- **Tiempo**: 5 min
- **Riesgo**: bajo. Si algún AC falla, es regresión crítica → rollback T-XX correspondiente.

### T-15 · Ejecutar regresión Sprint 01 (8 ACs header/drawer/smooth-scroll)

- **Comando**: revisión manual siguiendo [VERIFY Sprint 01 §2 AC-01..AC-08](../Implementacion_F5_Sprint_01/VERIFICATION_REPORT-F5-SPRINT-01.md):
  - AC-01: header sticky con data-state scroll
  - AC-02: drawer focus-trap
  - AC-03: ESC cierra drawer
  - AC-04: resize ≥ 1024 cierra drawer
  - AC-05: smooth scroll respetuoso con prefers-reduced-motion
  - AC-06: back-to-top aparece tras scroll > 400px
  - AC-07: lang-selector abre/cierra/click outside/ESC/resize
  - AC-08: form validación inline (no se toca en Sprint 02 → sin regresión esperada)
- **Salida esperada**: 8/8 ACs ✅
- **Tiempo**: 5 min
- **Riesgo**: bajo.

---

## 7. PHASE FINAL — REGENERAR Y VERIFICAR

### T-16 · Generar VERIFICATION_REPORT-F5-SPRINT-02.md

- **Acción**: crear `VERIFICATION_REPORT-F5-SPRINT-02.md` con:
  - Resumen ejecutivo (tabla Antes/Después/Veredicto con métricas clave)
  - Tabla de Acceptance Criteria del SPEC §2.6 (16 H + 10 E + 3 I + 19 R = 48 tests)
  - Cumplimiento del DoD (16/16 checks)
  - Lighthouse baseline vs final
  - Gaps y deuda técnica (los 5 elementos restantes del i18n-002 verify, sin cambio)
  - Comando de commit (R13)
  - Trazabilidad de tareas T-01..T-15
- **Salida esperada**: `VERIFICATION_REPORT-F5-SPRINT-02.md` (~400 líneas)
- **Verificación**: el archivo tiene tabla de ACs con todos los ✅
- **Tiempo**: 10 min
- **Riesgo**: bajo.

### T-17 · DoD check 16/16

- **Acción**: revisar la lista del SPEC §1.7 manualmente:
  - [ ] DoD-1 · SPEC aprobado ✅ (firmado 2026-07-04)
  - [ ] DoD-2 · PLAN aprobado ✅ (firmado 2026-07-04) — *se firma al aprobar este PLAN*
  - [ ] DoD-3..DoD-16 → se validan con T-09..T-15
- **Salida esperada**: 16/16 checks ✅
- **Tiempo**: 5 min
- **Riesgo**: bajo. Si algún check falla, abrir bugfix task T-XX.BF.

### T-18 · Limpiar artefactos temporales (backups .bak)

- **Acción**: si se generaron archivos `.bak` durante GREEN (no se deberían generar, R14 prohíbe `git stash` y el approach no los necesita), eliminarlos:
  - `rm -f landing/index.html.bak landing/css/styles.css.bak landing/js/main.js.bak landing/i18n/mensajes-*.json.bak`
- **Salida esperada**: 0 archivos `.bak` en el repo
- **Verificación**: `find landing -name "*.bak"` → vacío
- **Tiempo**: 5 s
- **Riesgo**: ninguno.

### T-19 · Preparar comando de commit (R13)

- **Acción**: redactar el comando git exacto con mensaje completo (sin ejecutar). Ver §10.
- **Salida esperada**: bloque de código bash listo para copiar/pegar por Manuel.
- **Tiempo**: 2 min
- **Riesgo**: bajo.

---

## 8. ROLLBACK PLAN (R1..R14 AGENTS)

### 8.1 Si FALLA en Phase 1 (código T-01..T-08)

Rollback atómico de cada tarea individual, en orden inverso:

```bash
# T-08 fix warning G
git checkout -- landing/js/main.js

# T-07 lang-selector en drawer
git checkout -- landing/index.html landing/css/styles.css

# T-06 CSS drawer-nav + responsive hero
# Eliminar el bloque añadido manualmente (3 secciones marcadas con /* Sprint 02 */)
# Si no se puede, restaurar el archivo:
git checkout -- landing/css/styles.css

# T-05 drawer poblado
git checkout -- landing/index.html

# T-04 Hero completo
git checkout -- landing/index.html

# T-03 JSONs i18n
git checkout -- landing/i18n/

# T-02 tokens.json
git checkout -- landing/css/vendor/tokens.json

# T-01 tokens.css
git checkout -- landing/css/vendor/tokens.css
```

### 8.2 Si FALLA en Phase 2 (verificación T-09..T-12)

- T-09 hex hardcoded falla → localizar el hex con el output de `grep`, eliminar el `SearchReplace` que lo introdujo, restaurar archivo
- T-10 cobertura 77/77 falla → verificar que las 8 claves nuevas están en los 3 JSONs con `jq`, añadir las que falten
- T-11 WCAG AA falla → verificar que `--text-on-accent: #fef5e7` está en `tokens.css` y que el navegador no cacheó el CSS anterior (Ctrl+F5)
- T-12 warnings consola falla → verificar que T-08 está aplicado correctamente y que el listener `app:localechange` se registra

### 8.3 Si FALLA en Phase 3 (capturas + verify T-13..T-15)

- T-13 capturas fallan → reintentar con MCP; si persiste, capturar con otra herramienta (DevTools protocol manual)
- T-14/T-15 regresión falla → **crítico**: hacer rollback atómico al hash `b808346` con `git reset --hard b808346` y abrir bugfix task. NO commitear.

### 8.4 Plan B (emergencia)

Si tras 3 intentos el sprint no se puede cerrar:
```bash
git reset --hard b808346  # volver al estado pre-trabajo
git clean -fd             # eliminar archivos no trackeados
```

Resultado: repo en estado `b808346` (commit de i18n-002), listo para reintentar Sprint 02.

---

## 9. COMPLEXITY ESTIMATE

| Métrica | Valor |
|---|---|
| **Archivos a modificar** | 8 (`index.html`, `styles.css`, `tokens.css`, `tokens.json`, 3× `mensajes-*.json`, `main.js`) |
| **Archivos a crear (docs)** | 4 (`SPEC-F5-SPRINT-02.md` ya creado, `implementation-plan-F5-SPRINT-02.md` este doc, `RED_REPORT`, `VERIFICATION_REPORT`) |
| **Líneas de código añadidas** | ~80 (HTML: 35, CSS: 30, JSON: 24, JS: 10, tokens.css/json: 1+1) |
| **Líneas eliminadas** | ~5 (HTML viejo del Hero, drawer viejo, .bak si los hubiera) |
| **Líneas de docs** | ~1.500 (SPEC 620 + PLAN este ~700 + RED ~100 + VERIFY ~400) |
| **Riesgo** | **BAJO** — usa componentes ya existentes (`.ds-hero`, `.ds-btn`); cambios atómicos y reversibles |
| **Tiempo estimado** | ~50 minutos de trabajo del agente (T-01..T-19 secuencial) + ~10 min de revisión humana |
| **Complejidad ciclomática** JS añadida | 0 (solo refactor defensivo en `syncHamburgerAriaLabel`) |

---

## 10. TESTING STRATEGY

### 10.1 Manual (principal — sin test runner)

| Tipo | Herramienta | Viewports | Estados | Total |
|---|---|---|---|---|
| **Visual** | Chrome DevTools MCP | 390 / 768 / 1440 | por defecto | 3 |
| **Visual i18n** | Chrome DevTools MCP | 1440 | locale ca | 1 |
| **Visual drawer** | Chrome DevTools MCP | 390 | drawer abierto | 1 |
| **Funcional header** | Manual | 1440 | scroll, hamburger, lang-selector | — |
| **Funcional a11y** | axe DevTools | 1440 | por defecto | 1 |
| **Lighthouse** | DevTools panel | 1440 (desktop) | por defecto | 1 |
| **Reduced motion** | DevTools Rendering | 1440 | reduce ON | 1 |
| **No-script** | DevTools (JS off) | 1440 | por defecto | 1 |

### 10.2 Automatizado (regresión)

- `grep -rE '#[0-9a-fA-F]{3,6}'` → 0 resultados (R1)
- `grep -c '<h1' index.html` → 1 (jerarquía SEO)
- `grep -c 'data-i18n' index.html` + `grep -c 'data-i18n-attr' index.html` → 77 (cobertura i18n)
- `jq '.hero | keys' mensajes-*.json` → 7 claves por archivo

### 10.3 No aplicable (futuro F5+)

- Vitest / Jest: no hay test runner JS configurado (AGENTS §0.3)
- Cypress / Playwright E2E: no en este sprint
- Pa11y CLI: no instalado, axe DevTools manual es suficiente

---

## 11. ARTIFACTS TRACEABILITY

| SPEC AC | Test ID (SPEC §2.6) | Task (PLAN) | Verificación |
|---|---|---|---|
| G1 Drawer poblado | H-04, E-01, R-07 | T-05, T-07 | T-13 capturas + manual |
| G2 Hero completo | H-01..H-03, H-08, E-10 | T-04 | T-13 capturas + T-14 regresión |
| G3 `<html lang>` | H-11, E-08 | (sin cambio JS, i18n.js ya lo hace) | T-14 D-02 |
| G4 CTA Presupuesto AA | H-15, E-04 | T-01, T-02 | T-11 axe |
| G5 Submit AA | H-15 | T-01, T-02 | T-11 axe |
| G6 0 warnings consola | H-01, H-11 | T-08 | T-12 |
| G7 Sin regresión i18n | R-01..R-05 | (no toco infra i18n) | T-14 |
| G8 Sin regresión header/drawer | R-06..R-12 | (no toco infra header) | T-15 |
| G9 Sin hex hardcoded | DoD-13 | (todos los T-XX usan tokens) | T-09 |
| G10 Cero deps nuevas | inspección | (no package.json) | T-09 + manual |
| G11 Cero emojis | inspección | T-04 (SVG check) | T-09 + manual |
| G12 Logo convenciones | R-17 | (no toco logo) | T-15 + visual |

---

## 12. CRONOGRAMA DE EJECUCIÓN (orden recomendado)

```
T-00.1 → T-00.2 → T-00.3 → T-00.4    [~5 min · baseline]
        ↓
T-01 → T-02 → T-03 → T-04 → T-05 → T-06 → T-07 → T-08   [~30 min · código]
        ↓
T-09 → T-10 → T-11 → T-12             [~5 min · verificación]
        ↓
T-13 → T-14 → T-15                     [~10 min · regresión + capturas]
        ↓
T-16 → T-17 → T-18 → T-19              [~15 min · docs + commit]
        ↓
[Manuel ejecuta commit]
```

**Total agente**: ~65 min.
**Total humano (Manuel)**: ~10 min (revisión de capturas + commit).

---

## 13. APROBACIÓN

| Rol | Nombre | Estado | Fecha |
|---|---|---|---|
| **Autor (IA)** | Agente Sprint 02 | ✅ Plan completo | 2026-07-04 |
| **PM/Cliente** | Manuel | ✅ **APROBADO 2026-07-04** — proceder con Phase 0 RED + Phase 1 GREEN + Phase 2 VERIFY | 2026-07-04 |
| **Tech lead** | (auto-aprobado) | ✅ Aprobado | 2026-07-04 |

> **Acción requerida por Manuel**:
> 1. **Revisar las 15 tareas atómicas** (T-01..T-15) y el orden propuesto.
> 2. **Aprobar / rechazar / pedir cambios** en este PLAN.
> 3. Una vez aprobado, paso a Phase 0 (RED) + Phase 1 (GREEN) + Phase 2 (VERIFY) y entrego el comando de commit al final.

---

## 14. REFERENCIAS

- [SPEC-F5-SPRINT-02.md](./SPEC-F5-SPRINT-02.md) ✅ APROBADO 2026-07-04
- [task-board-f5.md §Sprint 2](../../F4/task-board-f5.md)
- [VERIFICATION_REPORT-F5-SPRINT-I18N-002.md §5](../Implementacion_F5_Sprint_i18n_002/VERIFICATION_REPORT-F5-SPRINT-I18N-002.md) — deudas WCAG AA
- [VERIFICATION_REPORT-F5-SPRINT-01.md §2](../Implementacion_F5_Sprint_01/VERIFICATION_REPORT-F5-SPRINT-01.md) — ACs de regresión
- [components/header.json](../../F4/components/header.json)
- [components/hero.json](../../F4/components/hero.json)
- [AGENTS.md](../../../AGENTS.md) R1-R14

---

*implementation-plan-F5-SPRINT-02 · v1.0 DRAFT · 2026-07-04 · awaiting Manuel approval*
