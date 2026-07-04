# Implementation Plan · F5 SPRINT 04 — FAQ Accordion + Formulario

> **Plan de implementación aprobado tras SPEC-F5-SPRINT-04 v1.0. Ejecuta las 4 tareas del sprint con TDD adaptado (checklist RED visual → GREEN → VERIFY).**

| Campo | Valor |
|---|---|
| **PLAN-ID** | PLAN-F5-SPRINT-04 |
| **Versión** | 1.0 |
| **Fecha** | 2026-07-04 |
| **Autor** | IA · tras SPEC-F5-SPRINT-04 v1.0 ✅ |
| **Framework** | SDD v1.2 ([sdd-framework-v1-2](file:///c:/Users/manue/.trae/Skills/sdd-framework-v1-2/SKILL.md)) |
| **SPEC origen** | [SPEC-F5-SPRINT-04.md](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/05_Proyecto/Implementacion_F5_Sprint_04/SPEC-F5-SPRINT-04.md) |
| **Sprint previo** | F5 Sprint 03 ✅ (secciones de contenido cerradas) |
| **Sprint siguiente (tras este)** | Sprint 05 — Footer + WhatsApp flotante + Back-to-top |

---

## 1. REGLAS DURAS (R1..RN)

| # | Regla | Origen |
|---|---|---|
| R1 | **Cero hex hardcoded** fuera de `theme/tokens.css` (verificable con `grep`) | AGENTS.md R1 |
| R2 | **Sin emojis** en código fuente — solo SVG `currentColor` | AGENTS.md R7 |
| R3 | **Cero cambios en otras secciones** (Header, Hero, Segmentos, Servicios, Stats, Proceso, Portfolio, Testimonios, Footer) | SPEC §4 |
| R4 | **`prefers-reduced-motion: reduce`** desactiva TODA animación | AGENTS.md R8 |
| R5 | **Datos desde `client-data.json`** — 8 preguntas FAQ vienen del JSON | AGENTS.md R4 |
| R6 | **Convención de nombres** (LL-01): `implementation-plan-F5-SPRINT-04.md` | AGENTS.md LL-01 |
| R7 | **Sin `git commit` automático** — entregar comando, Manuel ejecuta | AGENTS.md R13 |
| R8 | **Una sola carpeta por SPEC** — todos los artefactos en `Implementacion_F5_Sprint_04/` | AGENTS.md LL-02 |
| R9 | **Mobile-first CSS** — 3 breakpoints (≤767 / 768-1023 / ≥1024) | AGENTS.md R9-R10 |
| R10 | **Un solo documento por SPEC/Plan** — no dividir Part A/B salvo >2000 líneas | AGENTS.md LL-04 |

---

## 2. SKILLS INVOCADAS POR FASE

| Fase | Skill |
|------|-------|
| DISCOVER (ya hecho en SPEC) | `sdd-framework-v1-2` |
| PLAN (este doc) | `sdd-framework-v1-2` |
| RED (checklist visual) | `verification-before-completion` |
| GREEN (implementación) | `sdd-framework-v1-2` |
| VERIFY (evidence) | `verification-before-completion` |

---

## 3. PHASE 0 — Setup & Inventario

### 3.1 Baseline visual (estado actual)

| Sección | Estado visual Sprint 03 | Acción |
|---------|--------------------------|--------|
| `#faq` | 8 `<details>` nativos cerrados, sin chevron, sin ARIA | Añadir ARIA + chevron + JS |
| `#contacto` | Form HTML funcional, sin estados visuales, validación JS básica | Refinar con error/success/loading |

### 3.2 Inventario de archivos a tocar

| Archivo | Líneas aprox | Acción |
|---------|---------------|--------|
| `landing/index.html` | 900 | Añadir ARIA + chevron SVG al FAQ |
| `landing/css/styles.css` | ~3500 | Estilos FAQ + estados form (error/success/loading) |
| `landing/js/main.js` | ~600 | FAQ accordion JS (one-open + keyboard) |
| `landing/js/form-handler.js` | 170 | Refinar validación + estados visuales |
| `landing/i18n/mensajes-es.json` | ~150 | Añadir claves de errores |
| `landing/i18n/mensajes-ca.json` | ~150 | Añadir claves de errores |
| `landing/i18n/mensajes-en.json` | ~150 | Añadir claves de errores |

---

## 4. PHASE 1 — Tareas atómicas

### T-04.1 — FAQ ARIA + chevron SVG

**Archivo:** `landing/index.html` (líneas 768-808)

**Cambios:**
1. Añadir `id="faq-item-N"` a cada `<details>`
2. Añadir `id="faq-item-N-btn"`, `role="button"`, `aria-expanded="false"`, `aria-controls="faq-item-N-panel"`, `tabindex="0"` a cada `<summary>`
3. Añadir chevron SVG inline al final de cada `<summary>` (path chevron-down)
4. Añadir `id="faq-item-N-panel"`, `role="region"`, `aria-labelledby="faq-item-N-btn"`, `hidden` a cada `<div class="faq-item__a">`

**Salida verificable:**
```bash
grep -c 'aria-expanded' landing/index.html
# Expected: 8 (uno por FAQ item)
grep -c 'role="region"' landing/index.html
# Expected: 8
```

### T-04.2 — FAQ CSS (animación + hover/focus)

**Archivo:** `landing/css/styles.css` (sección FAQ existente)

**Añadir:**
- `.faq-item[open] .faq-item__chevron { transform: rotate(180deg); }`
- `.faq-item__chevron { transition: transform var(--duration-base) var(--ease-default); }`
- `.faq-item__q:hover { background-color: var(--bg-base-secondary); }`
- `.faq-item__q:focus-visible { outline: 2px solid var(--bg-accent); outline-offset: 2px; }`
- `.faq-item__a { padding: var(--space-4) var(--space-5); color: var(--text-secondary); }`
- `@media (prefers-reduced-motion: reduce) { .faq-item__chevron { transition: none; } }`

### T-04.3 — FAQ JS (one-open + keyboard nav)

**Archivo:** `landing/js/main.js`

**Añadir función `initFaqAccordion()`:**
```javascript
function initFaqAccordion() {
  var faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(function(details, index) {
    var summary = details.querySelector('.faq-item__q');
    var panel = details.querySelector('.faq-item__a');
    if (!summary || !panel) return;

    // Toggle aria-expanded + panel hidden
    summary.addEventListener('click', function(e) {
      e.preventDefault();
      var isOpen = details.hasAttribute('open');
      // Cerrar todos los demás
      if (!isOpen) {
        faqItems.forEach(function(other) {
          if (other !== details) {
            other.removeAttribute('open');
            var otherSummary = other.querySelector('.faq-item__q');
            var otherPanel = other.querySelector('.faq-item__a');
            if (otherSummary) otherSummary.setAttribute('aria-expanded', 'false');
            if (otherPanel) otherPanel.setAttribute('hidden', '');
          }
        });
      }
      details.toggleAttribute('open');
      summary.setAttribute('aria-expanded', String(!isOpen));
      panel.toggleAttribute('hidden', isOpen);
    });
  });

  // Keyboard: Arrow Up/Down navega entre summaries
  var faqList = document.querySelector('.faq-list');
  if (faqList) {
    faqList.addEventListener('keydown', function(e) {
      var summaries = Array.prototype.slice.call(faqList.querySelectorAll('.faq-item__q'));
      var idx = summaries.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' && idx < summaries.length - 1) {
        e.preventDefault();
        summaries[idx + 1].focus();
      } else if (e.key === 'ArrowUp' && idx > 0) {
        e.preventDefault();
        summaries[idx - 1].focus();
      }
    });
  }
}
```

**Llamada:** Añadir al `init()` existente.

### T-04.4 — Form CSS (estados error/success/loading)

**Archivo:** `landing/css/styles.css` (sección form existente)

**Añadir:**
```css
/* Error state */
.form-field input[aria-invalid="true"],
.form-field select[aria-invalid="true"],
.form-field textarea[aria-invalid="true"] {
  border-color: var(--color-error);
  background-color: var(--input-bg);
  padding-right: var(--space-9); /* espacio para icono */
  background-image: url("data:image/svg+xml,..."); /* X inline */
  background-repeat: no-repeat;
  background-position: right var(--space-3) center;
  background-size: 16px;
}

/* Valid state (post-blur) */
.form-field input.is-valid,
.form-field select.is-valid,
.form-field textarea.is-valid {
  border-color: var(--color-success);
  background-image: url("data:image/svg+xml,..."); /* check */
}

/* Error message visible */
.form-error {
  display: block;
  color: var(--color-error);
  font-size: var(--text-sm);
  margin-top: var(--space-1);
}

/* Loading button */
.ds-btn--loading {
  position: relative;
  cursor: not-allowed;
  color: transparent;
}
.ds-btn--loading::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 20px;
  height: 20px;
  margin-top: -10px;
  margin-left: -10px;
  border: 2px solid var(--text-on-accent);
  border-top-color: transparent;
  border-radius: 50%;
  animation: btn-spin 0.8s linear infinite;
}
@keyframes btn-spin {
  to { transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  .ds-btn--loading::after { animation: none; }
}

/* Success message */
.form-success {
  display: block;
  padding: var(--space-3) var(--space-4);
  background-color: var(--color-success);
  color: var(--text-on-accent);
  border-radius: var(--radius-input);
  margin-top: var(--space-4);
  animation: fade-in var(--duration-base) var(--ease-default);
}
@keyframes fade-in {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .form-success { animation: none; }
}
```

### T-04.5 — Form JS refinado

**Archivo:** `landing/js/form-handler.js` (refinar el existente)

**Cambios:**
1. Añadir `is-valid` class al validar correctamente (post-blur)
2. Cambiar texto del botón a "Enviando..." durante loading (vía `data-i18n` key `submitSending`)
3. Añadir `showSuccess()` con fade-in (CSS ya lo hace)
4. Validar checkbox privacidad (actualmente no se valida)

### T-04.6 — i18n keys

**Archivos:** `landing/i18n/mensajes-{es,ca,en}.json`

**Añadir a `contacto.form`:**
```json
{
  "errors": {
    "required": "Este campo es obligatorio",
    "email": "Introduce un email válido",
    "telefono": "Introduce un teléfono válido (mínimo 9 dígitos)",
    "privacidad": "Debes aceptar la política de privacidad"
  },
  "submitSending": "Enviando...",
  "success": "¡Solicitud enviada! Te contactaremos en menos de 24h."
}
```

**ES:** strings arriba.
**CA:** traducir al catalán.
**EN:** traducir al inglés.

### T-04.7 — RED baseline (captura antes de cambios)

**Acción:**
1. Servir `landing/` localmente con `python -m http.server` o similar
2. Capturar screenshots de FAQ y Form en 390 / 768 / 1440
3. Documentar en `RED_REPORT.md`

---

## 5. PHASE FINAL — Regenerar y verificar

### 5.1 Capturas after (VERIFY)

1. **Desktop 1440px:**
   - FAQ con primer item abierto (después de click)
   - Form con campo email en estado error + success message
   - Botón en estado loading
2. **Tablet 768px:** FAQ con 2 items, form 2 columnas
3. **Mobile 390px:** FAQ stack vertical, form 1 columna
4. **3 idiomas:** es / ca / en (mensajes de error traducidos)

### 5.2 Verificación grep

```bash
# Cero hex hardcoded
grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html | grep -v 'theme/tokens.css'
# Expected: 0 resultados

# Cero emojis
grep -P '[\x{1F300}-\x{1F9FF}]' landing/index.html landing/css/styles.css landing/js/*.js
# Expected: 0 resultados
```

### 5.3 Lighthouse

- Performance ≥ 90
- Accessibility ≥ 90
- Best Practices ≥ 90
- SEO ≥ 90

---

## 6. ROLLBACK PLAN

```bash
# Si algo rompe, volver al estado Sprint 03:
cd "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BCN"
git status  # ver archivos modificados
git checkout HEAD -- landing/index.html landing/css/styles.css landing/js/main.js landing/js/form-handler.js landing/i18n/mensajes-*.json
```

Si hay cambios sin commitear: `git stash` manual (no automático).

---

## 7. COMPLEXITY ESTIMATE

| Métrica | Valor |
|---------|-------|
| Archivos tocados | 7 |
| LOC añadidas | ~250 |
| Riesgo | Bajo (FAQ+Form son secciones aisladas) |
| Tiempo estimado de revisión manual | 30 min (Lighthouse + capturas) |

---

## 8. TESTING STRATEGY

### 8.1 Manual checklist (FASE VERIFY)

| Test | Cómo verificar |
|------|----------------|
| FAQ click → abre | DevTools console: ningún error; chevron rota |
| FAQ click en otro → cierra el primero | Visual + JS console.log |
| FAQ teclado | Tab → Enter → toggle |
| FAQ arrow keys | Focus summary + ArrowDown → focus siguiente |
| FAQ prefers-reduced-motion | DevTools Rendering → emulate reduce |
| Form email inválido | Fill "test" + blur → error visible |
| Form tel corto | Fill "123" + blur → error visible |
| Form submit válido | Fill todos + submit → loading 1.2s → success |
| Form i18n | Cambiar locale → errores traducidos |
| axe DevTools | 0 issues serious/critical en FAQ y Form |
| Lighthouse | ≥ 90 en 4 categorías |

### 8.2 Verificación grep

```bash
grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html
grep -P '[\x{1F300}-\x{1F9FF}]' landing/index.html
```

---

## 9. ARTIFACTS TRACEABILITY

| Tipo | ID | Archivo |
|------|----|---------|
| SPEC | SPEC-F5-SPRINT-04 | `SPEC-F5-SPRINT-04.md` |
| PLAN | PLAN-F5-SPRINT-04 | `implementation-plan-F5-SPRINT-04.md` |
| TEST | T-01..T-12 | (checklist en §8.1) |
| COMMIT | feat(faq+form) | (mensaje pendiente) |

---

## 10. APPROVAL

| Rol | Nombre | Fecha | Firma |
|-----|--------|-------|-------|
| Autor | IA | 2026-07-04 | — |
| Revisor | Manuel | PENDIENTE | |
| Approver | Manuel | PENDIENTE | |

---

*PLAN-F5-SPRINT-04 v1.0 — 2026-07-04*