# RED REPORT — F5 SPRINT i18n (003)

> **Captura del estado actual (baseline) antes de modificar `landing/index.html` y `landing/css/styles.css`.**

| Campo | Valor |
|---|---|
| **SPEC** | [SPEC-F5-SPRINT-I18N-003.md](./SPEC-F5-SPRINT-I18N-003.md) |
| **PLAN** | [implementation-plan-F5-SPRINT-I18N-003.md](./implementation-plan-F5-SPRINT-I18N-003.md) |
| **Hash rollback** | `3a1cfe0eec0128dc79a2d4e56a7119b5975a1df9` |
| **Fecha** | 2026-07-05 |
| **Viewport** | Mobile 390x844 (iPhone 14 Pro) |
| **Skill stack** | `verification-before-completion` + Chrome DevTools MCP |

---

## 1. Resumen ejecutivo

| Métrica | Valor |
|---|---|
| Capturas tomadas | 3 (drawer cerrado, drawer abierto, dropdown abierto) |
| Snapshots DOM/CSS | 1 (`evaluate_script`) |
| Console messages | 0 (consola limpia) |
| RED % | 100 % — todas las mediciones tomadas |

---

## 2. Capturas RED

| Archivo | Estado que captura |
|---|---|
| `RED-screenshots/mobile-390-drawer-closed.png` | Home mobile con header normal, drawer oculto |
| `RED-screenshots/mobile-390-drawer-open.png` | Drawer abierto: chevron arriba-izquierda + nav + CTA + selector abajo |
| `RED-screenshots/mobile-390-dropdown-open.png` | Drawer abierto + dropdown del selector desplegado (anclado al `.drawer-lang` inferior) |

---

## 3. Snapshot del DOM (estado actual)

```html
<div id="nav-drawer" class="nav-drawer" role="dialog" aria-modal="true">
  <button type="button" class="nav-drawer__close">...</button>
  <nav class="drawer-nav">...6 links...</nav>
  <a href="#contacto" class="ds-btn drawer-cta">Presupuesto gratis</a>
  <div class="drawer-lang">
    <div data-component="lang-selector">
      <button class="lang-toggle">ES ▾</button>
      <ul class="lang-menu" id="lang-menu-drawer">...</ul>
    </div>
  </div>
</div>
```

**Estructura confirmada:**
- `.drawer-lang` es hijo directo de `#nav-drawer`
- El selector (`data-component="lang-selector"`) vive dentro de `.drawer-lang`
- El chevron (`nav-drawer__close`) está solo arriba a la izquierda, sin contraparte en la derecha

---

## 4. Snapshot CSS del dropdown actual

| Propiedad | Valor medido | Notas |
|---|---|---|
| `position` | `absolute` | ✅ ya estaba (Sprint i18n-002) |
| `z-index` | `300` | valor numérico (no `var(--z-dropdown)` directo) |
| `top` | `64.6667px` | anclado al `.drawer-lang` que está abajo |
| `right` | `0` | ✅ |
| `display` cuando `hidden` | `none` | ✅ |

---

## 5. Posición de elementos del drawer (para comparar con GREEN)

| Elemento | `top` | `height` | Notas |
|---|---|---|---|
| `.drawer-nav` | 64px | 346px | empieza arriba (después del chevron) |
| `.drawer-cta` | 434px | 54px | justo debajo del nav |
| `.drawer-lang` (selector) | ~488px+ | ~50px | **al final**, después del CTA |

**Observación clave:** en el estado actual, el selector está al **final del drawer**, debajo del CTA. El usuario pidió moverlo a la parte superior (lado derecho opuesto al chevron).

---

## 6. Comprobación de tokens (de Phase 0)

Todos los tokens requeridos existen en `theme/tokens.css`:

| Token | Línea | Valor |
|---|---|---|
| `--z-dropdown` | 262 | `100` |
| `--z-sticky` | 263 | `200` |
| `--border-default` | 61 | `var(--border-neutral-l1)` |
| `--space-1` | 150 | `0.25rem` |
| `--space-3` | 152 | `0.75rem` |
| `--space-4` | 153 | `1rem` |

→ **No hace falta crear tokens nuevos.** Usaremos `var(--z-dropdown)` directamente en CSS.

---

## 7. Console / Network baseline

| Check | Estado |
|---|---|
| Console messages | 0 ✅ |
| Network errors | 0 ✅ |
| AppI18n presente | ✅ (`getLocale() = 'es'`) |

---

## 8. Invariantes que NO deben romperse en GREEN

| Invariante | Razón |
|---|---|
| `id="lang-menu-drawer"` | el handler `initLangSelector()` lo referencia implícitamente |
| `aria-controls="lang-menu-drawer"` en el toggle | aria correcto para AT |
| `data-component="lang-selector"` | el handler itera sobre este atributo |
| Las 3 opciones `data-locale="es/ca/en"` con `data-i18n="header.langOptionEs/Ca/En"` | cambio de idioma funcional |
| `nav-drawer__close` con su SVG chevron intacto | UX cerrar drawer |
| `<nav class="drawer-nav">` y `<a class="drawer-cta">` sin cambios estructurales | sin regresión |

---

## 9. Razones de falla esperadas (qué vigilar en GREEN)

| Riesgo | Mitigación |
|---|---|
| El dropdown se renderiza detrás del `<nav>` (z-index insuficiente) | `z-index: var(--z-dropdown)` (100) debe ser mayor que el del `.drawer-nav` |
| El dropdown desplaza el nav hacia abajo al abrirse | `position: absolute` lo saca del flow |
| El selector queda demasiado pegado al borde derecho | `right: 0` desde el toggle, `padding` interno del top |
| Click en chevron no funciona porque el dropdown le roba el evento | el dropdown es hijo del top, `e.stopPropagation()` no aplica al click fuera |
| Cambio de idioma no refleja el nuevo locale en el selector | `AppI18n.setLocale` actualiza `lang-toggle__current` automáticamente vía `i18n.js` |

---

## 10. Próximos pasos (PHASE 2 GREEN)

1. Reestructurar `#nav-drawer` en `landing/index.html`:
   - Crear `<div class="nav-drawer__top">` con chevron izq + selector der
   - Eliminar `<div class="drawer-lang">`
2. Añadir CSS:
   - `.nav-drawer__top` (flex + space-between)
   - `.nav-drawer .site-header__lang { position: relative }`
   - `.nav-drawer .lang-menu { position: absolute; top: ...; right: 0; z-index: var(--z-dropdown); }`
3. Validar con Chrome DevTools MCP que las posiciones del nav y CTA no cambian al abrir/cerrar el dropdown.
4. Capturar screenshots GREEN y comparar con RED.
