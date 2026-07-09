# SPEC · F5 SPRINT 03 — Secciones de contenido (Segmentos + Servicios + Proceso + Portfolio + Testimonios)

> **Sprint desbloqueado tras Sprint 02 (Header + Hero cerrado ✅). Implementa las 5 secciones de contenido que la landing necesita para presentar la oferta al usuario: a quién servimos, qué hacemos, cómo trabajamos, qué hemos hecho y qué dicen nuestros clientes.**

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-03 |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-04 |
| **Autor** | IA · tras Sprint 02 ✅ |
| **Framework** | SDD v1.2 ([sdd-framework-v1-2](file:///c:/Users/manue/.trae/Skills/sdd-framework-v1-2/SKILL.md)) |
| **Sprint previo** | F5 Sprint 01 ✅ + F5 Sprint 02 ✅ + F5 Sprint i18n-001 ✅ + F5 Sprint i18n-002 ✅ |
| **Sprint siguiente (tras este)** | Sprint 04 — FAQ + Form (ya implementados como skeleton en Sprint 01; falta validación JS + accesibilidad) |
| **Origen** | [task-board-f5.md §Sprint 3](../../F4/task-board-f5.md) + [client-data.json](../../F3/client-data.json) + [SPEC-F5-SPRINT-02.md](../Implementacion_F5_Sprint_02/SPEC-F5-SPRINT-02.md) |

---

## 1. DISCOVER

### 1.1 Problem statement

El Sprint 01 dejó la estructura HTML de las 11 secciones pero **5 de las 6 secciones de contenido del Sprint 03 están vacías** (solo tienen `<header class="section-header">` con H2 + subtítulo). La sección Stats (#6 del task-board) ya se implementó en Sprint 01 con mock values (12, 347, 98%, 18) y queda fuera de scope.

**Estado actual del HTML** (líneas relevantes de `landing/index.html`):

| Sección | Estado Sprint 02 | Vacío contenido | Componente |
|---|---|---|---|
| `#hero` | ✅ Implementado | — | `.ds-hero` |
| `#segmentos` | ❌ Solo header | SÍ | `.ds-segmento-card` (×3, 1 destacado) |
| `#servicios` | ❌ Solo header | SÍ | `.ds-service-card` (×6) |
| `#stats` | ✅ Implementado (Sprint 01) | — | `.stat` (×4) |
| `#proceso` | ❌ Solo header | SÍ | `.ds-process-step` (×4) |
| `#portfolio` | ❌ Solo header | SÍ | `.ds-portfolio-card` (×6 + filtros) |
| `#testimonios` | ❌ Solo header | SÍ | `.ds-testimonial-card` (×5 grid 3+2) |

**Huecos funcionales a cerrar**:
- **A · 5 secciones con HTML placeholder** (segmentos, servicios, proceso, portfolio, testimonios) → necesitan estructura completa de cards/steps con datos desde `client-data.json`.
- **B · Sistema de filtros en Portfolio** (6 filtros: Todos / Particulares / Comunidades / Cocinas / Baños / Empresas) → requiere JS vanilla (sin frameworks) con filtrado client-side, accesible por teclado, ARIA correcto.
- **C · 3 archivos i18n (es, ca, en) necesitan expansión** → las 5 secciones solo tienen `title`; faltan 30-40 claves nuevas (servicios × 6, proceso × 4, portfolio × 6, testimonios × 5, common CTAs, filter labels).
- **D · Iconografía de servicios** → `client-data.json` usa emojis (`🔨`, `🍳`, etc.) — R7 del AGENTS prohíbe emojis en código fuente; hay que mapear cada servicio a un SVG de `graphic/icons/`.
- **E · Placeholders para datos null** → testimonios sin foto, portfolio sin fotos, stats reales pendientes. Cada null debe tener fallback visual coherente (avatar con iniciales, SVG genérico, `—`).
- **F · `data-i18n` para todos los textos nuevos** → no se permite contenido hardcoded en HTML. Cada string traducible debe ir con `data-i18n="clave.subclave"` (patrón ya validado en Sprint i18n-001).

**Decisión arquitectónica heredada** (de [CLASSES-REFERENCE.md §2.1](../Implementacion_F5_Sprint_01/CLASSES-REFERENCE.md)):
- F4 provee clases `.ds-*` canónicas (`.ds-service-card`, `.ds-portfolio-card`, etc.) en `vendor/components.css`.
- Sprint 01 optó por **nombres section-level sin prefijo** (`.stat`, `.faq-item`, `.contact-form`) por consistencia con el PLAN preexistente.
- **Decisión para Sprint 03**: continuar con nombres section-level sin prefijo (mismo patrón que Sprint 01), pero **usar los `.ds-*` cuando el componente F4 ya provea exactamente lo que necesitamos** (ej: `.ds-btn--primary` para CTAs ya está validado en Sprint 02). Esta decisión se consulta en §1.6 Q1.

### 1.2 Goals (objetivos medibles)

| # | Goal | Métrica de éxito |
|---|---|---|
| G1 | Segmentos renderiza 3 cards (Particulares / Comunidades destacado / Empresas) | `#segmentos` muestra 3 cards; Comunidades tiene `.segmento-card--featured` con borde accent + badge "Servicio destacado" |
| G2 | Servicios renderiza 6 cards con icono SVG + título + descripción | `#servicios` muestra 6 `.service-card`; cada una con SVG icon (no emoji), título, descripción, link |
| G3 | Proceso renderiza 4 pasos con línea conectora en desktop | `#proceso` muestra 4 `.process-step` con número en círculo + título + descripción; línea horizontal visible en ≥1024px, oculta en mobile |
| G4 | Portfolio renderiza 6 cards + 6 botones de filtro | `#portfolio` muestra 6 `.portfolio-card`; 6 `.filter-btn` con estado activo (`.filter-btn--active`); filtrado client-side sin recargar |
| G5 | Testimonios renderiza 5 cards en grid 3+2 | `#testimonios` muestra 5 `.testimonial-card`; 3 arriba en grid 3 cols, 2 abajo centrados (2 cols centradas) |
| G6 | Filtros Portfolio funcionan con teclado + ARIA | Tab navega entre 6 botones; `aria-pressed` cambia al activar; filtrado aplica sin romper focus |
| G7 | Responsive mobile-first en las 5 secciones | En 390px todas las secciones se apilan a 1 columna; en 768px aplican grids 2-3 cols; en 1440px grids completos |
| G8 | i18n completo en 3 idiomas | Las 5 secciones traducen al cambiar locale (es/ca/en); sin strings hardcoded |
| G9 | Sin regresión Stats | `#stats` mantiene 4 stats (12, 347, 98%, 18) — no se toca |
| G10 | Sin regresión Header / Hero / FAQ / Form | Las secciones Sprint 02 + FAQ + form siguen funcionando como en Sprint 02 (Lighthouse 100/100/100) |
| G11 | Sin hex hardcoded nuevos | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html` → 0 resultados fuera de `theme/tokens.css` |
| G12 | Cero emojis en código | `grep -rE '[\x{1F300}-\x{1F9FF}]' landing/index.html landing/css/styles.css landing/js/*.js` → 0 resultados |
| G13 | Cero console errors/warnings nuevos | Console limpia en Chrome DevTools al cargar y al filtrar en portfolio |
| G14 | WCAG AA mantenido | axe DevTools 0 issues serious/critical en las 5 secciones nuevas |
| G15 | `prefers-reduced-motion` respetado | Animaciones de hover (lift de cards, cambios de filtro) se desactivan con `prefers-reduced-motion: reduce` |

### 1.3 Constraints (no negociables)

1. **Stack**: HTML5 + CSS variables de `theme/tokens.css` + JS vanilla. Cero build step. (R2, R3 del AGENTS)
2. **3 breakpoints únicamente**: `≤ 767` (mobile), `768–1023` (tablet), `≥ 1024` (desktop). R9.
3. **Tokens son la source of truth**: cero hex hardcoded en `styles.css` / `index.html`. R1.
4. **Componentes primero**: usar `.ds-btn` / `.ds-icon` del F4 cuando aplique; section-level sin prefijo para estilos específicos. Ver §1.6 Q1.
5. **`prefers-reduced-motion: reduce`** desactiva TODA animación. R8.
6. **Datos del cliente desde `client-data.json`**: nunca inventar claims, cifras, ni nombres. R4. Si un campo es `null` → placeholder razonable + comentario `<!-- PENDIENTE: dato real del cliente -->`.
7. **Sin emojis**: solo SVG. R7. Mapeo emoji → SVG icon documentado en §1.6 Q3.
8. **Sin `!important`**: solo si lo autoriza el SPEC (no aplica aquí).
9. **Sin `git commit` automático**: el agente entrega el comando, Manuel ejecuta. R13.
10. **Convención de nombres F5** (LL-01): `SPEC-F5-SPRINT-03.md`.
11. **Una carpeta por SPEC** (LL-02): `DOCS/05_Proyecto/Implementacion_F5_Sprint_03/` con todos los artefactos dentro.
12. **No inventar datos adicionales** (LL-05): el spec no añade servicios extra ni testimonios inventados más allá de los 6/5 ya en `client-data.json`.

### 1.4 Dependencies

**Componentes F4 reutilizables** (de `DOCS/F4/components/components.css` + `vendor/components.css`):

| Componente F4 | Uso en Sprint 03 | Estado |
|---|---|---|
| `.ds-btn`, `.ds-btn--primary`, `.ds-btn--ghost`, `.ds-btn--lg` | CTAs en cards de servicios y portfolio | ✅ Disponible |
| `.ds-icon` | Iconos SVG inline en cards | ✅ Disponible |
| `.ds-segmento-card` (definida en cards.json pero no en CSS) | — | ⚠️ Solo contractual; implementar nombres section-level |
| `.ds-service-card` (idem) | — | ⚠️ Solo contractual |
| `.ds-portfolio-card` (idem) | — | ⚠️ Solo contractual |
| `.ds-testimonial-card` (idem) | — | ⚠️ Solo contractual |
| `.ds-stat-item` (idem) | — | ⚠️ Solo contractual (Stats ya está en Sprint 01 con `.stat`) |

**Decisión** (Q1 §1.6): dado que las clases `.ds-*` de cards **no están materializadas en `vendor/components.css`** (solo en los JSON contractuales), el Sprint 03 **NO puede reutilizarlas literalmente**. Hay que crear las section-level equivalentes. Patrón a seguir: el que ya existe en `styles.css` para `.stat` / `.faq-item` (sin prefijo, BEM-like).

**Datos del cliente** (de `DOCS/F3/client-data.json`):

| Sección | Fuente | Items |
|---|---|---|
| `#segmentos` | Derivado de `servicios[].destacado` + arquetipos de `user-flow.md` (Particulares / Comunidades / Empresas) | 3 (Particulares, Comunidades, Empresas) |
| `#servicios` | `servicios[]` array completo | 6 (integral, cocinas, baños, pintura-acabados, comunidades, empresas) |
| `#stats` | `stats` object | 4 (años, reformas, satisfacción, equipo) — **ya implementado** |
| `#proceso` | Derivado de `faq[6]` + `user-flow.md` journey (4 pasos definidos) | 4 (Contacto → Visita → Presupuesto → Ejecución) |
| `#portfolio` | `portafolio[]` array | 6 (con tipos: reforma-integral, reforma-cocinas, reforma-banos, comunidades×2, empresas) |
| `#testimonios` | `testimonios[]` array | 5 (particular, comunidad, cocina, baño, empresa) |

**Iconos disponibles** (de `landing/graphic/icons/`):

```
icon-arrow-right.svg    icon-check.svg
icon-chevron-down.svg   icon-chevron-right.svg
icon-close.svg          icon-location.svg
icon-mail.svg           icon-menu.svg
icon-phone.svg          icon-whatsapp.svg
```

**Total: 10 iconos**. Para los 6 servicios hay que mapear cada uno a un icono existente (Q3 §1.6) — los emojis en `client-data.json` son la guía pero no se usan en código.

**i18n actual** (de `landing/i18n/mensajes-{es,ca,en}.json`):

| Clave | Estado |
|---|---|
| `segmentos.{title,subtitle}` | ✅ existe, hay que revisar/ampliar |
| `servicios.title` | ⚠️ solo title, faltan items |
| `proceso.title` | ⚠️ solo title, faltan 4 steps |
| `portfolio.title` | ⚠️ solo title, faltan 6 items + 6 filter labels |
| `testimonios.title` | ⚠️ solo title, faltan 5 items |
| `common.*` | ❌ no existe, necesita CTAs compartidos ("Ver proyecto", "Ver más", "Pedir presupuesto", "Leer más") |

### 1.5 Edge cases

| Caso | Comportamiento esperado |
|---|---|
| `portafolio[i].fotos.despues === null` | Renderizar SVG placeholder genérico con dimensiones 4:3 y un icono representativo del tipo de proyecto (no emoji) |
| `portafolio[i].fotos.antes === null` | Solo mostrar imagen "después" (placeholder). Si ambas null → SVG único centrado |
| `portafolio[i].metros_cuadrados === null` | Ocultar el dato de m² (no mostrar `null` ni `—` vacío) |
| `testimonios[i].foto === null` | Mostrar avatar con iniciales del nombre (ej: "MG" para María G.) en círculo con fondo `--bg-overlay-l3` |
| `testimonios[i].nombre === null` | Mostrar "Cliente anónimo" + iniciales "CA" (placeholder razonable, NO inventar nombre) |
| Filtro Portfolio: "Todos" activo por defecto | Los 6 cards visibles; `aria-pressed="true"` en el botón "Todos" |
| Filtro Portfolio: "Comunidades" activo | Solo 2 cards visibles (id 3, 6 del JSON); los demás ocultos con `hidden` (no `display:none` para preservar accesibilidad) |
| Filtro Portfolio: 0 resultados | Mostrar mensaje "No hay proyectos en esta categoría todavía" con `role="status"` |
| Click filtro en mobile (390px) | Scroll automático al primer card visible (opcional, si mejora UX; ver Q5 §1.6) |
| `prefers-reduced-motion: reduce` | Sin transiciones de fade-in en cards, sin hover lift |
| Locale `en` activo | Todas las 5 secciones traducen (especímenes, descripciones, testimonios, filtros, proceso, CTAs) |
| Stats null en el futuro (cliente facilita dato real) | El placeholder `—` debe estar preparado (no rompe layout). Stats actuales son mock: no tocar |
| Servicio destacado (Comunidades) en Segmentos | Borde `--border-accent` + badge "Servicio destacado" con `--bg-accent` + texto `--text-on-accent`. Distinción visual clara pero NO rompe el grid 3 cols |
| Portfolio card hover | Lift `translateY(-2px)` + `box-shadow: var(--shadow-hover)` en desktop. En mobile: sin hover (touch) |
| Testimonio quote largo (>200 chars) | `line-clamp` o altura máxima con `overflow: hidden` y link "Leer más" (opcional, ver Q6 §1.6) |
| Sin JS (no-script) | Portfolio muestra los 6 cards sin filtrar; filtros visibles pero sin handler (degradación elegante) |

### 1.6 Open Questions (decidir antes de PLAN)

> Estas 6 decisiones **se consultan con Manuel al final del SPEC** porque cambian el alcance del sprint. Las opciones marcadas con **(Recomendado)** son la propuesta del agente basada en AGENTS.md + F4 + patrones Sprint 01-02.

**Q1 — Naming de clases de las 5 secciones nuevas.**
- (a) **Section-level sin prefijo** (`.segmento-card`, `.service-card`, `.process-step`, `.portfolio-card`, `.testimonial-card`, `.filter-btn`) — **consistente con Sprint 01** (`.stat`, `.faq-item`, `.contact-form`). El prefijo `.ds-*` se reserva para componentes canónicos del F4.
- (b) Usar las `.ds-*` definidas en F4 (`.ds-segmento-card`, `.ds-service-card`, etc.) — pero **NO están materializadas en `vendor/components.css`**, solo en los JSON contractuales; habría que crearlas en el sprint, lo que viola R11 ("NO introducir nuevos componentes F4 sin pasar por F4").
- (c) Naming híbrido: section-level para estilos locales + `.ds-*` solo donde exista CSS real (ej: `.ds-btn--primary`).
- **Recomendado: (a)**. Consistencia con Sprint 01 + no contradice R11. Documentar en `CLASSES-REFERENCE.md` (ya existe el archivo transversal; agregar entrada con las 5 secciones nuevas).

**Q2 — Mapeo de filtros Portfolio (6 filtros vs 5 tipos en JSON).**
- Datos en `client-data.json → portafolio[]`:
  - `reforma-integral` (1 item, id 1)
  - `reforma-cocinas` (1 item, id 2)
  - `reforma-banos` (1 item, id 4)
  - `comunidades` (2 items, id 3, 6)
  - `empresas` (1 item, id 5)
- Filtros pedidos en `task-board-f5.md §Sprint 3.5`: Todos / Particulares / Comunidades / Cocinas / Baños / Empresas.
- (a) **"Particulares" = agregación de `reforma-integral + reforma-cocinas + reforma-banos`** (3 items). Los demás filtros son 1-a-1 con un tipo. Total 6 filtros.
- (b) Eliminar "Particulares" y dejar 5 filtros (Todos + los 4 tipos del JSON). Más simple pero pierde el segmento "Particulares" del `user-flow.md`.
- **Recomendado: (a)**. Mantiene la segmentación del `user-flow.md` y respeta el task-board. La agregación se implementa en JS con un mapa de tipos por filtro.

**Q3 — Iconos para 6 servicios (mapeo emoji → SVG).**
- `client-data.json` tiene emojis decorativos: `🔨 integral`, `🍳 cocinas`, `🚿 baños`, `🎨 pintura`, `🏢 comunidades`, `💼 empresas`. **R7 prohíbe emojis**.
- Iconos disponibles en `graphic/icons/`: 10 iconos (arrow-right, check, chevron-{down,right}, close, location, mail, menu, phone, whatsapp).
- (a) **Mapeo funcional a iconos existentes**:
  - Reforma integral → `icon-check` (checklist completo)
  - Reforma cocinas → `icon-arrow-right` (siguiente/avanzar) — poco representativo
  - Reforma baños → `icon-arrow-right`
  - Pintura → `icon-chevron-right`
  - Comunidades → `icon-location` (edificio/ubicación) — encaja semánticamente
  - Empresas → `icon-mail` (oficina/contacto)
- (b) **Crear 6 iconos nuevos específicos** (`icon-service-integral.svg`, etc.) en `graphic/icons/`. Viola R11 (nuevos componentes F4 sin pasar por F4).
- (c) **No usar iconos en services**, solo título + descripción (más minimalista, pero el F4 `.ds-service-card` los contempla).
- **Recomendado: (c) si (a) no convence + abrir issue en F4** para iconos específicos. **Implementación rápida: (a)** con los iconos disponibles — cada uno es genérico pero funcional. Si Manuel prefiere estética, la opción (b) requiere reabrir F4 (no scope de Sprint 03).

**Q4 — Contenido del Proceso (4 pasos).**
- Datos de fuente: `client-data.json → faq[6]` ("¿Cómo es el proceso para pedir un presupuesto?") + `user-flow.md` journey.
- 4 pasos propuestos:
  1. **Contacto** — Llámanos, WhatsApp o formulario. Te respondemos en <24h.
  2. **Visita gratuita** — Vamos a tu vivienda, tomamos medidas, evaluamos estado actual.
  3. **Presupuesto cerrado** — Te enviamos presupuesto detallado por escrito en 48-72h.
  4. **Ejecución** — Equipo propio ejecuta con plazos cerrados y garantía escrita.
- (a) **Mantener estos 4 pasos tal cual** (copy derivado de FAQ[6] y user-flow).
- (b) Cambiar copy a algo más cercano al cliente (ej: "Te escuchamos", "Te visitamos", "Te cerramos precio", "Te entregamos llaves").
- **Recomendado: (a)**. R4 obliga a no inventar; copy del FAQ[6] es la source of truth aprobada.

**Q5 — UX del filtrado Portfolio en mobile (auto-scroll al filtrar).**
- (a) **No auto-scroll** — el usuario hace scroll manualmente al primer card visible. Más predecible.
- (b) **Auto-scroll al grid** (`scrollIntoView({ behavior: 'smooth', block: 'start' })`) tras filtrar, para asegurar que ve el resultado.
- (c) **Auto-scroll solo si los filtros están fuera de viewport** (scrolled past filters).
- **Recomendado: (a)** para simplicidad. Si UX testing muestra fricción, añadir (c) en sprint correctivo.

**Q6 — Quotes largos en testimonios (`line-clamp` vs "Leer más").**
- Quotes del JSON: 100-250 chars aprox. Caben en 4-6 líneas en desktop.
- (a) **Sin clamp** — dejar crecer la card. Grid se desbalancea si una quote es mucho más larga.
- (b) **`line-clamp: 4`** con CSS `-webkit-line-clamp` + `display: -webkit-box` — trunca a 4 líneas, sin "leer más" (puede generar frustración).
- (c) **`line-clamp: 4` + botón "Leer más"** que expande inline. Más complejo pero mejor UX.
- **Recomendado: (a)** para MVP. Los quotes actuales son uniformes (~150-200 chars). Si se desequilibra, abrir sprint correctivo con (c).

### 1.7 Definition of Done (DoD)

El sprint está DONE cuando **TODAS** estas condiciones se cumplen:

- [ ] DoD-1 · SPEC aprobada por Manuel (tabla §5 firmada)
- [ ] DoD-2 · PLAN aprobado por Manuel (siguiente fase)
- [ ] DoD-3 · 5 secciones renderizan en mobile (390px) sin overflow horizontal
- [ ] DoD-4 · 5 secciones renderizan en tablet (768px) con grids 2-3 cols
- [ ] DoD-5 · 5 secciones renderizan en desktop (1440px) con grids finales
- [ ] DoD-6 · Segmentos muestra 3 cards; Comunidades con `--featured` modifier (borde accent + badge)
- [ ] DoD-7 · Servicios muestra 6 cards con SVG icon (no emoji) + título + descripción + link
- [ ] DoD-8 · Proceso muestra 4 steps con números en círculo + título + descripción; línea conectora visible en ≥1024px
- [ ] DoD-9 · Portfolio muestra 6 cards + 6 filter buttons; "Todos" activo por defecto
- [ ] DoD-10 · Filtros Portfolio funcionan: click cambia visibilidad de cards, `aria-pressed` se actualiza, foco se mantiene visible
- [ ] DoD-11 · Testimonios muestra 5 cards en grid 3+2 (3 arriba, 2 abajo centradas)
- [ ] DoD-12 · 30-40 claves nuevas en `mensajes-{es,ca,en}.json` (especímenes × 6, proceso × 4, portfolio × 6 items + 6 filters, testimonios × 5, common CTAs)
- [ ] DoD-13 · 5 secciones traducen al cambiar locale (es/ca/en) sin reload
- [ ] DoD-14 · Sin regresión Stats (4 stats mock intactos)
- [ ] DoD-15 · Sin regresión Header/Hero/FAQ/Form/WhatsApp/Back-to-top (Lighthouse 100/100/100 mantenido en Accesibilidad + Best Practices + SEO)
- [ ] DoD-16 · `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html` → 0 resultados fuera de `theme/tokens.css`
- [ ] DoD-17 · `grep -P '[\x{1F300}-\x{1F9FF}]' landing/index.html landing/css/styles.css landing/js/*.js` → 0 emojis
- [ ] DoD-18 · axe DevTools 0 issues serious/critical en las 5 secciones nuevas
- [ ] DoD-19 · `prefers-reduced-motion: reduce` desactiva hover lift + filter transitions
- [ ] DoD-20 · Console limpia (0 errors, 0 warnings) en carga inicial y tras filtrar Portfolio
- [ ] DoD-21 · Capturas before/after en 390 / 768 / 1440 depositadas en `RED-screenshots/` y `VERIFY-screenshots/`
- [ ] DoD-22 · VERIFICATION_REPORT-F5-SPRINT-03.md redactado con tabla de ACs pasada
- [ ] DoD-23 · Comando de commit preparado (R13 — Manuel ejecuta)

### 1.8 Out of scope (explícito)

Lo que **NO** se toca en este sprint:

- ❌ Stats (`#stats` ya implementado en Sprint 01 con mocks; cambios visuales son out of scope)
- ❌ FAQ (`#faq` ya implementado en Sprint 01 con 8 `<details>`; Sprint 04 podría pulir)
- ❌ Form (`#contacto` ya implementado en Sprint 01; Sprint 04 lo cierra con validación JS)
- ❌ Footer, WhatsApp float, back-to-top, favicon, OG image, JSON-LD (Sprint 05 + 06)
- ❌ Filtros Portfolio persistentes en URL (hash routing) — solo estado en memoria
- ❌ Animaciones complejas de filtrado (fade-in/out con FLIP) — basta con `hidden` attribute
- ❌ Lightbox de imágenes del portfolio — placeholder SVG no lo requiere
- ❌ Carrusel horizontal de testimonios en mobile — wireframe F3 lo sugería pero los 5 caben en grid 2+1 mobile sin carrusel
- ❌ Lazy loading de imágenes — los placeholders son SVG inline
- ❌ Backend real para formulario de contacto (F7)
- ❌ Reemplazo de mocks por datos reales del cliente (F7)
- ❌ Cambios en `vendor/components.css` o `vendor/tokens.css` que NO sean críticos (R11)
- ❌ Migración del naming `.ds-*` / section-level (es Q1 §1.6, no se aborda en este sprint)

---

## 2. SPEC

### 2.1 Propósito

Cerrar el **gap funcional más grande de la landing**: las 5 secciones de contenido que presentan la oferta al usuario están vacías y la landing se siente "a medio hacer". Tras Sprint 03, la landing tendrá un flujo narrativo completo: **Hero (qué somos) → Segmentos (a quién servimos) → Servicios (qué hacemos) → Stats (por qué confiar) → Proceso (cómo trabajamos) → Portfolio (qué hemos hecho) → Testimonios (qué dicen) → FAQ (preguntas) → Form (contacto) → Footer**.

### 2.2 Scope

**IN**
- Poblar 5 secciones con HTML semántico basado en `client-data.json`
- Añadir CSS section-level para las 5 secciones en `landing/css/styles.css`
- Implementar filtros Portfolio con JS vanilla + ARIA en `landing/js/main.js` (o nuevo `landing/js/portfolio.js`)
- Expandir 3 archivos i18n con 30-40 claves nuevas cada uno
- Crear SVG placeholder genérico para `portafolio[].fotos` cuando `null` (reutilizable entre los 6 proyectos)
- Avatar con iniciales para `testimonios[].foto` cuando `null`
- Documentar nuevas clases en `CLASSES-REFERENCE.md` (transversal, actualizar entrada existente)

**OUT** — ver §1.8.

### 2.3 Inputs

| Input | Fuente | Notas |
|---|---|---|
| Tokens | `landing/css/vendor/tokens.css` | Reutilizar todos. **No se modifican en este sprint** (R11) |
| Componentes `.ds-*` | `landing/css/vendor/components.css` | Usar `.ds-btn`, `.ds-icon`. No crear nuevas `.ds-*` |
| HTML actual | `landing/index.html` | 5 secciones a poblar (líneas 345-411) |
| i18n actual | `landing/i18n/mensajes-{es,ca,en}.json` | Expandir con 30-40 claves nuevas por archivo |
| JS actual | `landing/js/main.js`, `landing/js/i18n.js` | Añadir módulo Portfolio (init, filter, a11y) |
| `client-data.json` | `DOCS/F3/client-data.json` | Source of truth para servicios, portafolio, testimonios |
| Iconos SVG | `landing/graphic/icons/*.svg` | 10 iconos disponibles; mapear a servicios según Q3 |
| `user-flow.md` | `DOCS/F3/user-flow.md` | Source para arquetipos de Segmentos |
| `task-board-f5.md` | `DOCS/F4/task-board-f5.md` | Filtros Portfolio: 6 botones |
| `seo-plan.md` | `DOCS/F3/seo-plan.md` | H2/H3 jerarquía de las 5 secciones (respetar) |

### 2.4 Outputs

| Output | Destino | Validación |
|---|---|---|
| HTML de 5 secciones | `landing/index.html` (líneas 345-411 modificadas) | Estructura semántica; ARIA correcto; sin strings hardcoded (todo con `data-i18n`) |
| CSS de 5 secciones | `landing/css/styles.css` (append después de stats) | Mobile-first; 3 breakpoints; sin hex hardcoded; BEM-like |
| JS Portfolio | `landing/js/portfolio.js` (nuevo) o extensión de `main.js` | Filtros client-side, ARIA, sin frameworks |
| i18n expandido | `landing/i18n/mensajes-{es,ca,en}.json` | 30-40 claves nuevas por archivo; sin romper las 70+ existentes |
| SVG placeholder portfolio | `landing/graphic/placeholders/project-placeholder.svg` (nuevo) | 4:3 ratio; icono genérico; color via `currentColor` o `var(--*)` |
| `CLASSES-REFERENCE.md` | `DOCS/05_Proyecto/Implementacion_F5_Sprint_01/CLASSES-REFERENCE.md` | Añadir entrada con las nuevas clases section-level |

### 2.5 Jerarquía H2/H3 (de `seo-plan.md`)

| Sección | H2 (`section-header__title`) | H3 (cards / steps) | Notas SEO |
|---|---|---|---|
| `#segmentos` | "Soluciones para cada tipo de cliente" | "Particulares" / "Comunidades de vecinos" / "Empresas y locales" | Keyword: "reformas para comunidades", "reformas empresas barcelona" |
| `#servicios` | "Nuestros servicios" | Nombre de cada servicio (6 H3) | Keyword: "reforma integral barcelona", "reforma cocinas", "reforma baños" |
| `#proceso` | "Cómo trabajamos" | Título de cada paso (4 H3) | Keyword: "proceso reforma", "presupuesto reforma" |
| `#portfolio` | "Proyectos realizados" | Título de cada proyecto (6 H3) | Keyword: "proyectos reformas barcelona" + barrios |
| `#testimonios` | "Lo que dicen nuestros clientes" | (no H3, nombre es `<cite>`) | Keyword: "opiniones reformas barcelona" |

---

## 3. SPEC DETALLADO POR SECCIÓN

### 3.1 Segmentos (#segmentos)

**Propósito**: Identificar al usuario con uno de los 3 arquetipos del `user-flow.md` y dirigirlo al servicio relevante.

**Estructura HTML** (propuesta):

```html
<section id="segmentos" class="section" aria-labelledby="segmentos-h">
  <div class="container">
    <header class="section-header">
      <h2 id="segmentos-h" class="section-header__title" data-i18n="segmentos.title">Soluciones para cada tipo de cliente</h2>
      <p class="section-header__subtitle" data-i18n="segmentos.subtitle">...</p>
    </header>

    <ul class="segmentos-grid" role="list">
      <li class="segmento-card">
        <div class="segmento-card__icon" aria-hidden="true">
          <svg class="ds-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="32" height="32">
            <!-- icono Particulares (home) -->
            <path d="M3 12L12 3l9 9M5 10v10h14V10"/>
          </svg>
        </div>
        <h3 class="segmento-card__title" data-i18n="segmentos.items.particulares.title">Particulares</h3>
        <p class="segmento-card__desc" data-i18n="segmentos.items.particulares.desc">Reforma integral de pisos y casas con presupuesto cerrado.</p>
        <a href="#servicios" class="ds-btn ds-btn--ghost-accent segmento-card__cta" data-i18n="segmentos.items.particulares.cta">Ver servicios</a>
      </li>

      <li class="segmento-card segmento-card--featured">
        <span class="segmento-card__badge" data-i18n="segmentos.items.comunidades.badge">Servicio destacado</span>
        <div class="segmento-card__icon" aria-hidden="true">
          <svg class="ds-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="32" height="32">
            <!-- icono Comunidades (building) -->
            <path d="M3 21V8l9-5 9 5v13M9 21V12h6v9"/>
          </svg>
        </div>
        <h3 class="segmento-card__title" data-i18n="segmentos.items.comunidades.title">Comunidades de vecinos</h3>
        <p class="segmento-card__desc" data-i18n="segmentos.items.comunidades.desc">Portales, fachadas, ascensores y zonas comunes.</p>
        <a href="#servicios" class="ds-btn ds-btn--primary segmento-card__cta" data-i18n="segmentos.items.comunidades.cta">Ver más</a>
      </li>

      <li class="segmento-card">
        <div class="segmento-card__icon" aria-hidden="true">
          <svg class="ds-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="32" height="32">
            <!-- icono Empresas (briefcase) -->
            <rect x="3" y="7" width="18" height="13" rx="2"/>
            <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/>
          </svg>
        </div>
        <h3 class="segmento-card__title" data-i18n="segmentos.items.empresas.title">Empresas y locales</h3>
        <p class="segmento-card__desc" data-i18n="segmentos.items.empresas.desc">Reforma de oficinas y locales comerciales sin interrumpir tu actividad.</p>
        <a href="#servicios" class="ds-btn ds-btn--ghost-accent segmento-card__cta" data-i18n="segmentos.items.empresas.cta">Ver servicios</a>
      </li>
    </ul>
  </div>
</section>
```

**CSS clave** (resumen, ver detalles en PLAN):

```css
.segmentos-grid {
  display: grid;
  grid-template-columns: 1fr;  /* mobile: 1 col */
  gap: var(--space-6);
  list-style: none;
  padding: 0;
  margin: 0;
}
@media (min-width: 768px) {
  .segmentos-grid { grid-template-columns: 1fr 1fr; }  /* tablet: 2 cols (Comunidades destaca centrada) */
}
@media (min-width: 1024px) {
  .segmentos-grid { grid-template-columns: repeat(3, 1fr); }  /* desktop: 3 cols */
}

.segmento-card {
  position: relative;
  background: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-input);
  padding: var(--space-8);
  text-align: center;
  transition: box-shadow var(--duration-base) var(--ease-default);
}
.segmento-card:hover { box-shadow: var(--shadow-card); }
.segmento-card--featured {
  border: 2px solid var(--border-accent);  /* borde accent distintivo */
  background: var(--bg-base-secondary);
}
.segmento-card__badge {
  position: absolute;
  top: -12px; left: 50%;
  transform: translateX(-50%);
  background: var(--bg-accent);
  color: var(--text-on-accent);
  font-size: var(--text-xs);
  font-weight: var(--weight-bold);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-full);
  white-space: nowrap;
}
```

**i18n keys** (nuevas, en `segmentos`):
- `items.particulares.{title,desc,cta}` × 3 idiomas = 9 entradas
- `items.comunidades.{title,desc,cta,badge}` × 3 idiomas = 12 entradas
- `items.empresas.{title,desc,cta}` × 3 idiomas = 9 entradas
- **Subtotal**: 30 entradas nuevas en `segmentos`

**Estados**:
- Default: card normal
- Hover (desktop): `box-shadow: var(--shadow-card)`, sin translate (más sutil que lift)
- Featured: borde accent permanente, badge siempre visible

**Test design**:
- ✅ 3 cards visibles en desktop (3 cols)
- ✅ 2 cards primera fila + 1 segunda fila en tablet (2 cols)
- ✅ 1 card por fila en mobile (1 col)
- ✅ Card Comunidades tiene `.segmento-card--featured` aplicado + badge "Servicio destacado" visible
- ✅ CTA "Ver servicios" / "Ver más" navega a `#servicios` (smooth scroll)
- ✅ Hover en desktop muestra sombra; en mobile sin hover (no se rompe touch)
- ✅ `prefers-reduced-motion: reduce` desactiva transición de box-shadow

---

### 3.2 Servicios (#servicios)

**Propósito**: Listar los 6 servicios del JSON con icono + título + descripción + link.

**Estructura HTML** (propuesta):

```html
<section id="servicios" class="section section--alt" aria-labelledby="servicios-h">
  <div class="container">
    <header class="section-header">
      <h2 id="servicios-h" class="section-header__title" data-i18n="servicios.title">Nuestros servicios</h2>
      <p class="section-header__subtitle" data-i18n="servicios.subtitle">...</p>
    </header>

    <ul class="servicios-grid" role="list">
      <!-- 6 cards generadas; aquí 1 ejemplo (Reforma Integral) -->
      <li class="service-card">
        <a href="#contacto" class="service-card__link" data-service-id="reforma-integral">
          <div class="service-card__icon" aria-hidden="true">
            <svg class="ds-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24">
              <!-- icono integral: check -->
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <h3 class="service-card__title" data-i18n="servicios.items.reforma-integral.title">Reforma integral</h3>
          <p class="service-card__desc" data-i18n="servicios.items.reforma-integral.desc">Transformamos tu hogar al completo con presupuesto cerrado.</p>
          <span class="service-card__arrow" aria-hidden="true">
            <svg class="ds-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </span>
        </a>
      </li>
      <!-- Repetir para: reforma-cocinas, reforma-banos, pintura-acabados, comunidades, empresas -->
    </ul>
  </div>
</section>
```

**CSS clave**:

```css
.servicios-grid {
  display: grid;
  grid-template-columns: 1fr;  /* mobile: 1 col */
  gap: var(--space-4);
  list-style: none;
  padding: 0;
  margin: 0;
}
@media (min-width: 768px) {
  .servicios-grid { grid-template-columns: 1fr 1fr; }  /* tablet: 2 cols */
}
@media (min-width: 1024px) {
  .servicios-grid { grid-template-columns: repeat(3, 1fr); }  /* desktop: 3 cols (no 4, ver Q-discussion) */
}

.service-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-input);
  transition: box-shadow var(--duration-base) var(--ease-default), border-color var(--duration-base) var(--ease-default);
}
.service-card:hover {
  box-shadow: var(--shadow-hover);
  border-color: var(--border-accent);
}
.service-card__link {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-6);
  text-decoration: none;
  color: inherit;
}
.service-card__icon {
  width: 48px; height: 48px;
  display: grid; place-items: center;
  background: var(--bg-overlay-l1);
  color: var(--icon-accent);
  border-radius: var(--radius-md);
}
.service-card__title {
  font-family: var(--font-heading);
  font-weight: var(--weight-bold);
  font-size: var(--text-xl);
  color: var(--text-primary);
  margin: 0;
}
.service-card__desc {
  font-size: var(--text-base);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  margin: 0;
  flex-grow: 1;
}
.service-card__arrow {
  display: inline-flex;
  align-items: center;
  color: var(--icon-accent);
  margin-top: var(--space-2);
  transition: transform var(--duration-base) var(--ease-default);
}
.service-card:hover .service-card__arrow {
  transform: translateX(4px);
}
```

**Nota**: el task-board menciona "grid 4 cols (desktop)" pero con 6 items eso deja 2 huérfanos. **Recomendación: 3 cols en desktop** (6 items / 3 cols = 2 filas de 3 = balanceado). Verificar con Manuel en PLAN.

**i18n keys nuevas**:
- `subtitle` (1 entrada × 3 idiomas = 3)
- `items.{reforma-integral,reforma-cocinas,reforma-banos,pintura-acabados,comunidades,empresas}.{title,desc}` (6 × 2 × 3 = 36)
- `common.ctaVerMas` (1 × 3 = 3) — si se decide texto "Ver más" en lugar de arrow
- **Subtotal**: 42 entradas nuevas

**Estados**:
- Default: card con borde neutro
- Hover (desktop): borde accent + sombra + arrow se desplaza
- Focus (teclado): outline accent + mismo tratamiento que hover

**Test design**:
- ✅ 6 cards visibles en desktop (3×2 grid)
- ✅ 6 cards en tablet (2×3 grid)
- ✅ 6 cards en mobile (1×6 stack)
- ✅ Cada card tiene icono SVG (no emoji), título, descripción
- ✅ Click en card → smooth scroll a `#contacto`
- ✅ Hover muestra borde accent + sombra
- ✅ `prefers-reduced-motion: reduce` desactiva transition de arrow

---

### 3.3 Proceso (#proceso)

**Propósito**: Mostrar los 4 pasos del journey del cliente (de `user-flow.md` + `faq[6]`).

**Estructura HTML**:

```html
<section id="proceso" class="section" aria-labelledby="proceso-h">
  <div class="container">
    <header class="section-header">
      <h2 id="proceso-h" class="section-header__title" data-i18n="proceso.title">Cómo trabajamos</h2>
      <p class="section-header__subtitle" data-i18n="proceso.subtitle">...</p>
    </header>

    <ol class="proceso-steps" role="list">
      <li class="process-step">
        <div class="process-step__number" aria-hidden="true">1</div>
        <h3 class="process-step__title" data-i18n="proceso.steps.1.title">Contacto</h3>
        <p class="process-step__desc" data-i18n="proceso.steps.1.desc">Llámanos, WhatsApp o formulario. Te respondemos en menos de 24h.</p>
      </li>
      <li class="process-step">
        <div class="process-step__number" aria-hidden="true">2</div>
        <h3 class="process-step__title" data-i18n="proceso.steps.2.title">Visita gratuita</h3>
        <p class="process-step__desc" data-i18n="proceso.steps.2.desc">Vamos a tu vivienda, tomamos medidas y evaluamos el estado actual.</p>
      </li>
      <li class="process-step">
        <div class="process-step__number" aria-hidden="true">3</div>
        <h3 class="process-step__title" data-i18n="proceso.steps.3.title">Presupuesto cerrado</h3>
        <p class="process-step__desc" data-i18n="proceso.steps.3.desc">Te enviamos un presupuesto detallado por escrito en 48-72h.</p>
      </li>
      <li class="process-step">
        <div class="process-step__number" aria-hidden="true">4</div>
        <h3 class="process-step__title" data-i18n="proceso.steps.4.title">Ejecución</h3>
        <p class="process-step__desc" data-i18n="proceso.steps.4.desc">Equipo propio ejecuta con plazos cerrados y garantía escrita.</p>
      </li>
    </ol>
  </div>
</section>
```

**CSS clave** (con línea conectora en desktop):

```css
.proceso-steps {
  display: grid;
  grid-template-columns: 1fr;  /* mobile: 1 col stack */
  gap: var(--space-8);
  list-style: none;
  padding: 0;
  margin: 0;
  counter-reset: step;
}
@media (min-width: 768px) {
  .proceso-steps {
    grid-template-columns: repeat(2, 1fr);  /* tablet: 2x2 */
    gap: var(--space-10) var(--space-8);
  }
}
@media (min-width: 1024px) {
  .proceso-steps {
    grid-template-columns: repeat(4, 1fr);  /* desktop: 4 cols con línea conectora */
    position: relative;
  }
  /* Línea conectora horizontal entre los círculos */
  .proceso-steps::before {
    content: '';
    position: absolute;
    top: 24px;  /* centro del círculo (48px/2) */
    left: 12.5%;
    right: 12.5%;
    height: 2px;
    background: var(--border-accent);
    z-index: 0;
  }
}

.process-step {
  position: relative;
  text-align: center;
  z-index: 1;  /* sobre la línea conectora */
}
.process-step__number {
  width: 48px; height: 48px;
  display: grid; place-items: center;
  background: var(--bg-accent);
  color: var(--text-on-accent);
  font-family: var(--font-heading);
  font-weight: var(--weight-bold);
  font-size: var(--text-xl);
  border-radius: 50%;
  margin: 0 auto var(--space-4);
}
.process-step__title {
  font-family: var(--font-heading);
  font-weight: var(--weight-bold);
  font-size: var(--text-lg);
  color: var(--text-primary);
  margin: 0 0 var(--space-2);
}
.process-step__desc {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  margin: 0;
  max-width: 200px;
  margin-inline: auto;
}
```

**i18n keys nuevas**:
- `subtitle` (1 × 3 = 3)
- `steps.{1,2,3,4}.{title,desc}` (4 × 2 × 3 = 24)
- **Subtotal**: 27 entradas

**Estados**:
- Default: 4 steps con número en círculo
- Sin línea conectora en mobile/tablet
- Línea conectora accent visible en desktop

**Test design**:
- ✅ 4 steps en grid 1 col mobile / 2×2 tablet / 4×1 desktop
- ✅ Números en círculos con `--bg-accent` + `--text-on-accent`
- ✅ Línea conectora horizontal visible solo en ≥1024px
- ✅ Línea conectora NO interfiere con los círculos (z-index correcto)

---

### 3.4 Portfolio (#portfolio)

**Propósito**: Mostrar 6 proyectos realizados con filtros por categoría.

**Estructura HTML**:

```html
<section id="portfolio" class="section" aria-labelledby="portfolio-h">
  <div class="container">
    <header class="section-header">
      <h2 id="portfolio-h" class="section-header__title" data-i18n="portfolio.title">Proyectos realizados</h2>
      <p class="section-header__subtitle" data-i18n="portfolio.subtitle">...</p>
    </header>

    <!-- Filtros -->
    <div class="portfolio-filters" role="group" aria-label="Filtrar proyectos por categoría" data-i18n-attr="aria-label:portfolio.filtersAriaLabel">
      <button type="button" class="filter-btn filter-btn--active" data-filter="todos" aria-pressed="true" data-i18n="portfolio.filters.todos">Todos</button>
      <button type="button" class="filter-btn" data-filter="particulares" aria-pressed="false" data-i18n="portfolio.filters.particulares">Particulares</button>
      <button type="button" class="filter-btn" data-filter="comunidades" aria-pressed="false" data-i18n="portfolio.filters.comunidades">Comunidades</button>
      <button type="button" class="filter-btn" data-filter="cocinas" aria-pressed="false" data-i18n="portfolio.filters.cocinas">Cocinas</button>
      <button type="button" class="filter-btn" data-filter="banos" aria-pressed="false" data-i18n="portfolio.filters.banos">Baños</button>
      <button type="button" class="filter-btn" data-filter="empresas" aria-pressed="false" data-i18n="portfolio.filters.empresas">Empresas</button>
    </div>

    <!-- Grid de proyectos -->
    <ul class="portfolio-grid" role="list">
      <!-- Por cada item de portafolio[] en client-data.json: -->
      <li class="portfolio-card" data-categories="reforma-integral reforma-cocinas reforma-banos particulares">
        <article class="portfolio-card__inner">
          <div class="portfolio-card__image">
            <!-- Si fotos.despues !== null: <img>; si null: SVG placeholder -->
            <img src="/graphic/placeholders/project-placeholder.svg" alt="" aria-hidden="true" class="portfolio-card__img" loading="lazy">
            <span class="portfolio-card__type" data-i18n="portfolio.types.reforma-integral">Reforma integral</span>
          </div>
          <div class="portfolio-card__body">
            <h3 class="portfolio-card__title" data-i18n="portfolio.items.1.title">Reforma integral Eixample</h3>
            <p class="portfolio-card__desc" data-i18n="portfolio.items.1.desc">Reforma completa de piso de 85m² en el Eixample.</p>
            <ul class="portfolio-card__meta" role="list">
              <li class="portfolio-card__meta-item" data-i18n="portfolio.items.1.zona">Eixample, Barcelona</li>
              <li class="portfolio-card__meta-item" data-i18n="portfolio.items.1.duracion">8 semanas</li>
              <!-- metros_cuadrados si !== null -->
            </ul>
          </div>
        </article>
      </li>
      <!-- Repetir para los 6 items del JSON -->
    </ul>

    <!-- Mensaje "0 resultados" (oculto por defecto) -->
    <p class="portfolio-empty" role="status" hidden data-i18n="portfolio.empty">No hay proyectos en esta categoría todavía.</p>
  </div>
</section>
```

**CSS clave**:

```css
.portfolio-filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  justify-content: center;
  margin-bottom: var(--space-8);
}
.filter-btn {
  padding: var(--space-2) var(--space-4);
  background: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-full);
  color: var(--text-secondary);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-default), color var(--duration-fast) var(--ease-default), border-color var(--duration-fast) var(--ease-default);
}
.filter-btn:hover { border-color: var(--border-accent); color: var(--text-primary); }
.filter-btn--active {
  background: var(--bg-accent);
  color: var(--text-on-accent);
  border-color: var(--bg-accent);
}
.filter-btn:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}

.portfolio-grid {
  display: grid;
  grid-template-columns: 1fr;  /* mobile: 1 col */
  gap: var(--space-6);
  list-style: none;
  padding: 0;
  margin: 0;
}
@media (min-width: 768px) {
  .portfolio-grid { grid-template-columns: 1fr 1fr; }  /* tablet: 2 cols */
}
@media (min-width: 1024px) {
  .portfolio-grid { grid-template-columns: repeat(3, 1fr); }  /* desktop: 3 cols */
}

.portfolio-card { background: var(--bg-surface); border-radius: var(--radius-input); overflow: hidden; }
.portfolio-card[hidden] { display: none; }  /* filtro hidden */
.portfolio-card__inner {
  border: 1px solid var(--border-default);
  border-radius: var(--radius-input);
  overflow: hidden;
  transition: box-shadow var(--duration-base) var(--ease-default);
}
.portfolio-card__inner:hover { box-shadow: var(--shadow-hover); }
.portfolio-card__image {
  position: relative;
  aspect-ratio: 4 / 3;  /* ratio 4:3 */
  background: var(--bg-overlay-l2);
  overflow: hidden;
}
.portfolio-card__img { width: 100%; height: 100%; object-fit: cover; display: block; }
.portfolio-card__type {
  position: absolute;
  top: var(--space-3); left: var(--space-3);
  background: var(--bg-brand);
  color: var(--text-on-brand);
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-sm);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
}
.portfolio-card__body { padding: var(--space-5); }
.portfolio-card__title { font-family: var(--font-heading); font-size: var(--text-lg); font-weight: var(--weight-bold); color: var(--text-primary); margin: 0 0 var(--space-2); }
.portfolio-card__desc { font-size: var(--text-sm); color: var(--text-secondary); line-height: var(--leading-relaxed); margin: 0 0 var(--space-3); }
.portfolio-card__meta { display: flex; flex-wrap: wrap; gap: var(--space-2); list-style: none; padding: 0; margin: 0; font-size: var(--text-xs); color: var(--text-tertiary); }
.portfolio-card__meta-item { display: inline-flex; align-items: center; gap: var(--space-1); }
.portfolio-card__meta-item::after { content: '·'; margin-left: var(--space-2); }
.portfolio-card__meta-item:last-child::after { content: ''; }

.portfolio-empty {
  text-align: center;
  color: var(--text-tertiary);
  font-style: italic;
  padding: var(--space-12);
}
```

**JS (Portfolio filter)** — pseudocódigo:

```javascript
// landing/js/portfolio.js
(function() {
  'use strict';
  const filters = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');
  const emptyMsg = document.querySelector('.portfolio-empty');

  // Mapa de filtros → tipos del JSON
  const FILTER_MAP = {
    'todos': null,  // null = mostrar todos
    'particulares': ['reforma-integral', 'reforma-cocinas', 'reforma-banos'],
    'comunidades': ['comunidades'],
    'cocinas': ['reforma-cocinas'],
    'banos': ['reforma-banos'],
    'empresas': ['empresas']
  };

  function applyFilter(filterValue) {
    const types = FILTER_MAP[filterValue];
    let visibleCount = 0;

    cards.forEach(card => {
      const cats = (card.dataset.categories || '').split(/\s+/);
      const show = types === null || types.some(t => cats.includes(t));
      card.hidden = !show;
      if (show) visibleCount++;
    });

    if (emptyMsg) emptyMsg.hidden = visibleCount > 0;

    // Update aria-pressed
    filters.forEach(btn => {
      btn.classList.toggle('filter-btn--active', btn.dataset.filter === filterValue);
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === filterValue));
    });
  }

  filters.forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });
})();
```

**i18n keys nuevas**:
- `subtitle` (1 × 3 = 3)
- `filtersAriaLabel` (1 × 3 = 3)
- `filters.{todos,particulares,comunidades,cocinas,banos,empresas}` (6 × 3 = 18)
- `types.{reforma-integral,reforma-cocinas,reforma-banos,pintura-acabados,comunidades,empresas}` (6 × 3 = 18)
- `items.{1..6}.{title,desc,zona,duracion}` (6 × 4 × 3 = 72)
- `empty` (1 × 3 = 3)
- **Subtotal**: 117 entradas

**Nota sobre `items.1..6`**: las descripciones se mantienen en el idioma (es/ca/en), pero `zona` y `duracion` son datos que también deben traducirse. La fuente es `client-data.json` que tiene estos datos en español; para ca/en se traducen las zonas (Eixample = Eixample, Gràcia = Gràcia, etc.) o se mantienen en el original (más natural). Decisión: **mantener nombres de barrios en su forma original** (son topónimos catalanes) y traducir "semanas" / "setmanes" / "weeks" para `duracion`. Esto se ajusta en el PLAN con tabla de traducciones explícita.

**Estados**:
- Filtro inactivo: borde neutro
- Filtro activo (`--active`): fondo accent + texto on-accent + `aria-pressed="true"`
- Card oculto: atributo `hidden` (no `display:none` directo, para preservar accesibilidad)
- Empty state: `<p class="portfolio-empty" role="status">` visible si 0 cards

**Test design**:
- ✅ 6 cards visibles por defecto (filtro "Todos")
- ✅ 6 filter buttons presentes
- ✅ Click "Comunidades" → solo 2 cards visibles
- ✅ Click "Particulares" → 3 cards visibles (integral + cocinas + baños)
- ✅ `aria-pressed` se actualiza correctamente
- ✅ Foco se mantiene visible tras click (no se pierde)
- ✅ Tab navega entre 6 botones en orden DOM
- ✅ Sin JS: 6 cards visibles siempre (degradación elegante)
- ✅ Lazy loading: `<img loading="lazy">` en portfolio

---

### 3.5 Testimonios (#testimonios)

**Propósito**: Mostrar 5 testimonios en grid 3+2 con avatares placeholder.

**Estructura HTML**:

```html
<section id="testimonios" class="section section--alt" aria-labelledby="testimonios-h">
  <div class="container">
    <header class="section-header">
      <h2 id="testimonios-h" class="section-header__title" data-i18n="testimonios.title">Lo que dicen nuestros clientes</h2>
      <p class="section-header__subtitle" data-i18n="testimonios.subtitle">...</p>
    </header>

    <ul class="testimonios-grid" role="list">
      <li class="testimonial-card">
        <article class="testimonial-card__inner">
          <div class="testimonial-card__header">
            <div class="testimonial-card__avatar" aria-hidden="true">MG</div>
            <div class="testimonial-card__rating" role="img" aria-label="5 estrellas sobre 5">
              <span class="testimonial-card__star">★</span>
              <span class="testimonial-card__star">★</span>
              <span class="testimonial-card__star">★</span>
              <span class="testimonial-card__star">★</span>
              <span class="testimonial-card__star">★</span>
            </div>
          </div>
          <blockquote class="testimonial-card__quote">
            <p data-i18n="testimonios.items.1.quote">Estamos muy contentos con la reforma. Cumplieron los plazos...</p>
            <footer class="testimonial-card__cite">
              <cite class="testimonial-card__name" data-i18n="testimonios.items.1.name">María G.</cite>
              <span class="testimonial-card__service" data-i18n="testimonios.items.1.service">Reforma integral · Eixample</span>
            </footer>
          </blockquote>
        </article>
      </li>
      <!-- Repetir para 5 items del JSON -->
    </ul>
  </div>
</section>
```

**CSS clave** (grid 3+2):

```css
.testimonios-grid {
  display: grid;
  grid-template-columns: 1fr;  /* mobile: 1 col stack */
  gap: var(--space-6);
  list-style: none;
  padding: 0;
  margin: 0;
}
@media (min-width: 768px) {
  .testimonios-grid { grid-template-columns: 1fr 1fr; }  /* tablet: 2 cols (5 items → 2+2+1) */
}
@media (min-width: 1024px) {
  .testimonios-grid {
    grid-template-columns: repeat(3, 1fr);  /* desktop: 3 cols primera fila */
  }
  /* Segunda fila: 2 cols centradas (items 4 y 5) */
  .testimonios-grid li:nth-child(4) { grid-column: 1 / span 1; margin-left: 16.66%; }
  .testimonios-grid li:nth-child(5) { grid-column: 2 / span 1; margin-right: 16.66%; }
}

.testimonial-card__inner {
  background: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-input);
  padding: var(--space-6);
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: box-shadow var(--duration-base) var(--ease-default);
}
.testimonial-card__inner:hover { box-shadow: var(--shadow-card); }

.testimonial-card__header { display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-4); }
.testimonial-card__avatar {
  width: 48px; height: 48px;
  display: grid; place-items: center;
  background: var(--bg-overlay-l3);
  color: var(--text-primary);
  font-family: var(--font-heading);
  font-weight: var(--weight-bold);
  font-size: var(--text-base);
  border-radius: 50%;
  flex-shrink: 0;
}
.testimonial-card__rating { display: inline-flex; gap: 2px; }
.testimonial-card__star { color: var(--color-warning); font-size: var(--text-lg); }  /* o SVG en implementación final */

.testimonial-card__quote { margin: 0; flex-grow: 1; display: flex; flex-direction: column; }
.testimonial-card__quote p { font-size: var(--text-base); color: var(--text-secondary); line-height: var(--leading-relaxed); margin: 0 0 var(--space-4); }
.testimonial-card__cite { margin-top: auto; padding-top: var(--space-3); border-top: 1px solid var(--border-default); }
.testimonial-card__name { font-style: normal; font-weight: var(--weight-bold); color: var(--text-primary); font-size: var(--text-sm); display: block; }
.testimonial-card__service { font-size: var(--text-xs); color: var(--text-tertiary); display: block; margin-top: var(--space-1); }
```

**Sobre `★` (estrella)**: R7 prohíbe emojis, pero `★` (U+2605 BLACK STAR) es un símbolo Unicode, no un emoji per se. Decisión: usar SVG inline (5 paths de estrella) en lugar del carácter. Más limpio y coherente con la regla.

**i18n keys nuevas**:
- `subtitle` (1 × 3 = 3)
- `items.{1..5}.{name,service,quote}` (5 × 3 × 3 = 45)
- `ratingAriaLabel` (1 × 3 = 3) — "5 estrellas sobre 5" / "5 estrelles sobre 5" / "5 stars out of 5"
- **Subtotal**: 51 entradas

**Nota crítica**: los nombres en `client-data.json` están en español (María G., Jordi M., etc.). Para ca/en se mantienen los nombres propios (son topónimos / antropónimos catalanes / españoles); NO se traducen. Esto se documenta en el PLAN con tabla de decisiones de traducción.

**Estados**:
- Default: card con avatar placeholder + 5 estrellas + quote + nombre + servicio
- Hover (desktop): sombra ligera
- Sin estado "vacío" — siempre 5 cards

**Test design**:
- ✅ 5 cards visibles en todos los breakpoints
- ✅ Mobile: 1 col stack (5 filas)
- ✅ Tablet: 2 cols (2+2+1)
- ✅ Desktop: 3 cols primera fila + 2 cols segunda fila (centradas)
- ✅ Cada card tiene avatar con iniciales (MG, JM, AP, CF, LS)
- ✅ 5 estrellas SVG visibles en cada card
- ✅ Quote, nombre, servicio presentes y traducidos
- ✅ `<blockquote>` + `<cite>` semánticos

---

## 4. TEST DESIGN (consolidado)

### 4.1 Happy path

| # | Test | Esperado | Cómo verificar |
|---|---|---|---|
| H1 | Carga inicial landing en desktop 1440px | Las 5 secciones renderizan con sus grids finales (3 cols / 4 cols / 3 cols / 3+2) | DevTools responsive mode + screenshot |
| H2 | Carga inicial landing en tablet 768px | Las 5 secciones renderizan con grids intermedios (2 cols) | DevTools responsive mode + screenshot |
| H3 | Carga inicial landing en mobile 390px | Las 5 secciones renderizan en stack vertical (1 col) | DevTools responsive mode + screenshot |
| H4 | Cambio locale es → ca | Las 5 secciones traducen (títulos, descripciones, filtros, testimonios, proceso) | Lang-selector + DevTools |
| H5 | Click filtro "Comunidades" en Portfolio | Solo 2 cards visibles; `aria-pressed="true"` en botón | Click + DevTools |
| H6 | Click filtro "Particulares" en Portfolio | 3 cards visibles (integral + cocinas + baños) | Click + DevTools |
| H7 | Tab por toda la página (incluido Portfolio filters) | Foco visible en cada elemento interactivo; outline accent | Teclado + screenshot |
| H8 | Hover en service-card (desktop) | Borde accent + sombra + arrow se desplaza 4px | Mouse + screenshot |

### 4.2 Edge cases

| # | Test | Esperado | Cómo verificar |
|---|---|---|---|
| E1 | `portafolio[1].fotos === null` (todos) | SVG placeholder visible en los 6 cards | DevTools Elements |
| E2 | `testimonios[].foto === null` (todos) | Avatar con iniciales visible en los 5 cards | DevTools Elements |
| E3 | Filtro Portfolio: 0 resultados | `<p class="portfolio-empty" role="status">` visible con mensaje | DevTools (filtro manual) |
| E4 | Locale `en` activo | Stats (12, 347, 98%, 18) traducen labels ("years of experience", etc.) | Cambio locale + screenshot |
| E5 | Sin JS (`<script>` removidos) | Portfolio muestra 6 cards siempre; filtros visibles pero sin handler | DevTools Network block JS |
| E6 | `prefers-reduced-motion: reduce` activo | Sin transiciones de hover, sin animación de filter | DevTools Rendering + screenshot |
| E7 | Resize 390 → 1440 → 390 | Layouts responden correctamente sin romper | DevTools responsive + screenshots |
| E8 | Click CTA de Service Card | Smooth scroll a `#contacto` | Click + scroll behavior |

### 4.3 Invalid inputs

| # | Test | Esperado | Cómo verificar |
|---|---|---|---|
| I1 | `client-data.json → portafolio[].tipo` desconocido (ej: "experimental") | El card se renderiza pero no aparece en ningún filtro (siempre oculto) | Modificar JSON + reload |
| I2 | `client-data.json` con `servicios` vacío | Renderizar mensaje "Servicios próximamente" o sección vacía (defensa) | Modificar JSON + reload |
| I3 | i18n JSON sin clave `servicios.title` | Fallback graceful (texto vacío) sin romper layout | Renombrar clave en JSON + reload |
| I4 | `<img>` del portfolio con `src` roto | `alt` text + placeholder SVG | Modificar src + reload |

### 4.4 Regression cases (no romper lo ya aprobado)

| # | Test | Esperado | Cómo verificar |
|---|---|---|---|
| R1 | Lighthouse Accesibilidad | ≥ 95 (mantener 100 idealmente) | Chrome DevTools Lighthouse |
| R2 | Lighthouse Best Practices | ≥ 95 (mantener 100) | Chrome DevTools Lighthouse |
| R3 | Lighthouse SEO | ≥ 95 (mantener 100) | Chrome DevTools Lighthouse |
| R4 | axe DevTools | 0 issues serious/critical | Extensión axe DevTools |
| R5 | Console errors | 0 | DevTools Console |
| R6 | Header sticky + drawer + lang-selector | Funciona como en Sprint 02 | Navegación manual |
| R7 | Hero con CTAs | Funciona como en Sprint 02 | Navegación manual |
| R8 | Stats 4 cards | Intactos (12, 347, 98%, 18) | DevTools Elements |
| R9 | FAQ 8 details | Intactos | Click expandir/cerrar |
| R10 | Form fields | Intactos | Click + tab navigation |

---

## 5. APROBACIÓN

| Rol | Nombre | Fecha | Estado | Comentarios |
|---|---|---|---|---|
| **Autor** | IA (Trae IDE) | 2026-07-04 | ✅ Borrador completo | — |
| **Revisor** | Manuel | — | ⏳ PENDIENTE | — |
| **Aprobación SDD** | Manuel | — | ⏳ PENDIENTE firma | Esta firma desbloquea la fase PLAN (Phase 3) |

> **Recordatorio R6** (AGENTS): no se puede avanzar a PLAN sin esta aprobación firmada.

---

## 6. ANEXOS

### Anexo A · Tabla de mapeo emoji → SVG (Q3)

| Servicio | Emoji en JSON | SVG propuesto (de graphic/icons/) | Razonamiento |
|---|---|---|---|
| Reforma integral | 🔨 | `icon-check` | Checklist completo = "lo cubrimos todo" |
| Reforma cocinas | 🍳 | `icon-arrow-right` | Genérico (siguiente paso) |
| Reforma baños | 🚿 | `icon-arrow-right` | Genérico |
| Pintura y acabados | 🎨 | `icon-chevron-right` | Genérico |
| Comunidades de vecinos | 🏢 | `icon-location` | Edificio/ubicación |
| Empresas y locales | 💼 | `icon-mail` | Oficina/contacto |

> **Nota**: este mapeo es **funcional pero poco específico**. Si Manuel quiere iconos más representativos, abrir issue en F4 para crear 6 iconos específicos (no scope de Sprint 03).

### Anexo B · Tabla de decisiones de traducción (Q2 / Q3 / notas i18n)

| Tipo de dato | es | ca | en | Notas |
|---|---|---|---|---|
| `duracion`: "8 semanas" | "8 semanas" | "8 setmanes" | "8 weeks" | Plurales localizados |
| `duracion`: "10 semanas" | "10 semanas" | "10 setmanes" | "10 weeks" | Idem |
| `duracion`: "14 semanas" | "14 semanas" | "14 setmanes" | "14 weeks" | Idem |
| `zona` (barrios Barcelona) | Original | Original | Original | Topónimos catalanes no se traducen |
| `servicio`: "Reforma integral · Eixample" | "Reforma integral · Eixample" | "Reforma integral · Eixample" | "Full renovation · Eixample" | Tipo se traduce, barrio no |
| Nombres propios testimonios | Original | Original | Original | Antropónimos no se traducen |

### Anexo C · Inventario de placeholders null en client-data.json (a respetar)

| Campo | Items null | Placeholder visual |
|---|---|---|
| `portafolio[].fotos.{antes,despues}` | 12 (6 items × 2 fotos) | SVG `project-placeholder.svg` 4:3 |
| `portafolio[].metros_cuadrados` | 2 (items 3 y 6, comunidades) | Ocultar campo (no mostrar) |
| `testimonios[].foto` | 5 (todos) | Avatar con iniciales en círculo |
| `testimonios[].nombre` | 0 (todos tienen nombre) | "Cliente anónimo" + "CA" (defensa) |
| `empresa.redes_sociales.*` | 4 (todas) | Sprint 05 (footer) — no Sprint 03 |

### Anexo D · Filtros Portfolio: matriz de visibilidad (Q2)

| Filtro | Tipos del JSON que muestra | Items visibles (ids) |
|---|---|---|
| `todos` | (todos) | 1, 2, 3, 4, 5, 6 |
| `particulares` | `reforma-integral`, `reforma-cocinas`, `reforma-banos` | 1, 2, 4 |
| `comunidades` | `comunidades` | 3, 6 |
| `cocinas` | `reforma-cocinas` | 2 |
| `banos` | `reforma-banos` | 4 |
| `empresas` | `empresas` | 5 |

**Mapeo en HTML** (`data-categories` por card):

| Card id | `data-categories` |
|---|---|
| 1 (reforma-integral) | `reforma-integral reforma-cocinas reforma-banos particulares` |
| 2 (reforma-cocinas) | `reforma-cocinas particulares` |
| 3 (comunidades) | `comunidades` |
| 4 (reforma-banos) | `reforma-banos particulares` |
| 5 (empresas) | `empresas` |
| 6 (comunidades) | `comunidades` |

> El atributo `data-categories` contiene **todos los tipos/filtros a los que pertenece** (separados por espacio). El JS hace `cats.some(t => filters.includes(t))` para matching.

---

*SPEC-F5-SPRINT-03 v1.0 DRAFT · 2026-07-04 · F5 Execute · Reformas 360 BNC Landing*
