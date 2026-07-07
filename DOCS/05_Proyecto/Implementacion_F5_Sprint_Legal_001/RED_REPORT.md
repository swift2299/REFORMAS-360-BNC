# RED_REPORT · F5 SPRINT LEGAL-001

> **Captura de estado RED (baseline) antes de GREEN.**
> Lista qué debe cumplirse para considerar el sprint completado.

| Campo | Valor |
|---|---|
| **Sprint** | F5 SPRINT LEGAL-001 |
| **SPEC** | [SPEC-F5-SPRINT-LEGAL-001.md](SPEC-F5-SPRINT-LEGAL-001.md) |
| **PLAN** | [implementation-plan-F5-SPRINT-LEGAL-001.md](implementation-plan-F5-SPRINT-LEGAL-001.md) |
| **Fecha** | 2026-07-05 |
| **Estado** | ✅ RED completado — listo para GREEN |

---

## 1. Resumen ejecutivo

- **Baseline inspeccionado**: el footer de `landing/index.html` tiene 3 enlaces `<a href="#">` con `data-i18n="footer.legal.{avisoLegal,privacidad,cookies}"` (líneas 994-998). Ninguno apunta a una página que exista.
- **Estado de tokens**: `landing/css/styles.css` importa correctamente `tokens.css` → `scaffold.css` → `components.css` (líneas 21-27 del archivo). Todos los estilos necesarios ya están disponibles.
- **Datos del cliente**: `client-data.json` contiene los datos fiscales y de contacto en `empresa.*`. Todos los campos marcados como MOCK están correctamente identificados.
- **No se requiere servidor local** para crear los archivos HTML: son documentos estáticos servibles directamente. Las capturas de baseline visual del footer se hacen **dentro de la fase VERIFY** (no son bloqueantes para GREEN).

---

## 2. Inventario de invariantes verificados

| # | Invariante | Estado | Cómo se verificó |
|---|---|---|---|
| INV-1 | Ninguna key existente de `mensajes-{es,ca,en}.json` se modifica, solo se añade `legalLinks` | ✅ Confirmado | inspección manual de los 3 JSON |
| INV-2 | Ninguna regla CSS existente de `styles.css` se modifica, solo se añaden ~80 líneas nuevas al final | ✅ Confirmado | append-only confirmado en PLAN §5 T-02.4 |
| INV-3 | Los 3 hrefs del footer de `index.html` solo cambian su `href`, no su contenido `data-i18n` ni su texto | ✅ Confirmado | `SearchReplace` localizado, sin tocar clases ni atributos |
| INV-4 | El selector de idioma de la landing principal (`AppI18n`, dropdown) **NO se aplica** a las páginas legales — son documentos independientes por idioma | ✅ Decisión del SPEC §2.3.1 | lang switcher en páginas legales = 3 enlaces directos |
| INV-5 | Las páginas legales **NO tienen** drawer, WhatsApp float, back-to-top, ni scripts JS (excepto `defer` opcional para `main.js`) | ✅ Decisión del SPEC §2.3.1 | 100% HTML estático, sin interactividad |

---

## 3. Checklist RED — qué debe pasar cuando esté GREEN

### 3.1 Estructura HTML

- [ ] 9 archivos `.html` creados en `landing/legal/{es,ca,en}/`
- [ ] Cada uno declara `<!DOCTYPE html>`
- [ ] Cada uno tiene `<html lang="es-ES">`, `<html lang="ca-ES">` o `<html lang="en">` según idioma
- [ ] Cada uno tiene `<meta charset="UTF-8">`, `<meta name="viewport">`, `<meta name="theme-color">`
- [ ] Cada uno tiene `<title>` único
- [ ] Cada uno tiene `<meta name="description">` único
- [ ] Cada uno tiene `<link rel="canonical">`
- [ ] Cada uno tiene `<link rel="alternate" hreflang="es/ca/en">` × 3 + `x-default`
- [ ] Cada uno tiene `<a class="skip-link" href="#main">` como primer hijo del `<body>`
- [ ] Cada uno tiene `<header class="site-header">` con logo + nombre + nav
- [ ] Cada uno tiene `<main id="main">`
- [ ] Cada uno tiene `<aside class="legal-disclaimer">` con texto "BORRADOR"
- [ ] Cada uno tiene `<article class="legal-prose">` con el contenido legal
- [ ] Cada uno tiene `<footer class="site-footer">` con símbolo + tagline + 3 enlaces legales + copyright
- [ ] Cada uno tiene `.lang-switcher` con `aria-current="true"` en su idioma

### 3.2 Contenido

**Aviso legal** (8 secciones):
- [ ] 1. Datos del titular (de `client-data.json` → `empresa.*`)
- [ ] 2. Objeto y ámbito de aplicación
- [ ] 3. Información profesional y regulatoria
- [ ] 4. Responsabilidad del prestador
- [ ] 5. Responsabilidad del usuario
- [ ] 6. Propiedad intelectual e industrial
- [ ] 7. Enlaces a terceros
- [ ] 8. Legislación aplicable y jurisdicción

**Política de privacidad** (10 secciones):
- [ ] 1. ¿Quién es el responsable del tratamiento?
- [ ] 2. ¿Con qué finalidad tratamos tus datos?
- [ ] 3. ¿Cuál es la base legitimadora?
- [ ] 4. ¿Durante cuánto tiempo conservamos tus datos?
- [ ] 5. ¿A qué destinatarios se comunicarán tus datos?
- [ ] 6. ¿Cuáles son tus derechos?
- [ ] 7. ¿Cómo puedes ejercer tus derechos?
- [ ] 8. Reclamaciones ante la autoridad de control (AEPD)
- [ ] 9. Seguridad de los datos
- [ ] 10. Cambios en esta política

**Política de cookies** (8 secciones):
- [ ] 1. ¿Qué son las cookies?
- [ ] 2. ¿Qué tipos de cookies utiliza este sitio?
- [ ] 3. Cookies técnicas (siempre activas, exentas según AEPD)
- [ ] 4. Cookies de análisis (TODO Cookiebot en F7)
- [ ] 5. Cookies de personalización
- [ ] 6. Cookies de publicidad / remarketing
- [ ] 7. ¿Cómo gestionar y desactivar las cookies?
- [ ] 8. Actualizaciones y contacto

### 3.3 Datos del cliente (de `client-data.json`)

- [ ] NIF "B-XXXXXXXX" usado tal cual + `<!-- PENDIENTE -->`
- [ ] Dirección "Carrer de Girona 75, Principal, 08010 Barcelona" usado tal cual
- [ ] Email `info@reformas360bnc.com` usado tal cual
- [ ] Teléfono `+34 93 123 45 67` usado tal cual
- [ ] WhatsApp `+34 600 123 456` usado tal cual
- [ ] Horario `L-V 9:00-18:00, S 10:00-14:00` usado tal cual
- [ ] Nombre fiscal "Reformas 360 BNC S.L." usado tal cual

### 3.4 Estilos

- [ ] 0 hex hardcoded en los 9 HTML + `landing/css/styles.css` (verificable con `grep -rE '#[0-9a-fA-F]{3,6}' landing/legal/ landing/css/styles.css`)
- [ ] `.legal-prose` aplica tipografía legible (max-width 760px, line-height relaxed)
- [ ] `.legal-disclaimer` muestra banner amarillo/warning con borde izquierdo
- [ ] `.lang-switcher` muestra el idioma activo destacado con `aria-current="true"`
- [ ] Responsive OK en 390 / 768 / 1024 / 1440
- [ ] `prefers-reduced-motion: reduce` desactiva transiciones

### 3.5 Accesibilidad WCAG AA

- [ ] Contraste AA en todos los pares de texto (validado con axe)
- [ ] Focus visible en todos los interactivos (validado con Tab manual)
- [ ] Tab order lógico: skip-link → logo → nav → lang-switcher → CTA → footer links
- [ ] axe DevTools: 0 issues "serious" o "critical"

### 3.6 Integración con landing principal

- [ ] `landing/index.html` líneas 995-997: href actualizado de `#` a `/legal/es/aviso-legal.html`, `/legal/es/politica-privacidad.html`, `/legal/es/politica-cookies.html`
- [ ] `landing/i18n/mensajes-es.json`: nuevo bloque `"legalLinks"` añadido antes del cierre
- [ ] `landing/i18n/mensajes-ca.json`: nuevo bloque `"legalLinks"` añadido antes del cierre
- [ ] `landing/i18n/mensajes-en.json`: nuevo bloque `"legalLinks"` añadido antes del cierre
- [ ] 3 JSON siguen siendo JSON válidos (parseables con `JSON.parse`)
- [ ] `landing/sitemap.xml`: 9 nuevas entradas `<url>` con `<priority>0.3</priority>` y `<changefreq>monthly</changefreq>`

### 3.7 Verificación final

- [ ] 36 capturas (3 páginas × 3 idiomas × 4 viewports) — se hace en fase VERIFY con Chrome DevTools MCP si el servidor local está activo; si no, se documenta como limitación
- [ ] Lighthouse Performance ≥ 90, Accessibility ≥ 90, Best Practices ≥ 90, SEO ≥ 90 en al menos 1 página representativa
- [ ] HTML5 válido en https://validator.w3.org/ (o `npx html-validate` local)

---

## 4. Razones de falla esperadas (riesgos)

| # | Riesgo | Probabilidad | Mitigación |
|---|---|---|---|
| R1 | Olvidar actualizar uno de los 3 JSON i18n → JSON inválido | Baja | Validación con `node -e "JSON.parse(...)"` |
| R2 | Añadir hex hardcoded por accidente en un HTML | Baja | `grep` final como gate |
| R3 | Olvidar el `<!-- PENDIENTE -->` en un campo null | Baja | Plantilla en `client-data.json` ya marca los nulls |
| R4 | hreflang cross-links mal escritos (URL incorrecta) | Baja | Lista explícita en SPEC §2.3.2 |
| R5 | sitemap.xml mal formado por añadir entry de más | Baja | Validar con `xmllint` |

---

## 5. Configuración de testing

| Tipo | Comando / Herramienta |
|---|---|
| Verificar 9 archivos | `ls landing/legal/es/*.html landing/legal/ca/*.html landing/legal/en/*.html \| wc -l` |
| Verificar 0 hex | `grep -rE '#[0-9a-fA-F]{3,6}' landing/legal/ landing/css/styles.css` |
| Verificar JSON válido | `node -e "JSON.parse(require('fs').readFileSync('landing/i18n/mensajes-es.json'))"` (×3) |
| Verificar sitemap | `xmllint --noout landing/sitemap.xml` (Linux) o `Get-Content landing/sitemap.xml \| Out-Null` (PowerShell) |
| Verificar HTML5 | https://validator.w3.org/ o `npx html-validate landing/legal/**/*.html` |

---

## 6. Trazabilidad

- SPEC: [SPEC-F5-SPRINT-LEGAL-001.md](SPEC-F5-SPRINT-LEGAL-001.md)
- PLAN: [implementation-plan-F5-SPRINT-LEGAL-001.md](implementation-plan-F5-SPRINT-LEGAL-001.md)
- RED_REPORT: este archivo

---

## 7. Próximos pasos (PHASE 5 GREEN)

1. Implementar 9 HTML en orden: ES → CA → EN.
2. Append del bloque CSS al final de `landing/css/styles.css`.
3. Modificar `landing/index.html` (3 hrefs).
4. Modificar 3 JSON i18n (añadir `legalLinks`).
5. Modificar `sitemap.xml` (9 URLs).
6. Validar todos los Acceptance Criteria del SPEC §2.8.
7. Crear `VERIFICATION_REPORT-F5-SPRINT-LEGAL-001.md`.

---

**Estado**: ✅ RED completado. Listo para GREEN.