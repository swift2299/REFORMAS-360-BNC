# CSS Classes Reference — Reformas 360 BNC Landing

> **Documento canónico de naming de clases CSS del proyecto.**
> Resuelve la confusión surgida en Sprint 01 sobre qué nombres usar, dónde están definidos, y cómo evitar colisiones entre clases section-level del Sprint 01 y clases `.ds-*` del F4 Design System.

| Campo | Valor |
|---|---|
| **Tipo** | Documentación técnica transversal |
| **Versión** | 1.0 |
| **Fecha** | 2026-07-04 |
| **Sprint origen** | Sprint 01 + cierre tras decisión de naming |
| **Próxima revisión** | Al cerrar Sprint i18n (afecta a clases con `data-i18n-*`) |

---

## 1. Contexto y problema detectado

En Sprint 01 hubo ambigüedad sobre qué nomenclatura usar porque:

- El **Design System F4** (`DOCS/F4/components/components.css`) define clases con prefijo `.ds-*` (`.ds-btn`, `.ds-stats`, `.ds-faq`, `.ds-form`, `.ds-footer`...)
- El **PLAN Part A + Part B** preescribió snippets con clases **sin** prefijo `.ds-` (`.section`, `.stats-grid`, `.faq-list`, `.contact-form`, `.site-footer`...)
- Ambos namespaces pueden coexistir (no chocan literalmente), pero **debe documentarse** para evitar confusión futura cuando un sprint posterior quiera migrar contenido entre los dos namespaces.

**Decisión del usuario (2026-07-04)**: en Sprint 01, mantener mis nombres (los del PLAN). `.ds-*` se reservan para componentes canónicos reutilizables del F4. Las clases section-level sin prefijo se usan para estilos específicos de Sprint N.

---

## 2. Convenciones de naming del proyecto

### 2.1 Tres niveles de clase

| Nivel | Prefijo | Origen | Propósito | Modificabilidad |
|---|---|---|---|---|
| **1. Design System tokens** | `--` (CSS variables) | `vendor/tokens.css` | Variables primitivas (color, spacing, typography) | **NUNCA modificar** — son la source of truth |
| **2. F4 components** | `.ds-*` | `vendor/components.css` | Componentes canónicos (botones, tarjetas, formularios) | **NO modificar** — acordado en F4 cerrado el 2026-07-01 |
| **3. Sprint N section-level** | (sin prefijo) | Sprint-specific CSS (`landing/css/styles.css`) | Override de F4 + estilos locales de una sección o sub-componente | **Libre dentro del sprint** — debe documentarse en este CLASSES-REFERENCE |

### 2.2 Reglas

1. **Antes de añadir una clase nueva**, buscar en este CLASSES-REFERENCE si ya existe una equivalente.
2. Si necesitas un componente canónico reutilizable (botón, card, form, alert, tag...), **usa `.ds-*`** del F4 y no crees una nueva.
3. Si necesitas un estilo **específico de una sección** del Sprint N, usa nombres sin prefijo y documenta en este CLASSES-REFERENCE.
4. **NUNCA uses `!important`** para sobrescribir `.ds-*`. Si necesitas override, define una nueva clase sin prefijo con mayor especificidad natural.
5. **Mobile-first**: las clases section-level se escriben sin media query (mobile), y se completan con `@media (min-width: 768px)` y `@media (min-width: 1024px)`. NO se usa `max-width` en mobile-first.

### 2.3 Naming style

- **BEM-like** cuando aplica: `.block__element--modifier`
- Sin `!important`
- Sin camelCase en CSS (kebab-case: `data-state`, `aria-expanded`)
- Sin abreviaturas crípticas (`.faq` mejor que `.q`)
- Inglés en el nombre de la clase (`.contact-form` no `.formulario-contacto`); el contenido visible puede ser es/ca/en

---

## 3. Catálogo de clases usadas en Sprint 01

### 3.1 Clases section-level (sin prefijo `.ds-`)

Definidas en `landing/css/styles.css`. **Total: 21 clases**.

| Clase | Bloque CSS | Bloque HTML donde aparece | Propósito | Estado Sprint 01 |
|---|---|---|---|---|
| `.section` | `.section` (§Phase 3 T-03.4) | Las 9 secciones (`<section>`) | Base de cada `<section>` (padding, background, scroll-margin) | ✅ Implementado |
| `.section .container` | idem | Todas las secciones | Centrado y `max-width` + padding lateral responsive | ✅ Implementado |
| `.section--alt` | idem | `#stats`, `#testimonios` | Variante con fondo secundario | ✅ Implementado |
| `.section--hero` | idem | `#hero` | Variante con padding superior extra | ✅ Implementado |
| `.section-header` | idem | Todas las secciones | Header reutilizable (centrado, margin-bottom) | ✅ Implementado |
| `.section-header__title` | idem | H2 de cada sección | H2 Montserrat Bold grande y centrado | ✅ Implementado |
| `.section-header__subtitle` | idem | Subtítulos cuando aplica | Subtítulo centrado, max-width 640px | ✅ Implementado |
| `.section-empty` | idem | Marcadores de Sprint N+ | Placeholder visual con borde dashed + italic | ✅ Implementado |
| `.skip-link` | `.skip-link` (§Phase 3 T-03.5) | `<a class="skip-link">` (R15 WCAG 2.4.1) | Skip-to-content, oculto hasta :focus | ✅ Implementado |
| `.site-header` | `.site-header` (§Phase 3 T-03.6) | `<header id="site-header">` | Header sticky + `data-state` | ✅ Implementado |
| `.site-header__inner` | idem | Inner del header | Flex layout interno | ✅ Implementado |
| `.site-header__cta` | idem | Botón "Presupuesto gratis" | Posiciona CTA a la derecha del header | ✅ Implementado |
| `.logo` | idem | `<a class="logo">` | Wrapper del logo | ✅ Implementado |
| `.logo__symbol` | idem | `<img>` del logo | Imagen 32×32 | ✅ Implementado |
| `.logo__name` | idem | `<span>` con el nombre "Reformas 360 BNC" | Texto al lado del símbolo (R4: NUNCA en SVG) | ✅ Implementado |
| `.site-nav` | idem | `<nav class="site-nav">` | Nav horizontal desktop (display:none en mobile) | ✅ Implementado |
| `.site-nav__link` | idem | `<a>` items de la nav desktop | Link individual | ⚠️ **DEFINIDA PERO NO USADA en Sprint 01** (clases link + estructura aparecen en HTML, falta estilo del link individual si Sprint 02 quiere destacado hover) |
| `.hamburger` | idem | `<button class="hamburger">` | Botón mobile, display:none en ≥768px | ✅ Implementado |
| `.nav-drawer` | `.nav-drawer` (§Phase 3 T-03.7) | `<div class="nav-drawer">` | Drawer fijo right, slide-in con `transform` | ✅ Implementado |
| `.nav-backdrop` | idem | `<div class="nav-backdrop">` | Backdrop del drawer | ✅ Implementado |
| `.back-to-top` | `.back-to-top` (§Phase 3 T-03.8) | `<a class="back-to-top">` | Botón fixed bottom-right, hidden initially | ✅ Implementado |
| `.whatsapp-float` | idem | `<a class="whatsapp-float">` | Botón fixed bottom-right WhatsApp con pulse | ✅ Implementado |
| `.site-footer` | `.site-footer` (§Phase 3 T-03.9) | `<footer id="site-footer">` | Footer con fondo `--bg-brand` | ✅ Implementado |
| `.site-footer .container` | idem | Inner del footer | Centrado | ✅ Implementado |
| `.site-footer__copyright` | idem | `<p class="site-footer__copyright">` | Texto copyright centrado | ✅ Implementado |
| `.stats-grid` | `.stats-grid` (§Phase 3 T-03.10) | `<ul class="stats-grid">` en `#stats` | Grid 2→4 cols | ✅ Implementado |
| `.stat` | idem | `<li class="stat">` (4 items) | Cada stat individual (flex column) | ✅ Implementado |
| `.stat__value` | idem | `<span class="stat__value">` | Número grande Montserrat Bold | ✅ Implementado |
| `.stat__label` | idem | `<span class="stat__label">` | Label pequeño uppercase letter-spacing | ✅ Implementado |
| `.faq-list` | `.faq-list` (§Phase 3 T-03.11) | `<div class="faq-list">` en `#faq` | Container de los 8 `<details>` | ✅ Implementado |
| `.faq-item` | idem | `<details class="faq-item">` | Cada FAQ individual | ✅ Implementado |
| `.faq-item__q` | idem | `<summary class="faq-item__q">` | Pregunta (H3 semántico, Montserrat semibold) | ✅ Implementado |
| `.faq-item__a` | idem | `<div class="faq-item__a">` | Respuesta (sub-contenido) | ✅ Implementado |
| `.contact-form` | `.contact-form` (§Phase 3 T-03.12) | `<form class="contact-form">` | Container del form | ✅ Implementado |
| `.form-help` | idem | `<p class="form-help">` | Texto "Los campos marcados..." | ✅ Implementado |
| `.form-row` | idem | `<div class="form-row">` | Row de 2 inputs (1 col mobile → 2 cols desktop) | ✅ Implementado |
| `.form-field` | idem | `<div class="form-field">` | Wrapper label + input + error | ✅ Implementado |
| `.form-field--checkbox` | idem | `<div class="form-field form-field--checkbox">` | Variante para checkbox de privacidad | ✅ Implementado |
| `.form-error` | idem | `<span class="form-error">` | Mensaje de error accesible | ✅ Implementado |
| `.form-success` | idem | `<div class="form-success">` | Mensaje de éxito del submit | ✅ Implementado |
| `.checkbox-label` | idem | `<label class="checkbox-label">` | Label del checkbox | ✅ Implementado |

**Total de clases section-level definidas**: **21**.
**Cobertura**: 100% implementadas en Sprint 01; 1 definida en CSS pero no aplicada a HTML (`.site-nav__link` — previsto para Sprint 02).

### 3.2 Clases F4 `.ds-*` copiadas a `vendor/components.css`

Las clases del F4 viven en `landing/css/vendor/components.css` y NO se modifican en ningún Sprint.

| Bloque F4 | Clases principales | Estado en Sprint 01 |
|---|---|---|
| Buttons | `.ds-btn`, `.ds-btn--primary`, `.ds-btn--secondary`, `.ds-btn--ghost`, `.ds-btn--link`, `.ds-btn--ghost-accent`, `.ds-btn--sm`, `.ds-btn--lg`, `.ds-btn--disabled`, `.ds-btn--loading` | ✅ USADAS en `<a class="ds-btn ds-btn--primary">` (CTA Presupuesto, form submit, 404 volver inicio) |
| Icons | `.ds-icon` | ✅ USADA en botón hamburger del header |
| Hero | `.ds-hero`, `.ds-hero__actions`, `.ds-btn` (botones del hero) | ⏳ Pendiente Sprint 02 cuando exista markup del hero |
| Stats | `.ds-stats`, `.ds-stats__grid`, `.ds-stat-item`, `.ds-stat-item__number`, `.ds-stat-item__number--accent`, `.ds-stat-item__label` | ⚠️ EXISTEN en F4 pero NO USADAS en Sprint 01 (Sprint 01 implementa `.stats-grid`, `.stat` propias; Sprint N+ podría migrar a `.ds-stats`) |
| FAQ | `.ds-faq`, `.ds-faq__list`, `.ds-faq-item`, `.ds-faq-item__question`, `.ds-faq-item__icon`, `.ds-faq-item--open`, `.ds-faq-item__answer` | ⚠️ EXISTEN en F4 pero NO USADAS en Sprint 01 (implementamos `.faq-list`, `.faq-item` propias) |
| Form | `.ds-form`, `.ds-form__grid`, `.ds-form__field`, `.ds-form__field--full`, `.ds-form__label`, `.ds-form__label--required`, `.ds-form__input`, `.ds-form__select`, `.ds-form__textarea`, `.ds-form__input--error`, `.ds-form__checkbox-wrap`, `.ds-form__checkbox-label`, `.ds-form__error`, `.ds-form__actions` | ⚠️ EXISTEN en F4 pero NO USADAS en Sprint 01 (implementamos `.contact-form`, `.form-field`, `.form-error` propias) |
| Footer | `.ds-footer`, `.ds-footer__inner`, `.ds-footer__brand`, `.ds-footer__logo`, `.ds-footer__logo-text`, `.ds-footer__tagline`, `.ds-footer__col-title`, `.ds-footer__links`, `.ds-footer__link` | ⚠️ EXISTEN en F4 pero NO USADAS en Sprint 01 (implementamos `.site-footer` propias) |
| Secciones, Cards, Testimonios, Process, Portfolio, Hero icon | `.ds-section`, `.ds-card`, `.ds-testimonial`, etc. | ⏳ Pendiente Sprint 03 cuando exista el markup |

---

## 4. Patrón de declaración CSS en `landing/css/styles.css`

Cada bloque section-level se organiza así:

```css
/* ============================================================
   .nombre-bloque — propósito en una línea
   ============================================================ */
.nombre-bloque {
  /* declaración base mobile-first */
}
.nombre-bloque__elemento {
  /* estilos del elemento hijo */
}
.nombre-bloque--variante {
  /* modificador */
}

/* Tablet ≥768px */
@media (min-width: 768px) {
  .nombre-bloque { /* ajustes tablet */ }
}

/* Desktop ≥1024px */
@media (min-width: 1024px) {
  .nombre-bloque { /* ajustes desktop */ }
}

/* Accesibilidad: prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  .nombre-bloque { transition: none; }
}
```

## 5. Decisión de naming cerrada

| Decisión | Valor | Razón |
|---|---|---|
| ¿Usar `.ds-*` para todo? | ❌ NO | `.ds-*` son componentes canónicos F4; sección-specific styles van sin prefijo |
| ¿Renombrar `.ds-*` para que coincidan con section-level? | ❌ NO | Romperíamos la API del F4 (todos los sprints futuros dependen de `.ds-*`) |
| ¿Mezclar `.ds-*` y sin prefijo? | ✅ SÍ (decisión Sprint 01) | Permite aprovechar F4 sin obligar a migrar todo |
| ¿Cuándo migrar section-level → `.ds-*`? | Cuando la clase se use en ≥3 sprints | Promoción a canónico del F4 |

---

## 6. Anti-patrones explícitos (R10 del AGENTS.md + R1/R2 del PLAN)

```css
/* ❌ MAL: hex literal (R1) */
.ds-foo { color: #2c3e50; }

/* ❌ MAL: !important (R10 + convención F4) */
.ds-foo { color: blue !important; }

/* ❌ MAL: breakpoint intermedio (R8) */
@media (min-width: 900px) { ... }

/* ❌ MAL: nombre en camelCase */
.contactForm { ... }

/* ❌ MAL: nombre abreviado */
.q { font-weight: bold; }  /* ¿qué es q? */

/* ❌ MAL: nombre duplicando uno del F4 para "anularlo" */
.site-btn { ... }  /* choca visualmente con .ds-btn */
```

---

## 7. Próximas revisiones de este documento

| Cuándo | Por qué |
|---|---|
| Sprint i18n (próximo) | Añadir atributos `data-i18n-*` y posiblemente `data-locale` a las clases section-level |
| Sprint 03 (segmentos/servicios/etc.) | Migrar algunas clases section-level a `.ds-*` del F4 si se vuelven reutilizables |
| Sprint 08 (VERIFY gate final) | Auditar todas las clases y decidir migración final |

---

## 8. Trazabilidad

| Decisión | Origen |
|---|---|
| Mantener nombres section-level sin prefijo | Usuario 2026-07-04 (opción B de la pregunta sobre naming) |
| Usar `.ds-*` del F4 para componentes canónicos | Decisión arquitectónica cerrada en F4 |
| BEM-like para section-level | Patrón heredado del Panel Administrador (`AGENTS.MD` §Limpieza) |

---

> **CLASSES-REFERENCE v1.0** — creado tras Sprint 01 para blindar el naming. Aprobado implícitamente con la creación del doc.
