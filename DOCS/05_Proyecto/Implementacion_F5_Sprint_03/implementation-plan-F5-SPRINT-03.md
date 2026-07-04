# implementation-plan · F5 SPRINT 03 — Secciones de contenido

> **Plan operativo para implementar el SPEC-F5-SPRINT-03 (Segmentos + Servicios + Proceso + Portfolio + Testimonios). Estructura derivada del patrón Panel Administrador (R1..RN + skills + fases atómicas + rollback + testing).**

| Campo | Valor |
|---|---|
| **PLAN-ID** | PLAN-F5-SPRINT-03 |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-04 |
| **SPEC vinculada** | [SPEC-F5-SPRINT-03.md](./SPEC-F5-SPRINT-03.md) ✅ Aprobada |
| **Framework** | SDD v1.2 + AGENTS.md F5 |
| **Estado** | ⏳ PENDIENTE firma de Manuel antes de GREEN |

---

## 1. REGLAS DURAS (NO NEGOCIABLES)

> Heredadas del AGENTS.md F5. Cualquier task que las viole es **INVÁLIDA** y debe rehacerse.

| ID | Regla | Validación |
|---|---|---|
| **R1** | Cero hex hardcoded en `landing/css/styles.css` ni `landing/index.html` (fuera de `theme/tokens.css` y `theme/scaffold.css`) | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html` → 0 |
| **R2** | Sin Tailwind. CSS puro con variables de `theme/tokens.css` | Inspección visual del CSS |
| **R3** | Cero dependencias npm nuevas. Solo Google Fonts + VanillaTilt (si Sprint 03 lo requiere — no aplica) | `package.json` no se toca |
| **R4** | Cero datos inventados. Todo desde `DOCS/F3/client-data.json`. `null` → placeholder + `<!-- PENDIENTE -->` | Diff manual vs `client-data.json` |
| **R5** | Nombre del logo "Reformas 360 BNC" como `<span class="logo__name">` (no dentro del SVG) | Inspección HTML header (ya validado Sprint 02) |
| **R6** | No se salta fases SDD: este PLAN solo ejecuta RED → GREEN → REFACTOR → VERIFY | Checklist de fases |
| **R7** | Cero emojis en código fuente (`landing/index.html`, `styles.css`, JS) | `grep -P '[\x{1F300}-\x{1F9FF}]' landing/index.html landing/css/styles.css landing/js/*.js` → 0 |
| **R8** | `prefers-reduced-motion: reduce` desactiva TODA animación/transition | DevTools Rendering + manual |
| **R9** | 3 breakpoints únicamente: `≤ 767` (mobile), `768–1023` (tablet), `≥ 1024` (desktop) | `grep -E '@media.*(min-width|max-width)' landing/css/styles.css` |
| **R10** | Mobile-first. CSS escrito para mobile primero, media queries hacia arriba | Inspección orden CSS |
| **R11** | Cero tokens nuevos sin pasar por F4. Solo se usan los tokens existentes en `theme/tokens.css` | Diff de tokens.css → 0 cambios |
| **R12** | Placeholders `<!-- PENDIENTE -->` NO se borran sin dato real | `grep -n 'PENDIENTE' landing/index.html` |
| **R13** | Cero `git commit` automático. El agente entrega el comando, Manuel ejecuta | Confirmar que no se llama `git commit` |
| **R14** | Cero `git stash` | Confirmar |

**Reglas Sprint 03 específicas** (derivadas de la SPEC):

| ID | Regla | Validación |
|---|---|---|
| **R-S3-01** | Naming: section-level sin prefijo (`.segmento-card`, `.service-card`, `.process-step`, `.portfolio-card`, `.testimonial-card`, `.filter-btn`) | `grep -E 'class="ds-(segmento\|service\|portfolio\|testimonial)' landing/index.html` → 0 |
| **R-S3-02** | i18n completo en 3 idiomas para las 5 secciones (es, ca, en). Cero strings hardcoded | `grep -E '>[A-Z][a-z]+ [a-z]+<' landing/index.html` (heurística de strings no traducidos) |
| **R-S3-03** | Filtros Portfolio: 6 botones (Todos + Particulares + Comunidades + Cocinas + Baños + Empresas) | `grep -c 'data-filter=' landing/index.html` → 6 |
| **R-S3-04** | Portfolio: cada `.portfolio-card` tiene `data-categories` con todos los tipos/filtros a los que pertenece | `grep -c 'data-categories=' landing/index.html` → 6 |
| **R-S3-05** | Testimonios: 5 cards en grid 3+2 (3 primera fila + 2 segunda fila centrados) | DevTools responsive |
| **R-S3-06** | Proceso: 4 steps con línea conectora en desktop (≥1024px), oculta en mobile/tablet | Inspección CSS |
| **R-S3-07** | Avatar testimonios: iniciales del nombre en círculo 48×48 con `--bg-overlay-l3` | Inspección HTML + CSS |
| **R-S3-08** | Placeholder portfolio: SVG 4:3 con icono genérico (no emoji) | Inspección SVG + grep emojis |
| **R-S3-09** | JS Portfolio: degradación elegante (sin JS → 6 cards siempre visibles, filtros sin handler) | DevTools Network block JS |
| **R-S3-10** | `aria-pressed` en filter buttons; `role="status"` en portfolio-empty | Inspección HTML |

---

## 2. SKILLS INVOCADAS POR FASE

| Fase | Skill | Propósito |
|---|---|---|
| Phase 0 (Setup) | `verification-before-completion` | Confirmar baseline visual antes de tocar código |
| Phase 1 (i18n) | — | Expansión manual de JSONs (no skill específica) |
| Phase 2 (Assets) | `frontend-design` o `ui-ux-pro-max` (consulta opcional) | Validar SVG placeholder con la dirección estética del F4 |
| Phase 3-7 (HTML) | `web-dev` (no aplica — no es nueva web) | — |
| Phase 8 (CSS) | `web-dev` (no aplica) | — |
| Phase 9 (JS) | `web-dev` (no aplica) | — |
| Phase 11 (Refactor) | `sdd-framework-v1-2` §Refactor | Mejoras de legibilidad sin cambio de comportamiento |
| Phase 12 (Verify) | `verification-before-completion` | Validar DoD completo antes de declarar DONE |

---

## 3. PHASE 0 — SETUP & INVENTARIO

### T-0.1 · Verificar estado actual de `landing/index.html`

**Acción**: leer líneas 1-475 de `landing/index.html` y confirmar que las 5 secciones objetivo tienen solo `<header class="section-header">` sin contenido.

**Salida verificable**: 
- `#segmentos` → solo `<header>` + `<h2>` + `<p>`, sin `<ul>` ni `<li>`.
- `#servicios` → solo `<header>`, sin grid.
- `#proceso` → solo `<header>`, sin steps.
- `#portfolio` → solo `<header>`, sin filtros ni grid.
- `#testimonios` → solo `<header>`, sin grid.

**Done when**: las 5 secciones están vacías como confirma el SPEC §1.1.

### T-0.2 · Crear carpetas de artefactos

**Acción**: crear las siguientes carpetas (si no existen):
- `DOCS/05_Proyecto/Implementacion_F5_Sprint_03/RED-screenshots/`
- `DOCS/05_Proyecto/Implementacion_F5_Sprint_03/VERIFY-screenshots/`

**Salida verificable**: 2 carpetas creadas.

### T-0.3 · Capturas baseline (RED)

**Acción**: tomar capturas de pantalla de la landing actual en 3 viewports (390px, 768px, 1440px) y depositarlas en `RED-screenshots/`. Especialmente las 5 secciones vacías.

**Salida verificable**: 
- `RED-screenshots/landing-390-initial.png`
- `RED-screenshots/landing-768-initial.png`
- `RED-screenshots/landing-1440-initial.png`
- (opcional) `RED-screenshots/segmentos-empty-1440.png` y similares por sección.

**Done when**: las 5 secciones se ven como placeholders vacíos (solo `<header>`).

### T-0.4 · Confirmar inventario de tokens disponibles

**Acción**: leer `landing/css/vendor/tokens.css` y confirmar que las siguientes variables existen:
- Colores: `--bg-base`, `--bg-surface`, `--bg-base-secondary`, `--bg-accent`, `--bg-brand`, `--text-on-accent`, `--text-on-brand`, `--text-primary`, `--text-secondary`, `--text-tertiary`, `--border-default`, `--border-accent`, `--border-focus`, `--color-warning`, `--icon-accent`, `--bg-overlay-l1`, `--bg-overlay-l2`, `--bg-overlay-l3`.
- Espaciado: `--space-1` a `--space-12` (verificar rango).
- Tipografía: `--font-heading`, `--font-body`, `--text-xs` a `--text-xl`, `--weight-bold`, `--weight-semibold`, `--leading-relaxed`, `--tracking-wide`, `--tracking-wider`.
- Radios: `--radius-sm`, `--radius-md`, `--radius-input`, `--radius-full`.
- Sombras: `--shadow-card`, `--shadow-hover`.
- Animaciones: `--duration-fast`, `--duration-base`, `--ease-default`.

**Salida verificable**: lista de variables confirmadas.

**Riesgo**: si alguna variable crítica no existe (ej: `--color-warning` para las estrellas de testimonios), se documenta aquí y se reabre F4 (fuera de scope Sprint 03). **Workaround provisional**: usar `--text-warning` o equivalente existente. Si no hay equivalente, abrir issue F4.

### T-0.5 · Confirmar iconos disponibles

**Acción**: listar `landing/graphic/icons/` y verificar los 10 iconos disponibles:
- `icon-arrow-right.svg`, `icon-check.svg`, `icon-chevron-down.svg`, `icon-chevron-right.svg`, `icon-close.svg`, `icon-location.svg`, `icon-mail.svg`, `icon-menu.svg`, `icon-phone.svg`, `icon-whatsapp.svg`.

**Salida verificable**: 10 archivos `.svg` confirmados.

**Mapeo de servicios a iconos** (Q3, ya definido en SPEC Anexo A):
- Reforma integral → `icon-check` (✓ existe)
- Reforma cocinas → `icon-arrow-right` (✓ existe)
- Reforma baños → `icon-arrow-right` (✓ existe, mismo icono)
- Pintura → `icon-chevron-right` (✓ existe)
- Comunidades → `icon-location` (✓ existe)
- Empresas → `icon-mail` (✓ existe)

**Done when**: 6 mapeos confirmados con iconos existentes.

### T-0.6 · Inventario de i18n actual

**Acción**: leer `landing/i18n/mensajes-{es,ca,en}.json` y confirmar:
- `segmentos.{title,subtitle}` existe en los 3 archivos.
- `servicios.title` existe en los 3 archivos.
- `proceso.title` existe en los 3 archivos.
- `portfolio.title` existe en los 3 archivos.
- `testimonios.title` existe en los 3 archivos.
- `common.*` no existe (se crea en Phase 1).

**Salida verificable**: tabla de claves existentes.

---

## 4. PHASE 1 — EXPANSIÓN i18n (es, ca, en)

### T-1.1 · Expandir `mensajes-es.json`

**Acción**: añadir las siguientes claves (basado en SPEC §3.1-3.5):

```json
{
  "segmentos": {
    "items": {
      "particulares": { "title": "...", "desc": "...", "cta": "Ver servicios" },
      "comunidades": { "title": "...", "desc": "...", "cta": "Ver más", "badge": "Servicio destacado" },
      "empresas": { "title": "...", "desc": "...", "cta": "Ver servicios" }
    }
  },
  "servicios": {
    "subtitle": "...",
    "items": {
      "reforma-integral": { "title": "...", "desc": "..." },
      "reforma-cocinas": { "title": "...", "desc": "..." },
      "reforma-banos": { "title": "...", "desc": "..." },
      "pintura-acabados": { "title": "...", "desc": "..." },
      "comunidades": { "title": "...", "desc": "..." },
      "empresas": { "title": "...", "desc": "..." }
    }
  },
  "proceso": {
    "subtitle": "...",
    "steps": {
      "1": { "title": "Contacto", "desc": "..." },
      "2": { "title": "Visita gratuita", "desc": "..." },
      "3": { "title": "Presupuesto cerrado", "desc": "..." },
      "4": { "title": "Ejecución", "desc": "..." }
    }
  },
  "portfolio": {
    "subtitle": "...",
    "filtersAriaLabel": "Filtrar proyectos por categoría",
    "filters": { "todos": "Todos", "particulares": "Particulares", "comunidades": "Comunidades", "cocinas": "Cocinas", "banos": "Baños", "empresas": "Empresas" },
    "types": { "reforma-integral": "...", "reforma-cocinas": "...", "reforma-banos": "...", "pintura-acabados": "...", "comunidades": "...", "empresas": "..." },
    "items": {
      "1": { "title": "...", "desc": "...", "zona": "Eixample, Barcelona", "duracion": "8 semanas" },
      "2": { "title": "...", "desc": "...", "zona": "Gràcia, Barcelona", "duracion": "6 semanas" },
      "3": { "title": "...", "desc": "...", "zona": "...", "duracion": "10 semanas" },
      "4": { "title": "...", "desc": "...", "zona": "...", "duracion": "5 semanas" },
      "5": { "title": "...", "desc": "...", "zona": "...", "duracion": "..." },
      "6": { "title": "...", "desc": "...", "zona": "...", "duracion": "14 semanas" }
    },
    "empty": "No hay proyectos en esta categoría todavía."
  },
  "testimonios": {
    "subtitle": "...",
    "ratingAriaLabel": "5 estrellas sobre 5",
    "items": {
      "1": { "name": "María G.", "service": "Reforma integral · Eixample", "quote": "..." },
      "2": { "name": "Jordi M.", "service": "Reforma comunidades · Sant Martí", "quote": "..." },
      "3": { "name": "Anna P.", "service": "Reforma cocinas · Sarrià", "quote": "..." },
      "4": { "name": "Carles F.", "service": "Reforma baños · Gràcia", "quote": "..." },
      "5": { "name": "Laia S.", "service": "Reforma oficinas · Eixample", "quote": "..." }
    }
  },
  "common": {
    "ctaVerMas": "Ver más",
    "ctaPedirPresupuesto": "Pedir presupuesto"
  }
}
```

**Copy rules** (de SPEC §1.6 Q4 y Anexo B):
- `proceso.steps.*.desc`: copy derivado de `faq[6]` y `user-flow.md`. NO inventar claims.
- `portfolio.items.*.zona`: barrios catalanes en su forma original (Eixample, Gràcia, Sarrià, Sant Martí, Sants).
- `testimonios.items.*.name`: nombres propios en su forma original.
- `testimonios.items.*.service`: tipo de servicio se traduce; barrio NO.

**Salida verificable**: `mensajes-es.json` con ~100 líneas nuevas (sumando las 5 secciones + `common`).

**Done when**: JSON parsea sin errores (validar con `node -e "JSON.parse(require('fs').readFileSync('landing/i18n/mensajes-es.json'))"`).

### T-1.2 · Traducir a `mensajes-ca.json`

**Acción**: replicar la estructura de T-1.1 con traducciones catalanas.

**Reglas de traducción**:
- `semanas` → `setmanes`
- "5 estrellas sobre 5" → "5 estrelles sobre 5"
- Nombres propios y barrios catalanes: mantener originales.
- Tipos de servicio: traducir.
  - "Reforma integral" → "Reforma integral"
  - "Reforma cocinas" → "Reforma de cuines"
  - "Reforma baños" → "Reforma de banys"
  - "Pintura y acabados" → "Pintura i acabats"
  - "Comunidades de vecinos" → "Comunitats de veïns"
  - "Empresas y locales" → " Empreses i locals"

**Salida verificable**: `mensajes-ca.json` con misma estructura y traducciones catalanas.

### T-1.3 · Traducir a `mensajes-en.json`

**Acción**: replicar la estructura con traducciones inglesas.

**Reglas**:
- `semanas` → `weeks`
- "5 estrellas sobre 5" → "5 stars out of 5"
- Nombres propios: mantener originales (convención internacional).
- Barrios catalanes: mantener (son topónimos locales reconocidos).
- Tipos de servicio: traducir.
  - "Reforma integral" → "Full renovation"
  - "Reforma cocinas" → "Kitchen renovation"
  - "Reforma baños" → "Bathroom renovation"
  - "Pintura y acabados" → "Painting and finishes"
  - "Comunidades de vecinos" → "Homeowner associations"
  - "Empresas y locales" → "Businesses and commercial premises"

**Salida verificable**: `mensajes-en.json` con misma estructura y traducciones inglesas.

### T-1.4 · Verificar i18n loader

**Acción**: leer `landing/js/i18n.js` y confirmar que el loader itera sobre las claves nuevas sin warnings.

**Validación**: 
```bash
node -e "const json = require('./landing/i18n/mensajes-es.json'); console.log(Object.keys(json));"
```

**Salida verificable**: console muestra `segmentos`, `servicios`, `proceso`, `portfolio`, `testimonios`, `common`.

**Done when**: las 6 secciones + `common` están disponibles en el namespace global del loader.

### T-1.5 · Test cambio locale

**Acción**: arrancar dev server, cargar landing, cambiar locale de `es` → `ca` → `en`, verificar que las secciones traducen (aunque el HTML aún no use `data-i18n` para las claves nuevas, el locale change no debe romper nada).

**Salida verificable**: no console errors; locale persists en memoria.

**Done when**: 0 warnings en Console tras 3 cambios de locale.

---

## 5. PHASE 2 — ASSETS

### T-2.1 · Crear SVG placeholder Portfolio

**Acción**: crear `landing/graphic/placeholders/project-placeholder.svg` con:
- viewBox 400×300 (4:3)
- Icono genérico (casa, edificio, o forma abstracta) centrado
- Color via `currentColor` o `var(--bg-overlay-l2)` (no hardcoded)
- Sin texto, sin logos, sin emojis

**Salida verificable**: archivo SVG 4:3, parseable, color via variable.

**Plantilla**:
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
  <rect x="40" y="60" width="320" height="200" rx="8" stroke-opacity="0.2"/>
  <path d="M120 180 L200 100 L280 180 M150 180 V240 H250 V180" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

**Done when**: SVG abre en navegador; se ve con color heredado del contenedor.

### T-2.2 · Estrellas SVG para testimonios

**Acción**: definir el SVG de estrella inline (5 veces por card) en el HTML directamente, NO como archivo separado. Cada path es 1 estrella; 5 estrellas por card.

**Plantilla inline** (en el HTML de cada `.testimonial-card__rating`):
```html
<svg class="testimonial-card__star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
</svg>
```

**Color**: heredado de `.testimonial-card__star { color: var(--color-warning); }` (R-S3-01). Si `--color-warning` no existe, fallback a `--icon-accent` o `--text-on-accent` con verificación manual.

**Salida verificable**: 5 SVG inline por card × 5 cards = 25 estrellas inline en el HTML.

---

## 6. PHASE 3 — HTML: SEGMENTOS

### T-3.1 · Añadir `<ul class="segmentos-grid">` con 3 cards

**Acción**: en `landing/index.html`, dentro de `<section id="segmentos">`, reemplazar el contenido (dejando `<header class="section-header">`) por:

```html
<ul class="segmentos-grid" role="list">
  <li class="segmento-card">...</li>
  <li class="segmento-card segmento-card--featured">...</li>
  <li class="segmento-card">...</li>
</ul>
```

**Detalle de cada card** (de SPEC §3.1):
- `.segmento-card__icon` con SVG (home, building, briefcase).
- `.segmento-card__title` (H3) con `data-i18n="segmentos.items.{particulares|comunidades|empresas}.title"`.
- `.segmento-card__desc` con `data-i18n="segmentos.items.{...}.desc"`.
- `.segmento-card__cta` con clase `.ds-btn .ds-btn--ghost-accent` (Particulares, Empresas) o `.ds-btn .ds-btn--primary` (Comunidades, destacado) y `data-i18n="segmentos.items.{...}.cta"`.

**Card destacada (Comunidades)**:
- Clase adicional: `segmento-card--featured`.
- Badge: `<span class="segmento-card__badge" data-i18n="segmentos.items.comunidades.badge">Servicio destacado</span>`.

**Salida verificable**: 3 `<li class="segmento-card">` en `<ul class="segmentos-grid">`.

### T-3.2 · Verificar `data-i18n` en todas las cadenas

**Acción**: confirmar que no hay strings en español hardcoded en el HTML de segmentos (excepto el `badge` inicial que se reemplaza por i18n en runtime).

**Validación**: `grep -A 5 'id="segmentos"' landing/index.html` para inspección visual.

**Done when**: cada texto traducible tiene `data-i18n`.

---

## 7. PHASE 4 — HTML: SERVICIOS

### T-4.1 · Añadir `<ul class="servicios-grid">` con 6 cards

**Acción**: en `<section id="servicios">`, añadir 6 `<li class="service-card">`. Cada card:
- `<a href="#contacto" class="service-card__link" data-service-id="reforma-{integral|cocinas|banos}">` o `pintura-acabados` o `comunidades` o `empresas`.
- `.service-card__icon` con SVG (mapeo de Q3: check, arrow-right, arrow-right, chevron-right, location, mail).
- `.service-card__title` con `data-i18n="servicios.items.{slug}.title"`.
- `.service-card__desc` con `data-i18n="servicios.items.{slug}.desc"`.
- `.service-card__arrow` con SVG arrow-right pequeño.

**Orden de los 6 servicios** (de `client-data.json → servicios[]`):
1. `reforma-integral` (slug: `reforma-integral`)
2. `reforma-cocinas` (slug: `reforma-cocinas`)
3. `reforma-banos` (slug: `reforma-banos`)
4. `pintura-acabados` (slug: `pintura-acabados`)
5. `comunidades` (slug: `comunidades`)
6. `empresas` (slug: `empresas`)

**Salida verificable**: 6 cards renderizadas en desktop (3×2 grid).

---

## 8. PHASE 5 — HTML: PROCESO

### T-5.1 · Añadir `<ol class="proceso-steps">` con 4 steps

**Acción**: en `<section id="proceso">`, añadir 4 `<li class="process-step">`. Cada step:
- `.process-step__number` con texto "1" / "2" / "3" / "4" (no en i18n — es ordinal, no traducible).
- `.process-step__title` con `data-i18n="proceso.steps.{n}.title"`.
- `.process-step__desc` con `data-i18n="proceso.steps.{n}.desc"`.

**Orden**:
1. Contacto
2. Visita gratuita
3. Presupuesto cerrado
4. Ejecución

**Nota accesibilidad**: el `<ol>` da orden semántico correcto. `aria-hidden="true"` en el número para que screen readers lean solo título + descripción.

**Salida verificable**: 4 steps en desktop (4×1 grid con línea conectora).

---

## 9. PHASE 6 — HTML: PORTFOLIO + FILTROS

### T-6.1 · Añadir `<div class="portfolio-filters">` con 6 botones

**Acción**: en `<section id="portfolio">` (después de `<header>`), añadir:

```html
<div class="portfolio-filters" role="group" data-i18n-attr="aria-label:portfolio.filtersAriaLabel">
  <button type="button" class="filter-btn filter-btn--active" data-filter="todos" aria-pressed="true" data-i18n="portfolio.filters.todos">Todos</button>
  <button type="button" class="filter-btn" data-filter="particulares" aria-pressed="false" data-i18n="portfolio.filters.particulares">Particulares</button>
  <button type="button" class="filter-btn" data-filter="comunidades" aria-pressed="false" data-i18n="portfolio.filters.comunidades">Comunidades</button>
  <button type="button" class="filter-btn" data-filter="cocinas" aria-pressed="false" data-i18n="portfolio.filters.cocinas">Cocinas</button>
  <button type="button" class="filter-btn" data-filter="banos" aria-pressed="false" data-i18n="portfolio.filters.banos">Baños</button>
  <button type="button" class="filter-btn" data-filter="empresas" aria-pressed="false" data-i18n="portfolio.filters.empresas">Empresas</button>
</div>
```

**Salida verificable**: 6 `<button>` con `data-filter` correcto.

### T-6.2 · Añadir `<ul class="portfolio-grid">` con 6 cards

**Acción**: añadir 6 `<li class="portfolio-card">` con `data-categories` (de SPEC Anexo D).

**Mapeo `data-categories`** (de SPEC Anexo D, ya validado):

| Card (id de `portafolio[]`) | Slug del tipo | `data-categories` |
|---|---|---|
| 1 | reforma-integral | `reforma-integral reforma-cocinas reforma-banos particulares` |
| 2 | reforma-cocinas | `reforma-cocinas particulares` |
| 3 | comunidades | `comunidades` |
| 4 | reforma-banos | `reforma-banos particulares` |
| 5 | empresas | `empresas` |
| 6 | comunidades | `comunidades` |

**Estructura de cada card**:
```html
<li class="portfolio-card" data-categories="...">
  <article class="portfolio-card__inner">
    <div class="portfolio-card__image">
      <img src="graphic/placeholders/project-placeholder.svg" alt="" aria-hidden="true" class="portfolio-card__img" loading="lazy">
      <span class="portfolio-card__type" data-i18n="portfolio.types.{slug}">...</span>
    </div>
    <div class="portfolio-card__body">
      <h3 class="portfolio-card__title" data-i18n="portfolio.items.{id}.title">...</h3>
      <p class="portfolio-card__desc" data-i18n="portfolio.items.{id}.desc">...</p>
      <ul class="portfolio-card__meta" role="list">
        <li class="portfolio-card__meta-item" data-i18n="portfolio.items.{id}.zona">...</li>
        <li class="portfolio-card__meta-item" data-i18n="portfolio.items.{id}.duracion">...</li>
      </ul>
    </div>
  </article>
</li>
```

**Done when**: 6 cards con `data-categories` correctos y `loading="lazy"` en cada `<img>`.

### T-6.3 · Añadir empty state

**Acción**: añadir `<p class="portfolio-empty" hidden role="status" data-i18n="portfolio.empty">No hay proyectos en esta categoría todavía.</p>` al final del contenedor de Portfolio.

**Salida verificable**: 1 elemento con `hidden` por defecto y `role="status"`.

---

## 10. PHASE 7 — HTML: TESTIMONIOS

### T-7.1 · Añadir `<ul class="testimonios-grid">` con 5 cards

**Acción**: en `<section id="testimonios">`, añadir 5 `<li class="testimonial-card">`.

**Estructura de cada card** (de SPEC §3.5):
```html
<li class="testimonial-card">
  <article class="testimonial-card__inner">
    <div class="testimonial-card__header">
      <div class="testimonial-card__avatar" aria-hidden="true">MG</div>
      <div class="testimonial-card__rating" role="img" aria-label="5 estrellas sobre 5">
        <svg class="testimonial-card__star" ...>...</svg>
        <!-- 5 veces -->
      </div>
    </div>
    <blockquote class="testimonial-card__quote">
      <p data-i18n="testimonios.items.{id}.quote">...</p>
      <footer class="testimonial-card__cite">
        <cite class="testimonial-card__name" data-i18n="testimonios.items.{id}.name">María G.</cite>
        <span class="testimonial-card__service" data-i18n="testimonios.items.{id}.service">Reforma integral · Eixample</span>
      </footer>
    </blockquote>
  </article>
</li>
```

**Iniciales de avatar** (de los nombres en `client-data.json`):
- María G. → MG
- Jordi M. → JM
- Anna P. → AP
- Carles F. → CF
- Laia S. → LS

**Salida verificable**: 5 cards con avatar 48×48, 5 estrellas SVG, `<blockquote>` con `<cite>`.

**Nota importante**: el `aria-label` del `.testimonial-card__rating` debe tener `data-i18n-attr="aria-label:testimonios.ratingAriaLabel"` para traducir correctamente.

---

## 11. PHASE 8 — CSS SECTION-LEVEL

### T-8.1 · Añadir CSS para Segmentos

**Acción**: en `landing/css/styles.css`, después del bloque de `.stats-grid`/`.stat`, añadir:

```css
/* ==== Sprint 03 · Segmentos ==== */
.segmentos-grid { /* ... mobile-first ... */ }
.segmento-card { /* ... */ }
.segmento-card--featured { /* ... */ }
.segmento-card__badge { /* ... */ }
/* + @media 768 y 1024 */
```

**Salida verificable**: bloque CSS añadido en `styles.css`.

### T-8.2 · Añadir CSS para Servicios

**Acción**: bloque `.servicios-grid` + `.service-card` + `.service-card__*` + media queries.

### T-8.3 · Añadir CSS para Proceso

**Acción**: bloque `.proceso-steps` + `.process-step` + `.process-step__*` + `.proceso-steps::before` (línea conectora en desktop).

### T-8.4 · Añadir CSS para Portfolio + Filtros

**Acción**: bloque `.portfolio-filters` + `.filter-btn` + `.filter-btn--active` + `.filter-btn:focus-visible` + `.portfolio-grid` + `.portfolio-card[hidden]` + `.portfolio-card__*` + `.portfolio-empty`.

### T-8.5 · Añadir CSS para Testimonios

**Acción**: bloque `.testimonios-grid` (grid 3+2 con nth-child para items 4 y 5) + `.testimonial-card__*`.

### T-8.6 · Verificar breakpoints

**Acción**: ejecutar `grep -E '@media' landing/css/styles.css` y confirmar que solo hay 3 breakpoints:
- `@media (min-width: 768px)`
- `@media (min-width: 1024px)`
- `@media (prefers-reduced-motion: reduce)`

**Salida verificable**: 3 patrones de media queries (pueden aparecer múltiples veces, pero solo esos 3 valores).

### T-8.7 · Añadir `prefers-reduced-motion`

**Acción**: al final del bloque CSS de Sprint 03 (o al final de `styles.css`), añadir:

```css
@media (prefers-reduced-motion: reduce) {
  .segmento-card,
  .service-card,
  .process-step,
  .portfolio-card__inner,
  .testimonial-card__inner,
  .filter-btn,
  .service-card__arrow {
    transition: none !important;
  }
}
```

**Nota**: el `!important` aquí está justificado por R8 (es override de motion, regla dura). Documentar en el SPEC.

**Salida verificable**: bloque `@media (prefers-reduced-motion: reduce)` presente en `styles.css`.

### T-8.8 · Verificar sin hex hardcoded nuevos

**Acción**: ejecutar `grep -nE '#[0-9a-fA-F]{3,6}' landing/css/styles.css` y confirmar que solo aparecen valores dentro de variables de `theme/tokens.css` (es decir, NO en las nuevas clases Sprint 03).

**Validación adicional** (R1):
```bash
grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html
```

**Salida verificable**: 0 resultados.

---

## 12. PHASE 9 — JS PORTFOLIO FILTER

### T-9.1 · Crear `landing/js/portfolio.js`

**Acción**: crear el archivo con el pseudocódigo del SPEC §3.4 (expandido):

```javascript
/**
 * Portfolio filter — Sprint 03
 * Vanilla JS, sin dependencias. Filtros client-side con ARIA.
 * Degradación elegante: si JS no carga, los 6 cards son visibles.
 */
(function() {
  'use strict';

  const FILTERS = document.querySelectorAll('.filter-btn');
  const CARDS = document.querySelectorAll('.portfolio-card');
  const EMPTY_MSG = document.querySelector('.portfolio-empty');

  // Mapa de filtros → tipos del portafolio (de client-data.json)
  // null = mostrar todos
  const FILTER_MAP = {
    'todos': null,
    'particulares': ['reforma-integral', 'reforma-cocinas', 'reforma-banos'],
    'comunidades': ['comunidades'],
    'cocinas': ['reforma-cocinas'],
    'banos': ['reforma-banos'],
    'empresas': ['empresas']
  };

  function applyFilter(filterValue) {
    const types = FILTER_MAP[filterValue];
    let visibleCount = 0;

    CARDS.forEach(card => {
      const cats = (card.dataset.categories || '').split(/\s+/).filter(Boolean);
      const show = types === null || types.some(t => cats.includes(t));
      card.hidden = !show;
      if (show) visibleCount++;
    });

    if (EMPTY_MSG) {
      EMPTY_MSG.hidden = visibleCount > 0;
    }

    FILTERS.forEach(btn => {
      const isActive = btn.dataset.filter === filterValue;
      btn.classList.toggle('filter-btn--active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  function init() {
    if (FILTERS.length === 0) return; // No hay portfolio, no hacer nada

    FILTERS.forEach(btn => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });

    // Aplicar filtro inicial (Todos por defecto)
    applyFilter('todos');
  }

  // Inicializar cuando DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
```

**Salida verificable**: archivo `landing/js/portfolio.js` creado, ~50 líneas.

### T-9.2 · Añadir `<script>` al `index.html`

**Acción**: en `landing/index.html`, antes de `</body>`, añadir:
```html
<script src="js/portfolio.js" defer></script>
```

**Orden de scripts** (verificar):
1. `js/i18n.js` (carga traducciones)
2. `js/whatsapp.js` (si existe, no se toca)
3. `js/form-handler.js` (si existe, no se toca)
4. `js/portfolio.js` ← NUEVO
5. `js/main.js` (si existe, no se toca)

**Salida verificable**: `<script src="js/portfolio.js" defer></script>` presente antes de `</body>`.

### T-9.3 · Test funcional de filtros

**Acción**: en navegador, click en cada filtro y verificar:
- "Todos" → 6 cards visibles
- "Particulares" → 3 cards visibles (ids 1, 2, 4)
- "Comunidades" → 2 cards visibles (ids 3, 6)
- "Cocinas" → 1 card visible (id 2)
- "Baños" → 1 card visible (id 4)
- "Empresas" → 1 card visible (id 5)

**Validación adicional**: `aria-pressed` cambia correctamente en cada botón tras click.

**Salida verificable**: 6 screenshots de cada estado (o video corto).

### T-9.4 · Test degradación sin JS

**Acción**: DevTools → Network → Block request URL `js/portfolio.js` → recargar → verificar que los 6 cards son visibles y los filtros están presentes pero no responden a click.

**Salida verificable**: 1 screenshot de portfolio con 6 cards visibles + 6 botones inertes.

### T-9.5 · Test teclado (a11y)

**Acción**: con Tab, navegar a los 6 filter buttons. Verificar:
- Foco visible en cada uno (outline accent).
- Enter o Space activa el filtro.
- `aria-pressed="true"` se aplica al activado.

**Salida verificable**: 1 video o secuencia de 6 screenshots mostrando foco + activación.

---

## 13. PHASE 10 — INTEGRACIÓN

### T-10.1 · Verificar orden de CSS

**Acción**: confirmar que `landing/index.html` carga los 4 CSS en orden:
1. `vendor/tokens.css`
2. `vendor/scaffold.css`
3. `vendor/components.css`
4. `styles.css` (custom)

**Validación**: `grep -E '<link.*rel="stylesheet"' landing/index.html`.

**Salida verificable**: 4 `<link>` en orden correcto.

### T-10.2 · Verificar orden de JS

**Acción**: confirmar que `portfolio.js` se carga después de `i18n.js` y antes de `main.js` (o equivalente).

**Validación**: inspección manual de `<script>` blocks.

---

## 14. PHASE 11 — REFACTOR & CLEANUP

### T-11.1 · Eliminar console.log / debug

**Acción**: `grep -rn 'console.log' landing/js/portfolio.js` → 0 esperados.

**Salida verificable**: 0 console.log en producción.

### T-11.2 · Verificar `data-i18n` 100%

**Acción**: revisar cada sección nueva y confirmar que NO hay strings en español/inglés/catalán hardcoded. Cada texto traducible debe tener `data-i18n` o `data-i18n-attr`.

**Validación manual**: leer cada bloque HTML y contar strings sin `data-i18n` (debe ser 0).

**Salida verificable**: 0 strings hardcoded.

### T-11.3 · Verificar placeholders `<!-- PENDIENTE -->`

**Acción**: confirmar que los placeholders del JSON null siguen marcados con `<!-- PENDIENTE -->` si los hay en las nuevas secciones (ej: si `portafolio[].metros_cuadrados` es null y no se muestra, ¿hay un comentario en el HTML?).

**Decisión**: para Sprint 03, los datos null se renderizan con placeholders visuales (avatar con iniciales, SVG genérico). El comentario `<!-- PENDIENTE -->` se añade SOLO si el dato falta en el JSON y se necesita un placeholder no-visual. **No aplica para Sprint 03** (todos los placeholders son visuales).

**Salida verificable**: 0 comentarios `<!-- PENDIENTE -->` nuevos necesarios.

### T-11.4 · Eliminar SVGs duplicados

**Acción**: si el SVG de estrella se repite 25 veces inline (5 estrellas × 5 cards), considerar si conviene externalizar. **Decisión Sprint 03**: mantener inline por accesibilidad (5 SVGs pequeños en el DOM no impactan performance significativamente). Documentar en GREEN_REPORT.

**Salida verificable**: 25 inline SVGs de estrella (auditoría rápida con `grep -c 'polygon points="12 2' landing/index.html` → 25).

---

## 15. PHASE 12 — VERIFY

### T-12.1 · Capturas after en 3 viewports

**Acción**: tomar capturas de las 5 secciones nuevas en 390 / 768 / 1440 y depositarlas en `VERIFY-screenshots/`. Nomenclatura:
- `VERIFY-screenshots/{seccion}-{viewport}.png` (15 capturas: 5 secciones × 3 viewports).
- Opcionalmente: `VERIFY-screenshots/landing-{viewport}-after.png` (3 capturas generales).

**Salida verificable**: 15-18 archivos PNG.

### T-12.2 · Lighthouse

**Acción**: Chrome DevTools → Lighthouse → Generate Report → Performance, Accessibility, Best Practices, SEO.

**Esperado**:
- Performance ≥ 90 (no priorizamos, pero objetivo mínimo)
- Accessibility ≥ 95 (mantener 100 idealmente, no bajar de 95)
- Best Practices ≥ 95 (mantener 100)
- SEO ≥ 95 (mantener 100)

**Salida verificable**: 1 reporte Lighthouse (HTML o PDF).

### T-12.3 · axe DevTools

**Acción**: extensión axe DevTools → Scan ALL.

**Esperado**: 0 issues "serious" o "critical" en las 5 secciones nuevas.

**Salida verificable**: 1 reporte axe (puede ser JSON descargado).

### T-12.4 · Test edge cases + invalid + regression

**Acción**: ejecutar todos los tests de SPEC §4 (H1-H8, E1-E8, I1-I4, R1-R10).

**Salida verificable**: tabla de tests en VERIFICATION_REPORT con ✅/❌.

### T-12.5 · Test i18n en navegador

**Acción**: cargar landing, cambiar locale es → ca → en, capturar screenshots de las 5 secciones en cada locale.

**Salida verificable**: 15 screenshots adicionales (5 secciones × 3 locales) o 5 capturas generales.

### T-12.6 · Test `prefers-reduced-motion`

**Acción**: DevTools → Rendering → Emulate CSS media feature `prefers-reduced-motion: reduce` → recargar → verificar que NO hay transitions en hover.

**Salida verificable**: 1-2 screenshots mostrando ausencia de transitions.

### T-12.7 · Actualizar `CLASSES-REFERENCE.md`

**Acción**: en `DOCS/05_Proyecto/Implementacion_F5_Sprint_01/CLASSES-REFERENCE.md` (transversal), añadir una entrada con las nuevas clases section-level de Sprint 03:

```markdown
## Sprint 03 — Secciones de contenido

### Segmentos
- `.segmentos-grid` (ul) — grid container, 1→2→3 cols
- `.segmento-card` (li) — card base
- `.segmento-card--featured` (modifier) — destacado con borde accent + badge
- `.segmento-card__icon`, `__title`, `__desc`, `__cta`, `__badge`

### Servicios
- `.servicios-grid` (ul) — 1→2→3 cols
- `.service-card` (li)
- `.service-card__link`, `__icon`, `__title`, `__desc`, `__arrow`

### Proceso
- `.proceso-steps` (ol) — 1→2→4 cols
- `.process-step` (li)
- `.process-step__number`, `__title`, `__desc`

### Portfolio
- `.portfolio-filters` (div) — flex wrap de filter buttons
- `.filter-btn` (button) — base
- `.filter-btn--active` (modifier) — filtro activo
- `.portfolio-grid` (ul) — 1→2→3 cols
- `.portfolio-card` (li) + `[hidden]` para filtros
- `.portfolio-card__inner`, `__image`, `__img`, `__type`, `__body`, `__title`, `__desc`, `__meta`, `__meta-item`
- `.portfolio-empty` (p) — estado "0 resultados"

### Testimonios
- `.testimonios-grid` (ul) — 1→2→3 cols (con grid 3+2 en desktop)
- `.testimonial-card` (li)
- `.testimonial-card__inner`, `__header`, `__avatar`, `__rating`, `__star`, `__quote`, `__cite`, `__name`, `__service`
```

**Salida verificable**: entrada añadida al `CLASSES-REFERENCE.md`.

---

## 16. PHASE 13 — DOCUMENTACIÓN & COMMIT

### T-13.1 · Crear `GREEN_REPORT-F5-SPRINT-03.md`

**Acción**: documentar:
- Tabla de archivos modificados/creados con LOC.
- Diff resumido de cada archivo.
- Captura post-cambio vs pre-cambio (link a `RED-screenshots/` vs `VERIFY-screenshots/`).
- Tests / checklist pasado.

**Salida verificable**: archivo markdown con resumen ejecutivo.

### T-13.2 · Crear `VERIFICATION_REPORT-F5-SPRINT-03.md`

**Acción**: tabla de aceptación con cada DoD (DoD-1 a DoD-23) marcado como ✅/❌/⚠️, con evidencia adjunta.

**Salida verificable**: archivo markdown con tabla ACs.

### T-13.3 · Preparar comando de commit (R13)

**Acción**: generar el siguiente bloque de commit (NO ejecutar):

```bash
git add landing/index.html \
        landing/css/styles.css \
        landing/js/portfolio.js \
        landing/graphic/placeholders/project-placeholder.svg \
        landing/i18n/mensajes-es.json \
        landing/i18n/mensajes-ca.json \
        landing/i18n/mensajes-en.json \
        DOCS/05_Proyecto/Implementacion_F5_Sprint_01/CLASSES-REFERENCE.md \
        DOCS/05_Proyecto/Implementacion_F5_Sprint_03/

git commit -m "$(cat <<'EOF'
feat(sections): implement Sprint 03 — Segmentos, Servicios, Proceso, Portfolio, Testimonios

- Add 5 content sections populated from client-data.json
- Add CSS section-level styles (mobile-first, 3 breakpoints, prefers-reduced-motion)
- Add JS portfolio filter (vanilla, ARIA, graceful degradation)
- Add SVG placeholder for portfolio images (4:3, color via currentColor)
- Expand i18n (es/ca/en) with ~100 new keys per file
- Add avatar with initials for testimonials without photo
- Add connector line on Proceso section (desktop only)
- Add 6 filter buttons for Portfolio (Todos + Particulares + Comunidades + Cocinas + Baños + Empresas)
- Update CLASSES-REFERENCE.md with new section-level classes

Sprint: F5-SPRINT-03
SPEC: SPEC-F5-SPRINT-03.md (approved)
PLAN: implementation-plan-F5-SPRINT-03.md (this file)
Trace: SPEC-F5-SPRINT-03 → PLAN-F5-SPRINT-03 → RED-F5-SPRINT-03 → GREEN-F5-SPRINT-03 → VERIFY-F5-SPRINT-03

DoD-1..DoD-23 verified in VERIFICATION_REPORT-F5-SPRINT-03.md
EOF
)"
```

**Salida verificable**: bloque de commit listo para Manuel ejecutar.

---

## 17. ROLLBACK PLAN

Si en cualquier punto de GREEN o REFACTOR algo sale mal:

```bash
# 1. Identificar el commit pre-Sprint-03
git log --oneline -10
# (El commit anterior al primer commit de Sprint 03 es el baseline)

# 2. Rollback atómico
git reset --hard <commit_hash_pre_sprint_03>

# 3. Verificar que landing vuelve a estado con 5 secciones vacías
# Abrir landing/index.html, ver headers de las 5 secciones sin contenido
```

**Riesgo bajo**: Sprint 03 modifica archivos específicos y añade 1 archivo nuevo (`portfolio.js`) + 1 carpeta (`placeholders/`). El rollback es atómico.

**Si hay conflictos con Sprint 02**: el commit pre-Sprint-03 es el último commit del Sprint 02. Si Sprint 02 está commiteado, el rollback debe llegar hasta ese punto.

---

## 18. COMPLEXITY ESTIMATE

| Métrica | Valor estimado |
|---|---|
| **Archivos modificados** | 6 (index.html, styles.css, 3 i18n JSONs, CLASSES-REFERENCE.md) |
| **Archivos nuevos** | 2 (portfolio.js, project-placeholder.svg) + 2 carpetas (RED/VERIFY screenshots) |
| **LOC HTML** | ~280 líneas (5 secciones con cards) |
| **LOC CSS** | ~400 líneas (5 secciones con media queries + reduced-motion) |
| **LOC JS** | ~50 líneas (portfolio filter) |
| **LOC i18n** | ~100 líneas nuevas × 3 archivos = ~300 líneas |
| **Total LOC** | ~1.030 líneas (sin contar screenshots) |
| **Riesgo** | Medio (5 secciones, CSS grid complejo, i18n grande, JS con ARIA) |
| **Tiempo estimado** | 1 sesión larga de trabajo (~4-6h) |

---

## 19. TESTING STRATEGY

### Manual
- Capturas before/after en 390 / 768 / 1440
- Tab navigation por todos los elementos interactivos
- Click en cada uno de los 6 filtros Portfolio
- Cambio locale es/ca/en, capturas por sección
- DevTools Responsive mode para validar breakpoints
- DevTools Rendering → prefers-reduced-motion: reduce

### Automatizado (herramientas)
- **Chrome DevTools Lighthouse** → Performance, Accessibility, Best Practices, SEO
- **axe DevTools** → 0 issues serious/critical
- **W3C HTML Validator** → 0 errores
- **CSS Validator** → 0 errores (opcional)
- **Grep** → R1, R7 (hex hardcoded, emojis)

### Acceptance Criteria
- DoD-1 a DoD-23 (SPEC §1.7) verificados con evidencia
- Test design H1-H8, E1-E8, I1-I4, R1-R10 (SPEC §4)

---

## 20. ARTIFACTS TRACEABILITY

```
SPEC-F5-SPRINT-03   →  PLAN-F5-SPRINT-03  →  (RED → GREEN → REFACTOR → VERIFY)
       ↓                      ↓
  Aprobada por         Aprobada por Manuel
  Manuel (2026-07-04)  (PENDIENTE)
                                 ↓
                       Implementación (T-0.1 a T-13.3)
                                 ↓
                       VERIFICATION_REPORT-F5-SPRINT-03.md
                                 ↓
                       Commit: feat(sections): implement Sprint 03 — ...
                                 ↓
                       Sprint 04 (FAQ + Form)
```

| Artifact | Path | Estado |
|---|---|---|
| SPEC | `DOCS/05_Proyecto/Implementacion_F5_Sprint_03/SPEC-F5-SPRINT-03.md` | ✅ Aprobado |
| PLAN | `DOCS/05_Proyecto/Implementacion_F5_Sprint_03/implementation-plan-F5-SPRINT-03.md` | ⏳ PENDIENTE firma |
| RED_REPORT | `DOCS/05_Proyecto/Implementacion_F5_Sprint_03/RED_REPORT-F5-SPRINT-03.md` | ⏳ Por crear en Phase 4 |
| GREEN_REPORT | `DOCS/05_Proyecto/Implementacion_F5_Sprint_03/GREEN_REPORT-F5-SPRINT-03.md` | ⏳ Por crear en Phase 13.1 |
| REFACTOR_REPORT | `DOCS/05_Proyecto/Implementacion_F5_Sprint_03/REFACTOR_REPORT-F5-SPRINT-03.md` | ⏳ Por crear en Phase 11 |
| VERIFICATION_REPORT | `DOCS/05_Proyecto/Implementacion_F5_Sprint_03/VERIFICATION_REPORT-F5-SPRINT-03.md` | ⏳ Por crear en Phase 13.2 |
| Red screenshots | `DOCS/05_Proyecto/Implementacion_F5_Sprint_03/RED-screenshots/` | ⏳ Phase 0.3 |
| Verify screenshots | `DOCS/05_Proyecto/Implementacion_F5_Sprint_03/VERIFY-screenshots/` | ⏳ Phase 12.1 |

---

## 21. APROBACIÓN

| Rol | Nombre | Fecha | Estado | Comentarios |
|---|---|---|---|---|
| **Autor** | IA (Trae IDE) | 2026-07-04 | ✅ Borrador completo | Heredado de SPEC aprobada |
| **Revisor** | Manuel | — | ⏳ PENDIENTE | — |
| **Aprobación SDD** | Manuel | — | ⏳ PENDIENTE firma | Esta firma desbloquea Phase 4 (RED) |

> **Recordatorio R6** (AGENTS): no se puede avanzar a RED/GREEN sin esta aprobación firmada.

---

*implementation-plan-F5-SPRINT-03 v1.0 DRAFT · 2026-07-04 · F5 Execute · Reformas 360 BNC Landing*
