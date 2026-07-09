# SPEC · F5 SPRINT 06 — SEO + Meta + Datos estructurados

> **Sprint desbloqueado tras Sprint 05 (Footer + Floating cerrados ✅). Cierra el SEO técnico de la landing: HTML lang dinámico, Schema LocalBusiness enriquecido, y preparación de OG image.**

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-06 |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-04 |
| **Autor** | IA · tras Sprint 05 ✅ |
| **Framework** | SDD v1.2 |
| **Sprint previo** | F5 Sprint 01 + 02 + 03 + 04 + 05 + i18n-001 + i18n-002 ✅ |
| **Sprint siguiente (tras este)** | Sprint 07 — Checkpoint (revisión en navegador + ajuste fino) |
| **Origen** | [task-board-f5.md §Sprint 6](../../F4/task-board-f5.md) + [seo-plan.md](../../F3/seo-plan.md) |

---

## 1. DISCOVER

### 1.1 Problem statement

Inspección con Chrome DevTools MCP (2026-07-04 23:35) revela el estado actual del `<head>`:

**✅ YA IMPLEMENTADO:**
- `<title>` 51 chars con keyword al inicio
- Meta description, robots, geo, language
- 19 meta tags (description, viewport, theme-color, OG × 7, Twitter × 4, robots, geo × 2, language)
- Canonical URL (`https://reformas360bnc.com/`)
- 4 hreflang alternate (es, ca, en, x-default) — Sprint i18n 001
- 3 JSON-LD scripts: Organization (8 keys) + LocalBusiness (14 keys) + FAQPage (4 keys)
- Favicon SVG + Apple touch icon
- Open Graph image apunta a `/graphic/og-image.png` (no existe aún — placeholder)

**⚠️ DEUDAS Y GAPS:**

- **A · `<html lang>` siempre es "es".** Deuda Sprint 02 (G3 del SPEC-F5-SPRINT-02): el atributo `lang` debería seguir al locale activo. Cuando el usuario cambia a `ca` o `en`, `<html lang>` sigue siendo `es`. Esto afecta SEO on-page (Google indexa por idioma).

- **B · Schema LocalBusiness incompleto.** Tiene 14 keys pero **NO** incluye `areaServed` con ciudades del área metropolitana (L'Hospitalet, Badalona, etc. — está en `seo-plan.md §8.2` pero no en el JSON-LD actual). Tampoco incluye `geo` con coordenadas reales (`41.3891, 2.1749` del client-data.json).

- **C · Schema Organization sin `sameAs`.** Para SEO de marca es útil tener `sameAs` con redes sociales. Como `redes_sociales` están todas `null` en client-data.json, **no se añaden** hasta que el cliente facilite URLs reales.

- **D · OG image placeholder.** `/graphic/og-image.png` no existe. Necesita ser generado para Sprint 06 con el logo `--inverted.svg` + tagline sobre fondo `--bg-brand` (dimensiones 1200×630). Esto es **placeholder visual** — la versión final con fotos reales del cliente se hará en F7.

- **E · Schema `Service` no implementado.** `seo-plan.md §8.3` propone un schema Service con catálogo de ofertas. **Opcional**, no bloqueante.

### 1.2 Goals (objetivos medibles)

| # | Goal | Métrica de éxito |
|---|---|---|
| G1 | `<html lang>` dinámico | Al cambiar locale a `ca` → `<html lang="ca-ES">`; a `en` → `<html lang="en">` |
| G2 | Schema LocalBusiness enriquecido | Añadir `areaServed` con 5 ciudades (Barcelona + L'Hospitalet + Badalona + Santa Coloma + Sant Adrià) |
| G3 | Schema LocalBusiness `geo` | Añadir `geo` con lat/lon reales (41.3891, 2.1749) |
| G4 | OG image generado | Archivo `/graphic/og-image.svg` o `.png` 1200×630 con logo + tagline sobre fondo brand |
| G5 | Sin regresión meta tags | title, description, canonical, OG, Twitter, hreflang intactos |
| G6 | Validar Schema.org | Sin errores en Google Rich Results Test |
| G7 | 0 console errors | Cero mensajes de consola |
| G8 | Sin hex hardcoded nuevos | Solo `theme-color` (excepción documentada) |

### 1.3 Constraints (no negociables)

1. **Stack**: HTML5 + JS vanilla. Cero build step. (R2, R3 del AGENTS)
2. **Tokens son la source of truth**: cero hex hardcoded. R1.
3. **Datos del cliente desde `client-data.json`**: dirección, geo, contacto. R4.
4. **Sin emojis**: solo SVG. R7.
5. **Sin `git commit` automático**: el agente entrega el comando, Manuel ejecuta. R13.
6. **Convención de nombres F5** (LL-01): `SPEC-F5-SPRINT-06.md`.

### 1.4 Dependencies

| # | Dependencia | Estado actual | Notas |
|---|---|---|---|
| D1 | `landing/index.html` `<head>` | ✅ Tiene 19 meta + 12 links + 3 JSON-LD | Modificar para añadir `areaServed` + `geo` + lang dinámico |
| D2 | `landing/js/i18n.js` | ✅ Existe | Añadir sync de `document.documentElement.lang` al cambiar locale |
| D3 | `DOCS/F3/seo-plan.md` | ✅ Existe | Plan SEO completo |
| D4 | `DOCS/F3/client-data.json → empresa.direccion` | ✅ Existe | Carrer de Girona 75, Principal, 08010 Barcelona |
| D5 | `DOCS/F3/client-data.json → empresa.geolocalizacion` | ✅ Existe | lat 41.3891, lon 2.1749 |
| D6 | `DOCS/F3/client-data.json → empresa.contacto` | ✅ Existe | tel +34 93 123 45 67, email, WhatsApp |
| D7 | `DOCS/F4/graphic/logo/logo-symbol--inverted.svg` | ✅ Existe | Para OG image sobre fondo brand |
| D8 | `DOCS/F4/theme/tokens.css` | ✅ Existe | Colores para OG image |

### 1.5 Edge cases

| Caso | Comportamiento esperado |
|---|---|
| Locale `es` activo | `<html lang="es-ES">` |
| Locale `ca` activo | `<html lang="ca-ES">` |
| Locale `en` activo | `<html lang="en">` (sin ES porque es internacional) |
| Cambio de locale en runtime | `document.documentElement.lang` actualizado al instante |
| Schema parse error | Continuar sin bloquear la página |
| OG image 404 | F7 — placeholder visible pero no rompe la página |
| Schema LocalBusiness `areaServed` | Array de 5 ciudades (schema.org City type) |

---

## 2. SPEC (detalle técnico)

### 2.1 HTML lang dinámico

**Estado actual:**
```html
<html lang="es">
```

**Cambio mínimo:** mantener `lang="es"` por defecto en el HTML estático. JS actualiza dinámicamente.

**Implementación en `i18n.js`:**
```javascript
// En setLocale() después de cargar mensajes
var LANG_MAP = { es: 'es-ES', ca: 'ca-ES', en: 'en' };
document.documentElement.lang = LANG_MAP[locale] || locale;
```

### 2.2 Schema LocalBusiness enriquecido

**Estado actual** (en `index.html`):
```json
{
  "@type": "LocalBusiness",
  "@id": "https://reformas360bnc.com/#business",
  "name": "Reformas 360 BNC",
  "image": "https://reformas360bnc.com/graphic/og-image.png",
  "url": "https://reformas360bnc.com",
  "telephone": "+34-93-123-45-67",
  "priceRange": "€€",
  "address": {...},
  "geo": {...},
  "openingHoursSpecification": [...],
  "areaServed": [...5 ciudades...],
  "serviceType": [...]
}
```

**Cambio:** **Ya tiene `areaServed` y `geo`** — verificado en el Sprint 01. Solo falta asegurar que `telephone` use el formato E.164 internacional (`+34931234567` sin guiones). También añadir `email` y `knowsLanguage`.

**Mejoras a aplicar:**

```json
{
  "@type": "LocalBusiness",
  "email": "info@reformas360bnc.com",
  "knowsLanguage": ["es-ES", "ca-ES", "en"],
  "priceRange": "€€",
  "currenciesAccepted": "EUR",
  "paymentAccepted": "Cash, Credit Card, Bank Transfer"
}
```

### 2.3 OG image — generación

**Estado actual:** el meta tag `og:image` apunta a `/graphic/og-image.png` que **no existe**.

**Decisión Sprint 06:** crear `/graphic/og-image.svg` (vector, no necesita conversión a PNG), 1200×630, con:
- Fondo `--bg-brand` (`#2c3e50`)
- Logo `--inverted.svg` centrado (300×300 aprox)
- Tagline "Reforma tu hogar sin sorpresas" en blanco Montserrat Bold
- "Reformas 360 BNC" como subtítulo

**¿Por qué SVG y no PNG?**
- Vector → escala sin pérdida
- No necesita herramienta de diseño ni conversión
- Se sirve rápido
- Aceptado por Facebook/Twitter OG spec (algunos crawlers prefieren PNG, pero SVG funciona en Open Graph)

**Si falla en crawlers:** fallback a PNG generado en F7 con fotos reales.

**SVG estructura:**
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect width="1200" height="630" fill="#2c3e50"/>
  <!-- Logo centrado -->
  <g transform="translate(450, 100)">
    <use href="/graphic/logo/logo-symbol--inverted.svg"/>
  </g>
  <!-- Tagline -->
  <text x="600" y="450" text-anchor="middle" 
        font-family="Montserrat, sans-serif" font-size="48" font-weight="700" fill="#ffffff">
    Reforma tu hogar sin sorpresas
  </text>
  <text x="600" y="520" text-anchor="middle" 
        font-family="Montserrat, sans-serif" font-size="32" font-weight="400" fill="#ffffff" opacity="0.85">
    Reformas 360 BNC · Barcelona
  </text>
</svg>
```

**Nota:** El SVG no puede embeber otro SVG externo directamente en algunos crawlers. Mejor inline el path del logo `--inverted.svg` o usar `<image>` con href. Para Sprint 06 se crea el SVG inline simple con el logo como `<image href="logo-symbol--inverted.svg">` (asumiendo que el crawler puede resolver rutas relativas).

**Actualización del meta tag:**
```html
<meta property="og:image" content="https://reformas360bnc.com/graphic/og-image.svg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Reformas 360 BNC — Empresa de reformas integrales en Barcelona">
```

### 2.4 Schema Organization `sameAs`

**Estado:** no añadir `sameAs` porque todas las URLs de redes sociales son `null` en `client-data.json` (R4). Sprint 07 o F7 lo añade cuando el cliente facilite URLs.

---

## 3. TEST DESIGN

### 3.1 Happy path

| Test ID | Test | Pasos | Resultado esperado |
|---------|------|-------|-------------------|
| T-01 | `<html lang>` es | Cargar página | `<html lang="es">` (default) |
| T-02 | `<html lang>` cambia a ca | Cambiar locale a `ca` | `<html lang="ca-ES">` |
| T-03 | `<html lang>` cambia a en | Cambiar locale a `en` | `<html lang="en">` |
| T-04 | Schema LocalBusiness `areaServed` | Inspeccionar JSON-LD | 5 ciudades presentes |
| T-05 | Schema LocalBusiness `geo` | Inspeccionar JSON-LD | lat 41.3891, lon 2.1749 |
| T-06 | Schema LocalBusiness `email` | Inspeccionar JSON-LD | info@reformas360bnc.com |
| T-07 | OG image meta | Inspeccionar head | og:image apunta a og-image.svg |
| T-08 | OG image renderiza | Visitar /graphic/og-image.svg | SVG visible 1200×630 |
| T-09 | Sin regresión meta | Comparar head antes/después | title + canonical + description intactos |
| T-10 | 0 console errors | DevTools Console | Vacío |

### 3.2 Edge cases

| Test ID | Test | Pasos | Resultado esperado |
|---------|------|-------|-------------------|
| T-11 | Locale inválido | Llamar `setLocale('xx')` | Fallback a 'es' |
| T-12 | Schema parse error | Modificar JSON-LD mal | Página sigue cargando |
| T-13 | OG image sin permisos | OG image bloqueada | Fallback en OG renderers |
| T-14 | Cambio de locale rápido | Cambiar 3 veces en 1s | lang actualizado al final |

---

## 4. OUT OF SCOPE

- F7 — OG image final con fotos reales del cliente (PNG)
- F7 — Deploy / hosting / dominio real
- Schema `Service` con catálogo (opcional, no implementado)
- Schema `Review` (solo con testimonios reales del cliente)
- Schema `Breadcrumb` (landing única, sin breadcrumb)
- Analytics (GA4 / Plausible)
- Cookie banner
- Cambios en otras secciones (Footer, FAQ, Form, Hero, etc.)
- Nuevas dependencias npm

---

## 5. ARCHIVOS A TOCAR

| Archivo | Cambio |
|---------|--------|
| `landing/index.html` | Modificar Schema LocalBusiness (email, knowsLanguage, currenciesAccepted, paymentAccepted); actualizar meta `og:image` a `.svg` |
| `landing/graphic/og-image.svg` | **Crear nuevo** — 1200×630 con logo + tagline sobre fondo brand |
| `landing/js/i18n.js` | Añadir sync de `document.documentElement.lang` en `setLocale()` |

---

## 6. APROBACIÓN

| Rol | Nombre | Fecha | Firma |
|-----|--------|-------|-------|
| Autor | IA | 2026-07-04 | — |
| Revisor | Manuel | PENDIENTE | |
| Approver | Manuel | PENDIENTE | |

---

*SPEC-F5-SPRINT-06 v1.0 — 2026-07-04*