# SPEC · F5 SPRINT i18n (003) — Reposicionamiento del selector de idioma en el drawer móvil

> **Mover el selector de idioma del drawer móvil de la parte inferior a la parte superior (lado derecho, opuesto al botón chevron de colapsar) y convertirlo en dropdown sobrepuesto al resto del contenido del drawer.**

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-I18N-003 |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-05 |
| **Autor** | IA · tras instrucción de Manuel |
| **Framework** | SDD v1.2 |
| **Skill stack** | `sdd-framework-v1-2` + `verification-before-completion` |
| **Sprint previo** | F5 Sprint i18n-001 ✅ + F5 Sprint i18n-002 ✅ |
| **Sprint siguiente (tras este)** | El que determine Manuel (sin cambios) |
| **Origen** | Instrucción directa de Manuel en sesión, 2026-07-05 |

---

## 1. DISCOVER

### 1.1 Problem statement

En el estado actual de la landing (post `Sprint i18n-002`), el selector de idioma dentro del drawer móvil (`#nav-drawer`) está situado **al final del cajón**, dentro de un wrapper `<div class="drawer-lang">` (líneas 292-321 de `landing/index.html`), debajo del CTA `Presupuesto gratis`.

**Problemas UX detectados por Manuel (instrucción literal):**

1. **Ubicación subóptima:** el selector queda visualmente "huérfano" en la parte inferior, después del CTA principal. El usuario lo busca arriba, donde están los demás controles del header.
2. **Relación con el botón de colapsar mal aprovechada:** el drawer ya tiene una fila superior (chevron `<` para colapsar, en el extremo izquierdo). El selector debería estar en **el otro extremo de esa misma fila** (lado derecho), formando una simetría clara con el botón de colapsar.
3. **Comportamiento de despliegue incorrecto:** el selector actual es **inline** dentro del drawer (empuja al resto de contenido hacia abajo cuando se abre). El usuario quiere un **dropdown sobrepuesto** que flote sobre el resto del contenido del drawer sin desplazarlo.

### 1.2 Goals (objetivos medibles)

| # | Goal | Métrica de éxito |
|---|---|---|
| G1 | Selector de idioma en la parte superior del drawer | Inspección DOM: `.nav-drawer .site-header__lang` es hijo directo del drawer y aparece antes que `.drawer-nav` y `.drawer-cta` |
| G2 | Selector posicionado en el lado derecho, opuesto al botón chevron | Inspección DOM/CSS: `flex layout` con `nav-drawer__close` a la izquierda y el toggle del idioma a la derecha (mismo `align-items`, `justify-content: space-between`) |
| G3 | Dropdown sobrepuesto al contenido del drawer | El `<ul class="lang-menu">` se posiciona `absolute` con `z-index` superior al del contenido del drawer, sin desplazar el resto de nodos cuando se abre |
| G4 | Cero regresiones en el selector desktop | El selector del header desktop (líneas 239-266 de `index.html`) sigue funcionando idéntico |
| G5 | Comportamiento i18n intacto | Click en una opción del nuevo selector dispara `AppI18n.setLocale(locale)` igual que antes |
| G6 | Accesibilidad WCAG AA mantenida | `aria-haspopup`, `aria-expanded`, `aria-controls`, `aria-selected`, foco visible, cierre con `Esc` y click fuera |
| G7 | `prefers-reduced-motion: reduce` respetado | Sin animaciones de despliegue que no se desactiven con la media query |
| G8 | Cero hex hardcoded, cero emojis, markup validator-friendly | grep anti-hex = 0; grep emoji = 0 |

### 1.3 Constraints (limitaciones duras)

| # | Constraint | Origen |
|---|---|---|
| C1 | Mantener API `AppI18n.setLocale(locale)` existente | Sprint i18n-001 cerrado |
| C2 | Mantener IDs `lang-menu` y `lang-menu-drawer` separados (los handlers usan `getElementById`) | marcado actual |
| C3 | Mantener el bloque `<div class="site-header__lang">` con `data-component="lang-selector"` (el handler `initLangSelector()` itera sobre `querySelectorAll('[data-component="lang-selector"]')`) | `main.js` línea 214 |
| C4 | No introducir nuevos tokens CSS | AGENTS.md R11 |
| C5 | No hardcodear hex fuera de `theme/tokens.css` | AGENTS.md R1 |
| C6 | Mobile-first + 3 breakpoints (390 / 768 / 1024) | AGENTS.md R9 |
| C7 | Sin nuevas dependencias npm | AGENTS.md R3 |
| C8 | Iconografía SVG, color via `currentColor`, sin emojis | AGENTS.md R7 |
| C9 | Lenguaje accesible (`aria-label`, `aria-expanded`, foco visible) | AGENTS.md R14/R15 |
| C10 | El botón `nav-drawer__close` (chevron `<`) NO se mueve ni se rediseña — solo se reordena el selector | R5 (no saltarse fases) |

### 1.4 Dependencies (dependencias técnicas)

| # | Dependencia | Estado | Notas |
|---|---|---|---|
| D1 | `landing/js/i18n.js` con API `AppI18n` | ✅ Cerrado i18n-001 | `t()`, `setLocale()`, `getLocale()` |
| D2 | `landing/js/main.js` con `initLangSelector()` | ✅ Cerrado i18n-002 | itera sobre todos los `[data-component="lang-selector"]` |
| D3 | `landing/css/styles.css` con clases `.site-header__lang`, `.lang-toggle`, `.lang-menu`, `.lang-option`, `.nav-drawer`, `.nav-drawer__close` | ✅ Existente | Hay que añadir/modificar overrides para móvil |
| D4 | Selector del drawer con `id="lang-menu-drawer"` y `aria-controls="lang-menu-drawer"` en el toggle | ✅ Existente | NO se renombran IDs para no romper nada |
| D5 | Token `--z-dropdown` (o equivalente) | ⚠️ A verificar en `theme/tokens.css` | necesario para que el dropdown flote sobre el drawer |
| D6 | Diseño actual del drawer | ✅ Aprobado en Sprint 02/08 | estructura interna modificable, comportamiento intacto |

### 1.5 Edge cases identificados

| Escenario | Comportamiento esperado |
|---|---|
| Drawer abierto + click en selector → abre dropdown | El dropdown flota sobre el resto del drawer sin desplazar `<nav>` ni el CTA |
| Drawer abierto + dropdown abierto + click fuera de ambos | Cierra el dropdown (no el drawer) |
| Drawer abierto + dropdown abierto + `Esc` | Cierra el dropdown y devuelve foco al toggle |
| Drawer abierto + dropdown abierto + click en opción del idioma | Cambia locale, cierra dropdown, foco vuelve al toggle. El drawer **NO se cierra** (solo cambia el texto) |
| Drawer abierto + click en el chevron para colapsar | Drawer se cierra, foco vuelve al hamburger. Si el dropdown estaba abierto, se cierra también |
| Drawer abierto + resize a ≥ 1024px | Drawer se cierra (comportamiento existente). Si el dropdown estaba abierto, se cierra |
| Cambio de idioma con el drawer abierto | El selector (trigger + opciones) refleja el nuevo locale via `data-i18n` automáticamente |
| `prefers-reduced-motion: reduce` | Sin animación de despliegue del dropdown (apertura instantánea) |
| `localStorage` vacío + navegador `fr-FR` | Selector muestra el locale activo (`es` por defecto). Sin impacto en este sprint |
| Foco por teclado (Tab) desde el chevron hacia el selector | El toggle del idioma debe ser el siguiente foco alcanzable desde el chevron |
| Foco por teclado dentro del dropdown abierto (flechas ↑/↓) | **Out of scope de este sprint** (no implementado en i18n-001, no se añade). Se deja comportamiento estándar de `<button>` (Tab navega entre opciones, Esc cierra) |

### 1.6 Definition of Done (DoD)

- [ ] DoD-1 SPEC aprobado por Manuel
- [ ] DoD-2 PLAN aprobado por Manuel
- [ ] DoD-3 `index.html` con el selector de idioma reposicionado dentro de `#nav-drawer` en la parte superior
- [ ] DoD-4 CSS actualizado: `.lang-menu` (drawer) posicionado `absolute` con `z-index` superior al contenido del drawer; flex row en la parte superior del drawer
- [ ] DoD-5 Markup del drawer restructurado: nueva fila superior con chevron (izquierda) + selector (derecha); luego nav, luego CTA
- [ ] DoD-6 Wrapper `<div class="drawer-lang">` antiguo eliminado (sin código muerto)
- [ ] DoD-7 Sin regresión: selector desktop sigue funcionando idéntico
- [ ] DoD-8 Sin regresión: `AppI18n.setLocale(locale)` se sigue disparando al elegir opción
- [ ] DoD-9 Verificación visual: capturas desktop 1440 / tablet 768 / mobile 390 con drawer abierto y dropdown abierto/cerrado
- [ ] DoD-10 axe DevTools: 0 issues serious/critical nuevos
- [ ] DoD-11 Cero hex hardcoded fuera de `theme/tokens.css`
- [ ] DoD-12 `prefers-reduced-motion: reduce` desactiva cualquier animación nueva
- [ ] DoD-13 VERIFICATION_REPORT-F5-SPRINT-I18N-003.md generado con tabla PASS/FAIL
- [ ] DoD-14 Comando commit preparado (manual, R13 AGENTS)

---

## 2. SPEC

### 2.1 Purpose (propósito)

Reposicionar el selector de idioma del drawer móvil a la **parte superior del cajón**, **lado derecho opuesto al chevron**, y hacer que su despliegue sea un **dropdown sobrepuesto** (no inline) para evitar el desplazamiento del resto del contenido del drawer al cambiar de idioma.

### 2.2 Scope (IN)

#### 2.2.1 Cambios en `landing/index.html`

Reestructurar el contenido de `<div id="nav-drawer" class="nav-drawer">` (líneas 276-322) con este orden:

```html
<div id="nav-drawer" class="nav-drawer" role="dialog" aria-modal="true" data-i18n-attr="aria-label:header.drawerMenuLabel" aria-label="Menú principal">
  <!-- Fila superior: chevron colapsar (izquierda) + selector idioma (derecha) -->
  <div class="nav-drawer__top">
    <button type="button" class="nav-drawer__close" data-i18n-attr="aria-label:header.drawerCloseAriaLabel" aria-label="Cerrar menú">
      <svg class="ds-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="24" height="24">
        <polyline points="15 18 9 12 15 6"/>
      </svg>
    </button>
    <!-- Selector de idioma en la parte superior derecha del drawer -->
    <div class="site-header__lang" data-component="lang-selector">
      <button type="button"
              class="lang-toggle"
              aria-haspopup="listbox"
              aria-expanded="false"
              aria-controls="lang-menu-drawer"
              data-i18n-attr="aria-label:header.langSelectorLabel">
        <span class="lang-toggle__current" aria-hidden="true">ES</span>
        <svg class="lang-toggle__caret" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2.5" aria-hidden="true" width="18" height="18">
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

  <!-- Navegación -->
  <nav class="drawer-nav" aria-label="Navegación móvil">
    <a href="#segmentos" class="drawer-nav__link" data-i18n="header.nav.segmentos">Soluciones</a>
    <a href="#servicios"  class="drawer-nav__link" data-i18n="header.nav.servicios">Servicios</a>
    <a href="#portfolio"  class="drawer-nav__link" data-i18n="header.nav.portfolio">Proyectos</a>
    <a href="#proceso"    class="drawer-nav__link" data-i18n="header.nav.proceso">Proceso</a>
    <a href="#faq"        class="drawer-nav__link" data-i18n="header.nav.faq">FAQ</a>
    <a href="#contacto"   class="drawer-nav__link" data-i18n="header.nav.contacto">Contacto</a>
  </nav>

  <!-- CTA al final -->
  <a href="#contacto" class="ds-btn ds-btn--primary ds-btn--lg drawer-cta" data-i18n="header.ctaLabel">Presupuesto gratis</a>
</div>
```

**Cambios concretos respecto al HTML actual:**

1. Crear un nuevo wrapper `<div class="nav-drawer__top">` que contiene:
   - El botón `nav-drawer__close` (sin cambios de markup interno)
   - El `<div class="site-header__lang">` que antes vivía en `.drawer-lang` al final
2. Eliminar el wrapper `<div class="drawer-lang">` antiguo y todo su contenido.
3. Mantener el orden visual: `top` → `nav` → `cta`.

#### 2.2.2 Cambios en `landing/css/styles.css`

Añadir/modificar las siguientes reglas (resumen; los snippets exactos van en PLAN):

```css
/* Fila superior del drawer: chevron izquierda + lang derecha */
.nav-drawer__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--border-default);
}

/* El selector dentro del drawer: relativo para anclar el dropdown */
.nav-drawer .site-header__lang {
  position: relative;
}

/* Dropdown del drawer: anclado al toggle, sobrepuesto al contenido del drawer */
.nav-drawer .lang-menu {
  position: absolute;
  top: calc(100% + var(--space-1));
  right: 0;
  z-index: var(--z-dropdown);
  /* resto idéntico al selector desktop */
}

/* Asegurar que el contenido debajo del top NO queda cubierto visualmente
   cuando el dropdown está cerrado: estado normal inline */
.nav-drawer .lang-menu[hidden] {
  display: none;
}
```

Notas de implementación:

- Se mantiene `position: relative` en `.nav-drawer .site-header__lang` para que el dropdown absoluto se ancle al toggle.
- El `z-index` del dropdown usa el token `--z-dropdown` (o el equivalente que ya exista en `theme/tokens.css`). Si no existe, se añade **un override section-level** en `styles.css` que **referencia** un valor numérico coherente con el sistema, **sin crear token nuevo** (R11 AGENTS.md) — se reutiliza `var(--z-sticky)` + 1 o el valor literal `100` documentado como excepción del R1 (similar al `theme-color` del meta tag).
- El `<ul class="drawer-nav">` y el `<a class="drawer-cta">` NO reciben cambios estructurales; solo se "sueltan" del wrapper `.drawer-lang` que los precedía.

#### 2.2.3 Cambios en `landing/js/main.js`

**NINGÚN cambio funcional necesario.** El handler `initLangSelector()` ya itera sobre **todos** los `[data-component="lang-selector"]` del documento (línea 214) y los bindea automáticamente. Al mover el bloque del drawer, el handler lo recoge sin más.

Único punto a verificar: el `app:localechange` listener (línea 361-363) sigue funcionando — ya que `AppI18n.setLocale()` dispara ese evento y los `data-i18n` se actualizan automáticamente.

#### 2.2.4 Artefactos a crear

```
DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n_003/
├── SPEC-F5-SPRINT-I18N-003.md          (este archivo)
├── implementation-plan-F5-SPRINT-I18N-003.md
├── RED_REPORT.md
├── GREEN_REPORT.md
├── REFACTOR_REPORT.md (si aplica)
└── VERIFICATION_REPORT-F5-SPRINT-I18N-003.md
```

### 2.3 Scope (OUT)

1. **No** se rediseña el header desktop (sigue igual).
2. **No** se cambia la API `AppI18n`.
3. **No** se añaden nuevos tokens CSS (R11).
4. **No** se modifica el comportamiento del dropdown en escritorio (mantiene su posición absoluta abajo del toggle).
5. **No** se añade navegación con flechas ↑/↓ dentro del dropdown (no estaba en i18n-001, no se introduce).
6. **No** se rediseñan los iconos del chevron o del caret (se reutilizan los actuales).
7. **No** se añaden animaciones de despliegue: la apertura es instantánea (con o sin `prefers-reduced-motion`).
8. **No** se traduce ningún string (los `data-i18n` ya existen y funcionan).

### 2.4 Inputs / Outputs

**Inputs:**
- `landing/index.html` (líneas 276-322 con `#nav-drawer`)
- `landing/css/styles.css` (clases `.nav-drawer`, `.site-header__lang`, `.lang-menu`, `.nav-drawer__close`)
- `landing/js/main.js` (handler `initLangSelector` ya soporta N selectores)
- `landing/js/i18n.js` (API intacta)

**Outputs:**
- `landing/index.html` modificado: drawer restructurado, sin `.drawer-lang`, con `.nav-drawer__top`
- `landing/css/styles.css` modificado: regla `.nav-drawer__top` + overrides `.nav-drawer .site-header__lang` y `.nav-drawer .lang-menu`
- Artefactos SDD en `DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n_003/`

### 2.5 Comportamiento esperado

#### 2.5.1 Estructura visual del drawer (móvil, < 768px)

```
┌─────────────────────────────────────────┐
│  [<]                              [ES ▾]│  ← .nav-drawer__top (nueva fila)
├─────────────────────────────────────────┤
│                                         │
│   Soluciones                            │
│   Servicios                             │  ← .drawer-nav
│   Proyectos                             │
│   Proceso                               │
│   FAQ                                   │
│   Contacto                              │
│                                         │
├─────────────────────────────────────────┤
│   [    Presupuesto gratis    ]          │  ← .drawer-cta
└─────────────────────────────────────────┘
```

Cuando el usuario hace click en `[ES ▾]`:

```
┌─────────────────────────────────────────┐
│  [<]                              [ES ▴]│
├─────────────────────────────────────────┤
│  ┌─────────────────────┐                │
│  │ ✓ Castellano        │ ← sobrepuesto  │
│  │   Català            │                │
│  │   English           │                │
│  └─────────────────────┘                │
├─────────────────────────────────────────┤
│   Soluciones                            │
│   ...                                   │
```

El dropdown **flota** sobre el `<nav>` y el CTA (los cubre visualmente) pero **no los desplaza** en el DOM.

#### 2.5.2 Cambio de idioma con drawer abierto

1. Usuario click en `[ES ▴]` → menú se abre (dropdown flotante).
2. Usuario click en `Català` → `AppI18n.setLocale('ca')`:
   - Cambia `<html lang="ca">`
   - Actualiza `data-i18n` de todos los elementos (incluido el toggle que ahora muestra `CA ▴`)
   - Cierra el dropdown
   - Foco vuelve al toggle
3. Drawer permanece abierto con todo el contenido traducido.

#### 2.5.3 Cierre del drawer con dropdown abierto

1. Usuario click en chevron `[<]` → drawer se cierra.
2. Dropdown se cierra también (porque su contenedor queda oculto).
3. Foco vuelve al hamburger.

### 2.6 Acceptance Criteria

| # | Criterio | Cómo verificar |
|---|---|---|
| AC-i18n-003-01 | Selector del drawer está dentro de `#nav-drawer` como hijo directo (no dentro de `.drawer-lang`) | DevTools DOM |
| AC-i18n-003-02 | Existe `.nav-drawer__top` que contiene `.nav-drawer__close` (izquierda) y `.site-header__lang` (derecha) | DevTools DOM |
| AC-i18n-003-03 | El `<ul class="lang-menu" id="lang-menu-drawer">` tiene `position: absolute` | DevTools Computed styles |
| AC-i18n-003-04 | El dropdown tiene `z-index` superior al del `.drawer-nav` y `.drawer-cta` | Inspección CSS computed |
| AC-i18n-003-05 | Abrir el dropdown NO desplaza el `<nav>` ni el CTA hacia abajo | Captura visual antes/después + medición de posición con DevTools |
| AC-i18n-003-06 | Click en opción de idioma dispara `AppI18n.setLocale(locale)` | DevTools console + breakpoint |
| AC-i18n-003-07 | Selector desktop sigue funcionando idéntico | Captura visual + click en el selector del header |
| AC-i18n-003-08 | Click en chevron cierra el drawer | Manual QA |
| AC-i18n-003-09 | `Esc` cierra el dropdown (no el drawer) cuando el dropdown está abierto | Manual QA |
| AC-i18n-003-10 | Cero hex hardcoded fuera de `theme/tokens.css` | grep `#[0-9a-fA-F]{3,6}` en `styles.css` y `index.html` |
| AC-i18n-003-11 | `prefers-reduced-motion: reduce` desactiva cualquier animación nueva | DevTools Rendering → emulate |
| AC-i18n-003-12 | Cero emojis en el código | grep |
| AC-i18n-003-13 | axe DevTools: 0 issues serious/critical nuevos | axe scan en drawer abierto y cerrado |
| AC-i18n-003-14 | Captura visual en 3 viewports con drawer abierto + dropdown cerrado | Capturas: desktop 1440 / tablet 768 / mobile 390 |
| AC-i18n-003-15 | Captura visual en mobile 390 con drawer abierto + dropdown abierto | Captura |

### 2.7 Estados

| Elemento | Estados |
|---|---|
| `.nav-drawer` | cerrado / abierto |
| `.lang-toggle` (drawer) | normal / hover / focus / `aria-expanded="true"` |
| `.lang-menu` (drawer) | oculto / desplegado |
| `.lang-option` (drawer) | normal / hover / focus / `aria-selected="true"` |

### 2.8 Validaciones

**Automáticas (verificables con Chrome DevTools MCP):**
- DOM: `.nav-drawer__top` existe, contiene `.nav-drawer__close` y `.site-header__lang`
- DOM: NO existe `.drawer-lang` (eliminado)
- Computed: `.lang-menu` tiene `position: absolute`, `z-index > 0`
- `AppI18n.setLocale('ca')` desde el selector del drawer funciona
- `list_console_messages` → 0 errores

**Manuales:**
- Tab desde el chevron llega al toggle del idioma
- Foco visible en todos los elementos interactivos del drawer
- Drawer se cierra con chevron / `Esc` / backdrop
- Dropdown se cierra con `Esc` / click fuera
- Cambio de idioma rápido (3 clicks en 1s) → no race conditions

### 2.9 Errores esperados

| Error | Comportamiento |
|---|---|
| `data-i18n` con clave inexistente | `textContent = clave literal` + `console.warn` (gestionado por `i18n.js`) |
| `localStorage` no disponible | Fallback a `navigator.language` (gestionado) |
| `fetch()` falla en `mensajes-XX.json` | Fallback a `mensajes-es.json` (gestionado) |

### 2.10 Casos límite

| Caso | Resultado esperado |
|---|---|
| Drawer abierto + dropdown abierto + resize a ≥ 1024px | Drawer se cierra, dropdown también |
| Drawer abierto + click en link de nav (ej: `#segmentos`) | Smooth scroll al anchor, drawer se cierra (comportamiento actual) |
| Drawer abierto + dropdown abierto + click en un link de nav | Drawer se cierra (comportamiento actual manda); dropdown se cierra con él |
| Selector del drawer con 3 opciones en `en` | Las 3 se traducen vía `data-i18n` existente (`header.langOptionEs/Ca/En`) |
| Drawer abierto + `prefers-reduced-motion: reduce` | Apertura del dropdown es instantánea (sin fade ni slide) |

### 2.11 Test design (obligatorio antes de código)

**Happy path:**
- ✅ Carga `index.html` → drawer cerrado, header sticky normal
- ✅ Click en hamburger → drawer se abre con nueva estructura: chevron izquierda, selector derecha, nav, CTA
- ✅ Click en selector del drawer → dropdown se abre sobre el nav y el CTA, sin desplazarlos
- ✅ Click en "Català" → idioma cambia a `ca`, dropdown se cierra, foco vuelve al toggle
- ✅ Drawer sigue abierto con todos los textos en catalán
- ✅ Click en chevron `<` → drawer se cierra, foco vuelve al hamburger
- ✅ Click en backdrop → drawer se cierra

**Edge cases:**
- ✅ Drawer abierto + dropdown abierto + `Esc` → solo se cierra el dropdown
- ✅ Drawer abierto + dropdown abierto + click en el chevron → se cierra todo, foco al hamburger
- ✅ Drawer abierto + dropdown abierto + resize a ≥ 1024px → se cierra todo
- ✅ Cambio de idioma con drawer abierto → todo se traduce, drawer permanece
- ✅ `prefers-reduced-motion: reduce` → apertura del dropdown es instantánea

**Invalid inputs:**
- ✅ Click en una opción de idioma que ya está activa (ej: `es` cuando el locale es `es`) → no se recarga, no hay warning

**Regression cases:**
- ✅ Selector desktop sigue funcionando idéntico
- ✅ `<html lang>` sigue cambiando
- ✅ 4 hreflang siguen en head
- ✅ JSON-LD `inLanguage` sigue presente
- ✅ WhatsApp pre-filled URL sigue traduciéndose
- ✅ Lighthouse A11y sigue ≥ 90

### 2.12 Out of scope explícito

- **No** se rediseña el header desktop
- **No** se rediseña el chevron ni el caret
- **No** se añade navegación con flechas en el dropdown
- **No** se añaden animaciones de despliegue
- **No** se introducen nuevos tokens CSS
- **No** se modifica la API `AppI18n`
- **No** se traducen nuevos strings

### 2.13 Principio de mínima invasión (LL-05)

> Este sprint **solo** cambia 3 cosas:
> 1. La estructura HTML interna del `#nav-drawer`.
> 2. Las reglas CSS del top del drawer + posición del dropdown del drawer.
> 3. (Opcional) Documentación.
>
> Nada más. Sin refactors especulativos, sin "de paso mejoro...", sin reorganizaciones.

---

## 3. Trazabilidad

| Artefacto | Path |
|---|---|
| SPEC actual | [SPEC-F5-SPRINT-I18N-003.md](./SPEC-F5-SPRINT-I18N-003.md) (este archivo) |
| PLAN (pendiente) | `./implementation-plan-F5-SPRINT-I18N-003.md` |
| VERIFY (pendiente) | `./VERIFICATION_REPORT-F5-SPRINT-I18N-003.md` |
| Sprint i18n-001 SPEC | [SPEC-F5-SPRINT-I18N-001.md](../Implementacion_F5_Sprint_i18n/SPEC-F5-SPRINT-I18N-001.md) |
| Sprint i18n-002 SPEC | [SPEC-F5-SPRINT-I18N-002.md](../Implementacion_F5_Sprint_i18n_002/SPEC-F5-SPRINT-I18N-002.md) |
| Sprint i18n-002 VERIFY | [VERIFICATION_REPORT-F5-SPRINT-I18N-002.md](../Implementacion_F5_Sprint_i18n_002/VERIFICATION_REPORT-F5-SPRINT-I18N-002.md) |
| AGENTS.md | [AGENTS.md](../../../AGENTS.md) |
| Design System | [DOCS/F4/design-system.md](../../../F4/design-system.md) |
| Tokens | [DOCS/F4/theme/tokens.css](../../../F4/theme/tokens.css) |
| Task board | [DOCS/F4/task-board-f5.md](../../../F4/task-board-f5.md) |
| `i18n.js` (referencia) | `landing/js/i18n.js` |
| `main.js` (handler) | `landing/js/main.js` líneas 213-267 (`initLangSelector`) |

### IDs SDD

- `SPEC-F5-SPRINT-I18N-003` ⏳ Este doc (pendiente aprobación)
- `PLAN-F5-SPRINT-I18N-003` ⏳ Próximo (tras aprobación)
- `TEST-F5-SPRINT-I18N-003-AC01..15` ⏳ En fase VERIFY
- `COMMIT-F5-SPRINT-I18N-003` ⏳ Al cierre (manual, R13)

---

## 4. Aprobación

| Rol | Estado |
|---|---|
| Autor | IA · DRAFT |
| Revisor técnico (Manuel) | ⏳ Pendiente |

> **Para aprobar:** responde "**APROBADO SPEC i18n-003**" si estás conforme con el alcance.
>
> **Para rechazar / ajustar:** indica el AC o sección a cambiar.
>
> Una vez aprobado, paso a `implementation-plan-F5-SPRINT-I18N-003.md` con la secuencia atómica de cambios: HTML + CSS + verificación visual + VERIFICATION_REPORT.
