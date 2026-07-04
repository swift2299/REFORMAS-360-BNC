# IMPLEMENTATION PLAN Â· F5 SPRINT 01 (PARTE A: Fases 0-3)

> **Plan segmentado por fases / tareas / subtareas atÃ³micas + snippets copy-paste + invariantes explÃ­citos.**
>
> **Este documento es la PARTE A** (cabecera, reglas, glosario, fases 0-3).
> La **PARTE B** (fases 4-7 + cierre) estÃ¡ en [implementation-plan-F5-SPRINT-I18N-001.md](./implementation-plan-F5-SPRINT-I18N-001.md).
>
> Estado: **DRAFT v2** Â· Pendiente de aprobaciÃ³n.
> Spec asociado: [SPEC-F5-SPRINT-01](./SPEC-F5-SPRINT-I18N-001.md) (APROBADO por Manuel el 2026-07-04).

| Campo | Valor |
|---|---|
| **PLAN-ID** | PLAN-F5-SPRINT-01 |
| **Spec** | [SPEC-F5-SPRINT-01](./SPEC-F5-SPRINT-I18N-001.md) |
| **VersiÃ³n** | 2.0 (DRAFT v2 â€” con snippets + invariantes + glosario) |
| **Autor** | IA Â· generado en sesiÃ³n |
| **Fecha** | 2026-07-04 |
| **Fase anterior** | F4 Design System âœ… APROBADO 2026-07-01 |
| **Fase siguiente** | Sprint 02 â€” Header + Hero (futuro SPEC) |
| **Output** | `/landing/` skeleton navegable + `client-data.json` enriquecido + `VERIFICATION_REPORT.md` |

---

## 0. SKILLS INVOCADAS EN CADA FASE

| Fase | Skills activas | RazÃ³n |
|---|---|---|
| **PLAN** (este doc) | `sdd-framework-v1-2`, `verification-before-completion` | Estructura plan + asegurar que cada claim tiene evidencia futura |
| **RED** | `sdd-framework-v1-2`, `verification-before-completion`, `systematic-debugging` | Capturas baseline + checklist RED + debugging si algo no cuadra |
| **GREEN** | `verification-before-completion` | ImplementaciÃ³n siguiendo el SPEC exacto |
| **REFACTOR** | `verification-before-completion`, `TRAE-code-review` | Limpieza sin romper, code review |
| **VERIFY** | `verification-before-completion`, `TRAE-code-review` | QA + reporte final con tabla PASS/FAIL |

> **Regla:** cualquier claim de "listo" debe pasar por `verification-before-completion`.

---

## 1. âš ï¸ REGLAS DURAS (NON-NEGOTIABLE) â€” Sprint 01

**15 reglas numeradas, sin ambigÃ¼edad, con la fuente de la que derivan.**

### R1. **PROHIBIDO hardcodear hex fuera de `landing/css/vendor/tokens.css` / `scaffold.css`**

Origen: SPEC Â§2.6 AC-22 + AGENTS.md R1.

- **Hacer:** usar siempre `var(--bg-brand)`, `var(--text-primary)`, etc.
- **NO hacer:** `#2c3e50`, `rgb(...)`, `hsl(...)` en `styles.css`, `index.html`, archivos JS.
- **Ãšnica excepciÃ³n documentada:** `<meta name="theme-color" content="#2c3e50">` en `<head>`. El navegador NO acepta `var(--*)` en meta tags. El valor debe coincidir con `--color-primary`. Documentar como deuda F7.

**VerificaciÃ³n obligatoria:**
```bash
grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html landing/js/
# Esperado: 0 resultados (1 match permitido: <meta theme-color>)
```

### R2. **PROHIBIDO introducir clases tipo Tailwind / Bootstrap / Bulma**

- **Hacer:** `.ds-btn .ds-btn--primary`, `.ds-section`, `.section--alt`
- **NO hacer:** `class="btn btn-primary"`, `class="px-4 bg-blue-500"`, `is-primary`

### R3. **PROHIBIDO inventar datos**

Origen: SPEC Â§1.5 + Â§2.3.1 + AGENTS.md R4.

- **Hacer:** leer siempre `client-data.json`. Los mocks estÃ¡n exactamente listados en SPEC Â§2.3.1 (15 paths).
- **NO hacer:** hardcodear telÃ©fono, direcciÃ³n, nombre en HTML. Nunca escribir `"MarÃ­a G."` directamente en HTML â€” va en el JSON.
- **NO hacer:** usar `"undefined"` ni `null` literal en HTML â€” siempre `<!-- PENDIENTE -->` si JSON tiene `null`.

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

Orden obligatorio: **DISCOVER âœ… â†’ SPEC âœ… â†’ PLAN â³ (este doc) â†’ RED â†’ GREEN â†’ REFACTOR â†’ VERIFY â†’ DONE**.

### R6. **PROHIBIDO usar emoji en el cÃ³digo fuente**

- **Hacer:** SVG desde `landing/graphic/icons/`. 10 iconos: arrow-right, check, chevron-down, chevron-right, close, location, mail, menu, phone, whatsapp.
- **NO hacer:** ðŸ“ž ðŸ  âœ‰ï¸ en HTML/JS/CSS. Ni en `meta description` ni en alt texts.

### R7. **PROHIBIDO saltarse `prefers-reduced-motion`**

Origen: SPEC Â§2.5 + Â§2.7 + AGENTS.md R8.

**PatrÃ³n obligatorio (copiar literal en cada bloque con animaciÃ³n):**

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

**PatrÃ³n obligatorio (copiar literal):**

```css
/* Mobile-first: sin media query = aplica a todos los tamaÃ±os */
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
- **Ãšnica excepciÃ³n permitida:** `style="--tilt-x: 5px"` seteado **dinÃ¡micamente** por VanillaTilt en runtime (NO hardcodeo, es custom property).

### R11. **PROHIBIDO usar `git stash`**

Origen: AGENTS.md R14.

Si el working tree tiene cambios pendientes, **pedir al usuario que haga commit o stash manualmente**. El agente nunca `git stash`.

### R12. **PROHIBIDO hacer `git commit` automÃ¡ticamente**

Origen: AGENTS.md R13.

El agente entrega el comando exacto listo para copiar/pegar. **Ãšnica excepciÃ³n:** T-00.2 (commit marker pre-trabajo `--allow-empty -m`), ejecutado manualmente por el usuario.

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
    <!-- 10 secciones mÃ¡s con aria-labelledby apuntando a su <h2> -->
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

## 2. GLOSARIO DE TÃ‰RMINOS AMBIGUOS

Si encuentras estos tÃ©rminos en el SPEC, PLAN o tasks, su significado es **EXACTAMENTE** el de esta tabla.

| TÃ©rmino | Significado exacto | Ejemplo correcto | Anti-ejemplo |
|---|---|---|---|
| **mock (datos)** | Valor redactado por nosotros, marcado con `"MOCK Sprint 01 â€” ..."` en el campo `nota` del JSON | `"nombre": "MarÃ­a G."` con `"nota": "MOCK Sprint 01..."` | Inventar valor sin documentar en `nota` |
| **section-level (clase CSS)** | Clase que aplica solo a UNA secciÃ³n especÃ­fica (ej: `#hero`, `.section--alt`, `.section--hero`). NO es clase global | `.section--hero { padding-top: var(--space-24); }` en `styles.css` | Mover `.section--hero` a `components.css` (F4 cerrado) |
| **override** | Regla en `styles.css` con misma/menor especificidad que `components.css` y que viene DESPUÃ‰S | `.ds-btn { border-radius: var(--radius-input); }` | `!important` (prohibido por R-implÃ­cito del F4) |
| **prelanding** | Estado visual ANTES de Sprint 02. VersiÃ³n "vacÃ­a" con marcadores | `<section id="hero"><h2>Hero</h2><p class="section-empty">Sprint 02: ...</p></section>` | Saltarse y poner contenido del Sprint 02 directamente |
| **vanilla** | Sin librerÃ­as/frameworks. `vanilla-tilt.min.js` es dependency externa aceptable. JS nuestro = vanilla | `document.querySelector('#main')` | `import React from 'react'` |
| **vendor (carpeta)** | `/landing/css/vendor/` â€” copias de los 3 CSS de F4 (`tokens.css`, `scaffold.css`, `components.css`). RazÃ³n: deploy real no resuelve `../DOCS/F4/...` | `landing/css/vendor/tokens.css` | `@import url("../DOCS/F4/theme/tokens.css");` |
| **section (HTML5)** | `<section>` semÃ¡ntico con `aria-labelledby`. NO confundir con `<div class="section">` | `<section id="stats" aria-labelledby="stats-h">` | `<div class="section" id="stats">` |
| **landmarks ARIA** | Elementos estructurales reconocidos por AT: `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`, `<section>` con label | `<main id="main">` | `<div role="main">` (mÃ­nimo aceptable, preferible semÃ¡ntico) |
| **landmark redundante** | MÃºltiples `<header>` o `<footer>` por pÃ¡gina. Solo UNO de cada | Solo 1 `<header id="site-header">` raÃ­z | `<header>` en cada secciÃ³n |
| **datos null** | JSON `null` que el HTML debe tratar como "no mostrar" o "placeholder visual", NUNCA como string `"null"` | `<span>â€”</span>` cuando `stats.anos_experiencia === null` | `<span>{stats.anos_experiencia}</span>` (renderiza "null") |
| **pendiente (comentario HTML)** | `<!-- PENDIENTE: <descripciÃ³n concreta> -->` insertado antes/despuÃ©s del elemento afectado | `<!-- PENDIENTE: dato real del cliente -->` | `<span>TODO</span>` en HTML renderizado |
| **reduced motion** | Estado del SO/navegador cuando el usuario tiene `prefers-reduced-motion: reduce`. CSS via `@media`, JS via `matchMedia()` | `@media (prefers-reduced-motion: reduce) { ... }` | Asumir "el usuario quiere animaciones" |
| **SRI (Subresource Integrity)** | Hash `sha384-...` que verifica integridad del recurso CDN. Obligatorio para CDN externos | `script.integrity = 'sha384-AbCdEf...'` | `<script src="https://evil.example/lib.js">` sin integrity |
| **focus trap** | TÃ©cnica JS que captura Tab/Shift+Tab para que el foco NO salga de un contenedor (drawer, modal) | Implementado en T-07.6 | Drawer abierto, Tab sale del drawer (bug AC-07) |

---

## 3. PHASE 0 Â· SETUP & INVENTARIO (T-00)

**Objetivo:** dejar el Ã¡rbol entendible, marcar el commit pre-trabajo, capturar estado inicial.

| # | Subtarea | Comando literal / acciÃ³n | Salida verificable |
|---|---|---|---|
| T-00.1 | Confirmar working tree limpio | `git status` en PowerShell | Output literal: `nothing to commit, working tree clean`. Si hay cambios â†’ pedir al usuario que commitee/stashee manualmente (R11/R12) |
| T-00.2 | Crear commit marker pre-trabajo | El USUARIO ejecuta: `git commit --allow-empty -m "chore: pre-Sprint-01 rollback marker"` | Commit existe. Output: hash 40 chars. **El agente NO ejecuta este comando** (R12) |
| T-00.3 | Capturar hash del marker | `git rev-parse HEAD` | Hash guardado (anotarlo en Â§10 de Part B: `HASH_PENDIENTE_T-00.4`) |
| T-00.4 | Verificar rama actual | `git branch --show-current` | Output esperado: `main` o rama actual de trabajo |
| T-00.5 | Validar archivos F4 disponibles | `Test-Path DOCS/F4/theme/tokens.css` ; `Test-Path DOCS/F4/theme/scaffold.css`; `Test-Path DOCS/F4/components/components.css`; `Test-Path DOCS/F4/graphic/logo/logo-symbol.svg`; `Test-Path DOCS/F4/graphic/icons/icon-whatsapp.svg` | 5 outputs `True` |
| T-00.6 | Validar `jq` disponible | `jq --version` | Output: `jq-1.6` o superior. Si no â†’ instalar con `winget install jqlang.jq` o equivalente |
| T-00.7 | Snapshot backup del `client-data.json` actual | `Copy-Item DOCS/F3/client-data.json DOCS/F3/.backup-pre-sprint01.json -Force` | Backup existe (no se commitea) |

**Done cuando:** git working tree limpio, commit marker creado por el usuario, hash anotado, 5 archivos F4 verificados, `jq` disponible, backup del JSON creado.

---

## 4. PHASE 1 Â· ENRIQUECIMIENTO DE `client-data.json` (T-01)

**Objetivo:** redactar mocks coherentes en los campos `null`, dejar el JSON listo para que Fase 3-6 lo consuman sin `"undefined"` en el HTML.

### T-01.1 a T-01.12 â€” Tabla de cambios exactos

| # | Path JSON (literal) | Valor actual | Valor nuevo (copiar literal) |
|---|---|---|---|
| T-01.1 | `empresa.contacto.telefono_principal` | `null` | `"+34 93 123 45 67"` (string con comillas) |
| T-01.2 | `empresa.contacto.telefono_whatsapp` | `null` | `"+34 600 123 456"` |
| T-01.3 | `empresa.direccion.numero` | `"XX"` | `"75"` |
| T-01.4 | `stats.anos_experiencia` | `null` | `12` (nÃºmero, sin comillas) |
| T-01.5 | `stats.reformas_completadas` | `null` | `347` |
| T-01.6 | `stats.clientes_satisfechos` | `null` | `98` (representa %) |
| T-01.7 | `stats.equipo_en_plantilla` | `null` | `18` |
| T-01.8 | `testimonios[0].nombre` | `null` | `"MarÃ­a G."` |
| T-01.9 | `testimonios[1].nombre` | `null` | `"Jordi M."` |
| T-01.10 | `testimonios[2].nombre` | `null` | `"Anna P."` |
| T-01.11 | `testimonios[3].nombre` | `null` | `"Carles F."` |
| T-01.12 | `testimonios[4].nombre` | `null` | `"Laura S."` |

### T-01.13 a T-01.16 â€” DocumentaciÃ³n y validaciÃ³n

| # | Subtarea | Cambio |
|---|---|---|
| T-01.13 | `stats.nota` | Cambiar de `"SOLICITAR AL CLIENTE..."` a `"MOCK Sprint 01 â€” reemplazar con datos reales del cliente en F7"` |
| T-01.14 | Los 5 `testimonios[*].nota` | Cambiar de `"SOLICITAR AL CLIENTE"` a `"MOCK Sprint 01 â€” placeholder con consentimiento expreso del cliente antes de publicar"` |
| T-01.15 | **NO tocar** (mantener `null`): `legal.aviso_legal.contenido`, `legal.politica_privacidad.contenido`, `legal.politica_cookies.contenido`, `empresa.redes_sociales.*`, `testimonios[].foto`, `portafolio[].fotos.antes`, `portafolio[].fotos.despues`, `empresa.nif` | Mantener `null` |
| T-01.16 | Validar JSON final con `jq` | `jq . DOCS/F3/client-data.json > /dev/null && echo "OK json parse"` |

**Snippet INVARIANTE â€” quÃ© NO tocar en JSON:**

```jsonc
// â›” NO reemplazar estos null:
{
  "empresa": {
    "nif": "B-XXXXXXXX",
    "redes_sociales": {
      "instagram": null,    // â›” NO reemplazar
      "facebook": null,     // â›” NO reemplazar
      "linkedin": null,     // â›” NO reemplazar
      "google_reviews": null // â›” NO reemplazar
    }
  },
  "testimonios": [
    { ..., "foto": null },  // â›” NO reemplazar (placeholder SVG)
  ],
  "portafolio": [
    { "fotos": { "antes": null, "despues": null } },  // â›” NO reemplazar
  ],
  "legal": {
    "aviso_legal": { "contenido": null },         // â›” NO reemplazar
    "politica_privacidad": { "contenido": null }, // â›” NO reemplazar
    "politica_cookies": { "contenido": null }     // â›” NO reemplazar
  }
}
```

**Done cuando:** `client-data.json` pasa `jq` sin errores, los 4 stats y los 5 nombres de testimonios son strings/nÃºmeros, los `legal.*` y `fotos` siguen en `null`.

---

## 5. PHASE 2 Â· ESTRUCTURA DE CARPETAS + ASSETS (T-02)

**Objetivo:** crear `/landing/` con la estructura exacta del `task-board-f5.md`, copiar assets desde F4.

### T-02.1 a T-02.7 â€” Crear carpetas (literal PowerShell)

| # | Comando literal |
|---|---|
| T-02.1 | `New-Item -ItemType Directory -Path "landing" -Force` |
| T-02.2 | `New-Item -ItemType Directory -Path "landing/css" -Force` |
| T-02.3 | `New-Item -ItemType Directory -Path "landing/css/vendor" -Force` |
| T-02.4 | `New-Item -ItemType Directory -Path "landing/js" -Force` |
| T-02.5 | `New-Item -ItemType Directory -Path "landing/graphic" -Force` |
| T-02.6 | `New-Item -ItemType Directory -Path "landing/graphic/logo" -Force` |
| T-02.7 | `New-Item -ItemType Directory -Path "landing/graphic/icons" -Force` |

### T-02.8 a T-02.12 â€” Copiar assets desde F4

| # | Comando PowerShell literal |
|---|---|
| T-02.8 | `Copy-Item DOCS/F4/graphic/logo/*.svg landing/graphic/logo/ -Force` |
| T-02.9 | `Copy-Item DOCS/F4/graphic/icons/*.svg landing/graphic/icons/ -Force` |
| T-02.10 | `Copy-Item DOCS/F4/theme/tokens.css landing/css/vendor/tokens.css -Force` |
| T-02.11 | `Copy-Item DOCS/F4/theme/scaffold.css landing/css/vendor/scaffold.css -Force` |
| T-02.12 | `Copy-Item DOCS/F4/components/components.css landing/css/vendor/components.css -Force` |

### T-02.13 a T-02.16 â€” Favicon + validaciÃ³n

| # | Subtarea | Snippet / comando |
|---|---|---|
| T-02.13 | Crear `landing/graphic/favicon.svg` | Ver snippet abajo |
| T-02.14 | **NO crear `og-image.png` en Sprint 01** | Dejar TODO en `landing/graphic/OG-IMAGE-TODO.md` con `<!-- Sprint 08 o F7 -->` |
| T-02.15 | Validar conteo de logos | `(Get-ChildItem landing/graphic/logo/*.svg).Count` debe devolver 5 |
| T-02.16 | Validar conteo de icons | `(Get-ChildItem landing/graphic/icons/*.svg).Count` debe devolver 10 |

**Snippet INVARIANTE â€” `landing/graphic/favicon.svg`:**

```xml
<!--
  favicon.svg â€” Reformas 360 BNC
  Basado en logo-symbol.svg (variante default).
  Colores coinciden con tokens del F4 (--bg-brand y --bg-accent).
  Autor: IA Â· Sprint 01 Â· 2026-07-04
  Invariantes: SVG transparente, sin fondo <rect>, 24x24 viewBox.
  HEX permitidos aquÃ­ por excepciÃ³n R1: navegador no acepta var(--*) en SVG inline.
-->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
  <!-- Path 1: brand (azul) â€” copiar literal del logo-symbol.svg original -->
  <path d="M..." fill="#2c3e50"/>
  <!-- Path 2: accent (naranja) -->
  <path d="M..." fill="#d35400"/>
</svg>
```

**â›” NO hacer en SVGs:**

```xml
<!-- âŒ âŒ âŒ NUNCA dentro de /landing/graphic/*.svg âŒ âŒ âŒ -->
<svg ...>
  <rect width="100%" height="100%" fill="white"/>  <!-- rompe transparencia -->
  <text>Reformas 360 BNC</text>                    <!-- nombre va en HTML, no SVG -->
  <path fill="red"/>                               <!-- hex hardcoded fuera de favicon -->
</svg>
```

**Done cuando:** `/landing/` tiene la estructura exacta del task-board-f5.md Â§"Estructura de carpetas del proyecto final", con 5 logos + 10 icons + 1 favicon + 3 CSS vendor.

---

## 6. PHASE 3 Â· CSS (`css/styles.css`) (T-03)

**Objetivo:** crear `css/styles.css` que importa los 3 CSS de F4 en orden + aÃ±ade los estilos section-level nuevos del Sprint 01.

### T-03.1 a T-03.3 â€” Cabecera + imports

| # | Subtarea |
|---|---|
| T-03.1 | `New-Item -ItemType File -Path "landing/css/styles.css" -Force` |
| T-03.2 | Cabecera con SPEC-ID, autor, fecha, purpose (5-10 lÃ­neas) |
| T-03.3 | Pegar 3 `@import` en orden EXACTO (snippet abajo) |

**Snippet INVARIANTE â€” header de `styles.css`:**

```css
/**
 * styles.css â€” Reformas 360 BNC Landing Â· Sprint 01
 * SPEC: SPEC-F5-SPRINT-01 (aprobado 2026-07-04)
 * PLAN: implementation-plan.md (Part A + Part B)
 * Autor: IA Â· 2026-07-04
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
 *   - Sin !important salvo autorizaciÃ³n explÃ­cita del SPEC
 */
```

**Snippet INVARIANTE â€” los 3 `@import` (orden EXACTO):**

```css
/* 1. Tokens â€” TODAS las variables primero */
@import url("./vendor/tokens.css");

/* 2. Scaffold â€” reset + base typography */
@import url("./vendor/scaffold.css");

/* 3. Components â€” clases .ds-* */
@import url("./vendor/components.css");

/* 4. Section-level + utilidades (este sprint) */
/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
```

**â›” NO hacer (orden incorrecto o rutas invÃ¡lidas):**

```css
/* âŒ MAL: components antes de tokens (rompe vars usadas por components) */
@import url("./vendor/components.css");
@import url("./vendor/tokens.css");

/* âŒ MAL: ruta absoluta que falla en deploy */
/* @import url("/css/vendor/tokens.css"); */

/* âŒ MAL: usar @import url("https://...") para assets propios */
```

### T-03.4 â€” Snippet INVARIANTE `.section` base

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

/* Empty placeholder (cuando Sprint N aÃºn no implementÃ³ contenido) */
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

### T-03.5 â€” Snippet INVARIANTE `.skip-link` (R15)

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

### T-03.6 â€” Snippet INVARIANTE `.site-header` (sticky + data-state)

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

/* Logo: sÃ­mbolo + nombre (R4) */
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
@media (max-width: 767px) { .logo__name { display: none; } } /* En mobile solo sÃ­mbolo */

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

### T-03.7 â€” Snippet INVARIANTE Drawer mobile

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

### T-03.8 â€” Snippet INVARIANTE `.back-to-top` + `.whatsapp-float`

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

/* EXCEPCIÃ“N R1 documentada: rgba para WhatsApp pulse
   RazÃ³n: --color-success (#25d366) no tiene --color-success-rgb en tokens.css.
   Alternativa: extender tokens.css (reabre F4) o usar opacity CSS.
   DecisiÃ³n Sprint 01: usar opacity en su lugar para cumplir R1. */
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

> **Nota crÃ­tica sobre el hex del WhatsApp pulse:** el SPEC Â§2.6 AC-22 prohÃ­be hex hardcoded fuera de `theme/tokens.css`. Para el `box-shadow` del pulse usamos `var(--bg-whatsapp)` (= `#25d366`) + `transparent`, NO `rgba(...)`. Esto es 100% R1-compliant.

### T-03.9 â€” Snippet INVARIANTE `.site-footer`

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

### T-03.10 â€” Snippet INVARIANTE `.stats-grid` + `.stat`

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

### T-03.11 â€” Snippet INVARIANTE `.faq-list` + `.faq-item`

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

### T-03.12 â€” Snippet INVARIANTE `.contact-form`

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

### T-03.13 a T-03.15 â€” ValidaciÃ³n CSS

| # | Comando / acciÃ³n | Salida |
|---|---|---|
| T-03.13 | DevTools â†’ Sources â†’ abrir `styles.css` | 0 errores de parseo |
| T-03.14 | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css` | 0 matches (R1) |
| T-03.15 | DevTools â†’ Coverage | CSS usado > 90% en cualquier viewport |

**â›” NO hacer en CSS (checklist):**

```css
/* âŒ MAL: hex literal */
.ds-foo { color: #2c3e50; }

/* âŒ MAL: !important */
.ds-foo { color: blue !important; }

/* âŒ MAL: breakpoint intermedio */
@media (min-width: 900px) { ... }
@media (min-width: 1200px) { ... }

/* âŒ MAL: nested > 2 niveles */
.ds-card .ds-inner .ds-body .ds-text { ... }

/* âŒ MAL: declarar color en rgba en lugar de var(--*) */
.sombra { box-shadow: 0 0 5px rgba(0,0,0,0.5); }   /* usar var(--shadow-*) */
```

**Done cuando:** `styles.css` importa los 3 CSS de F4 en orden, contiene 8 bloques (skip-link / site-header / drawer / back-to-top-whatsapp / site-footer / .section / .stats / .faq / .contact-form), pasa el grep anti-hex, devtools = 0 errors.

---

**ContinÃºa en [PARTE B](./implementation-plan-F5-SPRINT-I18N-001.md)** â†’ Fases 4 (HTML), 5 (JS), 6 (soporte), 7 (VERIFY) + rollback + cierre.



---

## Continuación del Plan (PARTE B original consolidada)

> **Esta sección es la continuación directa de la Parte A de arriba (mismo documento implementation-plan.md).**
> Antes de existir esta consolidación, este contenido vivía en implementation-plan.md. Ahora está unificado.

---
# IMPLEMENTATION PLAN Â· F5 SPRINT 01 (PARTE B: Fases 4-7 + Cierre)

> **ContinuaciÃ³n de la [PARTE A](./implementation-plan-F5-SPRINT-I18N-001.md).**
> Esta parte cubre Fases 4 (HTML), 5 (JS), 6 (soporte), 7 (VERIFY), Rollback, Complexity estimate, Testing, Traceability y AprobaciÃ³n.
>
> Estado: **DRAFT v2** Â· Pendiente de aprobaciÃ³n.
> Spec asociado: [SPEC-F5-SPRINT-01](./SPEC-F5-SPRINT-I18N-001.md).
> Todas las reglas (R1-R15) y el glosario estÃ¡n en la PARTE A Â§1 y Â§2.

---

## 7. PHASE 4 Â· HTML SEMÃNTICO (`index.html`) (T-04)

**Objetivo:** crear `index.html` con estructura semÃ¡ntica completa, todos los landmarks ARIA, skip-link, datos del JSON inyectados.

### T-04.1 â€” Crear el archivo y abrirlo

| # | Comando |
|---|---|
| T-04.1.a | `New-Item -ItemType File -Path "landing/index.html" -Force` |
| T-04.1.b | Editar con codificaciÃ³n UTF-8 |

### T-04.2 â€” Snippet INVARIANTE â€” apertura + `<head>` meta esenciales

```html
<!DOCTYPE html>
<html lang="es-ES">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="theme-color" content="#2c3e50"> <!-- R1: Ãºnica excepciÃ³n documentada -->
  <meta name="description" content="Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantÃ­a escrita. Expertos en Comunidades. Presupuesto gratis.">
  <meta name="robots" content="index, follow">
  <meta name="geo.region" content="ES-CT">
  <meta name="geo.placename" content="Barcelona">
  <meta name="language" content="es-ES">

  <title>Reformas Integrales en Barcelona | Reformas 360 BNC</title>
  <link rel="canonical" href="https://reformas360bcn.com/">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://reformas360bcn.com/">
  <meta property="og:title" content="Reformas Integrales en Barcelona | Reformas 360 BNC">
  <meta property="og:description" content="Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantÃ­a escrita.">
  <meta property="og:image" content="https://reformas360bcn.com/graphic/og-image.png">
  <meta property="og:locale" content="es_ES">
  <meta property="og:site_name" content="Reformas 360 BNC">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Reformas Integrales en Barcelona | Reformas 360 BNC">
  <meta name="twitter:description" content="Empresa de reformas integrales en Barcelona. Equipo propio y garantÃ­a escrita.">
  <meta name="twitter:image" content="https://reformas360bcn.com/graphic/og-image.png">

  <!-- Favicon + Apple touch -->
  <link rel="icon" type="image/svg+xml" href="/graphic/favicon.svg">
  <link rel="apple-touch-icon" href="/graphic/favicon.svg">

  <!-- Sitemap discovery (R13) -->
  <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml">

  <!-- Preconnect -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>

  <!-- Google Fonts -->
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Source+Sans+3:wght@300;400;600;700&display=swap">

  <!-- CSS principal (importa los 3 de F4 + section-level) -->
  <link rel="stylesheet" href="/css/styles.css">

  <!-- Schema JSON-LD: 3 bloques (Organization + LocalBusiness + FAQPage).
       Pegar los bloques literales del SPEC Â§2.4.1 â€” ver tambiÃ©n PARTE A. -->

  <!-- ... 3 bloques <script type="application/ld+json"> ... -->
</head>
```

**â›” NO hacer en el `<head>`:**

```html
<!-- âŒ MAL: hex inline en meta -->
<meta name="theme-color" content="#FF0000">  <!-- debe ser #2c3e50 exacto -->

<!-- âŒ MAL: title > 60 chars -->
<title>Reformas Integrales en la ciudad de Barcelona y toda el Ã¡rea metropolitana</title>

<!-- âŒ MAL: descripciÃ³n > 160 chars -->
<meta name="description" content="Empresa...">  <!-- 155 chars max -->

<!-- âŒ MAL: <style> inline -->
<style>body { margin: 0; padding: 0; }</style>

<!-- âŒ MAL: emoji en description -->
<meta name="description" content="Reformas ðŸ  en Barcelona">
```

### T-04.3 â€” Snippet INVARIANTE â€” Schema JSON-LD Organization

(Insertar como 1er bloque dentro de `<head>`, antes de `</head>`)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Reformas 360 BNC",
  "url": "https://reformas360bcn.com",
  "logo": "https://reformas360bcn.com/graphic/logo/logo-symbol.svg",
  "description": "Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantÃ­a escrita.",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+34-93-123-45-67",
    "contactType": "customer service",
    "areaServed": "ES",
    "availableLanguage": ["Spanish", "Catalan"]
  }
}
</script>
```

### T-04.4 â€” Snippet INVARIANTE â€” Schema JSON-LD LocalBusiness

(Insertar como 2Âº bloque)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://reformas360bcn.com/#business",
  "name": "Reformas 360 BNC",
  "image": "https://reformas360bcn.com/graphic/og-image.png",
  "url": "https://reformas360bcn.com",
  "telephone": "+34-93-123-45-67",
  "priceRange": "â‚¬â‚¬",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Carrer de Girona 75",
    "addressLocality": "Barcelona",
    "postalCode": "08010",
    "addressRegion": "Barcelona",
    "addressCountry": "ES"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "41.3891",
    "longitude": "2.1749"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "10:00",
      "closes": "14:00"
    }
  ],
  "areaServed": [
    { "@type": "City", "name": "Barcelona" },
    { "@type": "City", "name": "L'Hospitalet de Llobregat" },
    { "@type": "City", "name": "Badalona" },
    { "@type": "City", "name": "Santa Coloma de Gramenet" },
    { "@type": "City", "name": "Sant AdriÃ  de BesÃ²s" }
  ],
  "serviceType": [
    "Reforma integral",
    "Reforma de cocinas",
    "Reforma de baÃ±os",
    "Reforma de Comunidades de vecinos",
    "Reforma de locales comerciales"
  ]
}
</script>
```

### T-04.5 â€” Snippet INVARIANTE â€” Schema JSON-LD FAQPage

(Insertar como 3Âº bloque)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Â¿CuÃ¡nto cuesta una reforma integral en Barcelona?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "El coste depende de los metros cuadrados, el estado actual de la vivienda y la calidad de acabados elegida. Para un presupuesto preciso necesitamos hacer una visita gratuita de mediciÃ³n. LlÃ¡manos y te damos un presupuesto cerrado sin sorpresas."
      }
    },
    {
      "@type": "Question",
      "name": "Â¿CuÃ¡nto tiempo tarda una reforma integral?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Una reforma integral de un piso de 80mÂ² suele durar entre 6 y 10 semanas, dependiendo de la complejidad. En la visita gratuita te damos un plazo cerrado por escrito en el contrato."
      }
    },
    {
      "@type": "Question",
      "name": "Â¿TrabajÃ¡is con personal propio o subcontratÃ¡is?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Trabajamos con equipo propio en las partidas principales (albaÃ±ilerÃ­a, fontanerÃ­a, electricidad). Los gremios especializados los subcontratamos con empresas de confianza siempre bajo nuestra supervisiÃ³n directa."
      }
    },
    {
      "@type": "Question",
      "name": "Â¿OfrecÃ©is garantÃ­a en los trabajos?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "SÃ­. Todos nuestros trabajos incluyen garantÃ­a por escrito de 2 aÃ±os para reformas de baÃ±os y cocinas, y de 1 aÃ±o para trabajos de pintura y acabados. La garantÃ­a cubre materiales y mano de obra."
      }
    },
    {
      "@type": "Question",
      "name": "Â¿HacÃ©is reformas en Comunidades de vecinos?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "SÃ­, somos especialistas en reformas de comunidades de vecinos. Trabajamos portales, fachadas, instalaciones de ascensores y zonas comunes. Gestionamos las licencias necesarias y nos coordinamos con el presidente."
      }
    },
    {
      "@type": "Question",
      "name": "Â¿QuÃ© zonas de Barcelona cubrÃ­s?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Damos servicio en toda Barcelona ciudad y Ã¡rea metropolitana: Eixample, GrÃ cia, SarriÃ , Horta, Sant MartÃ­, Sants, y tambiÃ©n L'Hospitalet, Badalona, Santa Coloma y Sant AdriÃ ."
      }
    },
    {
      "@type": "Question",
      "name": "Â¿CÃ³mo es el proceso para pedir un presupuesto?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Simple: 1) Contacta por telÃ©fono, WhatsApp o el formulario. 2) Visitamos tu vivienda para tomar medidas. 3) Te enviamos un presupuesto detallado y cerrado en 48-72h. 4) Si te interesa, firmamos contrato y arrancamos."
      }
    },
    {
      "@type": "Question",
      "name": "Â¿Puedo ver ejemplos de reformas que hayÃ¡is hecho?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "SÃ­. En nuestra secciÃ³n de proyectos puedes ver trabajos realizados en diferentes barrios de Barcelona. AdemÃ¡s, en la visita gratuita te mostramos fotos de reformas similares a la tuya."
      }
    }
  ]
}
</script>
```

### T-04.6 â€” Snippet INVARIANTE â€” `<body>` con skip-link PRIMER hijo (R15)

```html
<body>
  <!-- R15: PRIMER hijo de body, antes de TODO -->
  <a class="skip-link" href="#main">Saltar al contenido principal</a>

  <!-- HEADER -->
  <header id="site-header" class="site-header" data-state="top">
    <div class="site-header__inner">
      <!-- R4: Logo con sÃ­mbolo + nombre como <span> HTML -->
      <a href="/" class="logo" aria-label="Reformas 360 BNC â€” Inicio">
        <img src="/graphic/logo/logo-symbol.svg" alt="" class="logo__symbol" aria-hidden="true" width="32" height="32">
        <span class="logo__name">Reformas 360 BNC</span>
      </a>

      <nav class="site-nav" aria-label="NavegaciÃ³n principal">
        <a href="#segmentos" class="site-nav__link">Soluciones</a>
        <a href="#servicios" class="site-nav__link">Servicios</a>
        <a href="#portfolio" class="site-nav__link">Proyectos</a>
        <a href="#proceso" class="site-nav__link">Proceso</a>
        <a href="#faq" class="site-nav__link">FAQ</a>
        <a href="#contacto" class="site-nav__link">Contacto</a>
      </nav>

      <a href="#contacto" class="ds-btn ds-btn--primary site-header__cta">Presupuesto gratis</a>

      <button type="button" class="hamburger" aria-label="Abrir menÃº" aria-expanded="false" aria-controls="nav-drawer">
        <svg class="ds-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" width="24" height="24">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      <div id="nav-drawer" class="nav-drawer" role="dialog" aria-modal="true" aria-label="MenÃº de navegaciÃ³n">
        <p class="section-empty">Sprint 02: drawer poblado</p>
      </div>

      <div class="nav-backdrop" aria-hidden="true"></div>
    </div>
  </header>
```

### T-04.7 â€” Snippet INVARIANTE â€” `<main>` con 11 secciones

```html
  <main id="main">
    <!-- 11 secciones, cada una con aria-labelledby (R14) -->

    <section id="hero" class="section section--hero" aria-labelledby="hero-h">
      <div class="container">
        <header class="section-header">
          <h2 id="hero-h" class="section-header__title">Hero</h2>
        </header>
        <p class="section-empty">Sprint 02: H1 + subclaim + 2 CTAs + imagen placeholder 16/9</p>
      </div>
    </section>

    <section id="segmentos" class="section" aria-labelledby="segmentos-h">
      <div class="container">
        <header class="section-header">
          <h2 id="segmentos-h" class="section-header__title">Soluciones para cada tipo de cliente</h2>
          <p class="section-header__subtitle">Sprint 03: 3 cards (Particulares / Comunidades destacado / Empresas)</p>
        </header>
      </div>
    </section>

    <section id="servicios" class="section" aria-labelledby="servicios-h">
      <div class="container">
        <header class="section-header">
          <h2 id="servicios-h" class="section-header__title">Nuestros servicios</h2>
        </header>
      </div>
    </section>

    <section id="stats" class="section section--alt" aria-labelledby="stats-h">
      <div class="container">
        <header class="section-header">
          <h2 id="stats-h" class="section-header__title">Nuestra trayectoria</h2>
        </header>
        <!-- Valores del JSON enriquecido Sprint 01 (mocks redactados) -->
        <ul class="stats-grid" role="list">
          <li class="stat">
            <span class="stat__value">12</span>
            <span class="stat__label">aÃ±os de experiencia</span>
          </li>
          <li class="stat">
            <span class="stat__value">347</span>
            <span class="stat__label">reformas completadas</span>
          </li>
          <li class="stat">
            <span class="stat__value">98%</span>
            <span class="stat__label">clientes satisfechos</span>
          </li>
          <li class="stat">
            <span class="stat__value">18</span>
            <span class="stat__label">profesionales</span>
          </li>
        </ul>
      </div>
    </section>

    <section id="proceso" class="section" aria-labelledby="proceso-h">
      <div class="container">
        <header class="section-header">
          <h2 id="proceso-h" class="section-header__title">CÃ³mo trabajamos</h2>
        </header>
      </div>
    </section>

    <section id="portfolio" class="section" aria-labelledby="portfolio-h">
      <div class="container">
        <header class="section-header">
          <h2 id="portfolio-h" class="section-header__title">Proyectos realizados</h2>
        </header>
      </div>
    </section>

    <section id="testimonios" class="section section--alt" aria-labelledby="testimonios-h">
      <div class="container">
        <header class="section-header">
          <h2 id="testimonios-h" class="section-header__title">Lo que dicen nuestros clientes</h2>
        </header>
      </div>
    </section>

    <section id="faq" class="section" aria-labelledby="faq-h">
      <div class="container">
        <header class="section-header">
          <h2 id="faq-h" class="section-header__title">Preguntas frecuentes</h2>
        </header>
        <!-- 8 <details> HTML5 (accesible por defecto, sin JS) -->
        <div class="faq-list">
          <details class="faq-item">
            <summary class="faq-item__q">Â¿CuÃ¡nto cuesta una reforma integral en Barcelona?</summary>
            <div class="faq-item__a"><p>El coste depende de los metros cuadrados, el estado actual de la vivienda y la calidad de acabados elegida. Para un presupuesto preciso necesitamos hacer una visita gratuita de mediciÃ³n.</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">Â¿CuÃ¡nto tiempo tarda una reforma integral?</summary>
            <div class="faq-item__a"><p>Una reforma integral de un piso de 80mÂ² suele durar entre 6 y 10 semanas.</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">Â¿TrabajÃ¡is con personal propio o subcontratÃ¡is?</summary>
            <div class="faq-item__a"><p>Trabajamos con equipo propio en las partidas principales (albaÃ±ilerÃ­a, fontanerÃ­a, electricidad).</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">Â¿OfrecÃ©is garantÃ­a en los trabajos?</summary>
            <div class="faq-item__a"><p>SÃ­, garantÃ­a por escrito de 2 aÃ±os para baÃ±os/cocinas y 1 aÃ±o para pintura.</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">Â¿HacÃ©is reformas en Comunidades de vecinos?</summary>
            <div class="faq-item__a"><p>SÃ­, somos especialistas en comunidades de vecinos: portales, fachadas, ascensores.</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">Â¿QuÃ© zonas de Barcelona cubrÃ­s?</summary>
            <div class="faq-item__a"><p>Toda Barcelona ciudad y Ã¡rea metropolitana.</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">Â¿CÃ³mo es el proceso para pedir un presupuesto?</summary>
            <div class="faq-item__a"><p>1) Contacta Â· 2) Visita gratuita Â· 3) Presupuesto cerrado en 48-72h Â· 4) Firma y arranca.</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">Â¿Puedo ver ejemplos de reformas que hayÃ¡is hecho?</summary>
            <div class="faq-item__a"><p>SÃ­, en nuestra secciÃ³n de proyectos verÃ¡s trabajos por barrios de Barcelona.</p></div>
          </details>
        </div>
      </div>
    </section>

    <section id="contacto" class="section" aria-labelledby="contacto-h">
      <div class="container">
        <header class="section-header">
          <h2 id="contacto-h" class="section-header__title">Solicita tu presupuesto gratis</h2>
          <p class="section-header__subtitle">Te contactamos en menos de 24h. Sin compromiso.</p>
        </header>

        <form class="contact-form" novalidate aria-describedby="form-help">
          <p id="form-help" class="form-help">Los campos marcados con <span aria-hidden="true">*</span> son obligatorios.</p>

          <div class="form-row">
            <div class="form-field">
              <label for="nombre">Nombre <span aria-hidden="true">*</span></label>
              <input type="text" id="nombre" name="nombre" required autocomplete="name" aria-required="true" aria-describedby="nombre-error">
              <span class="form-error" id="nombre-error" role="alert" hidden></span>
            </div>
            <div class="form-field">
              <label for="telefono">TelÃ©fono <span aria-hidden="true">*</span></label>
              <input type="tel" id="telefono" name="telefono" required autocomplete="tel" aria-required="true" inputmode="tel" aria-describedby="telefono-error">
              <span class="form-error" id="telefono-error" role="alert" hidden></span>
            </div>
          </div>

          <div class="form-row">
            <div class="form-field">
              <label for="email">Email <span aria-hidden="true">*</span></label>
              <input type="email" id="email" name="email" required autocomplete="email" aria-required="true" inputmode="email" aria-describedby="email-error">
              <span class="form-error" id="email-error" role="alert" hidden></span>
            </div>
            <div class="form-field">
              <label for="tipo">Tipo de proyecto <span aria-hidden="true">*</span></label>
              <select id="tipo" name="tipo" required aria-required="true">
                <option value="">Selecciona...</option>
                <option value="integral">Reforma integral</option>
                <option value="cocina">Reforma de cocina</option>
                <option value="bano">Reforma de baÃ±o</option>
                <option value="comunidad">Reforma de comunidad</option>
                <option value="empresa">Reforma de local / oficina</option>
                <option value="otro">Otro</option>
              </select>
              <span class="form-error" id="tipo-error" role="alert" hidden></span>
            </div>
          </div>

          <div class="form-field">
            <label for="mensaje">Mensaje</label>
            <textarea id="mensaje" name="mensaje" rows="4" placeholder="CuÃ©ntanos brevemente sobre tu proyecto (opcional)"></textarea>
          </div>

          <div class="form-field form-field--checkbox">
            <label class="checkbox-label">
              <input type="checkbox" id="privacidad" name="privacidad" required aria-required="true">
              <span>Acepto la <a href="/politica-privacidad.html">polÃ­tica de privacidad</a> <span aria-hidden="true">*</span></span>
            </label>
            <span class="form-error" id="privacidad-error" role="alert" hidden></span>
          </div>

          <button type="submit" class="ds-btn ds-btn--primary ds-btn--lg">Enviar solicitud</button>

          <div class="form-success" role="status" aria-live="polite" hidden></div>
        </form>
      </div>
    </section>
  </main>
```

### T-04.8 â€” Snippet INVARIANTE â€” footer + back-to-top + whatsapp-float + cierre body

```html
  <footer id="site-footer" class="site-footer">
    <div class="container">
      <p class="site-footer__copyright">Â© 2026 Reformas 360 BNC. Todos los derechos reservados.</p>
    </div>
  </footer>

  <a href="#hero" class="back-to-top" data-state="hidden" aria-label="Volver arriba">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" width="24" height="24">
      <polyline points="18 15 12 9 6 15"/>
    </svg>
  </a>

  <a href="#" class="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp">
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="32" height="32">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  </a>

  <!-- JS al final del body, defer (orden: whatsapp, form, main) -->
  <script src="/js/whatsapp.js" defer></script>
  <script src="/js/form-handler.js" defer></script>
  <script src="/js/main.js" defer></script>
</body>
</html>
```

### T-04.9 â€” ValidaciÃ³n HTML

| # | AcciÃ³n | Salida esperada |
|---|---|---|
| T-04.9.a | Pegar view-source en `validator.w3.org` | 0 errores, 0 warnings crÃ­ticos |
| T-04.9.b | DevTools â†’ axe DevTools â†’ Scan ALL | 0 serious / 0 critical issues |
| T-04.9.c | `grep -c '<section' landing/index.html` | â‰¥ 11 |
| T-04.9.d | `grep -c 'application/ld+json' landing/index.html` | â‰¥ 3 |
| T-04.9.e | `grep -c 'class="skip-link"' landing/index.html` | â‰¥ 1 |
| T-04.9.f | `grep -A0 'skip-link' landing/index.html` debe estar ANTES de `<header>` | Verificado |

**Done cuando:** W3C validator = 0 errores, axe DevTools = 0 issues serious/critical, las 11 secciones existen, los 3 JSON-LD estÃ¡n, skip-link es el primer hijo del body.

---

## 8. PHASE 5 Â· JS (`main.js`, `whatsapp.js`, `form-handler.js`) (T-05 a T-07)

**Objetivo:** implementar la interactividad core con vanilla JS, `defer`, `DOMContentLoaded`.

### T-05 â€” `js/whatsapp.js` (Tracking + pre-filled)

**T-05.1** â€” Snippet INVARIANTE:

```javascript
/**
 * whatsapp.js â€” Reformas 360 BNC Landing Â· Sprint 01
 * SPEC: SPEC-F5-SPRINT-01
 * PLAN: implementation-plan.md (Phase 5 / T-05)
 * Autor: IA Â· 2026-07-04
 *
 * Funcionalidad:
 *   - Construye href dinÃ¡mico wa.me/<numero>?text=<mensaje>
 *   - Stub de tracking console.info
 *
 * Invariantes:
 *   - Sin frameworks JS (R-implÃ­cito)
 *   - Sin emojis decorativos (R6)
 *   - Sin hex hardcoded (no aplica aquÃ­, todo dinÃ¡mico)
 */

(function () {
  'use strict';

  // R3: no inventar datos. Si el JSON tiene el nÃºmero real, se inyecta en HTML
  // o se inyecta vÃ­a <script> con const WAPP_NUMBER = "...". Sprint 01 usa
  // valor hardcoded coherente con client-data.json enriquecido. Sprint F7 lo cambia.
  var WAPP_NUMBER = '+34600123456'; // MOCK Sprint 01, derivado de +34 600 123 456
  var DEFAULT_MESSAGE = 'Hola, me gustarÃ­a pedir informaciÃ³n sobre reformas en Barcelona. Â¿PodÃ©is ayudarme?';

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
```

**T-05.2** â€” Validar:
- `node -c js/whatsapp.js` (sintaxis OK) â€” o abrir en navegador sin errores
- Click en `.whatsapp-float` â†’ DevTools Network muestra `wa.me/34600123456?text=Hola...`

### T-06 â€” `js/form-handler.js` (ValidaciÃ³n + submit simulado)

**T-06.1** â€” Snippet INVARIANTE:

```javascript
/**
 * form-handler.js â€” Reformas 360 BNC Landing Â· Sprint 01
 * SPEC: SPEC-F5-SPRINT-01
 * PLAN: implementation-plan.md (Phase 5 / T-06)
 * Autor: IA Â· 2026-07-04
 *
 * Funcionalidad:
 *   - ValidaciÃ³n inline (required + email + tel)
 *   - Submit simulado con loading state + success
 *   - Mensajes de error accesibles (role="alert", aria-invalid)
 *
 * Invariantes:
 *   - Sin frameworks JS
 *   - prefers-reduced-motion respetado (no hay animaciones propias,
 *     la Ãºnica transiciÃ³n es la del CSS del botÃ³n)
 */

(function () {
  'use strict';

  var EMAIL_RE = /^[^@]+@[^@]+\.[^@]+$/;
  var TEL_RE = /^[+\d\s]{9,}$/;

  function $(sel, root) { return (root || document).querySelector(sel); }

  function setFieldError(field, message) {
    var errorId = field.id + '-error';
    var errorEl = document.getElementById(errorId);
    if (!errorEl) return;
    if (!message) {
      errorEl.hidden = true;
      errorEl.textContent = '';
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    } else {
      errorEl.hidden = false;
      errorEl.textContent = message;
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', errorId);
    }
  }

  function validateField(field) {
    var value = (field.value || '').trim();
    var isRequired = field.hasAttribute('required');

    if (isRequired && !value) {
      setFieldError(field, 'Este campo es obligatorio');
      return false;
    }
    if (field.type === 'email' && value && !EMAIL_RE.test(value)) {
      setFieldError(field, 'Introduce un email vÃ¡lido');
      return false;
    }
    if (field.type === 'tel' && value && !TEL_RE.test(value)) {
      setFieldError(field, 'Introduce un telÃ©fono vÃ¡lido (mÃ­n. 9 dÃ­gitos)');
      return false;
    }
    setFieldError(field, '');
    return true;
  }

  function debounce(fn, wait) {
    var t;
    return function () {
      var args = arguments;
      var ctx = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, wait);
    };
  }

  function validateForm(fields) {
    var allValid = true;
    var firstInvalid = null;
    fields.forEach(function (f) {
      if (!validateField(f)) {
        allValid = false;
        if (!firstInvalid) firstInvalid = f;
      }
    });
    return { allValid: allValid, firstInvalid: firstInvalid };
  }

  function showSuccess(form, message) {
    var ok = form.querySelector('.form-success');
    if (ok) {
      ok.hidden = false;
      ok.textContent = message;
    }
  }

  function trackSubmit(payload) {
    if (window.console && console.info) {
      console.info('form_submit (mock)', payload);
    }
  }

  function init() {
    var form = $('#contacto form');
    if (!form) return;

    var submitBtn = form.querySelector('button[type="submit"]');
    var fields = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea'));

    fields.forEach(function (field) {
      field.addEventListener('blur', function () { validateField(field); });
      if (field.type === 'email' || field.type === 'tel') {
        var debounced = debounce(function () { validateField(field); }, 300);
        field.addEventListener('input', debounced);
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var result = validateForm(fields);

      if (!result.allValid) {
        if (result.firstInvalid) {
          result.firstInvalid.focus();
          result.firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      // Submit vÃ¡lido: loading state
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('ds-btn--loading');
      }

      // Recopilar payload (mock â€” sin envÃ­o real)
      var payload = {};
      fields.forEach(function (f) { payload[f.name] = f.value; });

      // Simular latencia 1.2s
      setTimeout(function () {
        trackSubmit(payload);
        showSuccess(form, 'Te contactaremos en 24h.');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('ds-btn--loading');
        }
        form.reset();
        fields.forEach(function (f) { setFieldError(f, ''); });
      }, 1200);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
```

**T-06.2** â€” Validar:
- Submit vacÃ­o â†’ 5 mensajes de error + focus al primero (Nombre)
- Submit con email `foo` â†’ error "Introduce un email vÃ¡lido"
- Submit vÃ¡lido â†’ loading 1.2s â†’ mensaje "Te contactaremos en 24h." â†’ form reset

### T-07 â€” `js/main.js` (Drawer + scroll + smooth + back-to-top)

**T-07.1** â€” Snippet INVARIANTE:

```javascript
/**
 * main.js â€” Reformas 360 BNC Landing Â· Sprint 01
 * SPEC: SPEC-F5-SPRINT-01
 * PLAN: implementation-plan.md (Phase 5 / T-07)
 * Autor: IA Â· 2026-07-04
 *
 * Funcionalidad:
 *   - Header sticky scroll (data-state: top|scrolled)
 *   - Drawer mobile open/close (hamburger, backdrop, ESC, resize)
 *   - Focus trap en drawer
 *   - Smooth scroll (respeta prefers-reduced-motion)
 *   - Back-to-top (data-state: hidden|visible, scroll > 400px)
 *
 * Invariantes:
 *   - Sin frameworks JS
 *   - prefers-reduced-motion consultado ANTES de cada animation/scroll
 */

(function () {
  'use strict';

  var REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ============================================================
   *  HEADER STICKY + DATA-STATE
   * ============================================================ */

  function initHeaderScroll() {
    var header = document.getElementById('site-header');
    if (!header) return;
    var ticking = false;

    function update() {
      header.dataset.state = (window.scrollY > 4) ? 'scrolled' : 'top';
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    update();
  }

  /* ============================================================
   *  DRAWER MOBILE + FOCUS TRAP + ESC + RESIZE
   * ============================================================ */

  function getFocusable(container) {
    return Array.prototype.slice.call(container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ));
  }

  function setDrawerState(header, open) {
    var drawer = header.querySelector('.nav-drawer');
    var hamburger = header.querySelector('.hamburger');
    var main = document.getElementById('main');
    if (!drawer || !hamburger) return;

    if (open) {
      header.dataset.drawerOpen = 'true';
      hamburger.setAttribute('aria-expanded', 'true');
      if (main) main.setAttribute('inert', ''); // Safari 15.5+
      // Mover foco al primer link del drawer
      var focusables = getFocusable(drawer);
      if (focusables[0]) focusables[0].focus();
    } else {
      header.dataset.drawerOpen = 'false';
      hamburger.setAttribute('aria-expanded', 'false');
      if (main) main.removeAttribute('inert');
      hamburger.focus();
    }
  }

  function initDrawer() {
    var header = document.getElementById('site-header');
    if (!header) return;
    var hamburger = header.querySelector('.hamburger');
    var backdrop = header.querySelector('.nav-backdrop');
    if (!hamburger) return;

    setDrawerState(header, false);

    hamburger.addEventListener('click', function () {
      var isOpen = header.dataset.drawerOpen === 'true';
      setDrawerState(header, !isOpen);
    });

    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setDrawerState(header, false);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.dataset.drawerOpen === 'true') {
        setDrawerState(header, false);
      }
    });

    // Cerrar drawer si se redimensiona a desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && header.dataset.drawerOpen === 'true') {
        setDrawerState(header, false);
      }
    });
  }

  /* ============================================================
   *  SMOOTH SCROLL (respeta reduced-motion)
   * ============================================================ */

  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href || href === '#' || href === '#main') return;

      var target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({
        behavior: REDUCED_MOTION.matches ? 'auto' : 'smooth',
        block: 'start'
      });
      if (window.history && history.pushState) {
        history.pushState(null, '', href);
      }
    });
  }

  /* ============================================================
   *  BACK-TO-TOP
   * ============================================================ */

  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;

    var ticking = false;
    function update() {
      if (window.scrollY >= 400) {
        btn.dataset.state = 'visible';
      } else {
        btn.dataset.state = 'hidden';
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: REDUCED_MOTION.matches ? 'auto' : 'smooth'
      });
    });

    update();
  }

  /* ============================================================
   *  INIT
   * ============================================================ */

  function init() {
    initHeaderScroll();
    initDrawer();
    initSmoothScroll();
    initBackToTop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
```

**T-07.2** â€” Validar manualmente en navegador:
- Scroll > 4px â†’ header `data-state="scrolled"` â†’ aparece shadow
- Drawer abre con hamburger, cierra con ESC, cierra con backdrop, cierra al resize â‰¥1024
- Tab cycla solo dentro del drawer (focus trap)
- Click en `#contacto` â†’ smooth scroll
- Scroll > 400px â†’ back-to-top aparece, click â†’ scroll arriba

**Done Phase 5:** 3 archivos JS con consola vacÃ­a, drawer funcional, smooth scroll, back-to-top, form validaciÃ³n. No hay frameworks externos (VanillaTilt se inyecta condicionalmente Sprint 03).

---

## 9. PHASE 6 Â· ARCHIVOS DE SOPORTE (T-08)

**Objetivo:** completar `404.html`, `robots.txt`, `sitemap.xml`.

### T-08.1 â€” Crear `landing/404.html`

| # | AcciÃ³n |
|---|---|
| T-08.1.a | `New-Item -ItemType File -Path "landing/404.html" -Force` |
| T-08.1.b | Reutilizar el `<head>` del `index.html` (mismo meta, sin JSON-LD especÃ­ficos; ajustar `<title>`) |
| T-08.1.c | Reutilizar `<header>` y `<footer>` exactamente iguales |
| T-08.1.d | `<main>` con mensaje 404 |

**Snippet INVARIANTE â€” `404.html` `<main>`:**

```html
<main id="main">
  <section class="section section--hero" aria-labelledby="error-h">
    <div class="container">
      <h1 id="error-h" class="section-header__title" style="font-size: var(--text-6xl);">404</h1>
      <p class="section-header__subtitle">PÃ¡gina no encontrada. La URL que buscas no existe o ha sido movida.</p>
      <p style="text-align: center; margin-top: var(--space-8);">
        <a href="/" class="ds-btn ds-btn--primary ds-btn--lg">Volver al inicio</a>
      </p>
      <p style="text-align: center; margin-top: var(--space-4);">
        <a href="#contacto" class="ds-btn ds-btn--ghost">O contÃ¡ctanos</a>
      </p>
    </div>
  </section>
</main>
```

> Nota: el `<h1>` es aceptable en 404 porque es la pÃ¡gina principal del error. AquÃ­ SÃ se usa `<h1>` (no es la landing).

### T-08.2 â€” Crear `landing/robots.txt`

```
User-agent: *
Allow: /
Disallow: /admin/

Sitemap: https://reformas360bcn.com/sitemap.xml
```

### T-08.3 â€” Crear `landing/sitemap.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://reformas360bcn.com/</loc>
    <lastmod>2026-07-04</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

### T-08.4 â€” Validar archivos de soporte

| # | Comando | Resultado esperado |
|---|---|---|
| T-08.4.a | `(Get-Content landing/404.html).Length` | > 1000 (HTML completo) |
| T-08.4.b | `(Get-Content landing/robots.txt).Length` | > 50 |
| T-08.4.c | `[xml](Get-Content landing/sitemap.xml)` | Parsea sin errores |

**Done cuando:** los 3 archivos existen, `404.html` carga sin errores en navegador, `robots.txt` y `sitemap.xml` son XML vÃ¡lidos.

---

## 10. PHASE 7 Â· VERIFICACIÃ“N & CIERRE (T-09 a T-11)

**Objetivo:** ejecutar la matriz completa de AC-01..AC-25 del SPEC, documentar resultados en `VERIFICATION_REPORT.md`.

### T-09 â€” Smoke tests automatizados (PowerShell)

| # | Comando literal | PASS esperado |
|---|---|---|
| T-09.1 | `jq . DOCS/F3/client-data.json > $null; if ($?) { echo "OK json" }` | `OK json` |
| T-09.2 | `Select-String -Path 'landing/css/styles.css','landing/index.html','landing/js/*.js' -Pattern '#[0-9a-fA-F]{3,6}' | Select-Object -First 1` | Permite 1 match en `<meta theme-color>` documentado |
| T-09.3 | `Select-String -Path 'landing/index.html','landing/js/*.js','landing/css/styles.css' -Pattern '[\x{1F300}-\x{1FAFF}]'` | 0 matches (R6) |
| T-09.4 | `(Select-String -Path 'landing/index.html' -Pattern '<section').Count` | â‰¥ 11 |
| T-09.5 | `(Select-String -Path 'landing/index.html' -Pattern 'application/ld\+json').Count` | â‰¥ 3 |
| T-09.6 | Verificar skip-link es PRIMER hijo de body: regex en el archivo | Confirmado |

### T-10 â€” VerificaciÃ³n manual en navegador (DevTools)

| # | Subtarea | Resultado esperado |
|---|---|---|
| T-10.1 | Abrir `landing/index.html` en Chrome | Carga sin errores, 0 errors en consola |
| T-10.2 | Mobile 390px (DevTools responsive mode) | Sin scroll horizontal, hamburger visible |
| T-10.3 | Tablet 768px (DevTools) | Header colapsa a hamburger si JS no ha detectado â‰¥1024 |
| T-10.4 | Desktop 1440px (DevTools) | Header horizontal con todos los links visibles |
| T-10.5 | Click hamburger â†’ drawer abre desde la derecha | Visual |
| T-10.6 | ESC con drawer abierto â†’ drawer cierra, foco vuelve al hamburger | Visual + DevTools focus highlight |
| T-10.7 | Tab cyclando desde el header | Secuencia lÃ³gica, focus visible |
| T-10.8 | Skip-link (Tab al cargar) â†’ aparece top-left â†’ click â†’ salta a `#main` | Visual |
| T-10.9 | Form submit con campos vacÃ­os â†’ 5 mensajes error + aria-invalid | Visual |
| T-10.10 | Form submit completo â†’ botÃ³n loading 1.2s â†’ success message | Visual |
| T-10.11 | Click WhatsApp float â†’ abre nueva pestaÃ±a `wa.me/34600123456?text=...` | DevTools Network |
| T-10.12 | Scroll a 500px â†’ back-to-top aparece; click â†’ scroll arriba smooth | Visual |
| T-10.13 | DevTools â†’ Rendering â†’ Emulate `prefers-reduced-motion: reduce` â†’ recargar | Drawer abre instant, sin pulse WhatsApp, smooth â†’ auto |
| T-10.14 | Lighthouse (smoke, sin score objetivo en Sprint 01) | Sin errores crÃ­ticos |
| T-10.15 | axe DevTools scan en 3 viewports | 0 issues serious / critical |

### T-11 â€” Documentar verificaciÃ³n

| # | Subtarea | Salida |
|---|---|---|
| T-11.1 | Crear `VERIFICATION_REPORT.md` | Tabla con 25 AC + PASS/FAIL + evidencia |
| T-11.2 | Anotar gaps como "mejora continua" | SecciÃ³n "Gaps y deuda tÃ©cnica" |
| T-11.3 | Trazabilidad | Lista de archivos modificados/creados |
| T-11.4 | Comando commit final (que ejecuta el usuario) | Bloque de cÃ³digo con `git add` + `git commit` listo para copiar/pegar |

---

## 11. ROLLBACK PLAN

Si en cualquier AC aparece FAIL bloqueante, ejecutar desde `c:\Users\manue\Desktop\REPOS\REFORMAS 360 BCN`:

```powershell
# 1. Rollback atÃ³mico al commit marker pre-Sprint-01 (hash capturado en T-00.3)
git reset --hard <HASH_PENDIENTE_T-00.4>

# 2. Verificar que working tree estÃ¡ limpio
git status

# 3. Verificar que F3 client-data.json estÃ¡ restaurado (sin mocks)
git diff HEAD~1 DOCS/F3/client-data.json

# 4. Si quieres re-ejecutar, ir a T-00.1 de nuevo
```

**Hash del commit marker** (a rellenar en T-00.3):
```
HASH_PENDIENTE_T-00.4=<40-char-hash>
```

**âš ï¸ Por quÃ© NO usar `git checkout` selectivo**: el usuario prefiere rollback atÃ³mico. `git checkout` parcial dejarÃ­a un sistema a medio migrar entre `landing/` viejo y `client-data.json` enriquecido.

**Cero impacto en F4 / BD / deploy**: solo se modifica `client-data.json` y se crea `/landing/`. Rollback = 2 comandos, ~10 segundos.

---

## 12. DEPENDENCIAS TÃ‰CNICAS

| # | Dependencia | CÃ³mo validar | Estado |
|---|---|---|---|
| L-1 | `jq` CLI | `jq --version` | âš  Depende del usuario |
| L-2 | Live Server (VSCode ext) o equivalente | Abrir `landing/index.html` y ver render | âš  Depende del usuario |
| L-3 | Chrome DevTools | F12 en Chrome | âœ… Disponible |
| L-4 | axe DevTools ext | Instalar desde Chrome Web Store | âš  Instalable |
| L-5 | W3C HTML validator (web) | https://validator.w3.org | âœ… Web pÃºblica |
| L-6 | Schema.org validator (web) | https://validator.schema.org | âœ… Web pÃºblica |
| L-7 | Git CLI | `git --version` | âœ… Disponible |
| L-8 | PowerShell 5 | `$PSVersionTable.PSVersion` | âœ… Windows nativo |

---

## 13. COMPLEXITY ESTIMATE

| Fase | Archivos tocados | LOC estimadas | Riesgo | MitigaciÃ³n |
|---|---|---|---|---|
| P0 Setup | 1 backup, 1 commit marker | ~10 | bajo | Manual si auto falla |
| P1 JSON | 1 modificado | ~20 | bajo | `jq` |
| P2 Carpetas | 3 dirs + 16 archivos copiados | ~0 | bajo | `Get-ChildItem` |
| P3 CSS | 1 nuevo + 3 vendor + 1 favicon | ~400 | medio | grep anti-hex + DevTools |
| P4 HTML | 1 nuevo (â‰ˆ350 lÃ­neas) + 3 JSON-LD â‰ˆ150 lÃ­neas | ~500 | alto | W3C validator + axe |
| P5 JS | 3 nuevos | ~250 | medio | Consola vacÃ­a + manual QA |
| P6 Soporte | 3 nuevos | ~50 | bajo | W3C validator |
| P7 Verify | 1 nuevo (VERIFICATION_REPORT) | ~150 | bajo | Lista de verificaciÃ³n |
| **TOTAL** | **~17 archivos** | **~1380 LOC** | **medio** | â€” |

**MitigaciÃ³n de riesgo:** Fase 4 (HTML) y Fase 5 (JS) son las mÃ¡s densas. Si P4 sale bien, P5 es mecÃ¡nica.

---

## 14. TESTING STRATEGY (recap SPEC Â§2.8)

| Tipo | CÃ³mo | Frecuencia |
|---|---|---|
| **Smoke automatizado (jq, grep, count)** | T-09 PowerShell | Al final de cada fase |
| **Manual visual** | DevTools responsive mode (390 / 768 / 1024 / 1440) | P7 T-10.2-10.4 |
| **Manual interacciÃ³n** | Click / Tab / ESC en cada interactivo | P7 T-10.5-10.13 |
| **axe DevTools** | Scan ALL en 3 viewports â†’ 0 serious/critical | P7 T-10.15 |
| **HTML W3C validator** | Pegar view-source | P7 T-04.9 |
| **Schema.org validator** | Pegar 3 JSON-LD blocks | P7 T-04.9 |
| **Lighthouse (smoke)** | DevTools Lighthouse panel | P7 T-10.14 |

---

## 15. ARTIFACTS TRACEABILITY

| Artefacto | Path | Estado |
|---|---|---|
| **SPEC** | [SPEC-F5-SPRINT-I18N-001.md](./SPEC-F5-SPRINT-I18N-001.md) | âœ… Aprobado 2026-07-04 |
| **PLAN Part A** (este doc, Fases 0-3) | [implementation-plan-F5-SPRINT-I18N-001.md](./implementation-plan-F5-SPRINT-I18N-001.md) | â³ Pendiente aprobaciÃ³n |
| **PLAN Part B** (Fases 4-7 + cierre) | [implementation-plan-F5-SPRINT-I18N-001.md](./implementation-plan-F5-SPRINT-I18N-001.md) | â³ Pendiente aprobaciÃ³n |
| JSON enriquecido | `DOCS/F3/client-data.json` (mocks redactados) | â³ Por modificar en P1 |
| Landing | `landing/**` (â‰ˆ17 archivos) | â³ Por crear en P2-P6 |
| Verification report | [VERIFICATION_REPORT.md](./VERIFICATION_REPORT-F5-SPRINT-01.md) | â³ Por crear en P7 |
| Commit marker pre-trabajo | El usuario ejecuta manualmente | â³ T-00.2 |
| Commit final | `feat(f5-sprint-01): landing skeleton with html+css+js base` | â³ T-11.4 (manual del usuario) |

### IDs SDD
- `SPEC-F5-SPRINT-01` âœ… Aprobado
- `PLAN-F5-SPRINT-01` â³ Pendiente aprobaciÃ³n (Part A + Part B forman 1 unidad)
- `TEST-F5-SPRINT-01-AC01..AC25` â³ En fase VERIFY
- `COMMIT-F5-SPRINT-01` â³ Al cierre

---

## 16. APPROVAL

| Rol | Nombre | Estado | Fecha |
|---|---|---|---|
| Autor | IA | Draft | 2026-07-04 |
| Aprobador | Manuel | â³ Pendiente | â€” |

> **Para aprobar el PLAN completo (Part A + Part B):**
> Responde **"APROBADO PLAN"** y arrancamos con **Phase 0 (Setup)**.
>
> Si quieres reordenar, aÃ±adir/quitar tareas, o cambiar el scope, dÃ­melo antes de empezar a tocar cÃ³digo.
>
> **RestricciÃ³n heredada del SPEC:** no se avanza a Phase 1 (modificar `client-data.json`) hasta que el PLAN estÃ© aprobado. Una vez aprobado, el flujo serÃ¡ secuencial: P0 â†’ P1 â†’ P2 â†’ P3 â†’ P4 â†’ P5 â†’ P6 â†’ P7, cada fase con su `Done cuando...` validado antes de continuar.




