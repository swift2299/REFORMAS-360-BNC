# SPEC-F5-SPRINT-BRAND-001 — Rebranding textual: "Reformas 360 BNC" → "Reforma 360 BCN"

| Campo | Valor |
|-------|-------|
| **ID** | SPEC-F5-SPRINT-BRAND-001 |
| **Sprint** | F5 Sprint Brand 001 (nuevo, no estaba en `task-board-f5.md`) |
| **Tipo** | Re-brand textual (no visual, no de tokens, no de logo) |
| **Estado** | BORRADOR — pendiente de aprobación por Manuel |
| **Autor** | Agente (Trae IDE) |
| **Fecha** | 2026-07-09 |
| **Aprobación cliente** | OK por escrito (verbal del project owner, registrado en este SPEC) |

---

## 1. Propósito

Corregir el nombre de marca de la empresa en **TODO el repositorio**:

- **`Reformas`** (plural) → **`Reforma`** (singular)
- **`BNC`** → **`BCN`** (corrección: la sigla correcta de Barcelona en este contexto)

Resultado final canónico en todos los puntos:

> **Reforma 360 BCN**

Además, como efecto derivado aprobado por el project owner:

- Emails `*@reformas360bnc.com` → `*@reforma360bcn.com`

### 1.1 Lo que NO se hace (out of scope explícito)

- **NO** se cambia el dominio `reformas360bnc.com` (cliente aún no ha comprado el dominio nuevo).
- **NO** se cambian los SVGs del logo (símbolo solamente; la palabra "Reforma 360 BCN" va como `<span class="logo__name">`).
- **NO** se tocan tokens CSS, paleta, tipografía ni layout.
- **NO** se modifica estructura HTML, IDs, clases, ni data-attributes.
- **NO** se borra ni reescribe documentación histórica (F1, F2, F3, F4, reports previos). Solo se actualiza la mención textual del nombre.
- **NO** se hace commit automático (R13).

---

## 2. Scope

### 2.1 IN

| Categoría | Ejemplos |
|-----------|----------|
| Producción landing | `index.html`, `404.html`, `legal/**/*.html` (9 archivos), `i18n/mensajes-*.json` (3), `js/*.js`, `css/styles.css`, `css/vendor/*`, `graphic/og-image.svg` |
| Source of truth | `DOCS/F3/client-data.json` (y `.backup-pre-sprint01.json` por consistencia) |
| Documentación de proyecto | `DOCS/F1/**`, `DOCS/F2/**`, `DOCS/F3/**`, `DOCS/F4/**`, `DOCS/INVENTARIO-TEXTOS-LANDING.md`, `DOCS/PROJECT-TRACKING.md`, `DOCS/TASKS-TEMPLATE.md`, `AGENTS.md` |
| Reportes históricos F5 | `DOCS/05_Proyecto/Implementacion_F5_Sprint_*/**` (todos los SPEC/plans/reports) |
| Archivos auxiliares | `_check_img.ps1` |

### 2.2 OUT

- F6 / F7 / F8 (futuro, no aplicar hasta que se abran)
- `node_modules/`, `.git/`, builds, vendor descargable
- Logos SVG (solo texto alrededor)
- DNS / hosting / configuración del proveedor
- Redes sociales externas (cliente aún no facilita URLs reales — siguen `null` en `client-data.json`)

---

## 3. Inputs / Outputs

### 3.1 Inputs (estado actual — RED)

- 93 archivos contienen la cadena "reformas 360" (case-insensitive) o sus derivados.
- `client-data.json` tiene `nombre_completo: "Reformas 360 BNC"`, `nombre_fiscal: "Reformas 360 BNC S.L."`, emails `*@reformas360bnc.com`.

### 3.2 Outputs (estado deseado — GREEN)

- 0 archivos contienen la cadena `Reformas 360`, `REFORMAS 360`, `reformas 360`, `BNC` (en el contexto de la marca), `bnc` (en el contexto de emails/dominios), `reformas360bnc` (en cualquier contexto).
- `client-data.json` tiene:
  - `nombre_completo: "Reforma 360 BCN"`
  - `nombre_fiscal: "Reforma 360 BCN S.L."`
  - `empresa.contacto.email: "info@reforma360bcn.com"`
  - `empresa.contacto.email_presupuestos: "presupuestos@reforma360bcn.com"`
- Todas las páginas HTML, JSON de i18n, JS, CSS y SVG referencian el nombre nuevo.
- Schema JSON-LD actualizado.
- Meta tags (`og:site_name`, `og:title`, `og:image:alt`, `twitter:title`) actualizados.
- `alt` y `aria-label` actualizados.

---

## 4. Reglas de transformación (mapeo find & replace)

Aplicar **en este orden estricto** para evitar colisiones. Se hará con script PowerShell transaccional (atómico: si falla, rollback a backup pre-cambio).

| # | Buscar (case-insensitive) | Reemplazar por | Notas |
|---|----------------------------|----------------|-------|
| 1 | `Reformas 360 BNC` | `Reforma 360 BCN` | Forma canónica principal (título visible, nombre empresa) |
| 2 | `REFORMAS 360 BNC` | `REFORMA 360 BCN` | Si aparece en mayúsculas (URLs, comentarios) |
| 3 | `Reformas360BNC` | `Reforma360BCN` | Variante CamelCase (no debe existir, pero por si) |
| 4 | `reformas360bnc` | `reforma360bcn` | Dominio, emails, slugs, ids CSS, paths |
| 5 | `REFORMAS360BNC` | `REFORMA360BCN` | Por si |
| 6 | `BNC S.L.` | `BCN S.L.` | Forma fiscal sin "Reformas 360" delante (defensivo) |
| 7 | `BNC` (token suelto) | `BCN` | **Solo** donde sea parte del nombre de marca. No tocar abreviaturas no relacionadas (ej. abreviaturas de calles, NIF, etc.) |
| 8 | `360 BNC` | `360 BCN` | Defensivo para casos donde aparezca sin la palabra "Reformas" delante |

**Importante sobre paso 7:** el agente revisará manualmente cada match antes de reemplazar. No se aplica un find&replace global ciego de "BNC" → "BCN" porque podría romper abreviaturas legítimas. Se prefiere el reemplazo específico de las cadenas 1-6 y solo en los contextos confirmados se aplica el 7.

**NO se reemplaza:**

- `bcn` (lowercase) en general (puede ser parte de palabras como "subscripcions" en catalán, NIF, etc.)
- `Barcelona`, `BCN` como ciudad si aparece fuera del contexto de marca (poco probable, pero se verifica)
- palabras que contengan `bnc` como sub-string casual

---

## 5. Comportamiento esperado

### 5.1 Antes vs después (ejemplos representativos)

| Archivo | Antes | Después |
|---------|-------|---------|
| `index.html` título | `<title>Reformas Integrales en Barcelona | Reformas 360 BNC</title>` | `<title>Reformas Integrales en Barcelona | Reforma 360 BCN</title>` |
| `client-data.json` | `"nombre_completo": "Reformas 360 BNC"` | `"nombre_completo": "Reforma 360 BCN"` |
| `i18n/es` | `"footer.empresa.nombre": "Reformas 360 BNC"` | `"footer.empresa.nombre": "Reforma 360 BCN"` |
| `og:site_name` | `Reformas 360 BNC` | `Reforma 360 BCN` |
| Schema `name` | `"name": "Reformas 360 BNC"` | `"name": "Reforma 360 BCN"` |
| Email cliente | `info@reformas360bnc.com` | `info@reforma360bcn.com` |
| `form-handler.js` (mailto) | `info@reformas360bnc.com` | `info@reforma360bcn.com` |

### 5.2 Lo que NO debe cambiar (invariantes)

- ❌ No cambia el dominio `reformas360bnc.com` en URLs (canonical, og:url, hreflang, sitemap, schema URL)
- ❌ No cambian los SVGs del logo (`logo-symbol*.svg`)
- ❌ No cambian tokens CSS, colores, fuentes, espaciados
- ❌ No cambia layout, estructura, ni comportamiento JS
- ❌ No cambia `viewport`, `lang`, `theme-color`
- ❌ No cambian paths de imágenes (siguen apuntando a `graphic/...` que existen)
- ❌ No cambia `?v=002-tokens` ni hashes de CSS (no estamos cambiando CSS)
- ❌ Los placeholders `<!-- PENDIENTE -->` siguen donde estaban

---

## 6. Estados / Edge cases

| Edge case | Manejo |
|-----------|--------|
| Email `info@reformas360bnc.com` aparece en 3 JSON + 1 HTML + 1 JS | SÍ se reemplaza (cambio derivado aprobado) |
| URL `https://reformas360bnc.com/` en canonical/og/hreflang/sitemap/schema | NO se reemplaza (dominio queda igual) |
| Texto "Reformas 360" en un comentario CSS antiguo sobre un color de marca | SÍ se reemplaza (es nombre textual) |
| Texto "Reformas 360" dentro de un `alt` o `aria-label` | SÍ se reemplaza |
| Texto "Reforma 360 BCN" (correcto) ya escrito en alguna parte | NO se modifica (idempotencia) |
| "BNC" suelto fuera del nombre de marca | Revisión manual, no replace ciego |
| "Barcelona" (palabra completa) | NO se toca |
| Cualquier `.png`/`.jpg` con el nombre en filename | NO se renombran archivos (esfuerzo inútil, no se sirven como `src` en parte alguna) |

---

## 7. Test design (antes de codigo)

### 7.1 Happy path

- [ ] `grep -ri "reformas 360" .` → 0 resultados
- [ ] `grep -ri "REFORMAS 360" .` → 0 resultados
- [ ] `grep -ri "reformas360" .` → 0 resultados
- [ ] `grep -ri "BNC S.L." .` → 0 resultados
- [ ] `grep -ri "BNC" .` → solo matches confirmados como parte de "Reforma 360 BCN" (que sí contiene "BCN")
- [ ] `grep -ri "reforma 360 bcn" .` → N resultados (todos los esperados)
- [ ] `grep -ri "reforma360bcn" .` → N resultados (todos los esperados)
- [ ] `client-data.json` parsea como JSON válido
- [ ] Los 3 archivos `i18n/mensajes-*.json` parsean como JSON válido
- [ ] Las 9 páginas legales tienen el nombre nuevo en header/title
- [ ] `index.html` se abre en navegador y muestra "Reforma 360 BCN" en header y footer
- [ ] Schema JSON-LD en `index.html` tiene `"name": "Reforma 360 BCN"`

### 7.2 Edge cases / regresiones

- [ ] El dominio `reformas360bnc.com` sigue en canonical/og:url/hreflang (no debe cambiar)
- [ ] Los SVGs del logo no cambiaron
- [ ] Los paths de imágenes siguen resolviendo (no se renombraron archivos)
- [ ] `og-image.svg` muestra el nombre nuevo (verificar con `xdg-open` o captura)
- [ ] Navegación: los anchors `#contacto`, `#proceso`, etc. siguen funcionando
- [ ] Formulario: el `action=mailto:...` apunta al email nuevo
- [ ] i18n: cambiar idioma CA → ES → EN muestra el nombre nuevo en los 3
- [ ] Drawer mobile: el nombre en el drawer es el nuevo
- [ ] Footer: 3 columnas con nombre nuevo en columna 1

### 7.3 Invalid inputs / errores esperados

- [ ] Si el script encuentra un archivo binario (imagen, pdf) → lo salta
- [ ] Si un JSON queda malformado por un byte corrupto → rollback automático
- [ ] Si `client-data.json` queda inválido → bloquea commit y reporta

### 7.4 Regression cases (que no se rompa lo ya aprobado)

- [ ] Tokens F4 intactos (no se ha tocado `tokens.css`)
- [ ] Las 5 variantes del logo en `graphic/logo/` intactas
- [ ] Las variantes de `og-image.svg` no se han movido
- [ ] El sitemap.xml sigue listando las mismas URLs
- [ ] Los breakpoints mobile/tablet/desktop siguen comportándose igual
- [ ] `prefers-reduced-motion` sigue deshabilitando animaciones

---

## 8. Definition of Done

- [ ] Todos los puntos de §7.1, §7.2, §7.3, §7.4 verificados
- [ ] Captura `mobile-390-VERIFY.png` con el nombre nuevo visible en header
- [ ] Captura `desktop-1440-VERIFY.png` con el nombre nuevo visible en header + footer
- [ ] `client-data.json` validado como JSON
- [ ] `VERIFICATION_REPORT-F5-SPRINT-BRAND-001.md` creado con:
  - Resumen ejecutivo
  - Tabla de cambios por archivo (archivo → nº de matches reemplazados)
  - Capturas before/after
  - Resultado de los greps de validación
  - Trazabilidad de commits (pendiente — R13)
- [ ] Comando de commit exacto preparado (R13: el agente NO commitea)

---

## 9. Riesgos y mitigación

| Riesgo | Probabilidad | Mitigación |
|--------|--------------|------------|
| Script rompe JSON por encoding | Baja | PowerShell con `-Encoding UTF8`, validación post-cambio con `ConvertFrom-Json` |
| Falso positivo al reemplazar "BNC" suelto | Media | Solo aplicar reemplazos específicos 1-6; paso 7 manual |
| Cliente no recibe emails nuevos | Alta (informacional) | Anotar en VERIFY que el cliente debe configurar buzones `*@reforma360bcn.com` antes de publicar |
| Se rompe `og-image.svg` con caracteres especiales | Baja | SVG validado post-cambio con `xmllint --noout` o inspección visual |
| Páginas legales con texto en 3 idiomas desalineado | Baja | Grep específico por idioma post-cambio |

---

## 10. Trazabilidad

```
SPEC-F5-SPRINT-BRAND-001   →   implementation-plan-F5-SPRINT-BRAND-001
                            →   RED_REPORT-F5-SPRINT-BRAND-001
                            →   GREEN_REPORT-F5-SPRINT-BRAND-001
                            →   VERIFICATION_REPORT-F5-SPRINT-BRAND-001
                            →   feat(brand): rename Reformas 360 BNC → Reforma 360 BCN
```

---

## 11. Aprobación

| Rol | Nombre | Fecha | Estado |
|-----|--------|-------|--------|
| Autor | Agente (Trae IDE) | 2026-07-09 | BORRADOR |
| Project owner | Manuel | — | ⏳ PENDIENTE |
| Cliente (rebrand) | (verbal OK registrado) | 2026-07-09 | ✅ OK verbal |

> **Este SPEC debe ser aprobado por Manuel antes de pasar a PHASE 3 (PLAN) y PHASE 5 (GREEN).**
