# SPEC · F5 SPRINT QA-002 — Ocultar floating buttons al abrir drawer mobile

> **Objetivo:** evitar solapamiento visual y ruido en mobile cuando el menú drawer está abierto, ocultando temporalmente los botones flotantes (WhatsApp + back-to-top).

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-QA-002 |
| **Versión** | 1.1 (DRAFT — pendiente aprobación) |
| **Fecha** | 2026-07-05 |
| **Autor** | IA |
| **Framework** | SDD v1.2 |
| **Fase** | F6 QA |
| **Sprint previo** | QA-001 |

---

## 1. DISCOVER

### 1.1 Problem statement

En mobile, al abrir el drawer (`.nav-drawer`), los elementos flotantes permanecen visibles y pueden:

- Solaparse visualmente con el backdrop/drawer (según `z-index`)
- Competir por atención durante navegación
- Ser clicable accidentalmente mientras el usuario intenta cerrar/navegar

### 1.2 Goals

| # | Goal | Métrica verificable |
|---|---|---|
| G1 | WhatsApp float oculto con drawer abierto (mobile) | En 390px: abrir drawer → `.whatsapp-float` no visible y no clicable |
| G2 | Back-to-top oculto con drawer abierto (mobile) | En 390px: abrir drawer → `.back-to-top` no visible y no clicable |
| G3 | Ambos reaparecen al cerrar drawer | En 390px: cerrar drawer → `.whatsapp-float` y `.back-to-top` vuelven a su estado normal |
| G4 | No afecta desktop/tablet | En 768/1024/1440: comportamiento igual que ahora |
| G5 | Sin cambios JS | `landing/js/main.js` sin modificaciones |
| G6 | Accesibilidad: no focus “fantasma” | Con drawer abierto: Tab no puede enfocar `.whatsapp-float` ni `.back-to-top` |
| G7 | Sin hex hardcoded | `grep` no detecta nuevos hex en `landing/css/styles.css` |

### 1.3 Constraints (reglas duras que aplican)

- R1: cero hex hardcoded fuera de tokens
- R2: sin Tailwind
- R3: sin nuevas dependencias
- R8: respetar `prefers-reduced-motion` (no aplica si no hay animación nueva)
- R9: solo 3 breakpoints
- R13: sin `git commit` automático

---

## 2. SPEC (detalle técnico)

### 2.1 Fuente de verdad del estado “drawer abierto”

- El estado está en `#site-header[data-drawer-open="true"]` (lo controla `setDrawerState()` en `landing/js/main.js`).

### 2.2 Implementación propuesta (CSS-only, sin JS)

**Archivo:** `landing/css/styles.css`

**Regla:** cuando `#site-header` tenga `data-drawer-open="true"`, ocultar los botones flotantes con `display: none` para eliminarlos del árbol de focus.

```css
@media (max-width: 767px) {
  #site-header[data-drawer-open="true"] ~ .whatsapp-float {
    display: none;
  }
  #site-header[data-drawer-open="true"] ~ .back-to-top {
    display: none;
  }
}
```

**Justificación:**
- El selector `A ~ B` funciona porque `#site-header` aparece antes que `.whatsapp-float` en el DOM (ambos hijos directos de `body`).
- Se scopa a mobile para evitar side-effects en otros rangos.
- `display: none` garantiza que no sea focuseable ni clicable (mejor que `opacity: 0`).

---

## 3. TEST DESIGN

### 3.1 Happy path

| Test ID | Test | Pasos | Esperado |
|---|---|---|---|
| T-01 | Drawer open → WhatsApp hidden | 390px → abrir drawer | `.whatsapp-float` no visible |
| T-02 | Drawer open → Back-to-top hidden | 390px → abrir drawer | `.back-to-top` no visible |
| T-03 | Drawer open → Floats not clickable | 390px → abrir drawer → click área bottom-right | No navega a WhatsApp ni hace scroll-to-top |
| T-04 | Drawer open → Floats not focusable | 390px → abrir drawer → Tab | El foco no llega a `.whatsapp-float` ni `.back-to-top` |
| T-05 | Drawer close → Floats visible | 390px → cerrar drawer | `.whatsapp-float` visible (y con pulse), `.back-to-top` vuelve a su lógica de `data-state` |

### 3.2 Edge cases / regresión

| Test ID | Test | Pasos | Esperado |
|---|---|---|---|
| T-05 | Tablet/desktop sin cambios | 768/1024/1440 → scroll | WhatsApp se ve igual que antes |
| T-06 | Reduced motion | Emular `prefers-reduced-motion: reduce` | Pulse sigue desactivándose como antes |
| T-07 | Cero hex hardcoded | `grep` anti-hex | 0 nuevos resultados |

---

## 4. OUT OF SCOPE

- Cambiar z-index de overlay/whatsapp (solo ocultar en estado abierto)
- Cambios en HTML o JS del drawer

---

## 5. ARCHIVOS A TOCAR

| Archivo | Cambio |
|---|---|
| `landing/css/styles.css` | Añadir una regla `@media (max-width: 767px)` para ocultar `.whatsapp-float` y `.back-to-top` con drawer abierto |

---

## 6. APROBACIÓN

| Rol | Nombre | Fecha | Firma |
|-----|--------|-------|-------|
| Autor | IA | 2026-07-05 | ✅ |
| Revisor | Manuel | PENDIENTE | |
| Approver | Manuel | PENDIENTE | |

---

*SPEC-F5-SPRINT-QA-002 v1.1 — 2026-07-05*
