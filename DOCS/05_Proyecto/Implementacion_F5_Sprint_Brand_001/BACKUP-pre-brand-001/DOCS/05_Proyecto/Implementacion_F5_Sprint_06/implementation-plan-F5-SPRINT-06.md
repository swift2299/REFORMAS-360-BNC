# Implementation Plan · F5 SPRINT 06 — SEO + Meta + Datos estructurados

> **Plan de implementación aprobado tras SPEC-F5-SPRINT-06 v1.0.**

| Campo | Valor |
|---|---|
| **PLAN-ID** | PLAN-F5-SPRINT-06 |
| **Fecha** | 2026-07-04 |
| **Autor** | IA · tras SPEC-F5-SPRINT-06 ✅ |
| **Sprint previo** | Sprint 05 ✅ (Footer + Floating) |
| **Sprint siguiente** | Sprint 07 — Checkpoint a mitad de F5 |

---

## 1. REGLAS DURAS (R1..RN)

| # | Regla | Origen |
|---|---|---|
| R1 | Cero hex hardcoded fuera de `theme/tokens.css` | AGENTS.md R1 |
| R2 | Sin emojis — solo SVG | AGENTS.md R7 |
| R3 | Sin cambios en secciones de contenido (Header, Hero, etc.) | SPEC §4 |
| R4 | Datos desde `client-data.json` | AGENTS.md R4 |
| R5 | `redes_sociales` todas `null` → no añadir `sameAs` a Organization | AGENTS.md R4 |
| R6 | Convención de nombres (LL-01) | AGENTS.md LL-01 |
| R7 | Sin `git commit` automático | AGENTS.md R13 |

---

## 2. PHASE 1 — Tareas atómicas

### T-06.1 — HTML lang dinámico en i18n.js

**Archivo:** `landing/js/i18n.js`

**Cambio:** En `setLocale()`, después de cargar mensajes, actualizar `document.documentElement.lang`.

```javascript
var LANG_MAP = { es: 'es-ES', ca: 'ca-ES', en: 'en' };
document.documentElement.lang = LANG_MAP[locale] || locale;
```

### T-06.2 — Schema LocalBusiness enriquecido

**Archivo:** `landing/index.html` (líneas 77-130)

**Añadir:**
- `email`: "info@reformas360bnc.com"
- `knowsLanguage`: ["es-ES", "ca-ES", "en"]
- `currenciesAccepted`: "EUR"
- `paymentAccepted`: "Cash, Credit Card, Bank Transfer"

### T-06.3 — Meta og:image actualizado

**Archivo:** `landing/index.html`

**Cambiar:**
- `og:image` de `/graphic/og-image.png` → `/graphic/og-image.svg`
- Añadir `og:image:width=1200`, `og:image:height=630`, `og:image:alt`
- Twitter image → mismo

### T-06.4 — OG image SVG (nuevo)

**Archivo nuevo:** `landing/graphic/og-image.svg`

**Contenido:** SVG 1200×630 con fondo brand, logo `--inverted`, tagline.

### T-06.5 — RED baseline

**Acción:** Capturar estado SEO pre-cambio con Chrome DevTools MCP para comparar.

---

## 3. PHASE FINAL — Verificación

- Inspección `<head>` con `evaluate_script`
- Cambio de locale → verificar `<html lang>`
- OG image accesible vía HTTP
- Schema parseado correctamente
- 0 console errors

---

## 4. ROLLBACK PLAN

```bash
cd "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BCN"
git checkout HEAD -- landing/index.html landing/js/i18n.js
rm landing/graphic/og-image.svg
```

---

## 5. COMPLEXITY ESTIMATE

| Métrica | Valor |
|---------|-------|
| Archivos tocados | 4 |
| LOC añadidas | ~80 |
| Riesgo | Bajo (cambios aislados en `<head>`) |

---

## 6. ARTIFACTS TRACEABILITY

| Tipo | ID | Archivo |
|------|----|---------|
| SPEC | SPEC-F5-SPRINT-06 | `SPEC-F5-SPRINT-06.md` |
| PLAN | PLAN-F5-SPRINT-06 | `implementation-plan-F5-SPRINT-06.md` |
| TEST | T-01..T-14 | (SPEC §3) |

---

*PLAN-F5-SPRINT-06 v1.0 — 2026-07-04*