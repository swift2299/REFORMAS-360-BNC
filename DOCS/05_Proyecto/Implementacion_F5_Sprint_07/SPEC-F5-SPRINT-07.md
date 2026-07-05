# SPEC · F5 SPRINT 07 — Checkpoint a mitad de F5

> **Sprint de revisión visual integral de la landing antes del Sprint 08 (QA final + Lighthouse). Identifica bugs visuales, problemas de UX y refinamientos cosméticos.**

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-07 |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-05 |
| **Autor** | IA · tras Sprint 06 ✅ |
| **Framework** | SDD v1.2 |
| **Sprint previo** | Sprint 06 ✅ |
| **Sprint siguiente** | Sprint 08 — QA final + Lighthouse + axe DevTools |

---

## 1. DISCOVER

### 1.1 Problem statement

Sprints 01-06 + i18n-001-002 cerraron 8 sprints del F5 Execute. Antes del Sprint 08 (QA formal con Lighthouse), falta una **revisión visual integral** de la landing renderizada para detectar:

- Bugs visuales en los 3 breakpoints (mobile / tablet / desktop)
- Problemas de UX que no se ven en código estático (interacciones rotas, scroll, drawer)
- Inconsistencias visuales entre secciones
- Datos mock que el cliente podría detectar como "fake"

### 1.2 Goals

| # | Goal | Métrica |
|---|---|---|
| G1 | Revisión visual desktop 1440px | Captura screenshot + análisis |
| G2 | Revisión visual tablet 768px | Captura screenshot + análisis |
| G3 | Revisión visual mobile 390px | Captura screenshot + análisis |
| G4 | Validar interacciones clave | Drawer open, FAQ accordion, Form submit, WhatsApp pulse, Back-to-top scroll |
| G5 | Validar 3 idiomas | Cambio locale es/ca/en + verificar html lang + textos traducidos |
| G6 | Identificar bugs visuales | Lista priorizada (críticos / medios / menores) |
| G7 | Recomendar fixes para Sprint 08 | Lista de cambios necesarios antes del QA formal |

### 1.3 Constraints

1. **No fixes en Sprint 07** — solo identificación y recomendación. Los fixes van en Sprint 08.
2. **Capturas via Chrome DevTools MCP** — sin instalar Puppeteer ni Playwright adicionales.
3. **Datos mock** — la landing usa datos placeholder del cliente. NO inventar cifras reales.

### 1.4 Metodología

1. **Inspección visual** con Chrome DevTools MCP (emulate viewport 1440 / 768 / 390)
2. **Capturas** de cada breakpoint en 3 secciones clave (hero, faq+form, footer)
3. **Validación de interacciones** con evaluate_script (FAQ one-open, drawer, back-to-top)
4. **i18n** — cambiar locale y verificar traducciones
5. **Reporte** con bugs priorizados y recomendaciones

---

## 2. CHECKLIST DE REVISIÓN

### 2.1 Desktop 1440px

| # | Sección | Verificar |
|---|---------|-----------|
| 1 | Hero | Imagen placeholder visible, 2 CTAs, claim diferenciador |
| 2 | Segmentos | 3 cards (Particulares / Comunidades destacado / Empresas) |
| 3 | Servicios | 6 cards en grid |
| 4 | Stats | 4 stats en row |
| 5 | Proceso | 4 steps con línea conectora |
| 6 | Portfolio | 6 cards + 6 filtros |
| 7 | Testimonios | 5 cards (3+2 grid) |
| 8 | FAQ | 8 items cerrados |
| 9 | Form | 2 cols, campos vacíos |
| 10 | Footer | 4 cols + logo + legal + bottom bar |
| 11 | WhatsApp | Pulse animation visible bottom-right |
| 12 | Back-to-top | Hidden en top |

### 2.2 Tablet 768px

| # | Verificar |
|---|-----------|
| 1 | Header con hamburger |
| 2 | Hero adaptado |
| 3 | Grids colapsan a 2 cols |
| 4 | Footer 2x2 grid |
| 5 | WhatsApp + Back-to-top no se solapan |

### 2.3 Mobile 390px

| # | Verificar |
|---|-----------|
| 1 | Drawer hamburger funcional |
| 2 | Hero stack vertical |
| 3 | Grids 1 col |
| 4 | Footer stack vertical |
| 5 | Form 1 col |
| 6 | Touch targets ≥44px |

### 2.4 Interacciones

| # | Acción | Verificar |
|---|--------|-----------|
| 1 | Click FAQ item | Solo uno abierto, chevron rota |
| 2 | Submit form vacío | 5 errores visibles |
| 3 | Scroll > 400 | Back-to-top aparece |
| 4 | Click Back-to-top | Smooth scroll al top |
| 5 | Cambiar locale ca | HTML lang="ca-ES", textos en catalán |
| 6 | Cambiar locale en | HTML lang="en", textos en inglés |

---

## 3. ENTREGABLES

- **CHECKPOINT_REPORT.md** con:
  - Capturas (referencias a archivos en carpeta `CHECKPOINT-screenshots/`)
  - Bugs identificados (tabla priorizada: crítico / medio / menor)
  - Recomendaciones para Sprint 08

---

## 4. OUT OF SCOPE

- Implementación de fixes (Sprint 08)
- Lighthouse audit formal (Sprint 08)
- axe DevTools (Sprint 08)
- Cross-browser testing exhaustivo (Sprint 08)
- Cambios en código de sprints anteriores

---

## 5. ARCHIVOS A TOCAR

| Archivo | Cambio |
|---------|--------|
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_07/SPEC-F5-SPRINT-07.md` | Este SPEC |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_07/CHECKPOINT_REPORT.md` | Reporte de revisión con bugs |

---

## 6. APROBACIÓN

| Rol | Nombre | Fecha | Firma |
|-----|--------|-------|-------|
| Autor | IA | 2026-07-05 | — |
| Revisor | Manuel | PENDIENTE | |
| Approver | Manuel | PENDIENTE | |

---

*SPEC-F5-SPRINT-07 v1.0 — 2026-07-05*