# implementation-plan-F5-SPRINT-TEST-002 — Igualar alturas de tarjetas

**SPEC:** [SPEC-F5-SPRINT-TEST-002.md](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/05_Proyecto/Implementacion_F5_Sprint_Test_002/SPEC-F5-SPRINT-TEST-002.md) — APROBADO 2026-07-05
**Fase SDD:** Phase 3 — PLAN
**Tipo:** Bug fix CSS (mínimo CSS surgery)
**Riesgo:** 🟢 BAJO (1 archivo, sin nuevas dependencias, sin tocar HTML)

---

## 1. Reglas duras (R1..R4)

- **R1** — `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css` → 0 resultados tras el cambio.
- **R2** — Cero tokens nuevos en `tokens.css`.
- **R3** — Sin tocar `index.html`, `landing/i18n/*`, `DOCS/F3/*`, `DOCS/F4/*`.
- **R4** — Sin `git commit` automático (R13 AGENTS). El agente entrega el comando exacto listo para copy/paste.

---

## 2. Skills invocadas en cada fase

| Fase | Skill |
|------|-------|
| RED | `verification-before-completion` (capturas baseline) |
| GREEN | `test-driven-development` (mínimo CSS para pasar checklist) |
| VERIFY | `verification-before-completion` + axe DevTools |

---

## 3. Phase 0 — Setup & inventario

### 3.1 Baseline visual (antes de tocar nada)

- **Acción T-00.1**: Captura de la sección `#testimonios` en `mobile 390px`, `tablet 768px`, `desktop 1440px` → `DOCS/05_Proyecto/Implementacion_F5_Sprint_Test_002/RED-screenshots/`.
- **Acción T-00.2**: Capturar el estado actual del grid en desktop con regla visual superpuesta (DevTools ruler / getBoundingClientRect vía DevTools console) para registrar alturas reales de cada card.
- **Acción T-00.3**: Confirmar `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css` baseline = 0.

### 3.2 Archivos afectados

- `landing/css/styles.css` (único)
- `DOCS/05_Proyecto/Implementacion_F5_Sprint_Test_002/RED_REPORT-F5-SPRINT-TEST-002.md` (nuevo)
- `DOCS/05_Proyecto/Implementacion_F5_Sprint_Test_002/RED-screenshots/*` (nuevos)
- `DOCS/05_Proyecto/Implementacion_F5_Sprint_Test_002/GREEN_REPORT-F5-SPRINT-TEST-002.md` (nuevo)
- `DOCS/05_Proyecto/Implementacion_F5_Sprint_Test_002/VERIFY-screenshots/*` (nuevos)
- `DOCS/05_Proyecto/Implementacion_F5_Sprint_Test_002/VERIFICATION_REPORT-F5-SPRINT-TEST-002.md` (nuevo)

---

## 4. Phase 1 — Diagnóstico de causa raíz

### 4.1 T-01.1 — Análisis del flujo actual

La estructura HTML de cada card (`landing/index.html` líneas 660-679) es:

```
<li class="testimonial-card">              ← grid item con height implícito del grid row
  <article class="testimonial-card__inner"> ← flex column, height: 100%
    <div class="testimonial-card__header">  ← avatar + rating (flex row)
    <blockquote class="testimonial-card__quote"> ← flex-grow: 1, display: flex column
      <p>...quote text...</p>                ← texto libre
      <footer class="testimonial-card__cite"> ← name + service
    </blockquote>
  </article>
</li>
```

**Causa raíz del problema visual percibido:**

1. `__inner` recibe `height: 100%` del grid item.
2. `__header` queda alineado arriba.
3. `__quote` tiene `flex-grow: 1` → empuja `__cite` al fondo.
4. PERO dentro de `__quote`, el `<p>` contiene texto libre. Cuando el quote es corto, queda hueco visual entre el final del `<p>` y el inicio de `<footer class="__cite">`.
5. La card en sí SÍ tiene altura uniforme en la fila (grid items de misma fila = misma altura). El problema es **dentro del cite**: el name+service no queda "anclado al fondo" de forma ópticamente clara, sino que `margin-top: auto` lo empuja, pero como `__quote` ocupa todo el espacio sobrante, parece que el cite queda "flotando" en mitad del card para los quotes cortos.

### 4.2 T-01.2 — Estrategia de fix

**Decisión técnica:** Usar CSS Grid de 3 filas en `__inner` con plantilla `auto 1fr auto` para garantizar que header/quote/cite se coloquen en 3 bandas iguales dentro del card. El cite SIEMPRE en la última fila (auto-anchura = su contenido), el header SIEMPRE en la primera fila, el quote ocupa todo el resto.

**Por qué NO la opción de `min-height` fijo:** introduciría un valor "mágico" y rompería el principio mobile-first (R10) al forzar alturas iguales incluso en mobile donde no se necesita.

**Por qué SÍ el grid de 3 filas:**
- Es la solución CSS estándar para "header + body + footer anclado" sin JS.
- Consume solo el `flex-grow` que ya está.
- Mobile (sin grid de columnas): `__inner` es 1fr alto natural, sin comparación, comportamiento igual al actual.

### 4.3 T-01.3 — Cambios CSS concretos planificados

Localización: [styles.css líneas 1408-1466](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/landing/css/styles.css#L1408-L1466) (bloque `.testimonial-card`).

```css
/* === ANTES === */
.testimonial-card { height: 100%; }
.testimonial-card__inner {
  background: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-input);
  padding: var(--space-6);
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  transition: box-shadow var(--duration-base) var(--ease-default);
}
.testimonial-card__quote { margin: 0; flex-grow: 1; display: flex; flex-direction: column; gap: var(--space-4); }

/* === DESPUÉS === */
.testimonial-card { height: 100%; }
.testimonial-card__inner {
  background: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-input);
  padding: var(--space-6);
  height: 100%;
  display: grid;                         /* cambio: grid en lugar de flex */
  grid-template-rows: auto 1fr auto;     /* nuevo: header | quote | cite */
  gap: var(--space-4);                   /* mantenido */
  transition: box-shadow var(--duration-base) var(--ease-default);
}
.testimonial-card__quote {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  /* Se elimina flex-grow: 1 — ya no hace falta, el grid lo cubre */
}
```

**Reglas que NO se tocan** (invariantes):
- `.testimonial-card__inner:hover { box-shadow: var(--shadow-card); }`
- `.testimonial-card__avatar` y `.testimonial-card__rating`
- `.testimonial-card__cite` y todos sus descendientes
- El bloque `@media (prefers-reduced-motion: reduce)` que apaga la transición
- Las reglas del grid `.testimonios-grid` (incluidos los `margin-left/right` de items 4 y 5)

---

## 5. Phase 2 — Implementación

### 5.1 T-02.1 — Aplicar cambio CSS

**Único cambio atómico:** reemplazar `display: flex; flex-direction: column;` por `display: grid; grid-template-rows: auto 1fr auto;` en `.testimonial-card__inner` y quitar `flex-grow: 1` de `.testimonial-card__quote`.

**Archivo:** `landing/css/styles.css` líneas ~1409-1419.

**Salida verificable:** grep manual confirma el cambio.

### 5.2 T-02.2 — Refresh + captura

- Hard reload de `http://localhost:8080/` en navegador.
- Capturar `mobile 390`, `tablet 768`, `desktop 1440` → `VERIFY-screenshots/`.

### 5.3 T-02.3 — Verificación grep

```bash
grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css
# Esperado: 0 resultados (sin hex hardcoded nuevos)
```

---

## 6. Phase final — Regenerar y verificar

### 6.1 Capturas after

- `VERIFY-screenshots/mobile-390-VERIFY.png`
- `VERIFY-screenshots/tablet-768-VERIFY.png`
- `VERIFY-screenshots/desktop-1440-VERIFY.png`
- (Opcional) `desktop-1440-VERIFY.png` con DevTools ruler sobre los 3 items de fila 1 midiendo que `getBoundingClientRect().height` devuelve el mismo valor para los 3.

### 6.2 Diff visual esperado

- Cards de fila 1 (items 1, 2, 3): MISMA altura real (box-shadow recta horizontal entre cards).
- Cards de fila 2 (items 4, 5): MISMA altura real.
- Bloque `__cite` siempre en el fondo del card (no flota en medio).
- Header siempre arriba.
- Sin regresión en hover, focus, i18n.

---

## 7. Rollback plan

Comando exacto (entregado en GREEN_REPORT, no ejecutado por la IA):

```bash
git checkout -- landing/css/styles.css
```

Reversión atómica a commit pre-cambio. Si no hay commit previo al cambio, manualmente revertir las 2 líneas modificadas.

---

## 8. Complexity estimate

| Métrica | Valor |
|---------|-------|
| Archivos tocados | 1 |
| Líneas modificadas | ~3 (CSS only) |
| LOC añadido | 0 (modifica líneas existentes) |
| Riesgo | 🟢 BAJO (sin tocar HTML, sin tocar tokens, sin tocar i18n) |
| Tiempo de revisión | 5 min |
| Tests automatizados | N/A (no hay test runner en F5) |
| Tests manuales | 3 capturas × 1 vista (sección `#testimonios`) |

---

## 9. Testing strategy

| Tipo | Cómo | Gate |
|------|------|------|
| Manual visual | Capturas before/after en 3 viewports | ✅ |
| Manual interacción | Hover en cada card | ✅ sin regresión |
| Anti-hex | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css` | ✅ 0 |
| Reduced-motion | DevTools → Emulate CSS media feature `prefers-reduced-motion: reduce` | ✅ sin transición |
| i18n | Cambio manual de idioma en el toggle ES→CA→EN | ✅ comportamiento idéntico |
| Axe DevTools | Scan de la sección actualizada (no bloqueante para este micro-fix) | recomendado |

---

## 10. Artifacts traceability

```
SPEC-F5-SPRINT-TEST-002 → este plan → RED_REPORT-F5-SPRINT-TEST-002 → GREEN_REPORT-F5-SPRINT-TEST-002 → VERIFICATION_REPORT-F5-SPRINT-TEST-002
```

| Artifact | Path |
|----------|------|
| SPEC | [SPEC-F5-SPRINT-TEST-002.md](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/05_Proyecto/Implementacion_F5_Sprint_Test_002/SPEC-F5-SPRINT-TEST-002.md) |
| Plan (este archivo) | implementation-plan-F5-SPRINT-TEST-002.md |
| RED | RED_REPORT-F5-SPRINT-TEST-002.md |
| GREEN | GREEN_REPORT-F5-SPRINT-TEST-002.md |
| Verify | VERIFICATION_REPORT-F5-SPRINT-TEST-002.md |

---

## 11. Approval

| Rol | Estado | Fecha |
|-----|--------|-------|
| Cliente (Manuel) | ⏳ Pendiente de aprobación del PLAN | 2026-07-05 |
| Implementador IA | 🟢 PLAN redactado, listo para ejecución | 2026-07-05 |

**Próximo paso:** tras aprobación → ejecutar Phase 4 (RED: capturas baseline) → Phase 5 (GREEN: aplicar cambio CSS) → Phase 6 (REFACTOR, si aplica) → Phase 7 (VERIFY).
