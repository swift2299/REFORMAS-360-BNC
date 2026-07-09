# SPEC · F5 SPRINT 08 — Revisión final + Fixes

> **Sprint final de F5 Execute. Cierra los bugs del Checkpoint Sprint 07, ejecuta Lighthouse + axe DevTools, y captura screenshots finales para el gate F5.**

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-08 |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-05 |
| **Autor** | IA · tras Sprint 07 (Checkpoint) ✅ |
| **Framework** | SDD v1.2 |
| **Sprint previo** | Sprint 07 — Checkpoint (2 bugs identificados) |
| **Sprint siguiente** | F5 → F6 QA gate |

---

## 1. DISCOVER

### 1.1 Problem statement

Sprint 07 (Checkpoint) identificó **2 bugs cosméticos** y la decisión de scope se actualizó tras feedback del usuario:

**Bugs del Checkpoint:**

- **BUG-07-01 — CTA mobile** (decisión cambiada tras feedback): el botón "Presupuesto gratis" del header en mobile ocupa 46% del ancho. **Fix acordado:** reducir padding + font-size en mobile (NO desaparecer como proponía el reporte original).
- **BUG-07-02 — Header comprimido en tablet 768**: nombre del logo partido en 2 líneas. Se resuelve como efecto secundario del fix #1.

**Bug adicional reportado por el usuario:**

- **BUG-08-01 — Selector de idioma del drawer mobile no funciona**: el toggle dentro del drawer no muestra las opciones (es/ca/en), solo genera scroll interno. No tiene flecha indicadora de colapsable.

**Pendiente formal de Sprint 08 (task-board-f5.md §Sprint 8):**

- 8.1 Verificar cero hex hardcoded fuera de `theme/tokens.css`
- 8.2 Contraste WCAG AA con axe DevTools
- 8.3 Breakpoints con DevTools responsive mode (mobile 390, tablet 768, desktop 1024, XL 1440)
- 8.4 Validar ARIA en FAQ accordion, navegación, form
- 8.5 Verificar focus visible en todos los interactivos
- 8.6 Test `prefers-reduced-motion`
- 8.7 Lighthouse Performance/A11y/Best Practices/SEO ≥90

### 1.2 Goals

| # | Goal | Métrica |
|---|---|---|
| G1 | Fix BUG-07-01 CTA mobile | Padding + font-size reducidos en ≤767px. Texto completo visible |
| G2 | Fix BUG-07-02 header comprimido | Subsidiario de G1 |
| G3 | Fix BUG-08-01 selector idioma drawer | Click en toggle muestra opciones es/ca/en |
| G4 | Flecha chevron en toggle | Indicador visual de colapsable |
| G5 | Lighthouse Performance ≥90 | DevTools Lighthouse |
| G6 | Lighthouse Accessibility ≥90 | DevTools Lighthouse |
| G7 | Lighthouse Best Practices ≥90 | DevTools Lighthouse |
| G8 | Lighthouse SEO ≥90 | DevTools Lighthouse |
| G9 | axe DevTools 0 serious/critical | Extension Chrome |
| G10 | Sin regresiones | FAQ, Form, Footer, i18n, WhatsApp, BTT intactos |
| G11 | Capturas finales | 3 breakpoints × 6 secciones |
| G12 | Cero hex hardcoded | `grep` devuelve solo comentarios heredados |

### 1.3 Constraints

1. **Stack**: HTML5 + CSS + JS vanilla. Sin nuevas dependencias. (R2, R3 AGENTS)
2. **Tokens son la source of truth**: cero hex hardcoded. R1
3. **Datos del cliente desde `client-data.json`**: sin inventar. R4
4. **Sin emojis**: solo SVG. R7
5. **Sin `git commit` automático**: el agente entrega el comando, Manuel ejecuta. R13
6. **Convención de nombres (LL-01)**: `SPEC-F5-SPRINT-08.md`

### 1.4 Dependencies

| # | Dependencia | Estado |
|---|---|---|
| D1 | `landing/css/styles.css` | ✅ Existe (línea 204: `.site-header__cta { margin-left: auto }`) |
| D2 | `landing/js/main.js` (initLangSelector) | ✅ Existe |
| D3 | `landing/index.html` (drawer-lang) | ✅ Existe (líneas 279-308) |
| D4 | Chrome DevTools MCP | ✅ Activo |
| D5 | Lighthouse (Chrome DevTools) | ✅ Disponible |

---

## 2. SPEC (detalle técnico)

### 2.1 Fix BUG-07-01 — CTA mobile compacto

**Archivo:** `landing/css/styles.css`

**Después de la línea 204 (`margin-left: auto`), añadir:**

```css
/* Sprint 08: CTA compacto en mobile (no desaparece) */
@media (max-width: 767px) {
  .site-header__cta {
    padding: var(--space-2) var(--space-3);
    font-size: var(--text-sm);
    white-space: nowrap;
  }
}
```

**Resultado esperado:**
- Desktop: botón igual que ahora
- Tablet 768-1023: igual que ahora (problema secundario se mantiene aceptable)
- Mobile ≤767: botón más compacto (~50% del ancho actual)

### 2.2 Fix BUG-08-01 — Selector idioma en drawer

**Diagnóstico (T-08.2.1):**

Inspeccionar:
1. HTML del `<div class="drawer-lang">` — ¿tiene `data-component="lang-selector"`?
2. JS `initLangSelector()` — ¿busca el contenedor correcto?
3. Click en el toggle del drawer — ¿qué pasa exactamente?
4. CSS — ¿el menú está oculto por `display:none`, `visibility:hidden` o `z-index`?

**Fix probable (T-08.2.2):**

Basado en el diagnóstico, una de estas 3 soluciones:

**Opción A — JS no engancha el contenedor del drawer:**
```javascript
// main.js → initLangSelector() ya itera con document.querySelectorAll
// Verificar que el contenedor del drawer tiene data-component
```

**Opción B — El toggle funciona pero el menú está oculto por CSS:**
```css
.drawer-lang .lang-menu {
  position: relative;  /* en lugar de absolute */
  box-shadow: none;
}
```

**Opción C — Ambos. Fix completo:**
```javascript
// Asegurar init en ambos contenedores + closeOnResize para drawer
// CSS: estilo del menú adaptado al drawer
```

### 2.3 Flecha chevron en toggle

**Archivo:** `landing/css/styles.css`

**Verificar si `.lang-toggle__caret` ya existe y está visible.** Si no, añadir:

```css
.lang-toggle__caret {
  transition: transform var(--duration-base) var(--ease-default);
}
.lang-toggle[aria-expanded="true"] .lang-toggle__caret {
  transform: rotate(180deg);
}
```

### 2.4 Lighthouse audit (T-08.3)

Ejecutar en Chrome DevTools:
- Modo: Navigation (no SPA)
- Dispositivo: Mobile
- Categorías: Performance, Accessibility, Best Practices, SEO

**Guardar reporte en `landing/lighthouse-report.html` y `.json`**

### 2.5 axe DevTools (T-08.4)

Ejecutar en la landing renderizada:
- Scan ALL
- Resolver todos los issues "serious" o "critical"
- Documentar fixes en este SPEC

### 2.6 Capturas finales (T-08.5)

**3 breakpoints × 6 secciones = 18 capturas:**

| Sección | Desktop 1440 | Tablet 768 | Mobile 390 |
|---------|--------------|------------|------------|
| Hero | ✓ | ✓ | ✓ |
| Segmentos | ✓ | ✓ | ✓ |
| Servicios | ✓ | ✓ | ✓ |
| Portfolio | ✓ | ✓ | ✓ |
| FAQ+Form | ✓ | ✓ | ✓ |
| Footer | ✓ | ✓ | ✓ |

**Plus 1 captura por idioma del hero (es/ca/en) = 3 capturas extra.**

**Total: 21 capturas en `VERIFY-screenshots/`**

---

## 3. TEST DESIGN

### 3.1 Happy path

| Test ID | Test | Pasos | Esperado |
|---------|------|-------|----------|
| T-01 | CTA mobile compacto | DevTools 390px → medir botón | <50% ancho |
| T-02 | CTA desktop intacto | DevTools 1440px → medir botón | Igual que antes |
| T-03 | Lang selector header funciona | Click ES → opciones visibles | ✅ |
| T-04 | Lang selector drawer funciona | Abrir drawer → click ES → opciones visibles | ✅ |
| T-05 | Chevron rotando | Click toggle → flecha rota 180° | ✅ |
| T-06 | Lighthouse Performance | DevTools → Lighthouse | ≥90 |
| T-07 | Lighthouse Accessibility | DevTools → Lighthouse | ≥90 |
| T-08 | Lighthouse Best Practices | DevTools → Lighthouse | ≥90 |
| T-09 | Lighthouse SEO | DevTools → Lighthouse | ≥90 |
| T-10 | axe DevTools | Scan ALL | 0 serious/critical |
| T-11 | 21 capturas | Ejecutar script | 21 archivos |

### 3.2 Edge cases

| Test ID | Test | Pasos | Esperado |
|---------|------|-------|----------|
| T-12 | CTA tablet (768-1023) | Medir | Igual que desktop (sin cambio) |
| T-13 | Click fuera del menú idioma | Click backdrop | Menú cierra |
| T-14 | Cambio locale en drawer | Cambiar a ca | Textos en catalán + drawer se cierra |
| T-15 | Reduced motion | Emular reduce | Sin animaciones |

---

## 4. OUT OF SCOPE

- Generar PNGs de favicon (F7)
- OG image PNG final con fotos reales (F7)
- Deploy / hosting / dominio (F7)
- Analytics (F7)
- Cookie banner (F7)
- Schema `Service` / `Review` (sin datos reales del cliente)
- Cambios en contenido (solo fix CSS + JS del drawer-lang)

---

## 5. ARCHIVOS A TOCAR

| Archivo | Cambio |
|---------|--------|
| `landing/css/styles.css` | Fix BUG-07-01 (CTA mobile) + fix BUG-08-01 (drawer-lang) + chevron rotate |
| `landing/js/main.js` | Fix initLangSelector si es necesario |
| `landing/index.html` | Fix drawer-lang HTML si falta atributo |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_08/VERIFY-screenshots/` | 21 capturas |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_08/VERIFICATION_REPORT-F5-SPRINT-08.md` | Reporte final |

---

## 6. APROBACIÓN

| Rol | Nombre | Fecha | Firma |
|-----|--------|-------|-------|
| Autor | IA | 2026-07-05 | ✅ |
| Revisor | Manuel | 2026-07-05 | ✅ |
| Approver | Manuel | 2026-07-05 | ✅ |

---

*SPEC-F5-SPRINT-08 v1.0 — 2026-07-05*