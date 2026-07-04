# SPEC · F5 SPRINT 04 — FAQ Accordion + Formulario Contacto

> **Sprint desbloqueado tras Sprint 03 (secciones de contenido cerradas ✅). Implementa las secciones interactivas: FAQ accordion con 8 items + ARIA, formulario de contacto con validación JS inline, y submit con loading state.**

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-04 |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-04 |
| **Autor** | IA · tras Sprint 03 ✅ |
| **Framework** | SDD v1.2 ([sdd-framework-v1-2](file:///c:/Users/manue/.trae/Skills/sdd-framework-v1-2/SKILL.md)) |
| **Sprint previo** | F5 Sprint 01 ✅ + F5 Sprint 02 ✅ + F5 Sprint 03 ✅ + F5 Sprint i18n-001 ✅ + F5 Sprint i18n-002 ✅ |
| **Sprint siguiente (tras este)** | Sprint 05 — Footer + WhatsApp flotante + Back-to-top |
| **Origen** | [task-board-f5.md §Sprint 4](../../F4/task-board-f5.md) + [client-data.json](../../F3/client-data.json) + [SPEC-F5-SPRINT-03.md](../Implementacion_F5_Sprint_03/SPEC-F5-SPRINT-03.md) |

---

## 1. DISCOVER

### 1.1 Problem statement

El Sprint 01 dejó el FAQ y el Formulario como **skeleton HTML funcional** (`<details>` para FAQ, `<form>` para contacto) pero sin interactividad JavaScript completa. El Sprint 03 pobló todas las secciones de contenido pero no tocó FAQ ni Form.

**Estado actual** (líneas de `landing/index.html`):

| Sección | Estado Sprint 03 | Vacío / Incompleto | Componente |
|---|---|---|---|
| `#faq` | ✅ HTML con 8 `<details>` | JS accordion sin ARIA, sin animación, sin one-open | `.faq-item` |
| `#contacto` | ✅ HTML con form completo | Validación JS existe pero sin estados visuales (error/success), loading state incompleto | `.contact-form` |

**Huecos funcionales a cerrar:**

- **A · FAQ accordion sin JS completo.** El HTML `<details>` funciona por defecto en navegadores (HTML5 native), pero falta:
  - ARIA attributes completos (`aria-expanded`, `aria-controls`, `aria-labelledby`, `role="region"`)
  - JS para forzar "solo uno abierto a la vez"
  - Animación de apertura/cierre (max-height transition)
  - Chevron animado (rotación 180°)
  - Navegación por teclado (Arrow keys entre items)
  - Estado visual hover/focus en `<summary>`

- **B · Validación JS del form incompleta.** `form-handler.js` ya existe (Sprint 01) con validación inline, pero falta:
  - Estados visuales en inputs: borde rojo en error, borde verde en válido
  - Iconos inline (X de error, check de válido)
  - Mensaje de success tras submit con fade-in
  - Spinner en botón durante loading (CSS existente, JS no activa el estado)
  - Traducciones de errores en los 3 idiomas (i18n)

### 1.2 Goals (objetivos medibles)

| # | Goal | Métrica de éxito |
|---|---|---|
| G1 | FAQ accordion con JS completo | Al hacer click en un item, solo ese se abre (los demás se cierran); chevron rota 180° |
| G2 | FAQ ARIA completo | Cada `<details>` tiene `id`, `<summary>` tiene `aria-expanded` + `aria-controls` + `tabindex="0"`, panel tiene `role="region"` + `hidden` |
| G3 | FAQ animado | Apertura/cierre con max-height transition 300ms; chevron con `transform: rotate(180deg)` |
| G4 | FAQ keyboard nav | Tab → summary; Enter/Space → togglear; Arrow Down/Up → navegar entre items |
| G5 | prefers-reduced-motion en FAQ | Animaciones deshabilitadas cuando `prefers-reduced-motion: reduce` |
| G6 | Form error state visual | Input con borde rojo + icono X + mensaje de error visible |
| G7 | Form valid state visual | Input con borde verde + icono check (post-blur válido) |
| G8 | Form loading state | Botón "Enviando..." + spinner SVG + `disabled` durante 1.2s |
| G9 | Form success message | Mensaje con fade-in 300ms, `role="status"`, `aria-live="polite"` |
| G10 | Form i18n completo | Mensajes de error en 3 idiomas (es/ca/en) desde `mensajes-*.json` |
| G11 | Sin regresión otras secciones | Header, Hero, Segmentos, Servicios, Stats, Proceso, Portfolio, Testimonios funcionan como Sprint 03 |
| G12 | Cero hex hardcoded nuevos | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html` → 0 resultados fuera de `theme/tokens.css` |
| G13 | Cero emojis | FAQ y Form usan SVG icons, no emoji |
| G14 | WCAG AA mantenido | axe DevTools 0 issues serious/critical en FAQ y Form |

### 1.3 Constraints (no negociables)

1. **Stack**: HTML5 + CSS variables de `theme/tokens.css` + JS vanilla. Cero build step. (R2, R3 del AGENTS)
2. **3 breakpoints únicamente**: `≤ 767` (mobile), `768–1023` (tablet), `≥ 1024` (desktop). R9.
3. **Tokens son la source of truth**: cero hex hardcoded en `styles.css` / `index.html`. R1.
4. **`prefers-reduced-motion: reduce`** desactiva TODA animación del accordion y del form. R8.
5. **Datos del cliente desde `client-data.json`**: las 8 preguntas del FAQ vienen del JSON. R4.
6. **Sin emojis**: solo SVG. R7.
7. **Sin `!important`**: solo si lo autoriza el SPEC.
8. **Sin `git commit` automático**: el agente entrega el comando, Manuel ejecuta. R13.
9. **Convención de nombres F5** (LL-01): `SPEC-F5-SPRINT-04.md`.

### 1.4 Dependencies

| # | Dependencia | Estado actual | Notas |
|---|---|---|---|
| D1 | `DOCS/F4/components/faq.json` | ✅ Existe | Tokens CSS del componente FAQ |
| D2 | `DOCS/F4/components/forms.json` | ✅ Existe | Tokens CSS de inputs/form |
| D3 | `DOCS/F4/theme/tokens.css` | ✅ Existe | Source of truth de colores/spacing |
| D4 | `DOCS/F4/graphic/icons/icon-chevron-down.svg` | ✅ Existe | Chevron del accordion |
| D5 | `landing/i18n/mensajes-es.json` | ✅ Existe | Traducciones español (keys de form) |
| D6 | `landing/i18n/mensajes-ca.json` | ✅ Existe | Traducciones catalán |
| D7 | `landing/i18n/mensajes-en.json` | ✅ Existe | Traducciones inglés |
| D8 | `landing/index.html` | ✅ Existe | FAQ + Form ya tienen HTML base |
| D9 | `landing/css/styles.css` | ✅ Existe | Estilos base de las secciones |
| D10 | `landing/js/form-handler.js` | ✅ Existe | Validación JS base (se refina) |
| D11 | `landing/js/main.js` | ✅ Existe | FAQ accordion JS se añade aquí |
| D12 | `DOCS/F3/client-data.json → faq[]` | ✅ Existe | 8 preguntas y respuestas |
| D13 | `DOCS/F3/client-data.json → empresa.contacto` | ✅ Existe | Placeholders del form |

### 1.5 Edge cases

| Caso | Comportamiento esperado |
|---|---|
| FAQ con respuesta vacía | Mantener `<details>` cerrado por defecto |
| Email sin @ | Mostrar error "Introduce un email válido" |
| Teléfono con menos de 9 dígitos | Mostrar error "Introduce un teléfono válido" |
| Teléfono internacional (+34) | Aceptado por regex `/^[+\d\s]{9,}$/` |
| Submit sin aceptar privacidad | Error en checkbox "Debes aceptar la política de privacidad" |
| Double-submit (click rápido) | Botón `disabled` durante loading, evita envío doble |
| Navegador sin JS | `<details>` funciona por HTML5 puro; validación no aplica |

---

## 2. SPEC (detalle técnico)

### 2.1 FAQ Accordion — Estructura HTML

**Estado actual** (ya existe en `index.html`):
```html
<div class="faq-list">
  <details class="faq-item">
    <summary class="faq-item__q">Pregunta</summary>
    <div class="faq-item__a"><p>Respuesta</p></div>
  </details>
  ...
</div>
```

**Lo que se añade (ARIA + chevron SVG):**

```html
<div class="faq-list">
  <details class="faq-item" id="faq-item-1">
    <summary class="faq-item__q" id="faq-item-1-btn" role="button"
              aria-expanded="false" aria-controls="faq-item-1-panel" tabindex="0">
      <span class="faq-item__question-text">Pregunta</span>
      <svg class="faq-item__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor"
           stroke-width="2" aria-hidden="true" width="20" height="20">
        <polyline points="6 9 12 15 18 9"/>
      </svg>
    </summary>
    <div class="faq-item__a" id="faq-item-1-panel" role="region"
         aria-labelledby="faq-item-1-btn" hidden>
      <p>Respuesta</p>
    </div>
  </details>
</div>
```

### 2.2 FAQ Accordion — JS Behavior

```javascript
// Solo uno abierto a la vez
detailsList.forEach(function(details) {
  details.addEventListener('toggle', function() {
    if (this.open) {
      detailsList.forEach(function(other) {
        if (other !== this && other.open) {
          other.open = false;
        }
      }.bind(this));
    }
  });
});

// Toggle aria-expanded
summary.addEventListener('click', function(e) {
  e.preventDefault();
  var isOpen = details.hasAttribute('open');
  details.open = !isOpen;
  summary.setAttribute('aria-expanded', !isOpen);
});

// Keyboard: Arrow keys navegan entre summaries
faqList.addEventListener('keydown', function(e) {
  var summaries = [...faqList.querySelectorAll('.faq-item__q')];
  var idx = summaries.indexOf(document.activeElement);
  if (e.key === 'ArrowDown' && idx < summaries.length - 1) {
    summaries[idx + 1].focus();
  }
  if (e.key === 'ArrowUp' && idx > 0) {
    summaries[idx - 1].focus();
  }
});
```

### 2.3 Formulario — Estados visuales

**Error state (input):**
```css
.ds-form__input[aria-invalid="true"] {
  border-color: var(--color-error); /* #e74c3c */
}
.ds-form__input[aria-invalid="true"]::after {
  /* Icono X inline */
}
```

**Valid state (post-blur):**
```css
.ds-form__input.is-valid {
  border-color: var(--color-success); /* #27ae60 */
}
```

**Loading button:**
```css
.ds-btn--loading {
  position: relative;
  cursor: not-allowed;
}
.ds-btn--loading::after {
  content: '';
  /* Spinner SVG inline */
}
```

### 2.4 Validación JS — Reglas

| Campo | Regla | Mensaje error (key i18n) |
|-------|-------|--------------------------|
| Nombre | `required` | `contacto.form.errors.required` |
| Teléfono | `required` + `/^[+\d\s]{9,}$/` | `contacto.form.errors.telefono` |
| Email | `required` + `/^[^@]+@[^@]+\.[^@]+$/` | `contacto.form.errors.email` |
| Privacidad | `required` (checkbox) | `contacto.form.errors.privacidad` |

### 2.5 Formulario — Layout responsive

**Estado actual** (ya existe en `index.html`):
- 2 columnas desktop: `<div class="form-row">` con 2 × `<div class="form-field">`
- 1 columna mobile: stack vertical (CSS ya lo hace con `flex-direction: column`)

**No se modifica el layout** — ya está correcto.

### 2.6 CSS — Tokens a usar

**FAQ:**
- `--bg-base-secondary`: `#f0f2f5` (fondo alternate)
- `--bg-surface`: `#ffffff` (fondo cards/accordion)
- `--text-primary`: `#1a252f` (pregunta)
- `--text-secondary`: `#5d6d7e` (respuesta)
- `--border-neutral-l1`: `#e0e4e8` (borde items)
- `--space-4`: `16px` (padding items)
- `--space-5`: `20px` (gap)
- `--duration-base`: `200ms` (hover)
- `--duration-slow`: `300ms` (expand)
- `--ease-default`: `cubic-bezier(0.4, 0, 0.2, 1)`

**Form:**
- `--color-error`: `#e74c3c` (borde error)
- `--color-success`: `#27ae60` (borde válido)
- `--input-bg`: `#ffffff`
- `--input-border`: `#bdc3c7`
- `--input-border-focus`: `#d35400` (accent)

### 2.7 i18n — Claves nuevas

Se añaden las siguientes claves a `mensajes-es.json`, `mensajes-ca.json`, `mensajes-en.json`:

```json
{
  "contacto": {
    "form": {
      "errors": {
        "required": "Este campo es obligatorio",
        "email": "Introduce un email válido",
        "telefono": "Introduce un teléfono válido (mínimo 9 dígitos)",
        "privacidad": "Debes aceptar la política de privacidad"
      },
      "submitSending": "Enviando...",
      "success": "¡Solicitud enviada! Te contactaremos en menos de 24h."
    }
  }
}
```

---

## 3. TEST DESIGN

### 3.1 Happy path

| Test ID | Test | Pasos | Resultado esperado |
|---------|------|-------|-------------------|
| T-01 | Click FAQ item 1 | Click en primer summary | Se abre, chevron rota 180° |
| T-02 | Click FAQ item 2 (con item 1 abierto) | Click en segundo summary | Item 1 se cierra, item 2 se abre |
| T-03 | Submit form vacío | Click submit sin fill | Errores visibles en nombre, telefono, email, privacidad |
| T-04 | Email inválido | Fill email "test" + blur | Error "Introduce un email válido" |
| T-05 | Teléfono corto | Fill tel "123" + blur | Error "Introduce un teléfono válido" |
| T-06 | Form válido + submit | Fill todos + submit | Loading 1.2s → Success visible |
| T-07 | Teclado FAQ | Tab → summary → Enter | Toggle funciona |
| T-08 | Arrow keys FAQ | Focus summary + ArrowDown | Navega al siguiente |
| T-09 | prefers-reduced-motion | DevTools → emulate | Animaciones OFF |

### 3.2 Edge cases

| Test ID | Test | Pasos | Resultado esperado |
|---------|------|-------|-------------------|
| T-10 | Double-submit | Click submit × 2 rápido | Solo un envío (botón disabled) |
| T-11 | Form con espacios | Fill nombre "   " + blur | Error "Este campo es obligatorio" |
| T-12 | Teléfono internacional | Fill tel "+34 600 123 456" + blur | Sin error (válido) |

---

## 4. OUT OF SCOPE

- Envío real del formulario (backend no disponible — se simula)
- Guardar datos en localStorage
- CAPTCHA o anti-spam
- Modificaciones en Header, Hero, Servicios, Portfolio, Testimonios, Stats, Proceso, Footer
- Cambios en tokens CSS o design system
- Nuevas dependencias npm

---

## 5. ARCHIVOS A TOCAR

| Archivo | Cambio |
|---------|--------|
| `landing/index.html` | Atributos ARIA en FAQ, chevron SVG en cada summary, `hidden` en panels |
| `landing/css/styles.css` | Estilos error/success/loading inputs, animación accordion, prefers-reduced-motion |
| `landing/js/main.js` | FAQ accordion JS (one-open, aria-expanded, keyboard nav) |
| `landing/js/form-handler.js` | Estados visuales (error/success), spinner, success fade-in, i18n errores |
| `landing/i18n/mensajes-es.json` | Keys nuevas de errores + submitSending + success |
| `landing/i18n/mensajes-ca.json` | Keys nuevas en catalán |
| `landing/i18n/mensajes-en.json` | Keys nuevas en inglés |

---

## 6. APROBACIÓN

| Rol | Nombre | Fecha | Firma |
|-----|--------|-------|-------|
| Autor | IA | 2026-07-04 | — |
| Revisor | Manuel | PENDIENTE | |
| Approver | Manuel | PENDIENTE | |

---

*SPEC-F5-SPRINT-04 v1.0 — 2026-07-04*