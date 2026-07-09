# RED_REPORT-F5-SPRINT-BRAND-001 — Baseline pre-rebranding

| Campo | Valor |
|-------|-------|
| **ID** | RED_REPORT-F5-SPRINT-BRAND-001 |
| **SPEC** | [SPEC-F5-SPRINT-BRAND-001.md](SPEC-F5-SPRINT-BRAND-001.md) |
| **PLAN** | [implementation-plan-F5-SPRINT-BRAND-001.md](implementation-plan-F5-SPRINT-BRAND-001.md) |
| **Fecha** | 2026-07-09 |
| **Método** | `Get-ChildItem -Recurse + Select-String` sobre todo el repo, excluyendo `.git/` |

---

## 1. Resumen ejecutivo

| Métrica | Valor |
|---------|-------|
| Patrón buscado | `Reformas 360` \| `REFORMAS 360` \| `reformas360` \| `REFORMAS360` (case-insensitive) |
| **Total matches (líneas)** | **603** |
| **Total archivos con matches** | **98** |
| Archivos excluidos del scan | `.git/`, `RED_REPORT-baseline.csv` |
| Archivos que NO contienen el nombre | mayoría del repo (CSS variables, assets, etc.) |

> **Nota:** 5 matches corresponden al propio SPEC y PLAN de este sprint (menciones del nombre antiguo como referencia, NO se tocan en GREEN). Los matches reales a reemplazar son ~598.

CSV detallado: [RED_REPORT-baseline.csv](RED_REPORT-baseline.csv)

---

## 2. Top 15 archivos por nº de matches

| # | Archivo | Matches |
|---|---------|---------|
| 1 | `DOCS/05_Proyecto/Implementacion_F5_Sprint_01/implementation-plan-F5-SPRINT-01.md` | (alto) |
| 2 | `landing/index.html` | (alto) |
| 3 | `DOCS/05_Proyecto/Implementacion_F5_Sprint_Brand_001/SPEC-F5-SPRINT-BRAND-001.md` | 5 (auto-ref, no tocar) |
| 4 | `DOCS/F3/seo-plan.md` | medio |
| 5 | `DOCS/05_Proyecto/Implementacion_F5_Sprint_Brand_001/implementation-plan-F5-SPRINT-BRAND-001.md` | (auto-ref) |
| 6-14 | `landing/legal/{ca,es,en}/*.html` (9 archivos) | medio-bajo |
| 15 | `DOCS/F4/graphic/logo/README-logo.md` | medio |

CSV completo en [RED_REPORT-baseline.csv](RED_REPORT-baseline.csv).

---

## 3. Invariantes identificados (cosas que NO deben cambiar)

Antes del GREEN se documentan las invariantes que el script debe respetar:

- ❌ `https://reformas360bnc.com/` (URL canónica, og:url, hreflang, sitemap) — **dominio NO cambia**
- ❌ SVGs del logo en `landing/graphic/logo/logo-symbol*.svg` y `DOCS/F4/graphic/logo/logo-symbol*.svg` — **no se tocan (R5)**
- ❌ Tokens CSS (`theme/tokens.css`, `css/vendor/tokens.css`) — solo se reemplazan menciones textuales del nombre, no valores de color/tipografía
- ❌ `?v=002-tokens` y similares query strings
- ❌ `og:locale: es_ES` (BCN no aplica a language)
- ❌ Placeholders `<!-- PENDIENTE -->` (R12)

---

## 4. Categorías de archivos afectados

| Categoría | Conteo aprox. | Acción en GREEN |
|-----------|---------------|-----------------|
| Producción landing (HTML/JS/CSS/SVG) | ~15 | Reemplazar |
| i18n (3 JSON) | 3 | Reemplazar |
| Source of truth (`client-data.json`) | 1 | Reemplazar (con validación post-cambio) |
| Documentación F1-F4 | ~25 | Reemplazar |
| Reports sprints previos F5 | ~40 | Reemplazar (mantiene trazabilidad histórica del nombre) |
| Auto-referencias (SPEC/PLAN de este sprint) | 2 (5 matches) | **NO reemplazar** (son referencia deliberada al nombre antiguo) |

---

## 5. Configuración de testing

- **OS:** Windows
- **PowerShell:** 5.1 (Trae IDE sandbox)
- **Encoding:** UTF-8 (con BOM si el original lo tenía)
- **Exclusiones:** `.git/`, archivos binarios (imágenes, fonts, etc.)
- **Patrón regex:** case-insensitive, sin anclas, escape de caracteres especiales

---

## 6. Próximos pasos

→ PHASE 5 (GREEN): ejecutar `apply-brand-rename.ps1` con `-DryRun` primero para validar conteo esperado, luego sin `-DryRun` para aplicar cambios reales.

→ PHASE 7 (VERIFY): greps de no-regresión + validación JSON + capturas.

---

## 7. Aprobación

| Rol | Nombre | Fecha | Estado |
|-----|--------|-------|--------|
| Autor | Agente (Trae IDE) | 2026-07-09 | ✅ Completado |
| Project owner | Manuel | — | ⏳ Pendiente (espera aprobación del SPEC+PLAN antes de GREEN) |
