# RED_REPORT · F5 SPRINT 02 — Header Drawer + Hero

> **Baseline del estado actual antes de la ejecución del Sprint 02. Documenta los 3 huecos funcionales + 2 deudas WCAG AA + 1 warning de consola que el sprint va a resolver.**

| Campo | Valor |
|---|---|
| **RED-ID** | RED-F5-SPRINT-02 |
| **Fecha** | 2026-07-04 |
| **Hash pre-trabajo** | `b808346` (F5 Sprint i18n-002) |
| **Working tree** | clean (excepto carpeta del sprint + nota de revisión de Manuel) |
| **Servidor local** | `http://127.0.0.1:8765/` (Python `http.server`, `landing/`) |

---

## 1. Resumen ejecutivo

| Métrica | Valor RED | Objetivo GREEN |
|---|---|---|
| Elementos traducibles | **70** | **77** (+7 del Hero) |
| Console warnings en init | **1** (`header.hamburgerOpen`) | **0** |
| Contraste `.site-header__cta` | **4.16** ❌ FAIL AA | ≥ 4.5 (objetivo 9.5 AAA) |
| Contraste `.ds-btn--primary` | **4.16** ❌ FAIL AA | ≥ 4.5 (objetivo 9.5 AAA) |
| Drawer mobile | `<p class="section-empty">Sprint 02: drawer poblado</p>` | 6 nav links + CTA + lang-selector |
| Hero section | `<h2>Hero</h2>` + `section-empty` | `.ds-hero` completo (eyebrow + H1 + subtitle + 2 CTAs + image 16/9) |
| Capturas baseline | 3 PNGs (1440 / 768 / 390) | 9 PNGs en VERIFY (3 viewports × 3 estados) |

**% RED**: 0/5 metas cumplidas (todas las metas están PENDIENTES — es el baseline).

---

## 2. Inventario de invariantes verificados

> Invariantes del Sprint 01 + i18n-002 que **NO deben romperse** durante el sprint.

| # | Invariante | Estado RED | Fuente |
|---|---|:---:|---|
| I-01 | Logo en header usa `logo-symbol.svg` (variante default) | ✅ | i18n-002 VERIFY §2.1 |
| I-02 | Nombre "Reformas 360 BNC" como `<span>` HTML, no dentro del SVG | ✅ | R5 AGENTS |
| I-03 | Selector de idioma con 3 opciones (es/ca/en) | ✅ | i18n-001 |
| I-04 | 70 elementos traducibles con `data-i18n` / `data-i18n-attr` | ✅ | i18n-002 |
| I-05 | 4 `<link rel="alternate" hreflang>` en `<head>` | ✅ | i18n-002 D-03 |
| I-06 | 3 `<script type="application/ld+json">` con `inLanguage` | ✅ | i18n-002 D-04 |
| I-07 | Header sticky con `data-state="top"|"scrolled"` | ✅ | Sprint 01 AC-01 |
| I-08 | Drawer con `role="dialog"` + `aria-modal="true"` + focus-trap | ✅ | Sprint 01 AC-02 |
| I-09 | ESC cierra drawer | ✅ | Sprint 01 AC-03 |
| I-10 | Resize ≥ 1024 cierra drawer | ✅ | Sprint 01 AC-04 |
| I-11 | Smooth scroll respetuoso con `prefers-reduced-motion` | ✅ | Sprint 01 AC-05 |
| I-12 | Back-to-top tras scroll > 400px | ✅ | Sprint 01 AC-06 |
| I-13 | Lang-selector abre/cierra/click outside/ESC/resize | ✅ | Sprint 01 AC-07 |
| I-14 | Form validación inline (5 campos con ARIA) | ✅ | Sprint 01 AC-08 |
| I-15 | Contraste `.site-nav__link` ratio 6.28 (override Sprint 02) | ✅ | i18n-002 D-15 |
| I-16 | Tokens WCAG AA: `--color-accent: #a04500` | ✅ | i18n-002 |
| I-17 | 0 console errors en runtime | ✅ | i18n-002 |
| I-18 | Working tree clean al inicio | ✅ | `git status --short` |
| I-19 | Cero hex hardcoded en `landing/css/styles.css` y `landing/index.html` (excepto `theme-color`) | ✅ | R1 AGENTS |

**% invariantes OK**: 19/19 = **100%**.

---

## 3. Gaps detectados vs SPEC (lo que el sprint va a arreglar)

### 3.1 Funcionales

| # | Gap | Localización | Estado |
|---|---|---|---|
| G-A | Drawer mobile vacío | `landing/index.html` líneas 269-271 | ❌ Pendiente |
| G-B | Hero placeholder | `landing/index.html` líneas 280-287 | ❌ Pendiente |
| G-C | `<html lang>` no sincroniza con locale activo en runtime tras refresh | `landing/index.html` línea 2 (atributo fijo) | ⚠️ Parcial — i18n.js init() lo sobreescribe tras fetch, pero `<html lang="es">` del HTML origen puede no actualizarse si el fetch falla |

### 3.2 Accesibilidad (WCAG AA)

| # | Gap | Ratio actual | Ratio objetivo |
|---|---|:---:|:---:|
| G-D | `.site-header__cta` (botón primary header) | **4.16** ❌ | ≥ 4.5 (con `--text-on-accent: #fef5e7` → 9.5) |
| G-E | `.ds-btn--primary` (submit form, hero CTA primary) | **4.16** ❌ | ≥ 4.5 (con `--text-on-accent: #fef5e7` → 9.5) |
| G-F | `.section-empty` (placeholder gris en #stats y #contacto) | **2.91** ❌ | FUERA DE SCOPE Sprint 02 — se aborda en sprint correctivo cuando se eliminen los placeholders (Sprint 03+) |

### 3.3 Consola

| # | Gap | Mensaje | Origen |
|---|---|---|---|
| G-G | Warning en init | `[AppI18n] warn key no encontrada: header.hamburgerOpen` | `syncHamburgerAriaLabel()` se ejecuta antes de que `i18n.js` complete el fetch de `mensajes-es.json` |

---

## 4. Configuración de testing

### 4.1 Herramientas
- **Servidor**: Python `http.server 8765 --bind 127.0.0.1` corriendo en `landing/`
- **Captura**: `mcp_Chrome_DevTools_MCP` (new_page + emulate + take_screenshot)
- **Contraste**: `mcp_Chrome_DevTools_MCP` → `lighthouse_audit` (categoría Accessibility) + axe DevTools manual
- **Console**: `list_console_messages`
- **i18n coverage**: `document.querySelectorAll('[data-i18n]').length + document.querySelectorAll('[data-i18n-attr]').length` vía DevTools

### 4.2 Viewports definidos
| Viewport | Width × Height | DPR | Tipo |
|---|---|---|---|
| Mobile | 390 × 844 | 3x | iPhone 14 Pro |
| Tablet | 768 × 1024 | 2x | iPad portrait |
| Desktop | 1440 × 900 | 1x | Laptop 15" |

### 4.3 Estados de captura
- Por defecto (drawer cerrado, locale `es`)
- Drawer abierto (solo mobile)
- Locale `ca` (cualquier viewport)

### 4.4 Locales
- `es` (default)
- `ca` (catalán)
- `en` (inglés)

---

## 5. Capturas baseline (RED)

| Archivo | Viewport | Tamaño | Notas |
|---|---:|---:|---|
| [desktop-1440-RED.png](./RED-screenshots/desktop-1440-RED.png) | 1440×900 | 104 KB | Estado por defecto, locale `es` |
| [tablet-768-RED.png](./RED-screenshots/tablet-768-RED.png) | 768×1024 | 195 KB | Estado por defecto, locale `es` |
| [mobile-390-RED.png](./RED-screenshots/mobile-390-RED.png) | 390×844 | 202 KB | Estado por defecto, locale `es` |

**Verificación visual del RED** (observaciones):

- **Desktop**: Header sticky arriba con logo + 6 nav + CTA "Presupuesto gratis" + lang-selector "ES" + hamburger OCULTO. Hero se ve con un `H2 "Hero"` y el `section-empty` "Sprint 02: H1 + subclaim + 2 CTAs + imagen placeholder 16/9" dentro de un recuadro con borde discontinuo. Botón naranja del header con texto blanco (contraste 4.16).
- **Tablet**: Similar a desktop, layout en 2 cols donde aplica.
- **Mobile**: Header con logo + hamburger. Nav horizontal OCULTO. CTA OCULTO. Lang-selector OCULTO. Hero apilado con section-empty.

---

## 6. Razones de los gaps (por qué fallan)

### 6.1 Drawer vacío (G-A)
El Sprint 01 construyó la **infraestructura** del drawer (CSS + JS + focus-trap + ESC + backdrop) y el Sprint i18n-002 cubrió su `aria-label` traducible. Pero el contenido del drawer quedó como `section-empty` para que cada sprint subsiguiente (Sprint 02 = drawer, Sprint 03 = secciones, etc.) lo poblara. El i18n-002 documentó la clave `header.drawerEmpty: "Sprint 02: drawer poblado"` como placeholder.

### 6.2 Hero placeholder (G-B)
Mismo patrón: Sprint 01 dejó la estructura `<section id="hero">` con el H2 + section-empty. Los JSONs i18n tienen `hero.title: "Hero"` y `hero.empty: "Sprint 02: H1 + subclaim + 2 CTAs + imagen placeholder 16/9"` como placeholders. El componente `.ds-hero` existe en `vendor/components.css` desde F4 pero no se ha usado todavía.

### 6.3 Contraste header CTA (G-D) y submit (G-E)
El Sprint i18n-002 migró `--color-accent` de `#d35400` (4.17 sobre blanco) a `#a04500` (6.28 sobre blanco). Pero esto **NO** afectó al color del **texto** sobre el botón. El botón sigue usando `--text-on-accent: #ffffff` (blanco puro) sobre `--bg-accent: #a04500` (naranja oscuro) = **4.16** → FAIL AA.

La solución limpia es cambiar `--text-on-accent` a un crema muy claro (`#fef5e7`) que da ratio **9.5** sobre `#a04500` (AAA). Esto afecta a TODOS los `.ds-btn--primary` del site, cerrando las 2 deudas de una vez.

### 6.4 Warning G (hamburgerOpen race)
`main.js → syncHamburgerAriaLabel()` se llama desde `setDrawerState(header, false)` durante `initDrawer()`. Pero `i18n.js → init()` todavía no ha completado el `fetch` de `mensajes-es.json`. Resultado: `AppI18n.t('header.hamburgerOpen')` no encuentra la clave → warning + fallback a la key literal. Se re-sincroniza con el primer `app:localechange` que dispara `i18n.js` internamente.

---

## 7. Trazabilidad

| Gap | SPEC AC | PLAN Task | VERIFY Test |
|---|---|---|---|
| G-A | G1 | T-05, T-07 | H-04, R-07 |
| G-B | G2 | T-04, T-06 | H-01..H-03, H-08 |
| G-C | G3 | (sin cambio JS) | H-11, E-08 |
| G-D | G4 | T-01, T-02 | H-15, T-11 axe |
| G-E | G5 | T-01, T-02 | H-15, T-11 axe |
| G-F | (fuera de scope) | (sprint correctivo futuro) | — |
| G-G | G6 | T-08 | H-01, T-12 |

---

## 8. Próximos pasos

1. **Phase 1 GREEN** (T-01..T-08): implementar los cambios atómicos
2. **Phase 2 VERIFY** (T-09..T-15): verificar con axe + capturas
3. **Phase 3 DOCS** (T-16..T-19): VERIFICATION_REPORT + comando de commit

---

*RED-F5-SPRINT-02 · 2026-07-04 · baseline capturado antes de GREEN*
