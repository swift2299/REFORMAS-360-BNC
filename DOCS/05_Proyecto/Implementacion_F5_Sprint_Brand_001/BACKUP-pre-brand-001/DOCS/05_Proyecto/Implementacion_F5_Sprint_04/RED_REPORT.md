# RED REPORT · F5 Sprint 04 — FAQ + Form

> **Estado actual (baseline) capturado antes de implementar Sprint 04. Identifica qué falla y qué pasa los tests RED.**

| Campo | Valor |
|---|---|
| **RED-ID** | RED-F5-SPRINT-04 |
| **Fecha** | 2026-07-04 |
| **Estado** | RED capturado (sin capturas de browser — análisis por inspección de código) |

---

## 1. Resumen ejecutivo

| Área | % RED | Notas |
|------|-------|-------|
| FAQ HTML estructura | 0% | HTML `<details>` existe, sin ARIA |
| FAQ ARIA | 100% | Falta todo: aria-expanded, aria-controls, role |
| FAQ JS one-open | 100% | Sin JS, se pueden abrir varios a la vez |
| FAQ animación | 100% | Sin chevron, sin transition |
| FAQ keyboard | 100% | Sin Arrow keys handler |
| Form HTML estructura | 0% | Form existe, layout 2 cols funciona |
| Form validacion JS | 30% | Existe validación base, sin estados visuales |
| Form loading state | 50% | Botón disabled funciona, sin spinner |
| Form success | 70% | Mensaje existe, sin fade-in |
| Form i18n errores | 0% | Keys no existen en JSON |

---

## 2. Inventario de invariantes verificados

### 2.1 FAQ — Estado actual `landing/index.html` líneas 768-808

```html
<details class="faq-item">
  <summary class="faq-item__q" data-i18n="faq.items.0.question">¿Cuánto cuesta...</summary>
  <div class="faq-item__a"><p data-i18n="faq.items.0.answer">...</p></div>
</details>
```

**Tests RED que fallan:**

| ID | Test | Estado actual | Esperado |
|----|------|---------------|----------|
| RED-FAQ-01 | `<details>` tiene `id` | ❌ No tiene | `id="faq-item-1"` |
| RED-FAQ-02 | `<summary>` tiene `aria-expanded` | ❌ No tiene | `aria-expanded="false"` |
| RED-FAQ-03 | `<summary>` tiene `aria-controls` | ❌ No tiene | `aria-controls="faq-item-1-panel"` |
| RED-FAQ-04 | `<summary>` tiene `tabindex="0"` | ❌ No tiene | `tabindex="0"` |
| RED-FAQ-05 | Panel tiene `role="region"` | ❌ No tiene | `role="region"` |
| RED-FAQ-06 | Panel tiene `hidden` cuando cerrado | ❌ No tiene | `hidden` |
| RED-FAQ-07 | Solo uno abierto a la vez | ❌ Falla | Otros se cierran |
| RED-FAQ-08 | Chevron rota al abrir | ❌ No existe chevron | `transform: rotate(180deg)` |
| RED-FAQ-09 | Arrow keys navegan | ❌ Sin handler | ArrowDown → siguiente |

### 2.2 Form — Estado actual `landing/js/form-handler.js`

```javascript
// Ya existe validación base (required + email + tel)
// Falta: estados visuales, spinner, success fade-in
```

**Tests RED que fallan:**

| ID | Test | Estado actual | Esperado |
|----|------|---------------|----------|
| RED-FORM-01 | Input con `aria-invalid="true"` en error | ⚠️ Existe pero visual 0 | Borde rojo |
| RED-FORM-02 | Input con clase `.is-valid` post-blur | ❌ No existe | Borde verde |
| RED-FORM-03 | Botón muestra "Enviando..." | ❌ Solo cambia disabled | Texto cambia |
| RED-FORM-04 | Botón tiene spinner SVG | ❌ No existe | `::after` con spinner |
| RED-FORM-05 | Success message con fade-in | ⚠️ Existe pero sin animación | `fade-in 300ms` |
| RED-FORM-06 | Validación checkbox privacidad | ❌ No se valida | Error si no acepta |
| RED-FORM-07 | i18n keys de errores | ❌ No existen en JSON | `contacto.form.errors.*` |

---

## 3. Razones de falla esperadas

| Categoría | Por qué falla |
|-----------|---------------|
| FAQ ARIA | HTML `<details>` nativo no tiene ARIA expanded por defecto — necesita JS para sincronizar |
| FAQ one-open | HTML5 nativo permite múltiples `<details open>` — requiere JS custom |
| FAQ animación | Sin transition CSS en `.faq-item__a` |
| FAQ chevron | No existe elemento chevron en `<summary>` |
| FAQ teclado | Sin keydown handler en `.faq-list` |
| Form estados visuales | form-handler.js no añade clases CSS |
| Form spinner | CSS `.ds-btn--loading` existe pero JS no lo aplica + falta spinner |
| Form i18n | Keys no añadidas a JSON |

---

## 4. Configuración de testing

### 4.1 Manual QA

| Entorno | Herramienta |
|---------|-------------|
| Browser | Chrome DevTools |
| Responsive | DevTools → Toggle device toolbar (390 / 768 / 1440) |
| Accesibilidad | axe DevTools extension |
| Lighthouse | DevTools → Lighthouse tab |
| Reduced motion | DevTools → Rendering → Emulate CSS media feature |

### 4.2 Verificación grep

```bash
# Cero hex hardcoded
grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html | grep -v 'theme/tokens.css'

# Cero emojis
grep -P '[\x{1F300}-\x{1F9FF}]' landing/index.html landing/css/styles.css landing/js/*.js

# FAQ items
grep -c 'aria-expanded' landing/index.html
# Expected tras GREEN: 8
```

---

## 5. Trazabilidad

| SPEC test | RED test | GREEN task |
|-----------|----------|------------|
| T-01 | RED-FAQ-07 | T-04.3 |
| T-02 | RED-FAQ-07 | T-04.3 |
| T-03 | RED-FORM-01, 06 | T-04.5 |
| T-04 | RED-FORM-01 | T-04.5 |
| T-05 | RED-FORM-01 | T-04.5 |
| T-06 | RED-FORM-03, 04, 05 | T-04.4, 04.5 |
| T-07 | RED-FAQ-09 | T-04.3 |
| T-08 | RED-FAQ-09 | T-04.3 |
| T-09 | — | prefers-reduced-motion CSS |
| T-10 | RED-FORM-03 | T-04.5 |
| T-11 | RED-FORM-01 | T-04.5 |
| T-12 | — | regex TEL_RE |

---

## 6. Próximos pasos (PHASE 5 GREEN)

Ejecutar las tareas atómicas definidas en `implementation-plan-F5-SPRINT-04.md` §4:

1. **T-04.1** — FAQ ARIA + chevron SVG en HTML
2. **T-04.2** — FAQ CSS (animación + hover/focus)
3. **T-04.3** — FAQ JS (one-open + keyboard nav)
4. **T-04.4** — Form CSS (estados error/success/loading)
5. **T-04.5** — Form JS refinado (estados visuales + spinner)
6. **T-04.6** — i18n keys (es/ca/en)

Después: capturas VERIFY + Lighthouse + VERIFICATION_REPORT.md.

---

*RED-F5-SPRINT-04 — 2026-07-04*