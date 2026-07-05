# IMPLEMENTATION PLAN · F5 SPRINT QA-002 — Ocultar floating buttons al abrir drawer mobile

| Campo | Valor |
|---|---|
| **PLAN-ID** | PLAN-F5-SPRINT-QA-002 |
| **Fecha** | 2026-07-05 |
| **Deriva de** | `SPEC-F5-SPRINT-QA-002` |
| **Estado** | DRAFT — pendiente aprobación |

---

## 1. Reglas duras (R1..R7)

- **R1 — No code sin plan aprobado:** no tocar `landing/css/styles.css` hasta aprobación explícita de este plan.
- **R2 — Cero hex hardcoded:** cualquier cambio usa tokens/variables existentes.
- **R3 — Solo 3 breakpoints:** si hay media query, debe ser ≤767 (mobile) y no inventar nuevos.
- **R4 — No tocar JS:** `landing/js/main.js` no se modifica en este sprint.
- **R5 — Accesibilidad:** el botón debe quedar fuera del focus cuando el drawer está abierto.
- **R6 — No introducir regresiones:** WhatsApp debe seguir visible/clicable cuando el drawer está cerrado.
- **R7 — No git commit automático:** se entrega el comando listo para Manuel.

---

## 2. Skills invocadas por fase

- DISCOVER/SPEC/PLAN: `sdd-framework-v1-2`
- VERIFY: validación manual en navegador + grep anti-hex

---

## 3. Phase 0 — Setup & baseline

- **T-00.1** Confirmar estructura DOM: `#site-header` aparece antes que `.whatsapp-float` en `landing/index.html`.
  - Salida verificable: selector CSS general sibling `#site-header[...] ~ .whatsapp-float` es aplicable.
- **T-00.2** Baseline visual (manual): en 390px abrir drawer y observar que WhatsApp se ve (estado actual).
  - Salida verificable: “antes” reproducible.

---

## 4. Phase 1 — GREEN (cambio mínimo)

- **T-01.1** Añadir en `landing/css/styles.css` una regla scoped a mobile:
  - `@media (max-width: 767px) { #site-header[data-drawer-open="true"] ~ .whatsapp-float { display: none; } }`
  - `@media (max-width: 767px) { #site-header[data-drawer-open="true"] ~ .back-to-top { display: none; } }`
  - Ubicación recomendada: cerca del bloque de `.whatsapp-float` para que sea fácil de localizar.
  - Salida verificable: con drawer abierto, ninguno de los dos botones aparece.

---

## 5. Phase 2 — REFACTOR (si aplica)

- No aplica (cambio atómico de 1 regla).

---

## 6. Phase 3 — VERIFY (gate)

- **T-03.1** Manual QA:
  - 390px: abrir drawer → WhatsApp y Back-to-top no visibles + no clicables.
  - 390px: cerrar drawer → WhatsApp visible + sigue pulsando (si no reduced-motion). Back-to-top vuelve a su lógica de `data-state`.
  - Tab navigation: con drawer abierto, el foco no llega a ninguno de los dos botones.
- **T-03.2** Anti-hex:
  - Ejecutar grep: `#[0-9a-fA-F]{3,6}` en `landing/css/styles.css`.
  - Esperado: 0 nuevos resultados (o solo comentarios existentes).

---

## 7. Rollback plan

- Revertir el bloque `@media (max-width: 767px)` añadido para ocultar `.whatsapp-float` y `.back-to-top`.

---

## 8. Testing strategy

- Manual visual (DevTools responsive): 390 / 768 / 1024.
- Manual interacción: abrir/cerrar drawer, tab.
- Grep anti-hex.

---

## 9. Traceability (SPEC → PLAN → TEST → CODE)

- SPEC: `SPEC-F5-SPRINT-QA-002`
- PLAN: `PLAN-F5-SPRINT-QA-002`
- TEST: `T-03.1` / `T-03.2`
- CODE: `landing/css/styles.css`

---

## 10. Aprobación

| Rol | Nombre | Fecha | Firma |
|-----|--------|-------|-------|
| Autor | IA | 2026-07-05 | ✅ |
| Revisor | Manuel | PENDIENTE | |
| Approver | Manuel | PENDIENTE | |

---

*implementation-plan-F5-SPRINT-QA-002 v1.0 — 2026-07-05*
