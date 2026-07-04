# IMPLEMENTATION PLAN · F5 SPRINT 01 (PARTE A: Fases 0-3)

> **Plan segmentado por fases / tareas / subtareas atómicas + snippets copy-paste + invariantes explícitos.**
>
> **Este documento es la PARTE A** (cabecera, reglas, glosario, fases 0-3).
> La **PARTE B** (fases 4-7 + cierre) está en [implementation-plan-F5-SPRINT-01-PART-B.md](./implementation-plan-F5-SPRINT-01-PART-B.md).
>
> Estado: **DRAFT v2** · Pendiente de aprobación.
> Spec asociado: [SPEC-F5-SPRINT-01](./SPEC-F5-SPRINT-01.md) (APROBADO por Manuel el 2026-07-04).

| Campo | Valor |
|---|---|
| **PLAN-ID** | PLAN-F5-SPRINT-01 |
| **Spec** | [SPEC-F5-SPRINT-01](./SPEC-F5-SPRINT-01.md) |
| **Versión** | 2.0 (DRAFT v2 — con snippets + invariantes + glosario) |
| **Autor** | IA · generado en sesión |
| **Fecha** | 2026-07-04 |
| **Fase anterior** | F4 Design System ✅ APROBADO 2026-07-01 |
| **Fase siguiente** | Sprint 02 — Header + Hero (futuro SPEC) |
| **Output** | `/landing/` skeleton navegable + `client-data.json` enriquecido + `VERIFICATION_REPORT.md` |

---

## 0. SKILLS INVOCADAS EN CADA FASE

| Fase | Skills activas | Razón |
|---|---|---|
| **PLAN** (este doc) | `sdd-framework-v1-2`, `verification-before-completion` | Estructura plan + asegurar que cada claim tiene evidencia futura |
| **RED** | `sdd-framework-v1-2`, `verification-before-completion`, `systematic-debugging` | Capturas baseline + checklist RED + debugging si algo no cuadra |
| **GREEN** | `verification-before-completion` | Implementación siguiendo el SPEC exacto |
| **REFACTOR** | `verification-before-completion`, `TRAE-code-review` | Limpieza sin romper, code review |
| **VERIFY** | `verification-before-completion`, `TRAE-code-review` | QA + reporte final con tabla PASS/FAIL |

> **Regla:** cualquier claim de "listo" debe pasar por `verification-before-completion`.

---

## 1. ⚠️ REGLAS DURAS (NON-NEGOTIABLE) — Sprint 01

**15 reglas numeradas, sin ambigüedad, con la fuente de la que derivan.**

### R1. **PROHIBIDO hardcodear hex fuera de `landing/css/vendor/tokens.css` / `scaffold.css`**

Origen: SPEC §2.6 AC-22 + AGENTS.md R1.

- **Hacer:** usar siempre `var(--bg-brand)`, `var(--text-primary)`, etc.
- **NO hacer:** `#2c3e50`, `rgb(...)`, `hsl(...)` en `styles.css`, `index.html`, archivos JS.
- **Única excepción documentada:** `<meta name="theme-color" content="#2c3e50">` en `<head>`. El navegador NO acepta `var(--*)` en meta tags. El valor debe coincidir con `--color-primary`. Documentar como deuda F7.

**Verificación obligatoria:**
```bash
grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html landing/js/
# Esperado: 0 resultados (1 match permitido: <meta theme-color>)
```

### R2. **PROHIBIDO introducir clases tipo Tailwind / Bootstrap / Bulma**

- **Hacer:** `.ds-btn .ds-btn--primary`, `.ds-section`, `.section--alt`
- **NO hacer:** `class="btn btn-primary"`, `class="px-4 bg-blue-500"`, `is-primary`

### R3. **PROHIBIDO inventar datos**

Origen: SPEC §1.5 + §2.3.1 + AGENTS.md R4.

- **Hacer:** leer siempre `client-data.json`. Los mocks están exactamente listados en SPEC §2.3.1 (15 paths).
- **NO hacer:** hardcodear teléfono, dirección, nombre en HTML. Nunca escribir `"María G."` directamente en HTML — va en el JSON.
- **NO hacer:** usar `"undefined"` ni `null` literal en HTML — siempre `<!-- PENDIENTE -->` si JSON tiene `null`.

### R4. **PROHIBIDO meter el nombre "Reformas 360 BNC" dentro del SVG del logo**

- **Hacer:**
  ```html
  <a href="/" class="logo">
    <img src="/graphic/logo/logo-symbol.svg" alt="" class="logo__symbol" aria-hidden="true">
    <span class="logo__name">Reformas 360 BNC</span>
  </a>
  ```
- **NO hacer:** `<img src="/graphic/logo/logo-with-text.svg">` (el texto siempre en `<span>` HTML)

### R5. **PROHIBIDO saltarse las fases del SDD**

Origen: skill `sdd-framework-v1-2` regla 1.

Orden obligatorio: **DISCOVER ✅ → SPEC ✅ → PLAN ⏳ (este doc) → RED → GREEN → REFACTOR → VERIFY → DONE**.

### R6. **PROHIBIDO usar emoji en el código fuente**

- **Hacer:** SVG desde `landing/graphic/icons/`. 10 iconos: arrow-right, check, chevron-down, chevron-right, close, location, mail, menu, phone, whatsapp.
- **NO hacer:** 📞 🏠 ✉️ en HTML/JS/CSS. Ni en `meta description` ni en alt texts.

### R7. **PROHIBIDO saltarse `prefers-reduced-motion`**

Origen: SPEC §2.5 + §2.7 + AGENTS.md R8.

**Patrón obligatorio (copiar literal en cada bloque con animación):**

```css
.ds-element {
  transition: transform var(--duration-base) var(--ease-default);
}
@media (prefers-reduced-motion: reduce) {
  .ds-element {
    transition: none;
    transform: none;
    animation: none;
  }
}
```

### R8. **PROHIBIDO usar breakpoints fuera de los 3 definidos**

Origen: F4 spec/breakpoints.md + AGENTS.md R9.

**Patrón obligatorio (copiar literal):**

```css
/* Mobile-first: sin media query = aplica a todos los tamaños */
.ds-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}
@media (min-width: 768px) { .ds-grid { grid-template-columns: repeat(2, 1fr); gap: var(--space-6); } }
@media (min-width: 1024px) { .ds-grid { grid-template-columns: repeat(3, 1fr); } }
```

**NO hacer:** `@media (min-width: 900px|1200px|1366px)`, `@media (max-width: 768px)` (mobile-first mal entendido).

### R9. **PROHIBIDO usar `tabindex` > 0**

Origen: WCAG 2.4.3.

- **Hacer:** dejar el orden natural del DOM. `tabindex="-1"` solo para programmatic focus temporal (drawer, errores).
- **NO hacer:** `tabindex="1"`, `tabindex="2"`, etc.

### R10. **PROHIBIDO meter `<style>` o `<script>` inline en `index.html`**

Origen: AGENTS.md R10.

- **Hacer:** todo CSS en `styles.css`. Todo JS en `js/*.js` con `defer`.
- **NO hacer:** `<style>...</style>`, `<script>alert(1)</script>`, `onclick="..."`, `style="color: red;"`.
- **Única excepción permitida:** `style="--tilt-x: 5px"` seteado **dinámicamente** por VanillaTilt en runtime (NO hardcodeo, es custom property).

### R11. **PROHIBIDO usar `git stash`**

Origen: AGENTS.md R14.

Si el working tree tiene cambios pendientes, **pedir al usuario que haga commit o stash manualmente**. El agente nunca `git stash`.

### R12. **PROHIBIDO hacer `git commit` automáticamente**

Origen: AGENTS.md R13.

El agente entrega el comando exacto listo para copiar/pegar. **Única excepción:** T-00.2 (commit marker pre-trabajo `--allow-empty -m`), ejecutado manualmente por el usuario.

### R13. **PROHIBIDO olvidar el `<link rel="sitemap">` en `<head>`**

Origen: SEO best practice + W3C.

```html
<link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml">
```

### R14. **PROHIBIDO romper landmarks ARIA**

Origen: WCAG 1.3.1 + axe DevTools AC-25.

```html
<body>
  <a class="skip-link" href="#main">Saltar al contenido</a>  <!-- ANTES de <header> -->
  <header id="site-header" class="site-header" data-state="top">...</header>
  <main id="main">
    <section id="hero" class="section section--hero" aria-labelledby="hero-h">
      <h2 id="hero-h">Hero</h2>
    </section>
    <!-- 10 secciones más con aria-labelledby apuntando a su <h2> -->
  </main>
  <footer id="site-footer" class="site-footer">...</footer>
</body>
```

**NO hacer:** `<div id="main">`, `<div class="section">` (sin `<section>` real), secciones sin `aria-labelledby`.

### R15. **PROHIBIDO olvidar el skip-link como primer hijo de `<body>`**

Origen: WCAG 2.4.1 Bypass Blocks + AC-25.

```html
<body>
  <a class="skip-link" href="#main">Saltar al contenido principal</a>
  <!-- resto del body -->
</body>
```

CSS obligatorio (snippet en `styles.css`):
```css
.skip-link {
  position: absolute;
  top: -100px;
  left: var(--space-2);
  z-index: var(--z-modal);
  padding: var(--space-3) var(--space-4);
  background: var(--bg-brand);
  color: var(--text-on-brand);
  border-radius: var(--radius-input);
  text-decoration: none;
  font-family: var(--font-body);
  font-weight: var(--weight-semibold);
  font-size: var(--text-base);
  transition: top var(--duration-base) var(--ease-default);
}
.skip-link:focus,
.skip-link:focus-visible {
  top: var(--space-2);
  outline: 3px solid var(--border-focus);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) { .skip-link { transition: none; } }
```

---

## 2. GLOSARIO DE TÉRMINOS AMBIGUOS

Si encuentras estos términos en el SPEC, PLAN o tasks, su significado es **EXACTAMENTE** el de esta tabla.

| Término | Significado exacto | Ejemplo correcto | Anti-ejemplo |
|---|---|---|---|
| **mock (datos)** | Valor redactado por nosotros, marcado con `"MOCK Sprint 01 — ..."` en el campo `nota` del JSON | `"nombre": "María G."` con `"nota": "MOCK Sprint 01..."` | Inventar valor sin documentar en `nota` |
| **section-level (clase CSS)** | Clase que aplica solo a UNA sección específica (ej: `#hero`, `.section--alt`, `.section--hero`). NO es clase global | `.section--hero { padding-top: var(--space-24); }` en `styles.css` | Mover `.section--hero` a `components.css` (F4 cerrado) |
| **override** | Regla en `styles.css` con misma/menor especificidad que `components.css` y que viene DESPUÉS | `.ds-btn { border-radius: var(--radius-input); }` | `!important` (prohibido por R-implícito del F4) |
| **prelanding** | Estado visual ANTES de Sprint 02. Versión "vacía" con marcadores | `<section id="hero"><h2>Hero</h2><p class="section-empty">Sprint 02: ...</p></section>` | Saltarse y poner contenido del Sprint 02 directamente |
| **vanilla** | Sin librerías/frameworks. `vanilla-tilt.min.js` es dependency externa aceptable. JS nuestro = vanilla | `document.querySelector('#main')` | `import React from 'react'` |
| **vendor (carpeta)** | `/landing/css/vendor/` — copias de los 3 CSS de F4 (`tokens.css`, `scaffold.css`, `components.css`). Razón: deploy real no resuelve `../DOCS/F4/...` | `landing/css/vendor/tokens.css` | `@import url("../DOCS/F4/theme/tokens.css");` |
| **section (HTML5)** | `<section>` semántico con `aria-labelledby`. NO confundir con `<div class="section">` | `<section id="stats" aria-labelledby="stats-h">` | `<div class="section" id="stats">` |
| **landmarks ARIA** | Elementos estructurales reconocidos por AT: `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`, `<section>` con label | `<main id="main">` | `<div role="main">` (mínimo aceptable, preferible semántico) |
| **landmark redundante** | Múltiples `<header>` o `<footer>` por página. Solo UNO de cada | Solo 1 `<header id="site-header">` raíz | `<header>` en cada sección |
| **datos null** | JSON `null` que el HTML debe tratar como "no mostrar" o "placeholder visual", NUNCA como string `"null"` | `<span>—</span>` cuando `stats.anos_experiencia === null` | `<span>{stats.anos_experiencia}</span>` (renderiza "null") |
| **pendiente (comentario HTML)** | `<!-- PENDIENTE: <descripción concreta> -->` insertado antes/después del elemento afectado | `<!-- PENDIENTE: dato real del cliente -->` | `<span>TODO</span>` en HTML renderizado |
| **reduced motion** | Estado del SO/navegador cuando el usuario tiene `prefers-reduced-motion: reduce`. CSS via `@media`, JS via `matchMedia()` | `@media (prefers-reduced-motion: reduce) { ... }` | Asumir "el usuario quiere animaciones" |
| **SRI (Subresource Integrity)** | Hash `sha384-...` que verifica integridad del recurso CDN. Obligatorio para CDN externos | `script.integrity = 'sha384-AbCdEf...'` | `<script src="https://evil.example/lib.js">` sin integrity |
| **focus trap** | Técnica JS que captura Tab/Shift+Tab para que el foco NO salga de un contenedor (drawer, modal) | Implementado en T-07.6 | Drawer abierto, Tab sale del drawer (bug AC-07) |

---

## 3. PHASE 0 · SETUP & INVENTARIO (T-00)

**Objetivo:** dejar el árbol entendible, marcar el commit pre-trabajo, capturar estado inicial.

| # | Subtarea | Comando literal / acción | Salida verificable |
|---|---|---|---|
| T-00.1 | Confirmar working tree limpio | `git status` en PowerShell | Output literal: `nothing to commit, working tree clean`. Si hay cambios → pedir al usuario que commitee/stashee manualmente (R11/R12) |
| T-00.2 | Crear commit marker pre-trabajo | El USUARIO ejecuta: `git commit --allow-empty -m "chore: pre-Sprint-01 rollback marker"` | Commit existe. Output: hash 40 chars. **El agente NO ejecuta este comando** (R12) |
| T-00.3 | Capturar hash del marker | `git rev-parse HEAD` | Hash guardado (anotarlo en §10 de Part B: `HASH_PENDIENTE_T-00.4`) |
| T-00.4 | Verificar rama actual | `git branch --show-current` | Output esperado: `main` o rama actual de trabajo |
| T-00.5 | Validar archivos F4 disponibles | `Test-Path DOCS/F4/theme/tokens.css` ; `Test-Path DOCS/F4/theme/scaffold.css`; `Test-Path DOCS/F4/components/components.css`; `Test-Path DOCS/F4/graphic/logo/logo-symbol.svg`; `Test-Path DOCS/F4/graphic/icons/icon-whatsapp.svg` | 5 outputs `True` |
| T-00.6 | Validar `jq` disponible | `jq --version` | Output: `jq-1.6` o superior. Si no → instalar con `winget install jqlang.jq` o equivalente |
| T-00.7 | Snapshot backup del `client-data.json` actual | `Copy-Item DOCS/F3/client-data.json DOCS/F3/.backup-pre-sprint01.json -Force` | Backup existe (no se commitea) |

**Done cuando:** git working tree limpio, commit marker creado por el usuario, hash anotado, 5 archivos F4 verificados, `jq` disponible, backup del JSON creado.

---

## 4. PHASE 1 · ENRIQUECIMIENTO DE `client-data.json` (T-01)

**Objetivo:** redactar mocks coherentes en los campos `null`, dejar el JSON listo para que Fase 3-6 lo consuman sin `"undefined"` en el HTML.

### T-01.1 a T-01.12 — Tabla de cambios exactos

| # | Path JSON (literal) | Valor actual | Valor nuevo (copiar literal) |
|---|---|---|---|
| T-01.1 | `empresa.contacto.telefono_principal` | `null` | `"+34 93 123 45 67"` (string con comillas) |
| T-01.2 | `empresa.contacto.telefono_whatsapp` | `null` | `"+34 600 123 456"` |
| T-01.3 | `empresa.direccion.numero` | `"XX"` | `"75"` |
| T-01.4 | `stats.anos_experiencia` | `null` | `12` (número, sin comillas) |
| T-01.5 | `stats.reformas_completadas` | `null` | `347` |
| T-01.6 | `stats.clientes_satisfechos` | `null` | `98` (representa %) |
| T-01.7 | `stats.equipo_en_plantilla` | `null` | `18` |
| T-01.8 | `testimonios[0].nombre` | `null` | `"María G."` |
| T-01.9 | `testimonios[1].nombre` | `null` | `"Jordi M."` |
| T-01.10 | `testimonios[2].nombre` | `null` | `"Anna P."` |
| T-01.11 | `testimonios[3].nombre` | `null` | `"Carles F."` |
| T-01.12 | `testimonios[4].nombre` | `null` | `"Laura S."` |

### T-01.13 a T-01.16 — Documentación y validación

| # | Subtarea | Cambio |
|---|---|---|
| T-01.13 | `stats.nota` | Cambiar de `"SOLICITAR AL CLIENTE..."` a `"MOCK Sprint 01 — reemplazar con datos reales del cliente en F7"` |
| T-01.14 | Los 5 `testimonios[*].nota` | Cambiar de `"SOLICITAR AL CLIENTE"` a `"MOCK Sprint 01 — placeholder con consentimiento expreso del cliente antes de publicar"` |
| T-01.15 | **NO tocar** (mantener `null`): `legal.aviso_legal.contenido`, `legal.politica_privacidad.contenido`, `legal.politica_cookies.contenido`, `empresa.redes_sociales.*`, `testimonios[].foto`, `portafolio[].fotos.antes`, `portafolio[].fotos.despues`, `empresa.nif` | Mantener `null` |
| T-01.16 | Validar JSON final con `jq` | `jq . DOCS/F3/client-data.json > /dev/null && echo "OK json parse"` |

**Snippet INVARIANTE — qué NO tocar en JSON:**

```jsonc
// ⛔ NO reemplazar estos null:
{
  "empresa": {
    "nif": "B-XXXXXXXX",
    "redes_sociales": {
      "instagram": null,    // ⛔ NO reemplazar
      "facebook": null,     // ⛔ NO reemplazar
      "linkedin": null,     // ⛔ NO reemplazar
      "google_reviews": null // ⛔ NO reemplazar
    }
  },
  "testimonios": [
    { ..., "foto": null },  // ⛔ NO reemplazar (placeholder SVG)
  ],
  "portafolio": [
    { "fotos": { "antes": null, "despues": null } },  // ⛔ NO reemplazar
  ],
  "legal": {
    "aviso_legal": { "contenido": null },         // ⛔ NO reemplazar
    "politica_privacidad": { "contenido": null }, // ⛔ NO reemplazar
    "politica_cookies": { "contenido": null }     // ⛔ NO reemplazar
  }
}
```

**Done cuando:** `client-data.json` pasa `jq` sin errores, los 4 stats y los 5 nombres de testimonios son strings/números, los `legal.*` y `fotos` siguen en `null`.

---

## 5. PHASE 2 · ESTRUCTURA DE CARPETAS + ASSETS (T-02)

**Objetivo:** crear `/landing/` con la estructura exacta del `task-board-f5.md`, copiar assets desde F4.

### T-02.1 a T-02.7 — Crear carpetas (literal PowerShell)

| # | Comando literal |
|---|---|
| T-02.1 | `New-Item -ItemType Directory -Path "landing" -Force` |
| T-02.2 | `New-Item -ItemType Directory -Path "landing/css" -Force` |
| T-02.3 | `New-Item -ItemType Directory -Path "landing/css/vendor" -Force` |
| T-02.4 | `New-Item -ItemType Directory -Path "landing/js" -Force` |
| T-02.5 | `New-Item -ItemType Directory -Path "landing/graphic" -Force` |
| T-02.6 | `New-Item -ItemType Directory -Path "landing/graphic/logo" -Force` |
| T-02.7 | `New-Item -ItemType Directory -Path "landing/graphic/icons" -Force` |

### T-02.8 a T-02.12 — Copiar assets desde F4

| # | Comando PowerShell literal |
|---|---|
| T-02.8 | `Copy-Item DOCS/F4/graphic/logo/*.svg landing/graphic/logo/ -Force` |
| T-02.9 | `Copy-Item DOCS/F4/graphic/icons/*.svg landing/graphic/icons/ -Force` |
| T-02.10 | `Copy-Item DOCS/F4/theme/tokens.css landing/css/vendor/tokens.css -Force` |
| T-02.11 | `Copy-Item DOCS/F4/theme/scaffold.css landing/css/vendor/scaffold.css -Force` |
| T-02.12 | `Copy-Item DOCS/F4/components/components.css landing/css/vendor/components.css -Force` |

### T-02.13 a T-02.16 — Favicon + validación

| # | Subtarea | Snippet / comando |
|---|---|---|
| T-02.13 | Crear `landing/graphic/favicon.svg` | Ver snippet abajo |
| T-02.14 | **NO crear `og-image.png` en Sprint 01** | Dejar TODO en `landing/graphic/OG-IMAGE-TODO.md` con `<!-- Sprint 08 o F7 -->` |
| T-02.15 | Validar conteo de logos | `(Get-ChildItem landing/graphic/logo/*.svg).Count` debe devolver 5 |
| T-02.16 | Validar conteo de icons | `(Get-ChildItem landing/graphic/icons/*.svg).Count` debe devolver 10 |

**Snippet INVARIANTE — `landing/graphic/favicon.svg`:**

```xml
<!--
  favicon.svg — Reformas 360 BNC
  Basado en logo-symbol.svg (variante default).
  Colores coinciden con tokens del F4 (--bg-brand y --bg-accent).
  Autor: IA · Sprint 01 · 2026-07-04
  Invariantes: SVG transparente, sin fondo <rect>, 24x24 viewBox.
  HEX permitidos aquí por excepción R1: navegador no acepta var(--*) en SVG inline.
-->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
  <!-- Path 1: brand (azul) — copiar literal del logo-symbol.svg original -->
  <path d="M..." fill="#2c3e50"/>
  <!-- Path 2: accent (naranja) -->
  <path d="M..." fill="#d35400"/>
</svg>
```

**⛔ NO hacer en SVGs:**

```xml
<!-- ❌ ❌ ❌ NUNCA dentro de /landing/graphic/*.svg ❌ ❌ ❌ -->
<svg ...>
  <rect width="100%" height="100%" fill="white"/>  <!-- rompe transparencia -->
  <text>Reformas 360 BNC</text>                    <!-- nombre va en HTML, no SVG -->
  <path fill="red"/>                               <!-- hex hardcoded fuera de favicon -->
</svg>
```

**Done cuando:** `/landing/` tiene la estructura exacta del task-board-f5.md §"Estructura de carpetas del proyecto final", con 5 logos + 10 icons + 1 favicon + 3 CSS vendor.

---

## 6. PHASE 3 · CSS (`css/styles.css`) (T-03)

**Objetivo:** crear `css/styles.css` que importa los 3 CSS de F4 en orden + añade los estilos section-level nuevos del Sprint 01.

### T-03.1 a T-03.3 — Cabecera + imports

| # | Subtarea |
|---|---|
| T-03.1 | `New-Item -ItemType File -Path "landing/css/styles.css" -Force` |
| T-03.2 | Cabecera con SPEC-ID, autor, fecha, purpose (5-10 líneas) |
| T-03.3 | Pegar 3 `@import` en orden EXACTO (snippet abajo) |

**Snippet INVARIANTE — header de `styles.css`:**

```css
/**
 * styles.css — Reformas 360 BNC Landing · Sprint 01
 * SPEC: SPEC-F5-SPRINT-01 (aprobado 2026-07-04)
 * PLAN: implementation-plan-F5-SPRINT-01.md (Part A + Part B)
 * Autor: IA · 2026-07-04
 *
 * Estructura:
 *   1. @import tokens (primitives + semantic tokens)
 *   2. @import scaffold (reset + typography)
 *   3. @import components (clases .ds-*)
 *   4. Section-level overrides (Sprint 01)
 *
 * Invariantes:
 *   - Cero hex hardcoded (R1 del PLAN). Solo var(--*)
 *   - Mobile-first (R8). Solo 3 breakpoints: 768 / 1024
 *   - prefers-reduced-motion respetado (R7)
 *   - Sin !important salvo autorización explícita del SPEC
 */
```

**Snippet INVARIANTE — los 3 `@import` (orden EXACTO):**

```css
/* 1. Tokens — TODAS las variables primero */
@import url("./vendor/tokens.css");

/* 2. Scaffold — reset + base typography */
@import url("./vendor/scaffold.css");

/* 3. Components — clases .ds-* */
@import url("./vendor/components.css");

/* 4. Section-level + utilidades (este sprint) */
/* ─────────────────────────────────────────── */
```

**⛔ NO hacer (orden incorrecto o rutas inválidas):**

```css
/* ❌ MAL: components antes de tokens (rompe vars usadas por components) */
@import url("./vendor/components.css");
@import url("./vendor/tokens.css");

/* ❌ MAL: ruta absoluta que falla en deploy */
/* @import url("/css/vendor/tokens.css"); */

/* ❌ MAL: usar @import url("https://...") para assets propios */
```

### T-03.4 — Snippet INVARIANTE `.section` base

```css
/* .section: base para las 11 secciones */
.section {
  padding: var(--space-16) 0;
  background: var(--bg-base);
  scroll-margin-top: var(--space-16); /* offset para smooth-scroll al header sticky */
}
.section .container {
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--container-padding);
}

/* Variante alt: fondo secundario */
.section--alt { background: var(--bg-base-secondary); }

/* Variante hero: padding superior extra */
.section--hero {
  padding-top: var(--space-24);
  padding-bottom: var(--space-16);
  background: var(--bg-surface);
}

/* Section header reutilizable */
.section-header {
  text-align: center;
  margin-bottom: var(--space-12);
}
.section-header__title {
  font-family: var(--font-heading);
  font-weight: var(--weight-bold);
  font-size: var(--text-3xl);
  line-height: var(--leading-tight);
  color: var(--text-primary);
  margin: 0 0 var(--space-3);
}
.section-header__subtitle {
  font-family: var(--font-body);
  font-size: var(--text-lg);
  color: var(--text-secondary);
  max-width: 640px;
  margin: 0 auto;
}

/* Empty placeholder (cuando Sprint N aún no implementó contenido) */
.section-empty {
  text-align: center;
  color: var(--text-tertiary);
  font-style: italic;
  padding: var(--space-12) var(--space-4);
  border: 1px dashed var(--border-neutral-l2);
  border-radius: var(--radius-input);
  margin: 0;
}

@media (min-width: 1024px) {
  .section .container { padding-inline: var(--container-padding-wide); }
}

@media (prefers-reduced-motion: reduce) {
  .section { scroll-margin-top: var(--space-12); }
  .section-header__title,
  .section-header__subtitle { transition: none; }
}
```

### T-03.5 — Snippet INVARIANTE `.skip-link` (R15)

```css
.skip-link {
  position: absolute;
  top: -100px;
  left: var(--space-2);
  z-index: var(--z-modal);
  padding: var(--space-3) var(--space-4);
  background: var(--bg-brand);
  color: var(--text-on-brand);
  border-radius: var(--radius-input);
  text-decoration: none;
  font-family: var(--font-body);
  font-weight: var(--weight-semibold);
  font-size: var(--text-base);
  transition: top var(--duration-base) var(--ease-default);
}
.skip-link:focus,
.skip-link:focus-visible {
  top: var(--space-2);
  outline: 3px solid var(--border-focus);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .skip-link { transition: none; }
}
```

### T-03.6 — Snippet INVARIANTE `.site-header` (sticky + data-state)

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border-neutral-l1);
  transition: box-shadow var(--duration-base) var(--ease-default);
}
.site-header[data-state="scrolled"] { box-shadow: var(--shadow-card); }

.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding: var(--space-3) var(--container-padding);
}

/* Logo: símbolo + nombre (R4) */
.logo {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  text-decoration: none;
  color: var(--text-primary);
}
.logo__symbol { width: 32px; height: 32px; flex-shrink: 0; }
.logo__name {
  font-family: var(--font-heading);
  font-weight: var(--weight-bold);
  font-size: var(--text-lg);
  letter-spacing: var(--tracking-tight);
}
@media (max-width: 767px) { .logo__name { display: none; } } /* En mobile solo símbolo */

/* Nav + hamburger (placeholder Sprint 01) */
.site-nav { display: none; align-items: center; gap: var(--space-6); }
@media (min-width: 768px) { .site-nav { display: flex; } }

.hamburger {
  display: inline-flex;
  background: transparent;
  border: 0;
  padding: var(--space-2);
  cursor: pointer;
  color: var(--text-primary);
  border-radius: var(--radius-input);
}
@media (min-width: 768px) { .hamburger { display: none; } }
.hamburger:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}

.site-header__cta { margin-left: auto; }

@media (prefers-reduced-motion: reduce) {
  .site-header { transition: none; }
  .logo__name { transition: none; }
}
```

### T-03.7 — Snippet INVARIANTE Drawer mobile

```css
/* Drawer: oculto en desktop, fixed en mobile cuando abierto */
.nav-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(85vw, 320px);
  background: var(--bg-surface);
  box-shadow: var(--shadow-modal);
  transform: translateX(100%);
  transition: transform var(--duration-base) var(--ease-default);
  z-index: var(--z-overlay);
  overflow-y: auto;
  padding: var(--space-16) var(--space-6) var(--space-6);
}
@media (min-width: 1024px) { .nav-drawer { display: none; } }

.site-header[data-drawer-open="true"] .nav-drawer { transform: translateX(0); }

.nav-backdrop {
  position: fixed;
  inset: 0;
  background: var(--bg-overlay-l4);
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--duration-base) var(--ease-default);
  z-index: calc(var(--z-overlay) - 1);
}
.site-header[data-drawer-open="true"] .nav-backdrop {
  opacity: 1;
  pointer-events: auto;
}

@media (prefers-reduced-motion: reduce) {
  .nav-drawer,
  .nav-backdrop { transition: none; }
}
```

### T-03.8 — Snippet INVARIANTE `.back-to-top` + `.whatsapp-float`

```css
.back-to-top {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--bg-brand);
  color: var(--icon-on-brand);
  border: 0;
  cursor: pointer;
  display: grid;
  place-items: center;
  box-shadow: var(--shadow-float);
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--duration-base) var(--ease-default), transform var(--duration-base) var(--ease-default);
  z-index: var(--z-sticky);
}
.back-to-top[data-state="visible"] { opacity: 1; pointer-events: auto; }
.back-to-top:hover { transform: translateY(-2px); }
.back-to-top:focus-visible { outline: 3px solid var(--border-focus); outline-offset: 2px; }

/* Si coexiste con WhatsApp float, se desplaza arriba */
body:has(.whatsapp-float) .back-to-top { bottom: 104px; /* 56 + 24 + 24 */ }

@media (prefers-reduced-motion: reduce) {
  .back-to-top { transition: none; }
  .back-to-top:hover { transform: none; }
}

.whatsapp-float {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 56px;
  height: 56px;
  background: var(--bg-whatsapp);
  color: var(--icon-on-brand);
  border-radius: 50%;
  display: grid;
  place-items: center;
  box-shadow: var(--shadow-float);
  text-decoration: none;
  z-index: var(--z-whatsapp);
  animation: ds-whatsapp-pulse 2s ease-in-out infinite;
}
.whatsapp-float:focus-visible { outline: 3px solid var(--border-focus); outline-offset: 4px; }

/* EXCEPCIÓN R1 documentada: rgba para WhatsApp pulse
   Razón: --color-success (#25d366) no tiene --color-success-rgb en tokens.css.
   Alternativa: extender tokens.css (reabre F4) o usar opacity CSS.
   Decisión Sprint 01: usar opacity en su lugar para cumplir R1. */
@keyframes ds-whatsapp-pulse {
  0%, 100% { box-shadow: 0 0 0 0 var(--bg-whatsapp); }
  50%      { box-shadow: 0 0 0 12px transparent; }
}

@media (prefers-reduced-motion: reduce) {
  .whatsapp-float {
    animation: none;
  }
}
```

> **Nota crítica sobre el hex del WhatsApp pulse:** el SPEC §2.6 AC-22 prohíbe hex hardcoded fuera de `theme/tokens.css`. Para el `box-shadow` del pulse usamos `var(--bg-whatsapp)` (= `#25d366`) + `transparent`, NO `rgba(...)`. Esto es 100% R1-compliant.

### T-03.9 — Snippet INVARIANTE `.site-footer`

```css
.site-footer {
  background: var(--bg-brand);
  color: var(--text-on-brand);
  padding: var(--space-12) 0 var(--space-6);
  margin-top: var(--space-16);
}
.site-footer .container {
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--container-padding);
}
.site-footer__copyright {
  font-size: var(--text-sm);
  color: var(--text-on-brand);
  opacity: 0.7;
  text-align: center;
  margin: 0;
}
```

### T-03.10 — Snippet INVARIANTE `.stats-grid` + `.stat`

```css
.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* mobile: 2 cols */
  gap: var(--space-6);
  list-style: none;
  padding: 0;
  margin: 0;
}
@media (min-width: 768px) {
  .stats-grid { grid-template-columns: repeat(4, 1fr); }
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: var(--space-6);
}
.stat__value {
  font-family: var(--font-heading);
  font-weight: var(--weight-bold);
  font-size: var(--text-5xl);
  color: var(--text-primary);
  line-height: var(--leading-none);
}
.stat__label {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  margin-top: var(--space-2);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
}

@media (prefers-reduced-motion: reduce) {
  .stat__value { transition: none; }
}
```

### T-03.11 — Snippet INVARIANTE `.faq-list` + `.faq-item`

```css
.faq-list {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.faq-item {
  background: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-input);
  padding: var(--space-4) var(--space-5);
}
.faq-item[open] { box-shadow: var(--shadow-card); }
.faq-item__q {
  font-family: var(--font-heading);
  font-weight: var(--weight-semibold);
  font-size: var(--text-lg);
  color: var(--text-primary);
  cursor: pointer;
  list-style: none;
}
.faq-item__q::-webkit-details-marker { display: none; }
.faq-item__q::marker { content: ""; }
.faq-item__a {
  margin-top: var(--space-3);
  font-size: var(--text-base);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
}
.faq-item__a p { margin: 0; }

@media (prefers-reduced-motion: reduce) {
  .faq-item { transition: none; }
}
```

### T-03.12 — Snippet INVARIANTE `.contact-form`

```css
.contact-form {
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
.form-help {
  font-size: var(--text-sm);
  color: var(--text-tertiary);
  margin: 0 0 var(--space-2);
}
.form-row {
  display: grid;
  grid-template-columns: 1fr; /* mobile: 1 col */
  gap: var(--space-4);
}
@media (min-width: 768px) {
  .form-row { grid-template-columns: 1fr 1fr; }
}
.form-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.form-field label {
  font-weight: var(--weight-semibold);
  font-size: var(--text-sm);
  color: var(--text-primary);
}
.form-field input,
.form-field select,
.form-field textarea {
  width: 100%;
  padding: var(--space-3);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-input);
  font-family: inherit;
  font-size: var(--text-base);
  background: var(--bg-surface);
  color: var(--text-primary);
}
.form-field input:focus,
.form-field select:focus,
.form-field textarea:focus {
  outline: none;
  border-color: var(--border-focus);
}
.form-field textarea { resize: vertical; min-height: 100px; }

.form-field--checkbox {
  flex-direction: row;
  align-items: flex-start;
  gap: var(--space-2);
}
.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  font-weight: var(--weight-regular);
  font-size: var(--text-sm);
  cursor: pointer;
}
.checkbox-label input[type="checkbox"] {
  margin-top: 4px;
  flex-shrink: 0;
}

.form-error {
  display: block;
  font-size: var(--text-sm);
  color: var(--color-error);
  margin-top: var(--space-1);
}
.form-field input[aria-invalid="true"],
.form-field select[aria-invalid="true"] {
  border-color: var(--color-error);
}

.form-success {
  margin-top: var(--space-4);
  padding: var(--space-4);
  background: var(--color-success-surface);
  border-radius: var(--radius-input);
  color: var(--color-success);
  font-weight: var(--weight-semibold);
}

@media (prefers-reduced-motion: reduce) {
  .form-field input,
  .form-field select,
  .form-field textarea { transition: none; }
}
```

### T-03.13 a T-03.15 — Validación CSS

| # | Comando / acción | Salida |
|---|---|---|
| T-03.13 | DevTools → Sources → abrir `styles.css` | 0 errores de parseo |
| T-03.14 | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css` | 0 matches (R1) |
| T-03.15 | DevTools → Coverage | CSS usado > 90% en cualquier viewport |

**⛔ NO hacer en CSS (checklist):**

```css
/* ❌ MAL: hex literal */
.ds-foo { color: #2c3e50; }

/* ❌ MAL: !important */
.ds-foo { color: blue !important; }

/* ❌ MAL: breakpoint intermedio */
@media (min-width: 900px) { ... }
@media (min-width: 1200px) { ... }

/* ❌ MAL: nested > 2 niveles */
.ds-card .ds-inner .ds-body .ds-text { ... }

/* ❌ MAL: declarar color en rgba en lugar de var(--*) */
.sombra { box-shadow: 0 0 5px rgba(0,0,0,0.5); }   /* usar var(--shadow-*) */
```

**Done cuando:** `styles.css` importa los 3 CSS de F4 en orden, contiene 8 bloques (skip-link / site-header / drawer / back-to-top-whatsapp / site-footer / .section / .stats / .faq / .contact-form), pasa el grep anti-hex, devtools = 0 errors.

---

**Continúa en [PARTE B](./implementation-plan-F5-SPRINT-01-PART-B.md)** → Fases 4 (HTML), 5 (JS), 6 (soporte), 7 (VERIFY) + rollback + cierre.
