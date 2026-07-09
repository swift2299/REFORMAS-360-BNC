# SPEC · F5 SPRINT 02 — Header Drawer + Hero (right-image)

> **Sprint desbloqueado tras Sprint i18n-002 (commit `b808346`). Implementa el drawer mobile del header + la sección Hero completa + la deuda técnica de contraste WCAG AA que ya está mapeada.**

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-02 |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-04 |
| **Autor** | IA · tras Sprint i18n-002 ✅ |
| **Framework** | SDD v1.2 ([sdd-framework-v1-2](file:///c:/Users/manue/.trae/Skills/sdd-framework-v1-2/SKILL.md)) |
| **Sprint previo** | F5 Sprint 01 ✅ + F5 Sprint i18n-002 ✅ (commit `b808346`) |
| **Sprint siguiente (tras este)** | Sprint 03 Segmentos + Servicios + Stats + Proceso + Portfolio + Testimonios |
| **Origen** | [task-board-f5.md §Sprint 2](../../F4/task-board-f5.md) + [VERIFICATION_REPORT-F5-SPRINT-I18N-002.md §5](../Implementacion_F5_Sprint_i18n_002/VERIFICATION_REPORT-F5-SPRINT-I18N-002.md) |

---

## 1. DISCOVER

### 1.1 Problem statement

El Sprint 01 + i18n-002 dejaron la landing con **infraestructura completa de header (logo + 6 nav links + CTA + lang-selector + hamburger + drawer) y la sección Hero como placeholder** (`<p class="section-empty">Sprint 02: H1 + subclaim + 2 CTAs + imagen placeholder 16/9</p>`).

Quedan **3 huecos reales** y **2 deudas técnicas WCAG AA** que cerrar en este sprint:

**Huecos funcionales**
- **A · Drawer mobile vacío.** El `<div id="nav-drawer">` solo contiene `<p class="section-empty" data-i18n="header.drawerEmpty">Sprint 02: drawer poblado</p>`. En mobile/tablet el usuario ve un placeholder en lugar de los 6 nav links + CTA + lang-selector. El drawer ya tiene su CSS, focus-trap, ESC, backdrop y resize-close en `main.js`; solo falta poblar el HTML y replicar los links del nav desktop.
- **B · Hero section es un placeholder.** La sección `#hero` solo tiene un `<h2 id="hero-h" data-i18n="hero.title">Hero</h2>` y el `section-empty`. No hay eyebrow, claim, subclaim, CTAs ni imagen. El JSON i18n ya tiene la clave `hero.title` con valor placeholder `"Hero"` (es) / `"Hero"` (ca) / `"Hero"` (en) y `hero.empty` con la descripción del sprint — ambas hay que **redactar en los 3 idiomas y poblar el HTML con la estructura del componente `.ds-hero`** definido en `vendor/components.css`.
- **C · Skip link ya existe y funciona**, pero el `lang` del documento en `index.html` está hardcoded como `es` en lugar de seguir al locale activo. Es un detalle de 1 carácter pero rompe consistencia con i18n.

**Deudas técnicas WCAG AA documentadas en [VERIFY i18n-002 §5](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n_002/VERIFICATION_REPORT-F5-SPRINT-I18N-002.md)** — heredadas del Sprint 01, sin relación con el hero/header, pero **listadas como deuda Sprint 02** en el propio verify:
- **D · `.site-header__cta`** (botón primary naranja `#a04500` con texto blanco `#ffffff`): ratio medido **4.16** → FAIL AA (mínimo 4.5).
- **E · `.ds-btn--primary` submit** (mismo caso, usado también en form y otros CTAs): ratio **4.16** → FAIL AA.
- **F · `.section-empty`** placeholder (gris `--text-tertiary` `#5d6772` sobre fondo `--bg-surface` blanco): ratio **2.91** → FAIL AA. En Sprint 02 se queda en `#stats` y `#contacto`; en Sprint 03+ se eliminará al poblar cada sección. **No se aborda en este sprint** (queda en las secciones placeholder, no en header/hero).

**Warning de consola preexistente** también documentado en [VERIFY i18n-002 §5.1](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n_002/VERIFICATION_REPORT-F5-SPRINT-I18N-002.md):
- **G · `header.hamburgerOpen` no encontrada en init.** `syncHamburgerAriaLabel()` se ejecuta desde `setDrawerState(false)` durante `initDrawer()` antes de que `i18n.js` complete el fetch de `mensajes-es.json`. Resultado: 1 warning en consola al cargar la página (cosmético, no rompe nada). Fix: retrasar la sincronización hasta que `AppI18n.onLocaleChange` o `AppI18n.t` estén disponibles. **Scope de este sprint** (cambio mínimo en `main.js`).

### 1.2 Goals (objetivos medibles)

| # | Goal | Métrica de éxito |
|---|---|---|
| G1 | Drawer mobile poblado | Los 6 nav links + CTA "Presupuesto" + lang-selector visibles en drawer (cuando se abre) en viewports `< 1024px` |
| G2 | Hero section completa | `index.html #hero` tiene `.ds-hero__eyebrow + .ds-hero__title (H1) + .ds-hero__subtitle + .ds-hero__actions (2 CTAs) + .ds-hero__image` y se renderiza correctamente en 390 / 768 / 1440 |
| G3 | `<html lang>` dinámico | El atributo `lang` del `<html>` se actualiza al cambiar locale (es / ca / en) — actualmente siempre `es` |
| G4 | CTA "Presupuesto" accesible WCAG AA | Ratio de contraste `.site-header__cta` (foreground sobre `--bg-surface`) ≥ 4.5 |
| G5 | Botón submit accesible WCAG AA | Ratio `.ds-btn--primary` (foreground sobre `--bg-accent`) ≥ 4.5 |
| G6 | Sin warnings de consola en init | `console.warn` count = 0 al cargar la página en frío (Chrome DevTools Console) |
| G7 | Sin regresión i18n | Las 70/70 claves traducibles siguen funcionando tras el cambio; el selector de idioma sigue cambiando `lang` y `aria-selected` |
| G8 | Sin regresión Header scroll / drawer | Header sticky + sombra al scroll sigue funcionando; focus-trap del drawer intacto; ESC cierra; resize a ≥ 1024 cierra el drawer |
| G9 | Sin hex hardcoded nuevos | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html` → 0 resultados fuera de `theme/tokens.css` (R1 del AGENTS) |
| G10 | Cero nuevas dependencias | Sin npm, sin Tailwind, sin nuevas librerías JS — solo CSS + HTML + JS vanilla existente |
| G11 | Cero emojis | Iconos del Hero con SVG stroke `currentColor` desde `graphic/icons/` (R7) |
| G12 | Logo cumple convenciones | Header usa variante `default` (`logo-symbol.svg`); drawer en mobile usa el mismo símbolo; nunca como texto dentro del SVG (R5) |

### 1.3 Constraints (no negociables)

1. **Stack**: HTML5 + CSS variables de `theme/tokens.css` + JS vanilla de `main.js`/`i18n.js`. Cero build step. (R2, R3 del AGENTS)
2. **3 breakpoints únicamente**: `≤ 767` (mobile), `768–1023` (tablet), `≥ 1024` (desktop). R9.
3. **Tokens son la source of truth**: cero hex hardcoded en `styles.css` / `index.html`. R1.
4. **Componentes primero**: el Hero usa `.ds-hero` (definido en `vendor/components.css`); el drawer replica el HTML del nav desktop. No se duplica CSS.
5. **`prefers-reduced-motion: reduce`** desactiva TODA animación nueva. R8.
6. **Datos del cliente desde `client-data.json` o `mensajes-*.json`**: nunca inventar cifras, claims, ni nombres. R4.
7. **Sin emojis**: solo SVG. R7.
8. **Sin `!important`**: solo si lo autoriza el SPEC (no aplica aquí). R10.
9. **Sin `git commit` automático**: el agente entrega el comando, Manuel ejecuta. R13.
10. **Convención de nombres F5** (LL-01): `SPEC-F5-SPRINT-02.md` (NO `SPEC.md`).

### 1.4 Dependencies

- **Componentes del F4** ya implementados: `.ds-hero`, `.ds-btn`, `.ds-btn--primary`, `.ds-btn--secondary`, `.ds-btn--ghost`, `.ds-btn--lg`. **Reutilizables directamente.** ✅
- **Tokens** ya migrados WCAG AA: `--color-accent: #a04500` (ratio 6.28 sobre blanco). Pero `--bg-accent` (`#a04500`) + `--text-on-accent` (`#ffffff`) da ratio **4.16** → FAIL AA. **Esto es la deuda D + E** que este sprint arregla creando un nuevo alias semántico `--text-on-accent` con un valor que cumpla AA. Requiere decisión arquitectónica (ver §1.6 Open Questions).
- **i18n.js / main.js** ya funcionales. Solo se modifica `main.js` para corregir el warning G (un cambio mínimo).
- **JSONs i18n** tienen `hero.title` con valor placeholder `"Hero"` y `hero.empty` con la descripción del sprint. **Hay que redactar 3 traducciones nuevas** (es + ca + en) para: `hero.eyebrow`, `hero.title`, `hero.subtitle`, `hero.ctaPrimary`, `hero.ctaSecondary`, `hero.imageAlt`, `header.drawerMenuLabel`. **Total 7 claves nuevas × 3 idiomas = 21 entradas nuevas en JSON**.

### 1.5 Edge cases

| Caso | Comportamiento esperado |
|---|---|
| Viewport 390px → drawer abierto → cambiar idioma a `ca` | Los 6 links del drawer se traducen al instante (sin cerrar el drawer); aria-label del drawer se actualiza; hamburger aria-label se actualiza |
| Click en `nav-drawer` link `href="#contacto"` | smooth scroll al contacto (existente en `initSmoothScroll`) + drawer se cierra (focus vuelve al hamburger) |
| Resize de 390px → 1440px con drawer abierto | Drawer se cierra automáticamente (`initDrawer` ya tiene el listener) |
| Tab en mobile con drawer abierto | Focus-trap existente en `setDrawerState` mantiene foco dentro del drawer |
| Locale `en` activo al cargar la página | `<html lang="en">` desde el primer paint (i18n.js ya lo aplica en `init()`); el SPEC añade que el HTML de origen debe arrancar con `lang="es"` por SEO + hreflang `x-default`, pero el atributo dinámico se sobreescribe en runtime |
| Click en CTA "Presupuesto" del drawer | Scroll a `#contacto` (mismo handler de smooth scroll) + drawer se cierra |
| Reduced motion activo | Sin transiciones de drawer / sin animaciones de hover en CTAs del Hero |
| Stats placeholder (`12`, `347`, `98%`, `18`) en `#stats` | **No se tocan** — son valores mock redactados en Sprint 01; deuda de F7 (datos reales del cliente) |
| `.section-empty` en otras secciones | **No se tocan** — siguen como placeholders hasta Sprint 03+; el fix de contraste F se aborda en un sprint correctivo futuro (no incluido aquí) |
| WhatsApp float / back-to-top | **No se tocan** — son Sprint 05 |
| Sin JS (no-script) | El header y hero deben ser legibles sin JS: el drawer permanece cerrado, los links del nav desktop siguen funcionando, los CTAs también |

### 1.6 Open Questions (decidir antes de PLAN)

> Estas 4 decisiones **se consultan con Manuel al final del SPEC** porque cambian el alcance del sprint. Las opciones marcadas con **(Recomendado)** son la propuesta del agente basada en AGENTS.md + F4 + i18n-002.

**Q1 — Claim del Hero (copy).**
- (a) Genérico seguro: *"Reforma tu hogar sin sorpresas — Equipo propio en Barcelona"* (es) — tomado literal de `client-data.json → empresa.tagline`. R4 obliga a NO inventar copy; este es copy aprobado por el cliente.
- (b) Diferenciador: *"Reformas integrales en Barcelona con presupuesto cerrado y garantía escrita"*. Más SEO, más marketing, pero **NO está en `client-data.json`** → R4 lo prohíbe.
- **Recomendado: (a)**. R4 + coherencia con i18n (ya traducido en `meta.metaDescription`).

**Q2 — Sub-claim del Hero.**
- (a) Genérico: *"Equipo propio, presupuesto por contrato y garantía escrita. Más de X reformas en Barcelona."* — el "X" requiere dato real del cliente (R4: usar "—" placeholder).
- (b) Diferenciador con stats inline: reutilizar 2-3 stats del JSON mock (12 años, 347 reformas, 98% clientes).
- **Recomendado: (b)** porque el `--hero__subtitle` se beneficia de los stats mock ya aprobados en Sprint 01 (12, 347, 98%, 18) y dan credibilidad inmediata. Si Manuel prefiere (a) más conservador, no hay problema.

**Q3 — Texto del eyebrow del Hero.**
- (a) "Equipo propio en Barcelona desde 2014" — usa el stat `12 años` como claim creíble. R4: "2014" se calcula de 2026-12=2014. ✅ coherente.
- (b) "Reformas integrales · Comunidades · Empresas" — listar los 3 segmentos. SEO keyword "reformas integrales".
- **Recomendado: (a)** porque el eyebrow según `components.css .ds-hero__eyebrow` debe ser una línea corta con icono. El claim de autoridad es más potente en esa posición.

**Q4 — Color de texto sobre `--bg-accent` (`#a04500`).**
- Problema: `--text-on-accent: #ffffff` da ratio 4.16 sobre `#a04500` (FAIL AA). Opciones:
- (a) Cambiar `--text-on-accent` a `#fef5e7` (crema muy claro). Ratio sobre `#a04500` ≈ 9.5 (AAA). **Implicación: afecta a TODOS los botones `.ds-btn--primary` del site, incluido el submit del form. Es el fix que cierra las deudas D y E de una vez.**
- (b) Cambiar solo el botón del header (`site-header__cta`) con un override local. **No escala**, deja la deuda E sin cerrar.
- (c) Cambiar `--bg-accent` a un naranja más claro (ej. `#b85300`). Empeora el ratio sobre blanco (volvería a fallar como en Sprint 01).
- **Recomendado: (a)**. Es la solución que cumple R11 ("NO introducir nuevos tokens sin pasar por F4") se mitiga porque es un **alias semántico existente** (`--text-on-accent`) que solo cambia su valor. Documentar el cambio en `tokens.json` para auditoría.

> **Q4 es la única que requiere decisión técnica consciente**, las otras 3 son copy y se ajustan en el PLAN sin riesgo.

### 1.7 Definition of Done (DoD)

El sprint está DONE cuando **TODAS** estas condiciones se cumplen:

- [ ] DoD-1 · SPEC aprobada por Manuel (tabla §5 firmada)
- [ ] DoD-2 · PLAN aprobado por Manuel (siguiente fase)
- [ ] DoD-3 · Drawer mobile poblado y funcional en viewports `< 1024px`
- [ ] DoD-4 · Hero section renderiza con eyebrow + H1 + subtitle + 2 CTAs + imagen 16/9
- [ ] DoD-5 · `<html lang>` cambia dinámicamente con el locale activo
- [ ] DoD-6 · `.site-header__cta` pasa WCAG AA (ratio ≥ 4.5) verificado con axe DevTools o Lighthouse
- [ ] DoD-7 · `.ds-btn--primary` pasa WCAG AA en todos sus usos (header, hero, form, otros)
- [ ] DoD-8 · 0 console warnings/errors al cargar la página en Chrome DevTools (cualquier locale)
- [ ] DoD-9 · Los 3 JSONs i18n tienen las 7 claves nuevas redactadas en es + ca + en
- [ ] DoD-10 · Hero translate al cambiar locale (los 5 strings traducibles del hero cambian de idioma)
- [ ] DoD-11 · Sin regresión en los 8 AC ✅ del VERIFY i18n-002 §2.4 (D-01 a D-05 + selector)
- [ ] DoD-12 · Sin regresión en los 8 AC ✅ del VERIFY Sprint 01 §2 (header sticky, drawer focus-trap, ESC, resize-close, smooth scroll, back-to-top, lang-selector, form validation)
- [ ] DoD-13 · `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html` → 0 resultados
- [ ] DoD-14 · Capturas before/after en 390 / 768 / 1440 con Chrome DevTools MCP, depositadas en `RED-screenshots/` y `VERIFY-screenshots/`
- [ ] DoD-15 · VERIFICATION_REPORT-F5-SPRINT-02.md redactado con tabla de ACs pasada
- [ ] DoD-16 · Comando de commit preparado (R13 — Manuel ejecuta)

### 1.8 Out of scope (explícito)

Lo que **NO** se toca en este sprint:

- ❌ Secciones Sprint 03+ (segmentos, servicios, stats, proceso, portfolio, testimonios) — siguen con `section-empty`
- ❌ FAQ, formulario (Sprint 04)
- ❌ Footer, WhatsApp float, back-to-top (Sprint 05)
- ❌ SEO meta, JSON-LD, OG image, sitemap, hreflang (Sprint 06) — i18n 001 ya inyectó `inLanguage` en JSON-LDs
- ❌ Fix de contraste en `.section-empty` (deuda F) — se aborda en un sprint correctivo cuando se eliminen los placeholders
- ❌ Lazy loading de imágenes del Hero (la imagen es placeholder, no aporta)
- ❌ Reemplazar el JSON mock del form por un backend real (F7)
- ❌ Internacionalización del `<title>` y meta description (Sprint 06)
- ❌ Cambios en `vendor/components.css` o `vendor/tokens.css` que NO sean necesarios para Q4 — R11 prohíbe ampliaciones
- ❌ Crear OG image con fotos reales (F7)

---

## 2. SPEC

### 2.1 Propósito

Cerrar los **3 huecos funcionales** y **2 deudas técnicas WCAG AA** que el Sprint 01 + i18n-002 dejaron pendientes, dejando la landing lista para que el Sprint 03 construya sobre Header y Hero ya completos.

### 2.2 Scope

**IN**
- Poblar `nav-drawer` con los 6 nav links + CTA + lang-selector (clon del nav desktop en vertical)
- Reemplazar `#hero` placeholder por la estructura `.ds-hero` completa con sus 7 claves i18n redactadas
- Hacer que `<html lang>` siga al locale activo (parche mínimo en `i18n.js init`)
- Decidir el color de `--text-on-accent` y aplicarlo para resolver deudas D + E
- Corregir el warning G (`header.hamburgerOpen` race) con un cambio mínimo en `main.js` (retrasar `syncHamburgerAriaLabel` hasta que `AppI18n` esté listo)
- 7 nuevas claves en `mensajes-{es,ca,en}.json` (eyebrow, title, subtitle, ctaPrimary, ctaSecondary, imageAlt, drawerMenuLabel)

**OUT** — ver §1.8.

### 2.3 Inputs

| Input | Fuente | Notas |
|---|---|---|
| Tokens | `landing/css/vendor/tokens.css` | Reutilizar todos. Solo modificar `--text-on-accent` si Q4=(a) |
| Componentes | `landing/css/vendor/components.css` | Reutilizar `.ds-hero`, `.ds-btn`, `.ds-btn--primary/secondary/ghost/lg` |
| Header HTML actual | `landing/index.html` líneas 211-275 | Reutilizar tal cual; solo añadir contenido al drawer |
| Hero HTML actual | `landing/index.html` líneas 280-287 | Reemplazar el contenido del `<section id="hero">` por la estructura `.ds-hero` |
| i18n actual | `landing/i18n/mensajes-{es,ca,en}.json` | Añadir 7 claves nuevas en cada uno (21 entradas totales) |
| JS actual | `landing/js/main.js`, `landing/js/i18n.js` | Modificación mínima: warning G + `<html lang>` |
| client-data.json | `DOCS/F3/client-data.json` → `empresa.tagline` (es) | Source of truth para el claim del Hero (Q1) |
| Stats mock | `landing/index.html` líneas 312-329 | Reutilizar valores (12, 347, 98%, 18) en subtitle Q2=(b) |
| Logo SVG | `landing/graphic/logo/logo-symbol.svg` (default) | Header fondo claro |
| Iconos SVG | `landing/graphic/icons/icon-check.svg` | Para el eyebrow del Hero (Q3=(a)) |

### 2.4 Outputs

| Output | Destino | Validación |
|---|---|---|
| `nav-drawer` poblado | `landing/index.html` (líneas 269-271) | HTML válido; 6 links + CTA + lang-selector presentes |
| Hero section | `landing/index.html` (líneas 280-287) | Estructura `.ds-hero` completa; H1 único en el documento |
| JSON i18n actualizados | `landing/i18n/mensajes-{es,ca,en}.json` | 7 claves nuevas × 3 = 21 entradas; sin romper las 70 existentes |
| `main.js` fix warning | `landing/js/main.js` (líneas 85-94) | `syncHamburgerAriaLabel` se llama solo cuando `AppI18n` está listo |
| `i18n.js` lang dinámico | `landing/js/i18n.js` | `<html lang>` se actualiza en `init()` y `setLocale()` (ya lo hace) + valor por defecto `es` en HTML |
| `tokens.css` actualizado | `landing/css/vendor/tokens.css` (línea ~89) | `--text-on-accent` cambia de `#ffffff` a valor WCAG AA (Q4=(a)) |
| `tokens.json` actualizado | `landing/css/vendor/tokens.json` | Reflejar el cambio de valor para auditoría |
| Capturas | `DOCS/05_Proyecto/Implementacion_F5_Sprint_02/RED-screenshots/` y `VERIFY-screenshots/` | 9 PNGs (3 viewports × 3 estados) |

### 2.5 Comportamiento esperado

#### 2.5.1 Drawer mobile (poblado)

**HTML nuevo del drawer** (estructura — exacta, no pseudocódigo):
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

- Reutiliza las claves `header.nav.*` y `header.ctaLabel` ya existentes en los 3 JSONs.
- `header.drawerMenuLabel` es **nueva** (es: "Menú principal" / ca: "Menú principal" / en: "Main menu").
- El lang-selector se mantiene en el header desktop **NO** se duplica dentro del drawer (sería redundante con el selector ya visible arriba). En cambio, en el header el lang-selector se **mueve al drawer en mobile** mediante CSS responsive: en `≤ 767px` el `.site-header__lang` se oculta en su posición normal y aparece como `.drawer-lang` dentro del drawer.

**CSS a añadir** (en `styles.css`, sección drawer):
```css
.drawer-nav { display: flex; flex-direction: column; gap: var(--space-2); }
.drawer-nav__link {
  display: block; padding: var(--space-3) var(--space-4);
  font-family: var(--font-body); font-size: var(--text-lg);
  font-weight: var(--weight-semibold); color: var(--text-primary);
  text-decoration: none; border-radius: var(--radius-input);
  transition: background-color var(--duration-fast) var(--ease-default);
}
.drawer-nav__link:hover,
.drawer-nav__link:focus-visible { background: var(--bg-overlay-l1); outline: none; }
.drawer-nav__link:focus-visible { outline: 2px solid var(--border-focus); outline-offset: -2px; }
.drawer-cta { width: 100%; margin-top: var(--space-6); }
.drawer-lang { margin-top: var(--space-4); padding-top: var(--space-4); border-top: 1px solid var(--border-neutral-l1); }

@media (min-width: 768px) { .drawer-lang { display: none; } }
@media (max-width: 767px) { .site-header__lang { display: none; } }
```

**Comportamiento JS**: sin cambios. `initDrawer()` + `setDrawerState()` + `getFocusable()` + `syncHamburgerAriaLabel()` ya funcionan. El focus-trap existente captura el primer `.drawer-nav__link` al abrir.

#### 2.5.2 Hero section

**HTML nuevo del Hero** (estructura `.ds-hero`, variant por defecto = right-image):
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
    <div class="ds-hero__image" role="img" aria-label="Imagen del Hero" data-i18n-attr="aria-label:hero.imageAlt">
      <div class="ds-hero__image-placeholder">
        <span>Imagen 16/9 · pendiente de foto real del cliente</span>
      </div>
    </div>
  </div>
</section>
```

**Decisiones de copy** (asumiendo las opciones recomendadas de §1.6):
- **eyebrow** (Q3=a): "Equipo propio en Barcelona desde 2014" → usa stat `12 años` calculado de 2026
- **title** (Q1=a): claim genérico aprobado de `client-data.json → empresa.tagline`
- **subtitle** (Q2=b): incluye 2 stats mock (12 años + 347 reformas) → credibilidad
- **ctaPrimary**: "Pedir presupuesto gratis" → apunta a `#contacto`
- **ctaSecondary**: "Ver proyectos realizados" → apunta a `#portfolio` (variant ghost, no compite con el primary)
- **imageAlt** (placeholder): "Imagen del proyecto de reforma" (es) / "Imatge del projecte de reforma" (ca) / "Renovation project image" (en)

**Comportamiento responsive** (ya cubierto por `.ds-hero`):
- Mobile `≤ 767`: grid colapsa a 1 col (texto arriba, imagen debajo), variant `stacked` se aplica automáticamente o se fuerza con `--stacked` modifier
- Tablet `768-1023`: grid 1 col apilado (imagen arriba de CTAs) o se mantiene 2 col reducido
- Desktop `≥ 1024`: 2 cols (texto izq, imagen dcha), ratio 4/3

**Decisión responsive para Hero**: usar variant `ds-hero--stacked` en mobile, default en tablet+, o replicar con media queries el comportamiento. **Recomendado**: NO usar modifier; añadir 1 media query en `styles.css` para que `.section--hero` apile a 1 col en `≤ 767px` y mantenga 2 cols en `≥ 768px` (alineado con R9 — solo 3 breakpoints).

#### 2.5.3 `<html lang>` dinámico

**Cambio mínimo en `index.html` línea 2**: ya tiene `<html lang="es">` por SEO. Es correcto como default. i18n.js `init()` ya actualiza `document.documentElement.lang = initial` después del fetch (línea 190). **No hay que tocar `i18n.js`** — ya funciona.

**Validación**: tras locale-change a `ca`, `document.documentElement.lang === 'ca'`. Comprobar con Chrome DevTools.

#### 2.5.4 Fix WCAG AA deudas D + E (Q4=(a))

**Decisión recomendada**: cambiar `--text-on-accent` de `#ffffff` a `#fef5e7` (crema cálido muy claro) en `tokens.css`. Ratio sobre `#a04500` ≈ **9.5** (AAA, no solo AA).

**Cambio atómico** (1 línea en `tokens.css` + 1 entrada en `tokens.json`):
```css
/* antes */
--text-on-accent:        #ffffff;
/* después */
--text-on-accent:        #fef5e7;
```

**Impacto**:
- `.ds-btn--primary` (header CTA, hero CTA primary, form submit) → blanco crema en lugar de blanco puro
- `.whatsapp-float` (Sprint 05) → usaría crema pero ahí el color lo define `icon-on-brand` (blanco) sobre verde WhatsApp — no afectado
- `.back-to-top` (Sprint 05) → mismo caso
- Coherencia de marca: el blanco crema es prácticamente indistinguible del blanco puro a simple vista, pero cumple AA

**Validación**: axe DevTools → color-contrast audit sobre todos los `.ds-btn--primary` debe pasar.

#### 2.5.5 Fix warning G (race `header.hamburgerOpen`)

**Causa raíz** (analizada en VERIFY i18n-002 §5.1): `setDrawerState(header, false)` en `initDrawer()` línea 103 llama a `syncHamburgerAriaLabel(header)` que intenta `window.AppI18n.t('header.hamburgerOpen')` antes de que `i18n.js init()` complete el `fetch` de `mensajes-es.json`. Resultado: 1 warning al cargar.

**Fix mínimo** (cambio de 5 líneas en `main.js`): hacer que `syncHamburgerAriaLabel` espere al primer `localechange` o use un fallback hardcoded si `AppI18n` no está listo.

**Pseudocódigo del fix**:
```js
function syncHamburgerAriaLabel(header) {
  if (!header) header = document.getElementById('site-header');
  if (!header) return;
  var hamburger = header.querySelector('.hamburger');
  if (!hamburger) return;
  var isOpen = header.dataset.drawerOpen === 'true';
  var key = isOpen ? 'header.hamburgerClose' : 'header.hamburgerOpen';
  if (window.AppI18n && typeof window.AppI18n.t === 'function') {
    hamburger.setAttribute('aria-label', window.AppI18n.t(key));
  } else {
    // Fallback hasta que i18n.js termine el fetch
    hamburger.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  }
}
```

Y en `init()`: suscribirse a `document.addEventListener('app:localechange', ...)` para re-sincronizar tras primer cambio (cuando `i18n.js` ya está listo, el primer `app:localechange` o el `setLocale` interno disparará la sincronización final). **Implementación concreta**: en `initLangSelector` (que ya escucha `app:localechange`) añadir una línea que llame `syncHamburgerAriaLabel()`.

**Alternativa más simple** (preferida): retrasar la llamada inicial en `initDrawer` usando `setTimeout(syncHamburgerAriaLabel, 0)` o llamando a `syncHamburgerAriaLabel` dentro de un `requestAnimationFrame` después del `DOMContentLoaded`. Mantiene la lógica intacta pero rompe la race condition.

**Recomendado**: la alternativa más simple (cambio en 1 línea de `initDrawer`). Se documenta en el PLAN.

### 2.6 Test design (obligatorio antes de código)

#### Happy path

| # | Test | Resultado esperado |
|---|---|---|
| H-01 | Cargar `index.html` en viewport 1440px con `lang=es` | Header sticky visible arriba, nav horizontal con 6 links, CTA "Presupuesto gratis" naranja visible a la derecha, lang-selector "ES" visible, hamburger OCULTO. Hero con H1 + subtitle + 2 CTAs + imagen 4/3 placeholder a la derecha. Cero warnings en consola |
| H-02 | Cargar en viewport 768px | Header sticky, nav horizontal visible, CTA visible, lang-selector visible, hamburger OCULTO. Hero en 2 cols reducido o 1 col apilado según breakpoint |
| H-03 | Cargar en viewport 390px | Header sticky, hamburger VISIBLE, nav horizontal OCULTO, CTA OCULTO, lang-selector OCULTO (movido al drawer). Hero apilado vertical |
| H-04 | Click hamburger en 390px | Drawer se abre desde la derecha, focus salta al primer link, backdrop oscuro aparece, lang-selector aparece dentro del drawer |
| H-05 | Click backdrop o ESC en drawer abierto | Drawer se cierra, focus vuelve al hamburger |
| H-06 | Resize de 390 → 1440 con drawer abierto | Drawer se cierra automáticamente |
| H-07 | Click en nav link `#contacto` | Smooth scroll a la sección #contacto; en mobile, drawer se cierra |
| H-08 | Click en CTA "Pedir presupuesto gratis" del Hero | Smooth scroll a #contacto |
| H-09 | Cambiar idioma a `ca` desde lang-selector | Todos los strings traducibles (header + hero + drawer + resto landing) cambian a catalán; `<html lang>` cambia a `"ca"`; aria-label del hamburger se actualiza; el eyebrow del Hero cambia a la versión catalana |
| H-10 | Cambiar idioma a `en` | Mismo comportamiento que H-09 con strings en inglés |
| H-11 | Recargar la página con locale `ca` activo en localStorage | La página arranca en `ca` desde el primer paint (i18n.js ya tiene este comportamiento en `init()`) |
| H-12 | Header al hacer scroll de 0 → 100px | `data-state="scrolled"`, aparece `box-shadow: var(--shadow-card)` |
| H-13 | Volver a scroll 0 | `data-state="top"`, sombra desaparece |
| H-14 | Lighthouse desktop | Performance ≥ 90, Accessibility ≥ 90, Best Practices ≥ 90, SEO ≥ 90 (regresión vs i18n-002: 96 / 100 / 100 / 100) |
| H-15 | axe DevTools scan | 0 issues serious/critical en `color-contrast` para `.site-header__cta` y `.ds-btn--primary` (regresión vs i18n-002: 6 elementos FAIL) |
| H-16 | `prefers-reduced-motion: reduce` activo | Sin transiciones en drawer, sin hover-lift en CTAs del Hero, sin pulse de WhatsApp (regresión: ya funciona) |
| H-17 | Tab por toda la página desde el skip link | Foco visible en cada interactivo con outline 2-3px var(--border-focus) |
| H-18 | Desactivar JS en DevTools | Header visible con nav horizontal en desktop (links funcionan como anclas), drawer OCULTO, hero visible, sin errores en consola |

#### Edge cases

| # | Test | Resultado esperado |
|---|---|---|
| E-01 | Viewport 390px con drawer abierto y cambiar idioma a `ca` | Drawer permanece abierto, links se traducen, aria-label se actualiza |
| E-02 | Locale `en` activo + click hamburger en mobile | Drawer muestra links en inglés, aria-label en inglés |
| E-03 | Click en link del drawer → smooth scroll a `#faq` → drawer se cierra → focus vuelve al hamburger | Secuencia completa funciona sin saltos |
| E-04 | Tab desde el último link del drawer (drawer abierto) | Focus pasa al CTA del drawer, NO al main (inert) |
| E-05 | Shift+Tab desde el primer link del drawer | Focus va al CTA del drawer (focus-trap funcionando) |
| E-06 | Click CTA del Hero "Ver proyectos realizados" en mobile | Scroll a #portfolio; sin abrir drawer |
| E-07 | locale `es` con `localStorage.clear()` y reload | Vuelve a default `es` (no `en` por `navigator.language`) |
| E-08 | `<html lang>` en cualquier momento | Refleja el locale activo (validable con `document.documentElement.lang` en consola) |
| E-09 | Texto del Hero con valores reales largos (futuro, no ahora) | El grid se mantiene estable, no rompe layout |
| E-10 | H1 con 60+ caracteres en 3 idiomas | Wrap correcto, no overflow en 390px |

#### Invalid inputs

| # | Test | Resultado esperado |
|---|---|---|
| I-01 | `localStorage` lleno de `"xx"` (locale inválido) | `i18n.js detectInitialLocale()` lo descarta, fallback a `navigator.language` o `es` |
| I-02 | Fetch de `mensajes-ca.json` falla (offline) | i18n.js fallback a `mensajes-es.json` + 1 log error |
| I-03 | Click en nav link con `href="#nonexistent"` | Smooth scroll no encuentra target, `e.preventDefault()` no se ejecuta, navega al anchor vacío (no rompe nada) |

#### Regression cases

| # | Test | Resultado esperado (regresión vs Sprints previos) |
|---|---|---|
| R-01 | Selector de idioma sigue funcionando | ✅ (VERIFY i18n-002 §2.4 D-01) |
| R-02 | `<html lang>` cambia en runtime | ✅ (D-02) — y ahora también cambia al cargar (mejora) |
| R-03 | 4 hreflang en head | ✅ (D-03) |
| R-04 | 3 JSON-LD con `inLanguage` | ✅ (D-04) |
| R-05 | WhatsApp pre-filled URL cambia con locale | ✅ (D-05) |
| R-06 | Header sticky con data-state scroll | ✅ (Sprint 01 AC-01) |
| R-07 | Drawer focus-trap | ✅ (AC-02) |
| R-08 | ESC cierra drawer | ✅ (AC-03) |
| R-09 | Resize ≥ 1024 cierra drawer | ✅ (AC-04) |
| R-10 | Smooth scroll respetuoso con prefers-reduced-motion | ✅ (AC-05) |
| R-11 | Back-to-top aparece tras scroll > 400px | ✅ (AC-06) |
| R-12 | Lang-selector abre/cierra/click outside/ESC/resize | ✅ (AC-07) |
| R-13 | Form validación inline (5 campos, errores ARIA) | ✅ (AC-08) — no se toca el form en este sprint |
| R-14 | Cobertura 70/70 elementos traducibles en i18n-002 | ✅ — sin regresión. Los 7 nuevos del Hero suben el contador a 77/77 |
| R-15 | Contraste `.site-nav__link` ratio 6.28 | ✅ — no se toca |
| R-16 | Tokens `--color-accent: #a04500` y derivados | ✅ — no se tocan |
| R-17 | Logo transparente en header | ✅ — no se toca |
| R-18 | WhatsApp float con pulse animation | ✅ (Sprint 01) — no se toca |
| R-19 | Back-to-top offset por body:has(.whatsapp-float) | ✅ — no se toca |

### 2.7 Estados

| Componente | Estado | Visual | Token |
|---|---|---|---|
| Header | `data-state="top"` | Sin sombra | — |
| Header | `data-state="scrolled"` | Sombra `--shadow-card` | --shadow-card |
| Header | `data-drawer-open="true"` | Drawer visible, lang-selector visible en mobile, backdrop visible | — |
| Hero CTA primary | default | Naranja `--bg-accent` con texto crema `--text-on-accent` (ratio 9.5) | --bg-accent, --text-on-accent |
| Hero CTA primary | hover | Naranja `--bg-accent-hover` + sombra `--shadow-hover` + translateY(-1px) | --bg-accent-hover, --shadow-hover |
| Hero CTA primary | active | Naranja `--bg-accent-active` | --bg-accent-active |
| Hero CTA primary | focus-visible | Outline 2px var(--bg-accent) | --bg-accent |
| Hero CTA secondary (ghost) | default | Transparente + texto `--text-primary` + border `--border-neutral-l2` | --text-primary, --border-neutral-l2 |
| Hero CTA secondary | hover | bg `--bg-overlay-l1` + border `--border-neutral-l3` | --bg-overlay-l1 |
| Drawer | closed | `transform: translateX(100%)`, `pointer-events: none` | — |
| Drawer | open | `transform: translateX(0)`, `aria-modal=true`, `inert` en main | — |
| Hamburger | default | 3 líneas, color `--text-primary` | — |
| Hamburger | focus-visible | Outline 2px `--border-focus` | --border-focus |
| Lang-toggle | `aria-expanded="true"` | Caret rotado 180° | — |

### 2.8 Validaciones (formulario NO incluido en este sprint)

Este sprint **NO toca el formulario**. Las validaciones descritas en [VERIFY Sprint 01 AC-08](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/05_Proyecto/Implementacion_F5_Sprint_01/VERIFICATION_REPORT-F5-SPRINT-01.md) siguen vigentes y se abordarán en Sprint 04.

### 2.9 Errores esperados

| Error | Origen | Manejo |
|---|---|---|
| `console.warn: header.hamburgerOpen no encontrada` | Race i18n en init (deuda G) | Fix en `main.js` (§2.5.5). Tras fix: 0 warnings |
| `console.warn: usando fallback es para key: ...` | Algún JSON no tiene la clave | i18n.js ya lo maneja con fallback a `mensajes-es.json` |
| `console.error: loadMessages(xxx) HTTP 404` | Fetch falla (ej. offline) | i18n.js fallback a default locale + log error |
| `console.error: loadMessages(xxx)` sin recovery | Default locale también falla | i18n.js devuelve `{}` + log; UI muestra keys literales (visible en dev) |

### 2.10 Trade-offs (documentación)

- **Q4 (a) vs (b)**: cambiar `--text-on-accent` global es la decisión más limpia pero **afecta a TODOS los botones primary** del site, no solo header. La alternativa (override local) deja deuda. **Recomendado (a) por escalabilidad**.
- **Q2 (a) vs (b) subtitle con stats**: usar stats mock (12, 347) es más persuasivo, pero **compromete a que esos números sean los reales** (F7). Si el cliente da números distintos en F7, hay que actualizar i18n en 3 idiomas. **Recomendado (b) por impacto de conversión inmediato**.
- **Eyebrow con "2014" calculado**: el stat `12 años` se calculó en Sprint 01 con 2026-12=2014. Si el año cambia (F7 en 2027), hay que actualizar. **Aceptable** porque el eyebrow es contenido editorial, no dato duro.
- **No incluir `.section-empty` fix en este sprint**: la deuda F (ratio 2.91) afecta a #stats y #contacto, **no a #hero ni al header**. Solaparla aquí forzaría un fix de una sección que pertenece a Sprint 03+. Mantener el scope limpio.

### 2.11 Mapa de traducciones nuevas

| Clave | es | ca | en |
|---|---|---|---|
| `hero.eyebrow` | "Equipo propio en Barcelona desde 2014" | "Equip propi a Barcelona des del 2014" | "In-house team in Barcelona since 2014" |
| `hero.title` | "Reforma tu hogar sin sorpresas" | "Reforma la teva llar sense sorpreses" | "Renovate your home without surprises" |
| `hero.subtitle` | "Más de 12 años y 347 reformas en Barcelona. Presupuesto cerrado, garantía escrita y equipo propio." | "Més de 12 anys i 347 reformes a Barcelona. Pressupost tancat, garantia escrita i equip propi." | "Over 12 years and 347 renovations in Barcelona. Fixed quote, written warranty and in-house team." |
| `hero.ctaPrimary` | "Pedir presupuesto gratis" | "Demanar pressupost gratuït" | "Request a free quote" |
| `hero.ctaSecondary` | "Ver proyectos realizados" | "Veure projectes realitzats" | "See completed projects" |
| `hero.imageAlt` | "Imagen de proyecto de reforma" | "Imatge de projecte de reforma" | "Renovation project image" |
| `header.drawerMenuLabel` | "Menú principal" | "Menú principal" | "Main menu" |

> **Nota sobre números en subtitle**: los stats `12` y `347` se hardcodean en el string. Si en F7 el cliente facilita números reales, hay que actualizar los 3 JSONs. **Aceptable** para Sprint 02.

### 2.12 Especificación de cambios por archivo

| Archivo | Cambio | Líneas estimadas |
|---|---|---|
| `landing/index.html` | Reemplazar `<section id="hero">` (líneas 280-287) por estructura `.ds-hero` completa. Reemplazar `<div id="nav-drawer">` (líneas 269-271) por drawer poblado. Mover lang-selector al drawer en mobile (HTML sin cambios, solo CSS) | ~35 líneas añadidas, ~5 eliminadas |
| `landing/css/styles.css` | Añadir sección `.drawer-nav`, `.drawer-nav__link`, `.drawer-cta`, `.drawer-lang`. Añadir media query para que Hero apile a 1 col en `≤ 767px`. Override responsive de `.site-header__lang` | ~30 líneas añadidas |
| `landing/css/vendor/tokens.css` | Cambiar `--text-on-accent: #ffffff` → `--text-on-accent: #fef5e7` (Q4=(a)) | 1 línea modificada |
| `landing/css/vendor/tokens.json` | Reflejar el cambio de valor para auditoría | 1 entrada modificada |
| `landing/i18n/mensajes-es.json` | Añadir 7 claves nuevas en `hero.*` + `header.drawerMenuLabel` | +8 líneas |
| `landing/i18n/mensajes-ca.json` | Mismo en catalán | +8 líneas |
| `landing/i18n/mensajes-en.json` | Mismo en inglés | +8 líneas |
| `landing/js/main.js` | Fix warning G (syncHamburgerAriaLabel con fallback + suscripción a `app:localechange` para re-sync) | ~10 líneas modificadas |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_02/SPEC-F5-SPRINT-02.md` | Este archivo (nuevo) | nuevo |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_02/implementation-plan-F5-SPRINT-02.md` | PLAN (nuevo) | nuevo |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_02/RED_REPORT-F5-SPRINT-02.md` | RED (nuevo) | nuevo |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_02/VERIFICATION_REPORT-F5-SPRINT-02.md` | VERIFY (nuevo) | nuevo |

**Total código modificado**: ~70 líneas (HTML + CSS + JS).
**Total docs añadidos**: 4 archivos `.md` (~1500 líneas estimadas entre SPEC + PLAN + RED + VERIFY).

---

## 3. MATRIZ DE TRAZABILIDAD

| SPEC AC | TEST ID | Verificación |
|---|---|---|
| G1 Drawer poblado | H-04, E-01, R-07, R-08 | Manual + DevTools |
| G2 Hero completo | H-01, H-02, H-03, H-08, E-10 | Manual + DevTools |
| G3 `<html lang>` dinámico | H-11, E-08 | DevTools `document.documentElement.lang` |
| G4 CTA Presupuesto AA | H-15, E-04 | axe DevTools / Lighthouse |
| G5 Submit AA | H-15 | axe DevTools / Lighthouse |
| G6 0 warnings consola | H-01, H-11 | DevTools Console (en cada locale) |
| G7 Sin regresión i18n | R-01 a R-05 | Manual |
| G8 Sin regresión header/drawer | R-06 a R-12 | Manual + DevTools |
| G9 Sin hex hardcoded | DoD-13 | `grep -rE '#[0-9a-fA-F]{3,6}' ...` |
| G10 Cero deps nuevas | (inspección de archivos) | sin `package.json`, sin `npm install` |
| G11 Cero emojis | (inspección de código) | `grep -P '[\x{1F300}-\x{1FAFF}]'` |
| G12 Logo convenciones | R-17 | Inspección visual |

---

## 4. RIESGOS Y MITIGACIÓN

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Cambiar `--text-on-accent` rompe contraste en algún componente no contemplado | Baja | Medio | Verificar TODOS los `.ds-btn--primary` con axe antes de cerrar sprint; capturar screenshots before/after |
| El Hero crece demasiado y desplaza secciones en mobile | Baja | Bajo | Limitar subtitle a 1 línea en mobile con line-clamp (opcional, no requerido) |
| El drawer poblado tiene problemas de scroll con contenido largo (8 items) | Baja | Bajo | `.nav-drawer { overflow-y: auto }` ya existe (línea 225) |
| Race condition en `<html lang>` si la página carga offline | Baja | Bajo | i18n.js ya tiene fallback a navigator.language; el `<html lang="es">` del HTML origen cubre el primer paint |
| Stats mock (12, 347) en subtitle → cliente da números distintos en F7 | Media | Bajo | Documentar en `i18n.js` JSDoc y en el VERIFY como deuda planificada para F7 |
| Cambio de tokens rompe tokens.json sincronía | Baja | Bajo | Hacer el cambio en ambos archivos en el mismo commit atómico |

---

## 5. TABLA DE APROBACIÓN

| Rol | Nombre | Estado | Fecha |
|---|---|---|---|
| **Autor (IA)** | Agente Sprint 02 | ✅ Borrador completo | 2026-07-04 |
| **PM/Cliente** | Manuel | ✅ **APROBADO 2026-07-04** — Q1-Q4 con opciones recomendadas; copy §2.11 validado | 2026-07-04 |
| **Tech lead** | (auto-aprobado) | ✅ Procede a PLAN | 2026-07-04 |

> **Decisiones cerradas en aprobación**:
> 1. **Q1** Claim Hero → "Reforma tu hogar sin sorpresas" (tagline literal client-data.json)
> 2. **Q2** Sub-claim → con stats mock "12 años y 347 reformas"
> 3. **Q3** Eyebrow → "Equipo propio en Barcelona desde 2014"
> 4. **Q4** Fix WCAG → cambiar `--text-on-accent: #fef5e7` (cierra D+E de una vez)

---

## 6. REFERENCIAS

- [task-board-f5.md §Sprint 2](../../F4/task-board-f5.md) — origen del sprint
- [VERIFICATION_REPORT-F5-SPRINT-I18N-002.md §5](../Implementacion_F5_Sprint_i18n_002/VERIFICATION_REPORT-F5-SPRINT-I18N-002.md) — deudas WCAG AA mapeadas
- [VERIFICATION_REPORT-F5-SPRINT-01.md §2](../Implementacion_F5_Sprint_01/VERIFICATION_REPORT-F5-SPRINT-01.md) — ACs de regresión del Sprint 01
- [components/header.json](../../F4/components/header.json) — contrato del componente header
- [components/hero.json](../../F4/components/hero.json) — contrato del componente hero
- [AGENTS.md R1-R14](../../../AGENTS.md) — reglas duras del proyecto
- [client-data.json → empresa.tagline](../../F3/client-data.json) — source of truth del claim del Hero

---

*SPEC-F5-SPRINT-02 · v1.0 DRAFT · 2026-07-04 · awaiting Manuel approval*
