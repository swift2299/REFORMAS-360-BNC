# IMPLEMENTATION PLAN · F5 SPRINT i18n (003)

> **Plan de implementación: reposicionar el selector de idioma del drawer móvil a la parte superior (lado derecho opuesto al chevron) y convertirlo en dropdown sobrepuesto.**

| Campo | Valor |
|---|---|
| **PLAN-ID** | PLAN-F5-SPRINT-I18N-003 |
| **SPEC** | [SPEC-F5-SPRINT-I18N-003.md](./SPEC-F5-SPRINT-I18N-003.md) |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-05 |
| **Autor** | IA · tras SPEC aprobado |
| **Sprint previo** | F5 Sprint i18n-001 ✅ + F5 Sprint i18n-002 ✅ |
| **Sprint siguiente (tras este)** | El que determine Manuel |
| **Output** | `landing/index.html` modificado · `landing/css/styles.css` modificado · `VERIFICATION_REPORT-F5-SPRINT-I18N-003.md` |

---

## 0. Reglas duras (R1..RN)

| ID | Regla | Razón |
|---|---|---|
| **R1** | PROHIBIDO hardcodear hex fuera de `theme/tokens.css` | AGENTS.md R1 |
| **R2** | PROHIBIDO crear nuevos tokens CSS sin pasar por F4 | AGENTS.md R11 |
| **R3** | PROHIBIDO usar emojis en el código | AGENTS.md R7 |
| **R4** | PROHIBIDO modificar `i18n.js` o `main.js` (handler ya soporta N selectores) | scope respetado (LL-05) |
| **R5** | PROHIBIDO mover o rediseñar el botón `nav-drawer__close` | solo reposicionamos el selector |
| **R6** | PROHIBIDO añadir animaciones al despliegue del dropdown (incluso para usuarios sin reduced-motion) | minimalismo |
| **R7** | PROHIBIDO usar `git commit` automáticamente | AGENTS.md R13 |
| **R8** | PROHIBIDO usar `git stash` | AGENTS.md R14 |
| **R9** | Mínimo 3 verificaciones visuales: drawer cerrado (mobile), drawer abierto (mobile), drawer + dropdown abierto (mobile) | cobertura mínima |
| **R10** | Cambio debe ser retrocompatible: el bloque del selector que se mueve **NO** cambia sus IDs (`lang-menu-drawer`), `aria-controls`, ni `data-component` | evitar romper el handler |

---

## 1. Skills invocadas en cada fase

| Fase | Skills activas | Razón |
|---|---|---|
| Phase 0 | `sdd-framework-v1-2` | Setup + rollback marker |
| Phase 1 (RED) | `verification-before-completion` | Capturar estado actual antes de tocar |
| Phase 2 (GREEN HTML) | `verification-before-completion` | Aplicar cambio mínimo verificable |
| Phase 3 (GREEN CSS) | `verification-before-completion` | Aplicar cambio mínimo verificable |
| Phase 4 (VERIFY) | `verification-before-completion`, Chrome DevTools MCP | Validar AC con navegador real |
| Phase 5 (CLOSE) | `sdd-framework-v1-2` | Comando commit manual + VERIFICATION_REPORT |

---

## 2. Phase 0 · SETUP & INVENTARIO

| # | Subtarea | Comando / acción | Salida verificable |
|---|---|---|---|
| T-00.1 | Working tree limpio | `git status` | `nothing to commit, working tree clean`. Si no → pedir al usuario |
| T-00.2 | Commit marker pre-trabajo (manual) | Usuario ejecuta: `git commit --allow-empty -m "chore: pre-i18n-003 rollback marker"` | Commit con hash 40-chars |
| T-00.3 | Capturar hash | `git rev-parse HEAD` → guardar como `HASH_I18N_003` | Hash anotado en este PLAN |
| T-00.4 | Validar archivos críticos | `Test-Path landing/index.html`, `landing/css/styles.css`, `landing/js/main.js`, `landing/js/i18n.js` | 4 outputs `True` |
| T-00.5 | Localizar líneas del drawer en `index.html` | grep `id="nav-drawer"` y `class="drawer-lang"` | líneas exactas confirmadas (276-322 y 292) |
| T-00.6 | Capturar tokens existentes | grep en `theme/tokens.css`: `--z-dropdown`, `--z-sticky`, `--z-modal`, `--border-default`, `--space-1`, `--space-3`, `--space-4` | existencia confirmada (o nota: "no existe → usar fallback literal documentado") |

---

## 3. Phase 1 · RED (capturar estado actual)

| # | Subtarea | Acción | Salida verificable |
|---|---|---|---|
| T-01.1 | Servir `landing/` localmente | `python -m http.server 8000` (o `npx serve landing`) en otra terminal | Server up en `:8000` |
| T-01.2 | Capturar drawer cerrado (mobile 390) | Chrome DevTools MCP: `resize_page` → `take_screenshot` → guardar en `RED-screenshots/mobile-390-drawer-closed.png` | PNG en disco |
| T-01.3 | Capturar drawer abierto (mobile 390) | MCP: `click` hamburger → `take_screenshot` → `RED-screenshots/mobile-390-drawer-open.png` | PNG en disco |
| T-01.4 | Capturar dropdown abierto (mobile 390) | MCP: `click` `.drawer-lang .lang-toggle` → `take_screenshot` → `RED-screenshots/mobile-390-dropdown-open.png` | PNG en disco |
| T-01.5 | Snapshot DOM del drawer | MCP: `evaluate_script` → `document.querySelector('#nav-drawer').outerHTML` | string del markup |
| T-01.6 | Snapshot computed del dropdown actual | MCP: `evaluate_script` → getComputedStyle de `.drawer-lang .lang-menu` (position, z-index, top, left) | valores documentados |
| T-01.7 | Verificar regresión baseline | `list_console_messages` → 0 mensajes | log vacío |
| T-01.8 | Crear `RED_REPORT.md` | Documentar las 4 capturas + snapshots + checklist RED | archivo en `Implementacion_F5_Sprint_i18n_003/` |

---

## 4. Phase 2 · GREEN HTML (reestructurar drawer)

| # | Subtarea | Archivo | Acción |
|---|---|---|---|
| T-02.1 | `landing/index.html` | Localizar bloque `#nav-drawer` | confirmar líneas exactas antes de editar |
| T-02.2 | `landing/index.html` | Crear `<div class="nav-drawer__top">` justo después del `<div id="nav-drawer" ...>` que contiene:
  1. `<button class="nav-drawer__close">` (idéntico al actual)
  2. `<div class="site-header__lang" data-component="lang-selector">` (movido desde `.drawer-lang`, contenido idéntico: `.lang-toggle` con `aria-controls="lang-menu-drawer"` + `<ul class="lang-menu" id="lang-menu-drawer" ...>` con las 3 opciones) | markup nuevo |
| T-02.3 | `landing/index.html` | Eliminar el `<div class="drawer-lang">` antiguo y todo su contenido (líneas 292-321) | markup limpio, sin código muerto |
| T-02.4 | `landing/index.html` | Verificar que el orden final del drawer es: `top` → `nav` (`<nav class="drawer-nav">`) → CTA (`<a class="drawer-cta">`) | orden correcto |
| T-02.5 | Validar HTML | `evaluate_script` → `document.querySelector('#nav-drawer').outerHTML.length` ≈ menor que antes (al eliminamos `.drawer-lang` y su contenedor) | valor coherente |

**Invariantes que se preservan (NO se tocan):**
- `id="lang-menu-drawer"` (R10)
- `aria-controls="lang-menu-drawer"` en el toggle (R10)
- `data-component="lang-selector"` en el contenedor (R10)
- `data-i18n="header.langOptionEs/Ca/En"` en cada option
- Los 3 `data-locale="es/ca/en"` en cada option
- El chevron `<button class="nav-drawer__close">` con su SVG (R5)

---

## 5. Phase 3 · GREEN CSS (overrides del drawer)

| # | Subtarea | Archivo | Acción |
|---|---|---|---|
| T-03.1 | `landing/css/styles.css` | Añadir al final del bloque existente del header / drawer (o donde ya estén las reglas de `.nav-drawer`): | snippet (ver §9) |
| T-03.2 | `landing/css/styles.css` | Regla `.nav-drawer__top` con `display: flex; align-items: center; justify-content: space-between; gap: var(--space-2); padding: var(--space-3) var(--space-4); border-bottom: 1px solid var(--border-default);` | regla nueva |
| T-03.3 | `landing/css/styles.css` | Override `.nav-drawer .site-header__lang { position: relative; }` para anclar el dropdown absoluto | override |
| T-03.4 | `landing/css/styles.css` | Override `.nav-drawer .lang-menu { position: absolute; top: calc(100% + var(--space-1)); right: 0; z-index: var(--z-dropdown); /* + resto de estilos heredados */ }` | override |
| T-03.5 | `landing/css/styles.css` | Verificar `.nav-drawer .lang-menu[hidden] { display: none; }` ya existe o añadirlo | regla |
| T-03.6 | Validar que NO se introduce ningún color hex | grep `#[0-9a-fA-F]{3,6}` en el diff → 0 resultados | grep limpio |
| T-03.7 | Validar tokens | verificar que `--z-dropdown`, `--space-1`, `--space-2`, `--space-3`, `--space-4`, `--border-default` existen en `theme/tokens.css`. Si `--z-dropdown` no existe → documentar como excepción y usar `var(--z-sticky)` o valor coherente (R2 AGENTS.md: no crear tokens nuevos) | verificación |

**Notas de implementación:**
- Los colores, radios y sombras del `.lang-menu` se heredan del selector desktop (ya están definidos globalmente en el bloque `.site-header__lang` / `.lang-menu`). Aquí solo añadimos posicionamiento.
- Si `--z-dropdown` no existe en tokens, se documenta explícitamente en `RED_REPORT.md` y se usa el token más cercano disponible (`--z-sticky`) + comentario inline del CSS explicando el "por qué".

---

## 6. Phase 4 · VERIFY (con Chrome DevTools MCP)

### 6.1 Setup servidor

```
# Terminal A (separada)
cd "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BCN\landing"
python -m http.server 8000
```

### 6.2 Checklist por viewport

**Mobile 390px** (viewport objetivo principal del sprint):

| # | Comprobación | Comando MCP | PASS esperado |
|---|---|---|---|
| C-M01 | Drawer cerrado → header normal | `resize_page` 390 · `take_screenshot` | mobile-390-home.png |
| C-M02 | Click hamburger → drawer abierto con nueva estructura | `click` `.hamburger` · `take_screenshot` | mobile-390-drawer-open.png · muestra chevron izq + selector der |
| C-M03 | Click selector del drawer → dropdown se abre | `click` `.nav-drawer .lang-toggle` · `take_screenshot` | mobile-390-dropdown-open.png · dropdown flota sobre nav/CTA |
| C-M04 | Nav y CTA NO se han desplazado al abrir dropdown | comparar Y-coords antes/después | mismos valores |
| C-M05 | Click en opción "Català" → cambia idioma | `click` `.nav-drawer .lang-option[data-locale="ca"]` · `evaluate_script` `AppI18n.getLocale() === 'ca'` | true |
| C-M06 | Drawer sigue abierto tras cambio de idioma | `evaluate_script` `document.querySelector('header').dataset.drawerOpen === 'true'` | true |
| C-M07 | Click chevron → drawer se cierra | `click` `.nav-drawer__close` · `evaluate_script` `document.querySelector('header').dataset.drawerOpen === 'false'` | true |

**Desktop 1440px** (regresión):

| # | Comprobación | PASS esperado |
|---|---|---|
| C-D01 | Selector desktop visible en top bar (no afectado) | selector visible, clickable |
| C-D02 | Click en opción → cambia idioma | `AppI18n.getLocale()` cambia |
| C-D03 | Drawer no se muestra en desktop (display: none) | `getComputedStyle('.nav-drawer').display === 'none'` |

**Tablet 768px** (regresión breakpoint):

| # | Comprobación | PASS esperado |
|---|---|---|
| C-T01 | Header normal con selector visible (igual que desktop) | OK |
| C-T02 | Drawer no visible (≥768px) | `getComputedStyle('.nav-drawer').display === 'none'` |

### 6.3 Comprobaciones CSS

| # | Comprobación | PASS esperado |
|---|---|---|
| C-CSS-01 | `.nav-drawer__top` existe | `getComputedStyle('.nav-drawer__top').display === 'flex'` |
| C-CSS-02 | `.nav-drawer .lang-menu` tiene `position: absolute` | true |
| C-CSS-03 | `.nav-drawer .lang-menu` tiene `z-index` > z-index de `.drawer-nav` | numérico |
| C-CSS-04 | `.lang-menu[hidden]` tiene `display: none` | true |
| C-CSS-05 | Cero hex hardcoded en `styles.css` y `index.html` (excluyendo `theme/tokens.css` y `theme-color`) | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html` → 0 nuevos resultados |
| C-CSS-06 | Cero emojis introducidos | `grep` emoji → 0 |

### 6.4 Accesibilidad

| # | Comprobación | PASS esperado |
|---|---|---|
| C-A11Y-01 | axe DevTools scan → 0 issues serious/critical nuevos | axe report |
| C-A11Y-02 | `aria-expanded` se actualiza al abrir/cerrar dropdown | eval |
| C-A11Y-03 | `aria-selected` en la opción activa tras `setLocale` | eval |
| C-A11Y-04 | Tab desde chevron llega al toggle del idioma | manual QA |
| C-A11Y-05 | `Esc` con dropdown abierto lo cierra (no el drawer) | manual QA |

### 6.5 No regresión

| # | Comprobación | PASS esperado |
|---|---|---|
| C-REG-01 | `<html lang>` cambia al cambiar idioma | eval |
| C-REG-02 | 4 `<link rel="alternate" hreflang>` en `<head>` | grep |
| C-REG-03 | WhatsApp URL se traduce al cambiar idioma | eval |
| C-REG-04 | Form labels se traducen al cambiar idioma | eval |
| C-REG-05 | FAQ items se traducen al cambiar idioma | eval |
| C-REG-06 | Console limpia tras navegar | `list_console_messages` → 0 |

### 6.6 Artefactos generados

```
DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n_003/VERIFY-screenshots/
├── mobile-390-drawer-closed.png
├── mobile-390-drawer-open.png
├── mobile-390-dropdown-open.png
├── mobile-390-after-lang-change.png
├── desktop-1440-baseline.png (regresión)
├── tablet-768-baseline.png (regresión)
└── report.json (Lighthouse desktop, opcional)
```

---

## 7. Phase 5 · CLOSE

| # | Subtarea | Comando |
|---|---|---|
| T-05.1 | Volver al marcador si algo va mal | `git reset --hard <HASH_I18N_003>` |
| T-05.2 | Verificar que 0 hex hardcoded | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html` |
| T-05.3 | Verificar que `.drawer-lang` ya no existe | `grep -n 'class="drawer-lang"' landing/index.html` → 0 resultados |
| T-05.4 | Verificar que `.nav-drawer__top` SÍ existe | `grep -n 'class="nav-drawer__top"' landing/index.html` → 1 resultado |
| T-05.5 | Commit (manual, R7) | bloque de §10 |
| T-05.6 | `VERIFICATION_REPORT-F5-SPRINT-I18N-003.md` | generado con tabla PASS/FAIL de los 15 AC + 6.2..6.5 |

---

## 8. Snippet HTML — bloque final del drawer

Reemplazar el contenido actual de `<div id="nav-drawer" class="nav-drawer" ...>` (líneas 276-322 de `landing/index.html`) por:

```html
<div id="nav-drawer" class="nav-drawer" role="dialog" aria-modal="true" data-i18n-attr="aria-label:header.drawerMenuLabel" aria-label="Menú principal">
  <!-- Fila superior: chevron colapsar (izquierda) + selector idioma (derecha) -->
  <div class="nav-drawer__top">
    <button type="button" class="nav-drawer__close" data-i18n-attr="aria-label:header.drawerCloseAriaLabel" aria-label="Cerrar menú">
      <svg class="ds-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="24" height="24">
        <polyline points="15 18 9 12 15 6"/>
      </svg>
    </button>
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

---

## 9. Snippet CSS — overrides del drawer

Añadir al final de `landing/css/styles.css` (idealmente cerca de las reglas existentes de `.nav-drawer`):

```css
/* ============================================================
   .nav-drawer__top — Fila superior del drawer móvil
   Sprint i18n 003: chevron izquierda + selector idioma derecha
   ============================================================ */
.nav-drawer__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--border-default);
}

/* Anclaje del dropdown del selector dentro del drawer */
.nav-drawer .site-header__lang {
  position: relative;
}

/* Dropdown sobrepuesto al contenido del drawer */
.nav-drawer .lang-menu {
  position: absolute;
  top: calc(100% + var(--space-1));
  right: 0;
  z-index: var(--z-dropdown);
  /* resto de estilos (background, border, radius, shadow, padding)
     ya vienen heredados de la regla global .lang-menu */
}

/* Estado cerrado explícito (no desplaza el layout) */
.nav-drawer .lang-menu[hidden] {
  display: none;
}
```

> **Nota sobre `--z-dropdown`:** si este token no existe en `theme/tokens.css`, se sustituye por `var(--z-sticky)` (existente) y se documenta en `RED_REPORT.md` como única excepción, sin crear token nuevo (R2).

---

## 10. Comando de Commit (R7 — manual del usuario)

Una vez pasadas todas las verificaciones de §6:

```powershell
cd "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BCN"

git add landing/index.html
git add landing/css/styles.css
git add DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n_003/

git commit -m "feat(f5-i18n-003): relocate drawer lang selector to top-right as floating dropdown

- New .nav-drawer__top wrapper in #nav-drawer: chevron (left) + lang selector (right)
- Selector moved from old .drawer-lang wrapper (deleted) to top of drawer
- .nav-drawer .lang-menu now position:absolute with z-index above drawer content
- Dropdown floats over <nav> and <a.drawer-cta> without displacing them
- No JS changes (initLangSelector already iterates all [data-component=lang-selector])
- No new tokens (R2), no hex hardcoded (R1), no emojis (R3)
- Identical IDs/aria-controls preserved (R10): lang-menu-drawer, data-component
- Backward compatible with desktop selector and AppI18n API"

git log --oneline -3
```

---

## 11. Rollback plan

Si algo falla en VERIFY:

```powershell
git reset --hard <HASH_I18N_003>
```

Deja el repo exactamente como estaba al terminar Sprint i18n-002 + docs de planificación i18n-003 (sin cambios en `landing/`).

---

## 12. Complexity estimate

| Métrica | Valor |
|---|---|
| Archivos modificados | 2 (`landing/index.html`, `landing/css/styles.css`) |
| Archivos nuevos | 4 (SPEC + PLAN + RED_REPORT + VERIFICATION_REPORT) |
| LOC añadidos | ~50 (HTML nuevo `.nav-drawer__top`) + ~30 (CSS) |
| LOC eliminados | ~30 (`.drawer-lang` wrapper) |
| Riesgo | Bajo (no toca JS, no toca API, no toca tokens, no toca otros selectores) |
| Tiempo estimado de ejecución | < 30 min de cambios + verificación con Chrome DevTools MCP |

---

## 13. Testing strategy

- **Manual visual** con Chrome DevTools MCP en 3 viewports (mobile 390 / tablet 768 / desktop 1440).
- **Manual QA** con teclado físico (Tab desde chevron, Esc, Enter en opciones).
- **Programático** con `evaluate_script` para validar computed styles + DOM + `AppI18n` state.
- **axe DevTools** para validar accesibilidad.
- **Lighthouse desktop** (opcional) para confirmar que la regresión A11y se mantiene ≥ 90.
- **grep** para validar R1 (no hex), R3 (no emojis).

---

## 14. Artifacts traceability

| Artefacto | Path | Estado |
|---|---|---|
| SPEC | [SPEC-F5-SPRINT-I18N-003.md](./SPEC-F5-SPRINT-I18N-003.md) | ✅ Aprobado |
| **PLAN** (este doc) | [implementation-plan-F5-SPRINT-I18N-003.md](./implementation-plan-F5-SPRINT-I18N-003.md) | ⏳ Pendiente aprobación |
| RED_REPORT | `./RED_REPORT.md` | ⏳ Pendiente (Phase 1) |
| VERIFICATION_REPORT | `./VERIFICATION_REPORT-F5-SPRINT-I18N-003.md` | ⏳ Pendiente (Phase 4) |
| HTML modificado | `landing/index.html` | ⏳ Pendiente (Phase 2) |
| CSS modificado | `landing/css/styles.css` | ⏳ Pendiente (Phase 3) |
| i18n.js (referencia) | `landing/js/i18n.js` | ✅ Intacto |
| main.js (handler) | `landing/js/main.js` líneas 213-267 | ✅ Intacto |

### IDs SDD

- `SPEC-F5-SPRINT-I18N-003` ✅ Aprobado 2026-07-05
- `PLAN-F5-SPRINT-I18N-003` ⏳ Este doc (pendiente)
- `VERIFY-F5-SPRINT-I18N-003` ⏳ Al cierre
- `COMMIT-F5-SPRINT-I18N-003` ⏳ Al cierre (manual)

---

## 15. Approval

| Rol | Estado |
|---|---|
| SPEC-F5-SPRINT-I18N-003 | ✅ Aprobado 2026-07-05 |
| **PLAN-F5-SPRINT-I18N-003** | ⏳ **Pendiente aprobación** (este doc) |

> **Para aprobar:** responde "**APROBADO PLAN i18n-003**" y arranco con Phase 0 (Setup + rollback marker manual). Si quieres ajustar algo del scope (HTML structure, CSS overrides, exclusions), dímelo antes de tocar código.
