# Implementation Plan · F5 SPRINT 05 — Footer + Floating

> **Plan de implementación aprobado tras SPEC-F5-SPRINT-05 v1.0. Ejecuta las 3 tareas del sprint con TDD adaptado.**

| Campo | Valor |
|---|---|
| **PLAN-ID** | PLAN-F5-SPRINT-05 |
| **Versión** | 1.0 |
| **Fecha** | 2026-07-04 |
| **Autor** | IA · tras SPEC-F5-SPRINT-05 v1.0 ✅ |
| **Framework** | SDD v1.2 |
| **SPEC origen** | [SPEC-F5-SPRINT-05.md](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/05_Proyecto/Implementacion_F5_Sprint_05/SPEC-F5-SPRINT-05.md) |
| **Sprint previo** | Sprint 04 ✅ (FAQ + Form cerrados) |
| **Sprint siguiente (tras este)** | Sprint 06 — SEO + Meta + Datos estructurados |

---

## 1. REGLAS DURAS (R1..RN)

| # | Regla | Origen |
|---|---|---|
| R1 | Cero hex hardcoded fuera de `theme/tokens.css` | AGENTS.md R1 |
| R2 | Sin emojis — solo SVG `currentColor` | AGENTS.md R7 |
| R3 | Sin cambios en secciones previas (Sprint 01-04) | SPEC §4 |
| R4 | `prefers-reduced-motion: reduce` desactiva pulse + fade | AGENTS.md R8 |
| R5 | Redes sociales condicionales: si todas null → ocultar fila | AGENTS.md R4 |
| R6 | Datos desde `client-data.json` | AGENTS.md R4 |
| R7 | Logo footer = `--inverted.svg` (fondo `--bg-brand`) | [footer.json §logoUsage](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/F4/components/footer.json) |
| R8 | Convención de nombres F5 (LL-01): `implementation-plan-F5-SPRINT-05.md` | AGENTS.md LL-01 |
| R9 | Sin `git commit` automático | AGENTS.md R13 |
| R10 | 3 breakpoints exactos (≤767 / 768-1023 / ≥1024) | AGENTS.md R9 |

---

## 2. SKILLS INVOCADAS POR FASE

| Fase | Skill |
|------|-------|
| DISCOVER (en SPEC) | `sdd-framework-v1-2` |
| PLAN | `sdd-framework-v1-2` |
| RED | `verification-before-completion` |
| GREEN | `sdd-framework-v1-2` |
| VERIFY | `verification-before-completion` |

---

## 3. PHASE 0 — Setup & Inventario

### 3.1 Baseline visual (capturado con Chrome DevTools MCP 2026-07-04)

| Sección | Estado actual | Acción |
|---------|---------------|--------|
| `<footer id="site-footer">` | Solo `<p class="site-footer__copyright">` | Añadir 4 columnas + social + legal + bottom bar |
| `.whatsapp-float` | Existe con SVG + z-index | Verificar pulse + aria-label |
| `.back-to-top` | Existe con SVG + JS scroll detection | Verificar visibilidad + transition |

### 3.2 Inventario de archivos a tocar

| Archivo | Acción |
|---------|--------|
| `landing/index.html` | Reemplazar `<footer>` skeleton con footer completo |
| `landing/css/styles.css` | Añadir estilos `.site-footer__*` + pulse WhatsApp + fix back-to-top |
| `landing/i18n/mensajes-es.json` | Añadir claves `footer.cols.*` + `footer.contacto.*` + `footer.legal.*` |
| `landing/i18n/mensajes-ca.json` | Mismo en catalán |
| `landing/i18n/mensajes-en.json` | Mismo en inglés |

---

## 4. PHASE 1 — Tareas atómicas

### T-05.1 — Footer HTML

**Archivo:** `landing/index.html` (líneas ~876-880)

**Acción:** Reemplazar el footer skeleton actual con la estructura de 4 columnas.

**Bloques a crear:**
1. `<div class="site-footer__grid">` con 4 columnas:
   - **brand:** logo `--inverted.svg` + tagline + social icons (condicional)
   - **servicios:** 6 items (reforma-integral, cocinas, baños, pintura, comunidades, empresas)
   - **empresa:** 4 links (proceso, portfolio, testimonios, faq)
   - **contacto:** teléfono, email, dirección, horario con iconos SVG

2. `<div class="site-footer__bottom">`:
   - copyright (ya existe)
   - 3 legal links (aviso legal, privacidad, cookies)

**Salida verificable:**
```bash
grep -c 'site-footer__col' landing/index.html
# Expected: ≥ 4 (uno por columna)

grep -c 'site-footer__links' landing/index.html
# Expected: ≥ 2 (servicios + empresa)

grep -c 'site-footer__legal' landing/index.html
# Expected: 1 (contenedor)

grep -c '<a href="#" data-i18n="footer.legal' landing/index.html
# Expected: 3 (aviso legal, privacidad, cookies)
```

### T-05.2 — Footer CSS

**Archivo:** `landing/css/styles.css` (añadir bloque nuevo al final)

**Añadir:**
- `.site-footer` con `background: var(--bg-brand)` + padding
- `.site-footer__grid` con grid responsive (1 col → 2 cols → 4 cols)
- `.site-footer__col` con layout flex column
- `.site-footer__col-title` con tipografía heading
- `.site-footer__links` y `.site-footer__contact` con listas sin bullets
- `.site-footer__bottom` flexbox con border-top
- `.site-footer__legal` flex con gap
- Media queries para responsive

### T-05.3 — WhatsApp Pulse CSS

**Archivo:** `landing/css/styles.css`

**Verificar/agregar** `.whatsapp-float` con:
- `position: fixed; bottom: 24px; right: 24px;`
- `z-index: var(--z-whatsapp)`
- `animation: whatsapp-pulse 2s infinite`
- `@keyframes whatsapp-pulse`
- `prefers-reduced-motion` desactiva

### T-05.4 — Back-to-top CSS

**Archivo:** `landing/css/styles.css`

**Verificar/agregar** `.back-to-top` con:
- `position: fixed; bottom: 96px; right: 24px;`
- `z-index: calc(var(--z-whatsapp) - 1)`
- `opacity: 0; pointer-events: none;` por defecto
- `[data-state="visible"]` → `opacity: 1; pointer-events: auto;`
- `transition: opacity var(--duration-base)`

### T-05.5 — i18n keys (3 idiomas)

**Archivos:** `landing/i18n/mensajes-{es,ca,en}.json`

**Añadir bloque `footer.cols.*`** con todos los labels + valores en 3 idiomas.

### T-05.6 — RED baseline (captura pre-cambio)

**Acción:** Capturar screenshot del footer actual con MCP Chrome DevTools para evidencia comparativa.

---

## 5. PHASE FINAL — Regenerar y verificar

### 5.1 Capturas after (VERIFY)

1. **Desktop 1440px:**
   - Footer con 4 columnas visibles
   - WhatsApp pulse animation visible
2. **Tablet 768px:**
   - Footer con 2x2 grid
3. **Mobile 390px:**
   - Footer stack vertical
   - WhatsApp + back-to-top no se solapan

### 5.2 Verificación grep

```bash
# Cero hex hardcoded
grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html | grep -v 'theme/tokens.css'
# Expected: 0 resultados nuevos

# Cero emojis
grep -P '[\x{1F300}-\x{1F9FF}]' landing/index.html landing/css/styles.css
# Expected: 0 resultados
```

---

## 6. ROLLBACK PLAN

```bash
cd "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BCN"
git status
git checkout HEAD -- landing/index.html landing/css/styles.css landing/i18n/mensajes-*.json
```

---

## 7. COMPLEXITY ESTIMATE

| Métrica | Valor |
|---------|-------|
| Archivos tocados | 5 |
| LOC añadidas | ~200 |
| Riesgo | Bajo (footer aislado) |
| Tiempo estimado de revisión | 20 min |

---

## 8. TESTING STRATEGY

### 8.1 Manual checklist (FASE VERIFY)

| Test | Cómo verificar |
|------|----------------|
| Footer 4 cols desktop | DevTools 1440px → ver 4 columnas |
| Footer 2x2 tablet | DevTools 768px → ver 2x2 |
| Footer 1 col mobile | DevTools 390px → ver stack |
| Logo footer invertido | Inspección → `logo-symbol--inverted.svg` |
| Legal links | 3 enlaces visibles |
| WhatsApp pulse | Inspección CSS `animation: whatsapp-pulse 2s` |
| Back-to-top visibility | ScrollY > 400 → opacity 1 |
| i18n footer | Cambiar locale a ca → columnas traducidas |
| Sin regresión FAQ | Click FAQ → funciona |
| axe DevTools | 0 issues serious/critical en footer |

---

## 9. ARTIFACTS TRACEABILITY

| Tipo | ID | Archivo |
|------|----|---------|
| SPEC | SPEC-F5-SPRINT-05 | `SPEC-F5-SPRINT-05.md` |
| PLAN | PLAN-F5-SPRINT-05 | `implementation-plan-F5-SPRINT-05.md` |
| TEST | T-01..T-18 | (checklist §8) |
| COMMIT | feat(footer+floating) | (mensaje pendiente) |

---

## 10. APPROVAL

| Rol | Nombre | Fecha | Firma |
|-----|--------|-------|-------|
| Autor | IA | 2026-07-04 | — |
| Revisor | Manuel | PENDIENTE | |
| Approver | Manuel | PENDIENTE | |

---

*PLAN-F5-SPRINT-05 v1.0 — 2026-07-04*