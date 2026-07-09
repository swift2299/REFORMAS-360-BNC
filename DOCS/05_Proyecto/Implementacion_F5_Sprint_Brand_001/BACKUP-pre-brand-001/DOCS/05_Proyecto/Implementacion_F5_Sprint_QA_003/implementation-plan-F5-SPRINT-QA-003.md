# IMPLEMENTATION PLAN · F5 SPRINT QA-003 — Testimonios: tarjetas uniformes + 6 items

| Campo | Valor |
|---|---|
| **PLAN-ID** | PLAN-F5-SPRINT-QA-003 |
| **Fecha** | 2026-07-05 |
| **Deriva de** | `SPEC-F5-SPRINT-QA-003` |
| **Estado** | DRAFT — pendiente aprobación |

---

## 1. Reglas duras (R1..R8)

- **R1 — No code sin plan aprobado:** no tocar `landing/index.html`, `landing/css/styles.css` ni `landing/i18n/mensajes-*.json` hasta aprobación explícita de este plan.
- **R2 — Cero hex hardcoded:** todo via tokens existentes.
- **R3 — Solo 3 breakpoints:** no introducir breakpoints nuevos (solo 768 y 1024 ya existentes).
- **R4 — No JS nuevo:** el fix es 100% HTML/CSS + i18n.
- **R5 — No inventar datos “reales”:** el 6º testimonio se marca como pendiente con comentario `<!-- PENDIENTE -->`.
- **R6 — Accesibilidad:** sin degradar focus visible ni ARIA existentes.
- **R7 — `prefers-reduced-motion`:** no añadir animaciones; mantener el bloque existente.
- **R8 — No git commit automático:** se entrega comando listo para Manuel.

---

## 2. Skills invocadas por fase

- DISCOVER/SPEC/PLAN: `sdd-framework-v1-2`
- VERIFY: validación manual en navegador + grep anti-hex

---

## 3. Phase 0 — Setup & baseline

- **T-00.1** Captura baseline (manual) en 390 / 768 / 1440:
  - Verificar que hay 5 cards.
  - Confirmar que el layout desktop tiene comportamiento 3+2 (reglas `nth-child(4/5)`).
  - Confirmar que hay cards con altura visual diferente.
- **T-00.2** Localizar el bloque actual de CSS `/* === Testimonios (#testimonios) === */` en `landing/css/styles.css`.

---

## 4. Phase 1 — GREEN (cambio mínimo)

- **T-01.1** `landing/index.html` — añadir 6ª tarjeta:
  - Duplicar una `.testimonial-card` existente.
  - Añadir comentario `<!-- PENDIENTE: testimonio real del cliente -->` encima de la nueva card.
  - Usar `data-i18n="testimonios.items.6.{quote,name,service}"`.
  - Salida verificable: el DOM tiene 6 `li.testimonial-card`.

- **T-01.2** `landing/i18n/mensajes-es.json` — añadir `testimonios.items.6`:
  - `name`, `service`, `quote` con copy de placeholder.
  - Salida verificable: no aparecen keys sin resolver al cargar ES.

- **T-01.3** `landing/i18n/mensajes-ca.json` — añadir `testimonios.items.6`.
- **T-01.4** `landing/i18n/mensajes-en.json` — añadir `testimonios.items.6`.

- **T-01.5** `landing/css/styles.css` — ajustar grid para 6 items:
  - Eliminar el bloque de “Grid 3+2: items 4 y 5 centrados” bajo `@media (min-width: 1024px)`.
  - Resultado: en desktop queda un grid 3x2 natural.

- **T-01.6** `landing/css/styles.css` — forzar altura uniforme:
  - Mantener `min-height` de `.testimonial-card__inner` y subirlo a `360px` si hace falta.
  - Añadir clamp de líneas al párrafo `.testimonial-card__quote p` (6 líneas) para evitar que la card crezca por longitud del texto.
  - Salida verificable: todas las cards quedan con el mismo alto visual.

---

## 5. Phase 2 — REFACTOR (si aplica)

- No aplica (cambio acotado).

---

## 6. Phase 3 — VERIFY (gate)

- **T-03.1** Manual QA responsive:
  - 390px: 6 tarjetas apiladas, mismo alto visual.
  - 768px: grid 2 columnas, 6 tarjetas, mismo alto visual.
  - 1440px: grid 3 columnas, 6 tarjetas en 2 filas, mismo alto visual.

- **T-03.2** Manual i18n:
  - Cambiar ES/CA/EN y confirmar que la 6ª card muestra texto correcto en los 3 idiomas.

- **T-03.3** Anti-hex:
  - Ejecutar grep: `#[0-9a-fA-F]{3,6}` en `landing/css/styles.css` y `landing/index.html`.
  - Esperado: 0 resultados (o solo comentarios existentes).

---

## 7. Rollback plan

- Revertir:
  - La 6ª `.testimonial-card` añadida en `landing/index.html`.
  - Las claves `testimonios.items.6` en los 3 JSON de i18n.
  - Los cambios en el bloque de testimonios de `landing/css/styles.css`.

---

## 8. Testing strategy

- Manual visual: DevTools responsive 390 / 768 / 1440.
- Manual interacción: cambio de idioma, scroll a testimonios.
- Grep anti-hex.

---

## 9. Traceability (SPEC → PLAN → TEST → CODE)

- SPEC: `SPEC-F5-SPRINT-QA-003`
- PLAN: `PLAN-F5-SPRINT-QA-003`
- TEST: `T-03.1` / `T-03.2` / `T-03.3`
- CODE: `landing/index.html`, `landing/css/styles.css`, `landing/i18n/mensajes-{es,ca,en}.json`

---

## 10. Aprobación

| Rol | Nombre | Fecha | Firma |
|-----|--------|-------|-------|
| Autor | IA | 2026-07-05 | ✅ |
| Revisor | Manuel | PENDIENTE | |
| Approver | Manuel | PENDIENTE | |

---

*implementation-plan-F5-SPRINT-QA-003 v1.0 — 2026-07-05*

