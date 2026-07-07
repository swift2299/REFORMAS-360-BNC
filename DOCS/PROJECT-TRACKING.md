# Project Tracking — Landing Page Reformas 360 BNC

|**Última actualización:** 2026-07-04
| **Fase actual:** | F5 Execute 🟡 EN PROGRESO (Sprints 01-06 cerrados ✅) |
| **Fase anterior:** | F4 Design System ✅ APROBADO por cliente (2026-07-01) |
|**Siguiente:** Sprint 07 (Checkpoint F5) + Sprint 08 (QA final) → F6 QA

---

## RESUMEN EJECUTIVO

| Campo | Valor |
|-------|-------|
| Cliente | Reformas 360 BNC |
| Proyecto | Landing Page Básica |
| Servicio | `landing` |
| Fecha inicio | 2026-07-01 |
| Estado | En curso — F2 completado |
| Diseño elegido | **Opción A — Mediterráneo** (#2c3e50 + #d35400, Montserrat + Source Sans 3) |
| Publicar pricing | **NO** — decisión del cliente |
| Comunidades de vecinos | **Sí** — servicio destacado |
| Stack | HTML/CSS/JS vanilla + custom CSS variables + VanillaTilt |
| Responsive | 3 breakpoints (Desktop > 1024px, Tablet 768-1024px, Mobile < 768px) |

---

## GATES DE APROBACIÓN

| Gate | Fase | Estado | Fecha | Notas |
|------|------|--------|-------|-------|
| F1 | Discovery | ✅ APROBADO | 2026-07-01 | Opción A ganadora, 4 briefs entregados |
| F2 | Research | ✅ COMPLETO | 2026-07-01 | 9 competidores analizados, screenshots sin cookies |
| F3 | Strategy | ✅ APROBADO | 2026-07-01 | 3 wireframes (desktop/tablet/mobile) con colores brand Opción A |
| F4 | Design System | ✅ APROBADO | 2026-07-01 | Logo real del cliente integrado: 5 variantes transparentes (default/inverted/white/orange/negative) + 47 archivos total |
| F5 | Execute | 🟡 EN PROGRESO | 2026-07-04 | Sprints 01-06 + i18n-001 + i18n-002 cerrados ✅. Pendiente Sprint 07 (Checkpoint) + Sprint 08 (QA final) |
| F6 | QA | 🔒 BLOQUEADO | — | Depende de F5 |
| F7 | Delivery | 🔒 BLOQUEADO | — | Depende de F6 |
| F8 | Learn | 🔒 BLOQUEADO | — | Depende de F7 |

---

## ENTREGABLES

### F1 Discovery ✅

| Entregable | Archivo | Estado | Revisado |
|------------|---------|--------|----------|
| Brief Producto | `DOCS/F1/1-brief-producto.md` | ✅ | Aprobado |
| Brief Técnico | `DOCS/F1/2-brief-tecnico.md` | ✅ | Aprobado |
| Brief Diseño (4 opciones) | `DOCS/F1/3-brief-diseno.md` | ✅ | Aprobado |
| HTML Showcase interactivo | `DOCS/F1/3-brief-diseno-showcase.html` | ✅ | Aprobado |
| QA Checklist F1 | `DOCS/F1/qa-checklist.md` | ✅ | Creado — fase cerrada |

### F2 Research ✅

| Entregable | Archivo | Estado | Revisado |
|------------|---------|--------|----------|
| Screenshots de 9 competidores (sin cookies) | `DOCS/F2/competitors/01-10.png` | ✅ | Capturados |
| Doc hallazgos markdown | `DOCS/F2/research.md` | ✅ | Completo |
| HTML visual con Opción A | `DOCS/F2/research-findings.html` | ✅ | Maquetado con tokens A |

### F3 Strategy ✅ (COMPLETO)

| Entregable | Archivo | Estado | Revisado |
|------------|---------|--------|----------|
| Wireframe Desktop (1440px) | `DOCS/F3/wireframe-desktop.html` | ✅ | Aprobado |
| Wireframe Tablet (768-1024px) | `DOCS/F3/wireframe-tablet.html` | ✅ | Aprobado |
| Wireframe Mobile (390px) | `DOCS/F3/wireframe-mobile.html` | ✅ | Aprobado |
| SEO On-Page Plan | `DOCS/F3/seo-plan.md` | ✅ | Completo |
| Cliente Data Artefact (JSON) | `DOCS/F3/client-data.json` | ✅ | Completo |
| User Flow / Flujo conversión | `DOCS/F3/user-flow.md` | ✅ | Completo |
| **GATE F3 — Aprobación cliente** | — | ✅ APROBADO | 2026-07-01 |

| Fase | Entregables | Estado |
|------|-------------|--------|
| F4 Design System | `DOCS/F4/design-system.html` (HTML único 4 tabs) + `theme/` + `components/` + `preview/` + `ui_kits/landing/` + `graphic/` + `spec/` + `task-board-f5.md` + `design-system.md` + `graphic/logo/` con 5 variantes de logo (default, --inverted, --white, --orange, --negative) | ✅ COMPLETO | 47 archivos |
| F5 Execute | `DOCS/F5/landing.html`, `landing.css`, `landing.js`, código completo responsive | ❌ |
| F6 QA | `DOCS/F6/test-report.md`, `qa-checklist.md`, fixes | ❌ |
| F7 Delivery | deploy, código final, tutorial, factura | ❌ |
| F8 Learn | retrospectiva, templates actualizados | ❌ |

---

## DECISIONES ACUMULADAS

### De F1 (Discovery)
- Opción A (Mediterráneo) elegida como design system ganador
- Primary: `#2c3e50` / Accent: `#d35400` / BG: `#fafafa`
- Tipografía: Montserrat (headings) + Source Sans 3 (body)
- Stack: HTML/CSS/JS vanilla + custom CSS variables + VanillaTilt
- Contenido: generado por el equipo (cliente no tiene contenido)
- Responsive: mockups para 3 breakpoints (Desktop, Tablet, Mobile)
- **Logo**: 5 variantes de color del símbolo real del cliente en `DOCS/F4/graphic/logo/` — **transparentes** (sin fondo blanco, sin `<rect>`), solo 2 paths sólidos cada uno. Colores = tokens del design system (`#2c3e50` azul brand + `#d35400` naranja accent), NO los colores originales del archivo SVG del cliente:
  - `logo-symbol.svg` — default (azul `#2c3e50` + naranja `#d35400`) para fondos claros
  - `logo-symbol--inverted.svg` — invertido (blanco + naranja) para fondos `--bg-brand` → **footer y header oscuro**
  - `logo-symbol--white.svg` — blanco total (sin acento) para fondos muy oscuros/negro
  - `logo-symbol--orange.svg` — naranja destacado (blanco + naranja duplicado) para CTAs/badges
  - `logo-symbol--negative.svg` — inversión completa (naranja + azul oscuro) para ferias/packaging
  - **Nombre "Reformas 360 BNC"**: NUNCA como path SVG — siempre `<span class="logo__name">` con Montserrat Bold
  - **Regla de transparencia**: el SVG se mezcla con el fondo donde se coloque — seleccionar variante según fondo, NO añadir fondos al SVG

### De F2 (Research)
- 9 competidores analizados: Koncepto, Dimari, Saim, GrupGres, Robles BCN, Montaplac, Nivell Cuines, ENCA, COAN
- Screenshots re-capturados sin banner de cookies
- **Insights clave**: 78% usa "Reformas Integrales en Barcelona" como H1 (sin diferenciación), 33% menciona Comunidades
- **Oportunidades**: titular con beneficio, Comunidades como nicho, 3 segmentos, stats numéricas, WhatsApp flotante
- **Decisión pricing**: NO publicar en landing (análisis del sector queda como referencia interna)
- **Decisión Comunidades**: SÍ como servicio destacado — implementado como **card destacado dentro de Segmentos** (con borde accent + badge "Servicio destacado"), NO como sección dedicada

### De F3 (Strategy)
- **3 wireframes aprobados** (`DOCS/F3/wireframe-{desktop,tablet,mobile}.html`) con 11 secciones — Comunidades destacada como card dentro de Segmentos (no como sección dedicada)
- **3 segmentos de cliente** mapeados en wireframes: Particulares / Comunidades / Empresas (journeys definidos en `user-flow.md`)
- **Mapa de secciones definitivo** (11 secciones): Header → Hero → Segmentos (con Comunidades destacado) → Servicios → Stats → Proceso → Portfolio → Testimonios → FAQ → Formulario → Footer
- **SEO on-page plan** (`DOCS/F3/seo-plan.md`): keyword principal "reformas integrales barcelona", schema Organization + LocalBusiness, jerarquía H1/H2/H3 definida
- **Client Data Artefact** (`DOCS/F3/client-data.json`): fuente única de verdad para contenido en F5+. Datos mock para campos pendientes del cliente (precios, fotos, testimonios, stats reales)
- **User Flow / conversión** (`DOCS/F3/user-flow.md`): journeys de los 3 segmentos + micro-conversiones (WhatsApp click, scroll depth)
- **Stack técnico confirmado**: HTML5 semántico + custom CSS variables (NO Tailwind) + VanillaTilt + JS vanilla
- **Hosting y CI/CD**: PENDIENTE — decidir con cliente en F7 (línea 173-174)
- **WhatsApp flotante**: en todas las vistas, con tracking + mensaje pre-rellenado

### De F4 (Design System)
- **Stack visual**: CSS puro con variables (NO Tailwind en F4 ni en F5 — confirmado cerrado en F5)
- **Tokens CSS + JSON** como source of truth (`theme/tokens.css` + `theme/tokens.json`)
- **Estructura paquete F4**: `theme/` + `components/` + `preview/` + `ui_kits/landing/` + `graphic/` + `spec/` + `design-system.html` (4 tabs) + `design-system.md` + `task-board-f5.md`
- **18 componentes documentados** con clase `.ds-*` y contrato JSON (`tokensConsumed`, `variants`, `states`, `sizes`, `domAnatomy`)
- **Spec rules** (`spec/`): spacing-scale, breakpoints, motion, accessibility, iconography
- **Graphic icons SVG** en `graphic/icons/` (10 iconos stroke-based, 2px, currentColor)
- **Graphic favicons** (pendiente generar PNGs desde SVG en F5/F7): 16x16, 32x32, 180x180 (Apple touch)
- **OG image 1200×630**: pendiente hasta tener fotos reales del cliente (F7)
- **Logo real del cliente integrado** en 5 variantes transparentes (default/inverted/white/orange/negative) — convención aprobada para toda la landing
- **HTML design-system.html** con 4 tabs: Theme (color/typography/spacing/radius/shadow), Components (catálogo interactivo), Graphic (logo + favicons + OG + SVGs), Design Spec (spacing/breakpoints/motion/a11y/iconografía)

---

## TAREAS PENDIENTES — PRÓXIMOS PASOS

### ✅ F1 Discovery — CERRADA
- [x] Brief Producto (`1-brief-producto.md`)
- [x] Brief Técnico (`2-brief-tecnico.md`)
- [x] Brief Diseño 4 opciones + showcase HTML
- [x] QA Checklist F1 (`qa-checklist.md`)
- [x] Aprobación cliente (Opción A ganadora)
- [x] **GATE F1 APROBADO** ✅

### ✅ F2 Research — TODAS HECHAS
- [x] Identificar 9 competidores locales
- [x] Capturar screenshots (sin cookies)
- [x] Análisis visual de cada web
- [x] Extraer copy (headlines, CTAs, propuestas)
- [x] Análisis SEO on-page (meta titles, H1, schema, keywords)
- [x] Análisis de servicios y pricing del sector
- [x] Análisis de UI patterns
- [x] Identificar keyword gaps (incluye Comunidades)
- [x] Doc hallazgos `research.md`
- [x] HTML visual `research-findings.html`

### ✅ F3 Strategy — CERRADA

#### 3.1 Wireframes sin estilo
- [x] 3.1.1 Crear wireframe Desktop (1440px) — outline de cada sección con colores brand Opción A
- [x] 3.1.2 Crear wireframe Tablet (768-1024px) — adaptación de grid 2 columnas
- [x] 3.1.3 Crear wireframe Mobile (390px) — stack vertical, hamburger nav
- [x] 3.1.4 Wireframe debe incluir las 11 secciones de la estructura propuesta
- [x] 3.1.5 Wireframe debe mostrar los 3 segmentos (Particulares / Comunidades / Empresas)
- [x] 3.1.6 Wireframe debe mostrar card destacado de Comunidades con badge "Servicio destacado" en sección Segmentos
- [x] 3.1.7 Wireframe debe mostrar WhatsApp flotante en todas las vistas
- [x] 3.1.8 Anotaciones: indicar dónde va cada componente (card, form, testimonial, etc.)

#### 3.8 Gate F3
- [x] **3.8** **GATE F3 — Aprobación cliente de wireframes** ✅

#### 3.2 SEO on-page plan
- [x] 3.2.1 Definir meta title (50-60 caracteres, keyword principal al inicio)
- [x] 3.2.2 Definir meta description (150-160 caracteres, incluye CTA)
- [x] 3.2.3 Definir jerarquía H1/H2/H3 por sección
- [x] 3.2.4 Identificar keyword target principal: "reformas integrales barcelona"
- [x] 3.2.5 Lista de keywords secundarias (reforma cocinas, baños, comunidades)
- [x] 3.2.6 Lista de keywords long-tail
- [x] 3.2.7 Definir alt texts para imágenes
- [x] 3.2.8 Definir schema markup (Organization, LocalBusiness)
- [x] **SEO Plan completado** ✅ → `DOCS/F3/seo-plan.md`

#### 3.3 User flow / flujo de conversión
- [x] 3.3.1 Definir journey del usuario Particular (llega → CTA → contacto) ✅ → `DOCS/F3/user-flow.md`
- [x] 3.3.2 Definir journey del usuario Comunidad (llega → CTA → contacto) ✅ → `DOCS/F3/user-flow.md`
- [x] 3.3.3 Definir journey del usuario Empresa (llega → CTA → contacto) ✅ → `DOCS/F3/user-flow.md`
- [x] 3.3.4 Identificar puntos de fricción y cómo resolverlos ✅ → `DOCS/F3/user-flow.md`
- [x] 3.3.5 Definir micro-conversiones intermedias (WhatsApp click, scroll depth) ✅ → `DOCS/F3/user-flow.md`
- [x] **User Flow completado** ✅ → `DOCS/F3/user-flow.md`

#### 3.4 Stack técnico final
- [x] 3.4.1 Confirmar HTML5 semántico ✅ (decisión F1)
- [x] 3.4.2 Confirmar custom CSS variables (sin Tailwind) ✅ (decisión F1/F5)
- [x] 3.4.2b ~~Confirmar Tailwind CSS~~ → DESCARTADO en F5 (decisión arquitectónica cerrada: CSS puro)
- [x] 3.4.3 Confirmar VanillaTilt para efectos hover ✅ (decisión F1)
- [x] 3.4.4 Confirmar JS vanilla (sin frameworks) ✅ (decisión F1)
- [ ] 3.4.5 Decidir hosting (Netlify / Vercel / hosting cliente) ⏳ PENDIENTE — decidir con cliente
- [ ] 3.4.6 Plan de deployment (CI/CD o manual) ⏳ Depende de hosting
- [x] **Stack técnico confirmado** ✅ → Resumen ejecutivo PROJECT-TRACKING.md

#### 3.5 Mapa de secciones definitivo
- [x] 3.5.1 Header con navegación ✅ → wireframe-desktop.html + user-flow.md
- [x] 3.5.2 Hero con claim + CTA ✅ → wireframe-desktop.html (Sección 1)
- [x] 3.5.3 Segmentos de cliente (3 columnas) ✅ → wireframe-desktop.html (Sección 2)
- [x] 3.5.4 Servicios destacados ✅ → wireframe-desktop.html (Sección 3: 6 cards)
- [x] 3.5.5 Stats numéricas ✅ → wireframe-desktop.html (Sección 4)
- [x] 3.5.6 Proceso (4 pasos) ✅ → wireframe-desktop.html (Sección 6 — validado contra user-flow)
- [x] 3.5.7 Portafolio ✅ → wireframe-desktop.html (Sección 6)
- [x] 3.5.8 Testimonios ✅ → wireframe-desktop.html (Sección 7)
- [x] 3.5.9 FAQ ✅ → wireframe-desktop.html (Sección 8)
- [x] 3.5.10 Formulario de contacto ✅ → wireframe-desktop.html (Sección 9)
- [x] 3.5.11 Footer ✅ → wireframe-desktop.html (Sección 10)
- [x] 3.5.12 Comunidades como card destacado en Segmentos ✅ → wireframe-desktop.html (en sección Segmentos)
- [x] **Mapa de secciones completado** ✅ → `DOCS/F3/user-flow.md` + wireframes

#### 3.6 Decisión sobre Comunidades
- [x] 3.6.1 Evaluar opción A: sección dedicada en landing principal ✅ (decisión F2 — wireframes ya la incluyen)
- [ ] 3.6.2 Evaluar opción B: sub-página `/comunidades` ⏳ Descartada — landing única
- [x] 3.6.3 Documentar decisión con justificación ✅ → Nota PROJECT-TRACKING.md: "SÍ destacar Comunidades como servicio"
- [x] 3.6.4 Si sub-página: wireframe de esa página específica ✅ (N/A — landing única)
- [x] **Decisión sobre Comunidades completada** ✅ → Card destacado dentro de Segmentos (con borde accent + badge "Servicio destacado"), NO sección dedicada (revisado en F5 tras feedback de longitud de landing)

#### 3.7 Keywords target
- [x] 3.7.1 Keyword principal (1) ✅ → `DOCS/F3/seo-plan.md`
- [x] 3.7.2 Keywords secundarias (3-5) ✅ → `DOCS/F3/seo-plan.md`
- [x] 3.7.3 Keywords long-tail (5-10) ✅ → `DOCS/F3/seo-plan.md`
- [x] 3.7.4 Keywords Comunidades (3-5) ✅ → `DOCS/F3/seo-plan.md`
- [x] 3.7.5 Keywords negativas a evitar ✅ → `DOCS/F3/seo-plan.md`
- [x] **Keywords target completadas** ✅ → `DOCS/F3/seo-plan.md`

#### 3.8 Gate F3
- [x] **3.8** **GATE F3 — Aprobación cliente de wireframes** ✅ APROBADO 2026-07-01

---

### ✅ F4 Design System (APROBADO 2026-07-01)

> **Skill de referencia:** `agency-os/landing-f4-design-system` — paquete completo TRAE Work-style (theme + components + graphic + design spec) + `task-board-f5.md`.
>
> **Estructura entregada en `DOCS/F4/`:**
>
> ```
> ├── design-system.html         ← HTML único con 4 tabs (Theme / Components / Graphic / Design Spec)
> ├── design-system.md           ← Índice interno + decisiones
> ├── theme/         tokens.css, tokens.json, scaffold.css, aliases.css
> ├── components/    index.json, {slug}.json (1 por componente), components.css
> ├── preview/       component-{slug}.html (1 por componente, todas las variantes)
> ├── ui_kits/landing/index.html   ← showcase landing completa
> ├── graphic/       logo (svg/png), favicons, og-image, photos/, icons/
> ├── spec/          spacing-scale.md, breakpoints.md, motion.md, accessibility.md, iconography.md
> └── task-board-f5.md
> ```
>
> **Reglas clave:**
> - Tokens semánticos completos (no solo los 3 colores — derivar `bg-brand`, `bg-overlay l1..l4`, `border-neutral l1..l3`, `text-default..disabled`, status colors, spacing 2..64, radius 2..32, shadow, motion, breakpoints).
> - Componentes con clase `.ds-*` y contrato JSON (`tokensConsumed`, `variants`, `states`, `sizes`, `domAnatomy`).
> - Los colores del ZIP TRAE Work (morado `#4b3fe3`) son referencia ESTRUCTURAL, NO se copian valores — se usan los del cliente (`#2c3e50` + `#d35400`).
> - Sin emojis como iconos — solo SVGs propios en `graphic/icons/`.
> - Sin Tailwind ni en F4 ni en F5 — CSS puro con variables; cero build step.
> - Pitfall crítico: el `design-system.html` va a ser MUY largo (15-30k líneas). Editar por offset, no inline.

#### 4.1 Theme tokens (PRIMERO)
- [x] 4.1.1 Derivar escalas semánticas completas (`bg-brand`, `bg-overlay l1..l4`, `border-neutral l1..l3`, `text-default..disabled`, status info/success/warning/error) ✅
- [x] 4.1.2 Definir typography scale completa (heading-1..6, body-base/sm/xs, caption, code, metric con family+size+line-height+weight+letter-spacing) ✅
- [x] 4.1.3 Definir spacing scale (spacer-2..64) ✅
- [x] 4.1.4 Definir radius scale (radius-2..32 + radius-full + semantic aliases) ✅
- [x] 4.1.5 Definir shadow scale (shadow-card, shadow-hover, shadow-modal) ✅
- [x] 4.1.6 Definir motion scale (duration-fast 120ms, duration-base 200ms, duration-slow 300ms + easings + `prefers-reduced-motion`) ✅
- [x] 4.1.7 Definir breakpoints variables para JS ✅
- [x] 4.1.8 Escribir `theme/tokens.css` (source of truth) y `theme/tokens.json` (machine-readable) ✅
- [x] 4.1.9 Escribir `theme/scaffold.css` (reset, tipografía, layout helpers compartidos) ✅
- [x] 4.1.10 Escribir `theme/aliases.css` solo si hace falta compatibilidad legacy ✅
- [x] 4.1.11 Pitfall: verificar que ningún `#hex` aparezca en `components.css` que no esté en `tokens.css` ✅

#### 4.2 Components (.ds-* con contrato JSON)
- [x] 4.2.1 `components/index.json` — whitelist del proyecto ✅
- [x] 4.2.2 Por cada componente (18): contrato JSON (`tokensConsumed`, `domAnatomy`, `variants`, `states`, `sizes`, `doNotInvent`) + CSS en `components.css` ✅
- [x] 4.2.3 Componentes documentados: Hero, Button, Form inputs (text/email/tel/textarea/select/checkbox/radio/switch), Card (service/portfolio/testimonial/stat/process-step), Header (default/sticky/with-cta-bar), Segmentos, Stats, Proceso, Portafolio, Testimonios, FAQ, Form contacto, Footer, WhatsApp float, Tag, Alert, Avatar, Breadcrumb ✅
- [x] 4.2.4 Regla: si un elemento aparece 2+ veces en la wireframe F3, va como componente. Si aparece 1 vez, inline hasta segunda aparición ✅

#### 4.3 Preview por componente
- [x] 4.3.1 Generar `preview/component-{slug}.html` para cada componente, mostrando TODAS sus variantes y estados renderizados ✅

#### 4.4 UI kit landing
- [x] 4.4.1 `ui_kits/landing/index.html` — ensamblaje completo de las 11 secciones con los componentes reales (no wireframe, no mockup gris) — vista cliente más potente ✅

#### 4.5 Graphic
- [x] 4.5.1 Logo en SVG + PNG — **5 variantes transparentes** (default/inverted/white/orange/negative) en `graphic/logo/` ✅
- [x] 4.5.2 Favicons — representados en `design-system.html` (PNG a generar en F5/F7: 16x16, 32x32, 180x180 Apple touch) ⏳ parcial
- [x] 4.5.3 OG image 1200×630 — placeholder en `design-system.html` con logo `--inverted`. Archivo final pendiente para F7 con fotos reales del cliente ⏳ parcial
- [ ] 4.5.4 Bundle de fotos marca en `graphic/photos/` — PENDIENTE hasta que cliente facilite fotos reales
- [x] 4.5.5 SVGs propios del proyecto en `graphic/icons/` (NO emojis) — 10 iconos stroke-based, 2px, currentColor ✅
- [x] 4.5.6 Logo transparente (sin `<rect>` de fondo, sin path blanco) — mezclable con cualquier fondo ✅
- [x] 4.5.7 README-logo.md con tabla de uso por variante y CSS responsive ✅

#### 4.6 Spec docs
- [x] 4.6.1 `spec/spacing-scale.md` — cuándo usar cada nivel (spacer-4 solo icon-label, spacer-16 entre cards, spacer-32 entre secciones, spacer-48 entre regiones, etc.) ✅
- [x] 4.6.2 `spec/breakpoints.md` — mobile/tablet/desktop con qué cambia en cada uno ✅
- [x] 4.6.3 `spec/motion.md` — duraciones, translate máximo 4px, escala max 1.05, `prefers-reduced-motion` ✅
- [x] 4.6.4 `spec/accessibility.md` — checklist WCAG AA con contraste pares críticos (texto/brand/icon) ✅
- [x] 4.6.5 `spec/iconography.md` — solo SVGs locales, 16/14/24 px, `currentColor` en botones ✅

#### 4.7 HTML entregable cliente
- [x] 4.7.1 `design-system.html` — HTML único autocontenido con 4 tabs (radio buttons + CSS sibling selector, sin JS, sin CDN). Integra TODO el design system en una página abierta directamente en navegador ✅
  - Tab 1 Theme: color (sections bg-brand/bg/border/icon/text/status) + typography scale + spacing scale + radius scale + shadow scale ✅
  - Tab 2 Components: catálogo interactivo de 18 componentes con nombre + descripción + HTML copy-pasteable + render en todas las variantes + lista de tokens consumidos ✅
  - Tab 3 Graphic: logo (5 variantes visibles a 120×80) + favicons (a 64×64 transparente) + OG image (a 140×93) + SVGs ✅
  - Tab 4 Design Spec: spacing scale + breakpoints + motion + accesibilidad + iconografía + brand color discipline + card composition ✅

#### 4.8 Task board F5 + doc interna
- [x] 4.8.1 `task-board-f5.md` — orden de ensamblaje F5: qué componente/clase usar para cada sección de la wireframe, micro-decisiones que quedan + **convenciones del logo aprobadas** ✅
- [x] 4.8.2 `design-system.md` — índice interno del paquete + decisiones tomadas en F4 + mapa de archivos ✅

#### 4.9 Logo real del cliente (NUEVO — entregado por cliente tras F4)
- [x] 4.9.1 Recibir logo del cliente en `1 jul 2026, 18_22_43.svg` (raíz del proyecto) ✅
- [x] 4.9.2 Mover a `DOCS/F4/graphic/logo/logo-symbol.svg` ✅
- [x] 4.9.3 Generar 5 variantes de color (default/inverted/white/orange/negative) para adaptación a fondos ✅
- [x] 4.9.4 Eliminar path blanco de fondo en las 5 variantes → SVG 100% transparente ✅
- [x] 4.9.5 Actualizar SVGs inline en `design-system.html` (sección Logo, favicons, OG image) ✅
- [x] 4.9.6 Crear README-logo.md con tabla de uso por variante ✅
- [x] 4.9.7 Actualizar `header.json` y `footer.json` con `assets[]` (5 variantes) + `logoUsage` (variants + selectionRule) + `approval: APPROVED 2026-07-01` ✅
- [x] 4.9.8 **GATE F4 — Aprobación cliente de las convenciones del logo** ✅ APROBADO 2026-07-01

#### 4.10 Gate F4 final
- [x] **4.10** **GATE F4 — Aprobación cliente del design system completo** ✅ APROBADO 2026-07-01
  - Logo real del cliente integrado en 5 variantes transparentes (default/inverted/white/orange/negative)
  - Tema coherente con Opción A Mediterráneo (#2c3e50 + #d35400)
  - 18 componentes documentados cubren todos los elementos del wireframe F3
  - UI kit showcase sirve como preview de F5
  - Spec rules (spacing, breakpoints, motion, a11y, iconografía) documentados
  - Convenciones del logo APROBADAS (transparencia, 5 variantes, nombre como HTML)

---

### ❌ F3.X — Cliente Data Artefact (antes de F5)

**Objetivo:** Crear un artefacto de datos mock que sirva como fuente de verdad para el proyecto. Este fichero se actualiza cuando el cliente facilita datos reales y de él se alimentan todos los entregables de F5 y posteriores.

#### 3.X.1 Crear artefacto JSON de datos
- [x] 3.X.1.1 Crear `DOCS/F3/client-data.json` con estructura completa de datos de empresa, servicios, FAQ, testimonios y portafolio ✅
- [x] 3.X.1.2 Datos mock para campos conocidos (servicios, FAQ genérico) ✅
- [x] 3.X.1.3 Placeholders nulos (`null`) para campos pendientes del cliente ✅
- [x] 3.X.1.4 Incluir `checklist_datos_cliente` para tracking de qué falta ✅

#### 3.X.2 Datos de empresa mockeados
- [x] 3.X.2.1 Nombre: Reformas 360 BNC ✅
- [x] 3.X.2.2 Tagline: "Reforma tu hogar sin sorpresas — Equipo propio en Barcelona" ✅
- [x] 3.X.2.3 Dirección: Carrer de Girona XX, Principal, 08010 Barcelona (mock) ✅
- [x] 3.X.2.4 Teléfono: +34 93X XX XX XX (mock — solicitar al cliente) ✅
- [x] 3.X.2.5 WhatsApp: +34 600 000 000 (mock — solicitar al cliente) ✅
- [x] 3.X.2.6 Email: info@reformas360bnc.com (mock) ✅
- [x] 3.X.2.7 Horario: L-V 9:00-18:00, S 10:00-14:00 (mock — solicitar al cliente) ✅
- [x] 3.X.2.8 Coordenadas GPS: lat 41.3891, lon 2.1749 (mock — solicitar al cliente) ✅

#### 3.X.3 Datos de servicios mockeados
- [x] 3.X.3.1 Reforma Integral ✅
- [x] 3.X.3.2 Reforma Cocinas ✅
- [x] 3.X.3.3 Reforma Baños ✅
- [x] 3.X.3.4 Pintura y Acabados ✅
- [x] 3.X.3.5 Comunidades de Vecinos — DESTACADO ✅
- [x] 3.X.3.6 Empresas y Locales ✅

#### 3.X.4 FAQ mockeado (8 preguntas)
- [x] 3.X.4.1 Las 8 preguntas con respuestas placeholder basadas en copy genérico del sector ✅
- [x] 3.X.4.2 Marcadas como "mock" para revisión del cliente ✅

#### 3.X.5 Testimonios mockeados (5 slots)
- [x] 3.X.5.1 5 testimonios placeholder con estructura (nombre, servicio, quote, estrellas) ✅
- [x] 3.X.5.2 1 de ellos específico para Comunidades de vecinos ✅
- [x] 3.X.5.3 Marcados como "SOLICITAR AL CLIENTE" ✅

#### 3.X.6 Portafolio mockeado (6 slots)
- [x] 3.X.6.1 6 proyectos placeholder (2 Particulares, 2 Comunidades, 1 Cocina, 1 Empresa) ✅
- [x] 3.X.6.2 Fotos marcadas como `null` (solicitar al cliente) ✅
- [x] 3.X.6.3 Mínimo 2 proyectos de Comunidades (diferenciador) ✅

#### 3.X.7 Stats numéricas (pendientes)
- [x] 3.X.7.1 Campos en `null`: años experiencia, reformas completadas, clientes satisfechos, equipo ✅
- [x] 3.X.7.2 Checklist para solicitar al cliente ✅

#### 3.X.8 Legal (pendiente)
- [x] 3.X.8.1 Aviso legal placeholder ✅
- [x] 3.X.8.2 Política de privacidad placeholder ✅
- [x] 3.X.8.3 Política de cookies (placeholder) ✅

#### 3.X.9 Integración con F5
- [x] 3.X.9.1 F5 usará `client-data.json` como source of truth para todo el contenido ✅
- [x] 3.X.9.2 Cuando el cliente facilite datos reales, actualizar el JSON ✅
- [x] 3.X.9.3 No hardcodear contenido en los archivos F5 — siempre hacer referencia al JSON ✅

#### 3.X.10 Redes sociales
- [x] 3.X.10.1 Redes sociales marcadas como `null` en el JSON ✅
- [x] 3.X.10.2 NO incluir enlaces a redes en el footer hasta que el cliente los facilite ✅
- [x] 3.X.10.3 Una vez el cliente facilite URLs, actualizar JSON y automáticamente aparecerán en footer ✅

#### 3.X.11 Gate F3.X
- [x] **3.X.11** **Artefacto `client-data.json` creado** ✅ → `DOCS/F3/client-data.json`

---

### 🟡 F5 Execute (en progreso — Sprints 01-06 ✅)

**Estado**: Sprints 01, 02, 03, 04, 05, 06 + i18n-001 + i18n-002 ✅ cerrados. Pendiente: Sprint 07 (Checkpoint), Sprint 08 (QA final + Lighthouse).

> **Nota sobre 5.1-5.3 (Mockups):** No aplica en F5 — los mockups desktop/tablet/mobile se entregaron como wireframes HTML en F3 (`DOCS/F3/wireframe-{desktop,tablet,mobile}.html`) antes del gate F3 ✅.

#### 5.4 Desarrollo HTML ✅
- [x] 5.4.1 Estructura HTML5 semántica de la landing → `landing/index.html` (11 secciones) ✅ Sprint 01
- [x] 5.4.2 Meta tags SEO completos → title (51 chars), description, robots, geo, language ✅ Sprint 01
- [x] 5.4.3 Open Graph tags para redes sociales → og:type, og:url, og:title, og:description, og:image (.svg), og:locale, og:site_name + og:image:width/height/alt ✅ Sprint 06
- [x] 5.4.4 Schema markup (Organization + LocalBusiness + FAQPage) → 3 JSON-LD con 19/8/4 keys ✅ Sprint 01 + 06
- [x] 5.4.5 Lang attribute correcto (es-ES / ca-ES / en) → HTML_LANG_MAP dinámico en i18n.js ✅ Sprint 06 (resuelve deuda Sprint 02 G3)
- [x] 5.4.6 Favicon y apple-touch-icon → SVG + Apple touch ✅ Sprint 01. PNGs reales (16/32/180) → F7

#### 5.5 Desarrollo CSS ✅
- [x] 5.5.1 Implementar CSS variables de tokens Opción A → `@import url("./vendor/tokens.css")` ✅ Sprint 01
- [x] 5.5.2 Estilos base y reset → `vendor/scaffold.css` ✅ Sprint 01
- [x] 5.5.3 Estilos del header → sticky + scroll shadow + hamburger + drawer + lang-selector ✅ Sprint 02
- [x] 5.5.4 Estilos del hero → `.ds-hero` con eyebrow + title + subtitle + 2 CTAs + image ✅ Sprint 02
- [x] 5.5.5 Estilos de segmentos (3 columnas) → `.segmento-card` + Comunidades destacado con badge ✅ Sprint 03
- [x] 5.5.6 Estilos de servicios → `.service-card` × 6 grid 4/2/1 cols ✅ Sprint 03
- [x] 5.5.7 Estilos de stats numéricas → `.stats-grid` 2 cols mobile / 4 desktop ✅ Sprint 01
- [x] 5.5.8 Estilos de proceso (4 pasos numerados) → `.process-step` con número + línea conectora desktop ✅ Sprint 03
- [x] 5.5.9 Estilos de portafolio → `.portfolio-card` × 6 + filtros funcionales ✅ Sprint 03
- [x] 5.5.10 Estilos de testimonios → `.testimonial-card` × 5 grid 3+2 ✅ Sprint 03
- [x] 5.5.11 Estilos de FAQ → accordion con chevron animado + estados error/success/loading ✅ Sprint 04
- [x] 5.5.12 Estilos de formulario → 2 cols desktop / 1 col mobile + estados input ✅ Sprint 04
- [x] 5.5.13 Estilos de footer → 4 cols desktop / 2x2 tablet / 1 col mobile ✅ Sprint 05
- [x] 5.5.14 Media queries responsive (3 breakpoints) → mobile ≤767 / tablet 768-1023 / desktop ≥1024 ✅
- [x] 5.5.15 Estilos de hover y focus → todos los interactivos con `:hover` + `:focus-visible` ✅
- [x] 5.5.16 Estilos de animaciones suaves → accordion + pulse WhatsApp + fade-in success ✅

#### 5.6 Integración Tailwind — ❌ DESCARTADO
> **No aplica.** Decisión arquitectónica cerrada en F4/F5: **CSS puro con variables** (sin Tailwind). Verificado por `grep -rE 'tailwind' landing/` → 0 resultados.

#### 5.7 JavaScript ✅
- [x] 5.7.1 Smooth scroll para anchors → `initSmoothScroll()` en main.js ✅ Sprint 01
- [x] 5.7.2 Menú hamburger mobile toggle → `initDrawer()` con focus trap + ESC + backdrop ✅ Sprint 02
- [x] 5.7.3 FAQ acordeón (mostrar/ocultar) → `initFaqAccordion()` con one-open + ARIA + keyboard nav ✅ Sprint 04
- [x] 5.7.4 Validación formulario (cliente) → `form-handler.js` con required + email + tel + checkbox ✅ Sprint 01 + 04
- [ ] 5.7.5 Efectos VanillaTilt en cards → **NO IMPLEMENTADO** (decisión: Sprint 03 lo descartó — la UI ya tiene efectos hover CSS suficientes)
- [ ] 5.7.6 Scroll animations (fade-in on scroll) → **NO IMPLEMENTADO** (no era crítico, queda como mejora opcional post-F5)
- [x] 5.7.7 Lazy loading de imágenes → `loading="lazy"` en portfolio cards ✅ Sprint 03
- [x] 5.7.8 Sticky header al hacer scroll → `initHeaderScroll()` con data-state scrolled + box-shadow ✅ Sprint 01

#### 5.8 Botón flotante WhatsApp ✅
- [x] 5.8.1 Diseño del botón flotante → SVG path oficial WhatsApp ✅ Sprint 01
- [x] 5.8.2 Posición fija bottom-right → `position: fixed; bottom: 24px; right: 24px` ✅ Sprint 01
- [x] 5.8.3 Link directo a WhatsApp con mensaje predefinido → `whatsapp.js` construye `wa.me/<numero>?text=...` ✅ Sprint 01
- [x] 5.8.4 Animación pulse para llamar atención → `ds-whatsapp-pulse 2s infinite` ✅ Sprint 01
- [x] 5.8.5 Visible en responsive (no se oculta) → verificación mobile 390px OK ✅ Sprint 05

#### 5.9 Sección Comunidades ✅ (como card destacado en Segmentos)
- [x] 5.9.1 Copy específico para Comunidades → "Portales, fachadas, ascensores y zonas comunes con experiencia demostrable" ✅ Sprint 03
- [x] 5.9.2 Servicios para Comunidades (fachadas, portales, ascensores) → copy + testimonio Jordi M. ✅ Sprint 03
- [x] 5.9.3 Caso de éxito / ejemplo → portfolio card "Portal y escalera en Sant Martí" + "Façana i coberta a Sants" ✅ Sprint 03
- [x] 5.9.4 CTA específico → "Veure més" en card destacado Segmentos + Schema LocalBusiness serviceType ✅ Sprint 03 + 06

#### 5.10 Sprints ejecutados ✅
- [x] Sprint 01 — Estructura HTML + CSS + JS base (commit verificado)
- [x] Sprint 02 — Header Drawer + Hero
- [x] Sprint 03 — Secciones de contenido (Segmentos + Servicios + Stats + Proceso + Portfolio + Testimonios)
- [x] Sprint 04 — FAQ Accordion + Formulario (con ARIA + estados visuales + loading)
- [x] Sprint 05 — Footer 4 cols + WhatsApp pulse + Back-to-top
- [x] Sprint 06 — SEO + Meta + Schema LocalBusiness + HTML lang BCP-47 + OG image SVG
- [x] Sprint i18n-001 — Sistema multiidioma (selector es/ca/en) ✅
- [x] Sprint i18n-002 — Contraste WCAG AA + fix lang dinámico + i18n completo ✅

#### 5.11 Sprints pendientes ⏳
- [ ] **Sprint 07 — Checkpoint a mitad de F5** (revisión navegador + feedback cliente)
- [ ] **Sprint 08 — Revisión final + Fixes** (Lighthouse + axe DevTools + screenshots finales)

---

### ❌ F6 QA

#### 6.1 Cross-browser testing
- [ ] 6.1.1 Chrome (última versión) — desktop y mobile
- [ ] 6.1.2 Firefox (última versión)
- [ ] 6.1.3 Safari (última versión)
- [ ] 6.1.4 Edge (última versión)
- [ ] 6.1.5 Documentar issues encontrados
- [ ] 6.1.6 Fixes de compatibilidad

#### 6.2 Responsive testing
- [ ] 6.2.1 Mobile 390px (iPhone 14 Pro)
- [ ] 6.2.2 Mobile 360px (Android)
- [ ] 6.2.3 Tablet 768px (iPad portrait)
- [ ] 6.2.4 Tablet 1024px (iPad landscape)
- [ ] 6.2.5 Desktop 1280px
- [ ] 6.2.6 Desktop 1440px
- [ ] 6.2.7 Desktop 1920px

#### 6.3 Accesibilidad
- [ ] 6.3.1 Contraste de color WCAG AA (mínimo 4.5:1)
- [ ] 6.3.2 Alt texts en todas las imágenes
- [ ] 6.3.3 HTML semántico (header, main, nav, footer)
- [ ] 6.3.4 Navegación por teclado funcional
- [ ] 6.3.5 Focus visible en todos los interactivos
- [ ] 6.3.6 ARIA labels donde sean necesarios
- [ ] 6.3.7 Tamaño de texto escalable
- [ ] 6.3.8 No depender solo de color para información

#### 6.4 Testing formularios
- [ ] 6.4.1 Validación nombre (requerido)
- [ ] 6.4.2 Validación email (formato)
- [ ] 6.4.3 Validación teléfono (formato español)
- [ ] 6.4.4 Validación mensaje (longitud mínima)
- [ ] 6.4.5 Mensajes de error claros
- [ ] 6.4.6 Submit funcional (a servicio de email/CRM)
- [ ] 6.4.7 Confirmación post-envío

#### 6.5 Validación SEO
- [ ] 6.5.1 Lighthouse SEO score ≥ 90
- [ ] 6.5.2 Lighthouse Performance ≥ 80
- [ ] 6.5.3 Lighthouse Accessibility ≥ 90
- [ ] 6.5.4 Schema markup validado en Schema.org
- [ ] 6.5.5 Sitemap.xml generado
- [ ] 6.5.6 Robots.txt correcto

#### 6.6 Client review
- [ ] 6.6.1 Enviar URL staging al cliente
- [ ] 6.6.2 Recopilar feedback del cliente
- [ ] 6.6.3 Implementar fixes solicitados
- [ ] 6.6.4 Re-enviar para validación

#### 6.7 Gate F6
- [ ] **6.7** **GATE F6 — Aprobación cliente**

---

### ❌ F7 Delivery

#### 7.1 Deploy a hosting
- [ ] 7.1.1 Decidir plataforma (Netlify / Vercel / hosting cliente)
- [ ] 7.1.2 Configurar dominio personalizado
- [ ] 7.1.3 Configurar SSL/HTTPS
- [ ] 7.1.4 Deploy del código
- [ ] 7.1.5 Verificar que todo funciona en producción

#### 7.2 DNS y dominio
- [ ] 7.2.1 Configurar registros DNS del cliente
- [ ] 7.2.2 Apuntar dominio al hosting
- [ ] 7.2.3 Verificar propagación DNS (24-48h)
- [ ] 7.2.4 Configurar subdominios si aplica

#### 7.3 Entrega código y docs
- [ ] 7.3.1 Repositorio Git limpio y organizado
- [ ] 7.3.2 README.md con instrucciones
- [ ] 7.3.3 Documentación técnica
- [ ] 7.3.4 Credenciales de acceso (hosting, DNS, analytics)
- [ ] 7.3.5 Transferencia de propiedad del dominio

#### 7.4 Tutorial edición contenido
- [ ] 7.4.1 Guía paso a paso para editar textos
- [ ] 7.4.2 Cómo cambiar imágenes
- [ ] 7.4.3 Cómo actualizar testimonios
- [ ] 7.4.4 Formato: documento o vídeo tutorial

#### 7.5 Cierre administrativo
- [ ] 7.5.1 Facturación final
- [ ] 7.5.2 Confirmación de pago
- [ ] 7.5.3 Cierre del proyecto en sistema

---

### ❌ F8 Learn

#### 8.1 Retrospectiva
- [ ] 8.1.1 ¿Qué salió bien?
- [ ] 8.1.2 ¿Qué se puede mejorar?
- [ ] 8.1.3 Métricas finales (tiempo, coste vs estimado)
- [ ] 8.1.4 Feedback del cliente
- [ ] 8.1.5 Documentar lecciones aprendidas

#### 8.2 Actualizar templates
- [ ] 8.2.1 Actualizar plantilla de brief de diseño
- [ ] 8.2.2 Actualizar plantilla de research
- [ ] 8.2.3 Actualizar plantilla de tokens
- [ ] 8.2.4 Guardar learnings en Obsidian vault

---

## DESIGN TOKENS — OPCIÓN A (GANADORA)

```css
:root {
  --color-primary: #2c3e50;
  --color-secondary: #7f8c8d;
  --color-accent: #d35400;
  --color-bg: #fafafa;
  --color-bg-alt: #ecf0f1;
  --color-text: #2c2c2c;
  --color-text-muted: #6c757d;
  --font-heading: 'Montserrat', system-ui, sans-serif;
  --font-body: 'Source Sans 3', system-ui, sans-serif;
  --space-unit: 8px;
  --radius: 4px;
  --shadow-card: 0 2px 8px rgba(0,0,0,0.08);
  --shadow-hover: 0 4px 16px rgba(0,0,0,0.12);
  --border-card: 1px solid #bdc3c7;
}
```

## RESPONSIVE BREAKPOINTS

| Breakpoint | Ancho | Dispositivo |
|------------|-------|--------------|
| Mobile | < 768px | iPhone 14 Pro (390px) |
| Tablet | 768-1024px | iPad landscape |
| Desktop | > 1024px | Laptop 15" (1440px) |

---

## ESTRUCTURA PROPUESTA PARA LA LANDING (de F2)

```
1. Header (nav + teléfono + WhatsApp)
2. Hero (claim beneficio + CTA presupuesto + imagen proyecto)
3. Segmentos de cliente (3 columnas: Particulares / Comunidades / Empresas)
4. Servicios destacados (Reforma integral, cocinas, baños, Comunidades)
5. Stats numéricas (años, reformas, clientes, equipo)
6. Proceso de trabajo (4 pasos numerados — decisión final tras validar contra user-flow)
7. Portafolio (proyectos con fotos antes/después)
8. Testimonios (con foto y nombre)
9. FAQ (6-8 preguntas frecuentes)
10. Formulario de contacto
11. Footer (datos + contacto + redes)
```

---

## ARCHIVOS DEL PROYECTO

```
DOCS/
├── PROJECT-TRACKING.md          ← Este archivo (source of truth)
├── F1/
│   ├── 1-brief-producto.md    ✅
│   ├── 2-brief-tecnico.md      ✅
│   ├── 3-brief-diseno.md       ✅
│   ├── 3-brief-diseno-showcase.html  ✅
│   └── qa-checklist.md         ✅
├── F2/
│   ├── research.md             ✅
│   ├── research-findings.html  ✅
│   └── competitors/             ✅
├── F3/
│   ├── wireframe-desktop.html   ✅ (aprobado)
│   ├── wireframe-tablet.html   ✅ (aprobado)
│   ├── wireframe-mobile.html   ✅ (aprobado)
│   ├── seo-plan.md             ✅
│   ├── client-data.json        ✅ (artefacto de datos mock)
│   └── user-flow.md           ❌ (pendiente)
├── F4/                          ❌ Por crear
├── F5/                          ❌ Por crear
├── F6/                          ❌ Por crear
└── F7/                          ❌ Por crear
```

**FUENTE DE VERDAD PARA DATOS:** `DOCS/F3/client-data.json` — actualizar este archivo cuando el cliente facilite datos reales.

---

## NOTAS IMPORTANTES

- Cliente no tiene web actual ni contenido. Todo el contenido (textos, fotos, etc.) será generado por el equipo.
- Cliente tiene cuenta Spotify FREE (no Premium) — usar Playwright para extraer metadata, no Spotify API.
- Colores de marca del cliente: `#11224e` (azul) + `#f87b1b` (naranja) — pero el cliente eligió la Opción A con #2c3e50 + #d35400.
- **NO publicar pricing** en la landing (decisión explícita del cliente).
- **SÍ destacar Comunidades de vecinos** como servicio (decisión de F2).
- Idioma: español (Cataluña/España). Considerar bilingüe ES/CA si se requiere.

### 📐 Decisión de arquitectura F4 (jul 2026)

- F4 NO es solo `tokens.css` — es el **paquete de design system completo** estilo TRAE Work (4 tabs: Theme / Components / Graphic / Design Spec) que sirve como **gating asset** para que F5 sea ensamblaje puro.
- Skill de referencia: `agency-os/landing-f4-design-system` (cargado al arrancar F4).
- Referencia estructural: `C:\Users\manue\Downloads\TRAE Work desing_system.zip` — se replica la arquitectura de archivos (theme / components / preview / ui_kits / graphic / spec + contracts JSON), NO los valores (los colores morados TRAE son referencia solo; los tokens finales son los de Opción A del cliente).
- Imágenes de referencia visual del benchmark TRAE: `~/AppData/Roaming/Hermes/composer-images/composer_2026-07-01_13-15-32-627_7c4e09.png` (tab Theme) y `composer_2026-07-01_13-16-03-206_1e5229.png` (tab Components).