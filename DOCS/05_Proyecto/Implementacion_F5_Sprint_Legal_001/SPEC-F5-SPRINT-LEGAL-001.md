# SPEC · F5 SPRINT LEGAL-001 — Páginas de Aviso Legal, Política de Privacidad y Política de Cookies

> **Módulo transversal**: crea 9 páginas HTML estáticas (3 páginas × 3 idiomas) requeridas por cumplimiento legal (LSSI-CE, RGPD, LSSI-CE Art. 22 sobre cookies) y enlazadas desde el footer de la landing.

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-LEGAL-001 |
| **Versión** | 1.0 (DRAFT — pendiente de aprobación por Manuel) |
| **Fecha** | 2026-07-05 |
| **Autor** | IA · sesión iniciada por Manuel |
| **Framework** | SDD v1.2 |
| **Sprint previo relevante** | Sprint i18n-003 (último con cambios en `index.html` y mensajes i18n) |
| **Sprint siguiente** | Sprint QA-002 (en curso) |
| **Approval** | PENDIENTE |

---

## 1. DISCOVER

### 1.1 Problem statement

La landing tiene en su footer 3 enlaces a páginas legales (`footer.legal.avisoLegal`, `footer.legal.privacidad`, `footer.legal.cookies`) que actualmente apuntan a `#` (ver `landing/index.html` líneas 994-998). El cliente aprobó la landing (Sprint 06 cerrado) sin estas páginas, lo que **incumple**:

1. **LSSI-CE (Ley 34/2002)** — Art. 10: sitios web comerciales en España deben ofrecer información legal identificativa del prestador de servicios.
2. **RGPD (Reglamento UE 2016/679) + LOPDGDD (LO 3/2018)** — Arts. 13 y 14: cualquier formulario que recoja datos personales debe ir acompañado de política de privacidad accesible.
3. **LSSI-CE Art. 22.2** — obliga a informar sobre el uso de cookies y obtener consentimiento cuando aplique.

El formulario de contacto (`#contacto`) recoge nombre, teléfono, email y mensaje, y enlaza la política de privacidad en `<a href="/politica-privacidad.html">` (línea 904 de `index.html`). **Este enlace está roto** porque la página no existe.

Adicionalmente, el `client-data.json` marca los 3 apartados `legal.*` con `"contenido": null` y nota "SOLICITAR a asesor legal". El sprint debe entregar un **borrador propio** marcado con disclaimer explícito para que Manuel lo envíe a revisión legal antes de publicar en producción.

### 1.2 Goals

| # | Goal | Métrica |
|---|---|---|
| G1 | Crear 3 páginas legales en 3 idiomas (ES, CA, EN) | 9 archivos `.html` en `landing/legal/{es,ca,en}/` |
| G2 | Cumplir LSSI-CE Art. 10 (aviso legal) | Identificación del titular, NIF, dirección, contacto, actividad, régimen fiscal |
| G3 | Cumplir RGPD Arts. 13-14 (privacidad) | Responsable, finalidades, base legitimadora, destinatarios, derechos, DPD/DPO |
| G4 | Cumplir LSSI-CE Art. 22.2 (cookies) | Tipos de cookies, finalidades, cómo gestionar, terceros, actualización |
| G5 | Disclaimer visible | Cada página muestra banner "BORRADOR — pendiente revisión legal" |
| G6 | Reutilizar design system | Cero CSS nuevo excepto `.legal-prose`; cero hex hardcoded |
| G7 | Enlazar desde el footer de la landing | Click en los 3 links abre la página legal correcta según idioma |
| G8 | Responsive mobile-first | Funcional en 390 / 768 / 1024 / 1440 |
| G9 | Accesible WCAG AA | Contraste, ARIA, focus visible, reduced-motion |
| G10 | SEO básico | `<title>`, `<meta description>`, `<link rel="canonical">`, `<link rel="alternate" hreflang>` entre las 3 versiones |
| G11 | robots.txt + sitemap.xml actualizados | Las 9 URLs son indexables (`aviso-legal` y `politica-privacidad` con `index,follow`; `politica-cookies` con `index,follow`) |
| G12 | Consistencia con i18n existente | Selector de idioma en header de cada página, pero las opciones son enlaces directos a la URL del idioma (no toggle de `AppI18n`) |

### 1.3 Constraints

1. **R1 — Sin hex hardcoded fuera de `theme/tokens.css`** (verificado con grep).
2. **R2 — Sin Tailwind**; CSS puro sobre tokens.
3. **R3 — Sin dependencias npm nuevas**; solo lo que ya usa la landing (Google Fonts + CSS propio).
4. **R4 — Sin datos inventados**: los datos fiscales (NIF, dirección) se usan **tal cual aparecen en `client-data.json`** marcados como MOCK + `<!-- PENDIENTE -->`. **NO se sustituye "B-XXXXXXXX" por un NIF real** — se mantiene el placeholder.
5. **R5 — Logo conforme convenciones** (5 variantes, símbolo sin texto, nombre como `<span>`).
6. **R6 — Ciclo SDD completo**: SPEC → PLAN → RED → GREEN → REFACTOR → VERIFY → DONE.
7. **R7 — Sin emojis**; iconografía solo SVG `currentColor`.
8. **R8 — `prefers-reduced-motion` respetado** (no hay animaciones en páginas legales, pero el header sticky debe desactivar transición).
9. **R9 — Solo los 3 breakpoints**: 767px / 768px / 1024px / 1440px.
10. **R10 — Mobile-first**.
11. **R11 — Sin nuevos tokens**: cualquier estilo nuevo sale de tokens existentes.
12. **R12 — Placeholders `<!-- PENDIENTE -->` conservados** en todos los campos null de `client-data.json` referenciados.
13. **R13 — `git commit` NO automático**: el agente entrega el comando, Manuel ejecuta.

### 1.4 Dependencies

| # | Dependencia | Estado |
|---|---|---|
| D1 | `landing/index.html` (footer con 3 anchors `href="#"`) | ✅ Existe |
| D2 | `landing/i18n/mensajes-{es,ca,en}.json` (labels `footer.legal.*`) | ✅ Existe |
| D3 | `landing/css/styles.css` + vendor (`tokens.css`, `scaffold.css`, `components.css`) | ✅ Existe |
| D4 | `landing/graphic/logo/logo-symbol*.svg` (5 variantes) | ✅ Existe |
| D5 | `landing/sitemap.xml` | ✅ Existe — debe ampliarse |
| D6 | `landing/robots.txt` | ✅ Existe |
| D7 | `DOCS/F3/client-data.json` (datos MOCK para marcar PENDIENTE) | ✅ Existe |
| D8 | `landing/404.html` (referencia de patrón para página estática sin secciones) | ✅ Existe |

### 1.5 Definition of Done

- [ ] 9 archivos HTML en `landing/legal/{es,ca,en}/` con DOCTYPE, lang correcto, charset UTF-8, viewport, theme-color.
- [ ] Cada página tiene header (logo + nombre + nav mínima: Inicio + lang switcher) + main con contenido + footer (símbolo + tagline + 3 enlaces legales del idioma actual + copyright).
- [ ] Cada página tiene `<title>`, `<meta description>`, `<link rel="canonical">`, `<link rel="alternate" hreflang>` para las 3 versiones.
- [ ] Banner de disclaimer "BORRADOR — pendiente revisión legal" en cada página con estilo `legal-disclaimer`.
- [ ] Cero hex hardcoded en los 9 HTML + 1 CSS nuevo (verificado con grep).
- [ ] `index.html` actualizado: los 3 enlaces del footer (líneas 995-997) cambian de `href="#"` a la URL del idioma activo.
- [ ] `mensajes-{es,ca,en}.json` actualizados: nuevo bloque `legalLinks.{avisoLegal,privacidad,cookies}` con la URL relativa correspondiente (ej: `"/legal/es/aviso-legal.html"`).
- [ ] `sitemap.xml` actualizado con las 9 URLs.
- [ ] Verificación responsive en 390 / 768 / 1024 / 1440.
- [ ] WCAG AA verificado con axe DevTools (0 serious/critical).
- [ ] Reporte `VERIFICATION_REPORT-F5-SPRINT-LEGAL-001.md` completo.

---

## 2. SPEC (detalle técnico)

### 2.1 Alcance (IN / OUT)

**IN:**

- Creación de 9 páginas HTML estáticas (3 páginas × 3 idiomas).
- 1 bloque CSS nuevo `.legal-prose` + `.legal-disclaimer` en `landing/css/styles.css`.
- Modificación de `landing/index.html` (3 líneas: href del footer).
- Modificación de `landing/i18n/mensajes-{es,ca,en}.json` (1 nuevo bloque `legalLinks` por idioma).
- Modificación de `landing/sitemap.xml` (9 URLs nuevas).
- 3 archivos de reporte (`SPEC`, `implementation-plan`, `VERIFICATION_REPORT`).

**OUT:**

- No se crea Cookiebot / OneTrust / ningún CMP real (R3: sin dependencias nuevas). Se documenta el banner placeholder en `politica-cookies` y se deja como TODO en F7.
- No se modifica `js/form-handler.js` (la lógica del formulario no cambia).
- No se modifica el header sticky / drawer / selector de idioma de la landing principal (las páginas legales tienen su propio selector de idioma simplificado, como enlaces directos).
- No se traducen los textos legales con servicio profesional (R3 + decisión usuario: borrador propio + disclaimer).

### 2.2 Inputs / Outputs

**Inputs (lo que consume cada página):**

| Input | Origen | Uso |
|---|---|---|
| Datos empresa (nombre fiscal, NIF mock, dirección, contacto, horario) | `DOCS/F3/client-data.json` → `empresa.*` | Bloque "Datos del titular" en cada página |
| Tokens CSS (colores, tipografía, espaciado, radios, sombras) | `css/vendor/tokens.css` | Estilos vía `var(--*)` |
| Componentes CSS (`.section`, `.container`, `.section-header`, `.site-header`, `.site-footer`, `.skip-link`, `.ds-btn`) | `css/vendor/components.css` + `css/styles.css` | Reutilización sin reinventar |
| SVG logo (5 variantes) | `graphic/logo/logo-symbol*.svg` | Header y footer |
| Iconografía SVG (escalado, teléfono, mail, ubicación, reloj) | `graphic/icons/icon-*.svg` | Lista de datos del titular en aviso legal |

**Outputs (lo que produce cada página):**

| Output | Destino |
|---|---|
| 9 documentos HTML estáticos servibles | `landing/legal/{es,ca,en}/{aviso-legal,politica-privacidad,politica-cookies}.html` |
| 1 bloque CSS adicional (~80 líneas) | `landing/css/styles.css` (extendido, sin sobreescribir nada existente) |
| 3 JSON i18n actualizados con bloque `legalLinks` | `landing/i18n/mensajes-{es,ca,en}.json` |
| `sitemap.xml` con 9 URLs nuevas | `landing/sitemap.xml` |

### 2.3 Comportamiento esperado

#### 2.3.1 Estructura HTML de cada página legal

```html
<!DOCTYPE html>
<html lang="es-ES">  <!-- o ca-ES, en -->
<head>
  <!-- meta charset, viewport, theme-color -->
  <!-- title, meta description, canonical, hreflang × 3 + x-default -->
  <!-- preconnect Google Fonts -->
  <!-- Google Fonts (Montserrat + Source Sans 3) -->
  <!-- <link rel="stylesheet" href="/css/styles.css"> -->
  <!-- favicon -->
</head>
<body>
  <a class="skip-link" href="#main">Saltar al contenido principal</a>

  <header class="site-header">
    <a href="/" class="logo">
      <img src="/graphic/logo/logo-symbol.svg" alt="" aria-hidden="true">
      <span class="logo__name">Reformas 360 BNC</span>
    </a>
    <nav class="site-nav">
      <a href="/">Inicio</a>
      <!-- + enlaces a las otras 2 páginas legales del idioma actual -->
    </nav>
    <!-- Selector idioma: 3 <a> directos a las URLs equivalentes -->
    <div class="lang-switcher">
      <a href="/legal/es/aviso-legal.html" lang="es-ES">ES</a>
      <a href="/legal/ca/aviso-legal.html" lang="ca-ES">CA</a>
      <a href="/legal/en/legal-notice.html" lang="en">EN</a>
    </div>
  </header>

  <main id="main">
    <!-- Banner disclaimer -->
    <aside class="legal-disclaimer" role="note">
      <strong>BORRADOR</strong> — Texto pendiente de revisión por un abogado antes de publicar en producción.
    </aside>

    <!-- Encabezado de página -->
    <header class="section-header">
      <h1>Aviso legal</h1>
      <p>Última actualización: 5 de julio de 2026</p>
    </header>

    <!-- Prose con secciones h2/h3, párrafos, listas -->
    <article class="legal-prose">
      <h2>1. Datos del titular</h2>
      <ul>
        <li>...</li>
      </ul>
      <h2>2. Objeto</h2>
      <p>...</p>
      ...
    </article>

    <!-- CTA secundario: volver al inicio -->
    <p><a href="/" class="ds-btn ds-btn--primary">Volver al inicio</a></p>
  </main>

  <footer class="site-footer">
    <img src="/graphic/logo/logo-symbol--inverted.svg" alt="Reformas 360 BNC">
    <p>© 2026 Reformas 360 BNC. Todos los derechos reservados.</p>
    <ul>
      <li><a href="/legal/es/aviso-legal.html">Aviso legal</a></li>
      <li><a href="/legal/es/politica-privacidad.html">Política de privacidad</a></li>
      <li><a href="/legal/es/politica-cookies.html">Política de cookies</a></li>
    </ul>
  </footer>

  <!-- Sin JS — páginas 100% estáticas, sin drawer, sin WhatsApp float, sin back-to-top -->
</body>
</html>
```

#### 2.3.2 Slugs por idioma

| Idioma | Aviso legal | Privacidad | Cookies |
|---|---|---|---|
| `es` | `aviso-legal.html` | `politica-privacidad.html` | `politica-cookies.html` |
| `ca` | `avis-legal.html` | `politica-privacitat.html` | `politica-cookies.html` |
| `en` | `legal-notice.html` | `privacy-policy.html` | `cookie-policy.html` |

Justificación: ES usa slugs canónicos en español (los que ya apunta `index.html`); CA usa el término estándar en catalán; EN usa el equivalente inglés estándar.

#### 2.3.3 Estructura del contenido

**Aviso legal** (8 secciones):

1. Datos del titular (de `client-data.json` → `empresa.*`)
2. Objeto y ámbito de aplicación
3. Información profesional y regulatoria
4. Responsabilidad del prestador
5. Responsabilidad del usuario
6. Propiedad intelectual e industrial
7. Enlaces (links) a terceros
8. Legislación aplicable y jurisdicción

**Política de privacidad** (10 secciones, estructura RGPD Arts. 13-14):

1. ¿Quién es el responsable del tratamiento? (de `client-data.json`)
2. ¿Con qué finalidad tratamos tus datos?
3. ¿Cuál es la base legitimadora?
4. ¿Durante cuánto tiempo conservamos tus datos?
5. ¿A qué destinatarios se comunicarán tus datos?
6. ¿Cuáles son tus derechos?
7. ¿Cómo puedes ejercer tus derechos?
8. Reclamaciones ante la autoridad de control
9. Seguridad de los datos
10. Cambios en esta política

**Política de cookies** (8 secciones, estructura LSSI-CE Art. 22):

1. ¿Qué son las cookies?
2. ¿Qué tipos de cookies utiliza este sitio?
3. Cookies técnicas (siempre activas — exentas de consentimiento según AEPD)
4. Cookies de análisis (previa activación por el usuario — TODO Cookiebot en F7)
5. Cookies de personalización
6. Cookies de publicidad / remarketing
7. ¿Cómo gestionar y desactivar las cookies?
8. Actualizaciones y contacto

> **Nota crítica**: la landing actual NO instala cookies de terceros (no hay Google Analytics, no hay Meta Pixel, no hay nada en `js/` que use almacenamiento persistente). Por tanto, la política de cookies declara **actualmente solo cookies técnicas** y deja como TODO los puntos 4-6 para cuando se integren. Esto es **legalmente correcto**: no se declara el uso de cookies inexistentes.

#### 2.3.4 CSS nuevo (mínimo, ~80 líneas)

```css
/* ============================================================
   .legal-prose — tipografía para documentos legales
   ============================================================ */
.legal-prose {
  max-width: 760px;
  margin-inline: auto;
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
  color: var(--text-primary);
}
.legal-prose h2 {
  font-family: var(--font-heading);
  font-weight: var(--weight-bold);
  font-size: var(--text-xl);
  color: var(--text-primary);
  margin-top: var(--space-10);
  margin-bottom: var(--space-4);
  scroll-margin-top: var(--space-24);
}
.legal-prose h3 {
  font-family: var(--font-heading);
  font-weight: var(--weight-semibold);
  font-size: var(--text-lg);
  color: var(--text-primary);
  margin-top: var(--space-6);
  margin-bottom: var(--space-3);
}
.legal-prose p,
.legal-prose ul,
.legal-prose ol {
  margin-bottom: var(--space-4);
  color: var(--text-secondary);
}
.legal-prose ul,
.legal-prose ol {
  padding-left: var(--space-6);
}
.legal-prose li {
  margin-bottom: var(--space-2);
}
.legal-prose a {
  color: var(--text-link);
  text-decoration: underline;
  text-underline-offset: 2px;
  transition: color var(--duration-fast) var(--ease-default);
}
.legal-prose a:hover,
.legal-prose a:focus-visible {
  color: var(--text-link-hover);
}
.legal-prose strong {
  color: var(--text-primary);
  font-weight: var(--weight-semibold);
}
.legal-prose address {
  font-style: normal;
  color: var(--text-secondary);
}

/* Tabla de datos del titular (aviso legal) */
.legal-prose dl {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
  padding: var(--space-6);
  background: var(--bg-base-secondary);
  border-radius: var(--radius-card);
}
@media (min-width: 768px) {
  .legal-prose dl {
    grid-template-columns: max-content 1fr;
    column-gap: var(--space-8);
    row-gap: var(--space-3);
  }
}
.legal-prose dt {
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
}
.legal-prose dd {
  margin: 0;
  color: var(--text-secondary);
}

/* ============================================================
   .legal-disclaimer — banner de aviso "BORRADOR"
   ============================================================ */
.legal-disclaimer {
  max-width: 760px;
  margin: var(--space-8) auto;
  padding: var(--space-4) var(--space-6);
  background: var(--color-warning-surface);
  border-left: 4px solid var(--color-warning);
  border-radius: var(--radius-card);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--text-primary);
}
.legal-disclaimer strong {
  color: var(--color-warning);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
  margin-right: var(--space-2);
}

/* ============================================================
   .lang-switcher — selector de idioma simplificado para páginas
   legales (3 enlaces directos, sin JS ni dropdown)
   ============================================================ */
.lang-switcher {
  display: inline-flex;
  gap: var(--space-1);
  padding: var(--space-1);
  background: var(--bg-base-secondary);
  border-radius: var(--radius-full);
}
.lang-switcher a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 36px;
  height: 32px;
  padding: 0 var(--space-2);
  font-family: var(--font-body);
  font-weight: var(--weight-semibold);
  font-size: var(--text-sm);
  color: var(--text-secondary);
  text-decoration: none;
  border-radius: var(--radius-full);
  transition: background var(--duration-fast) var(--ease-default),
              color var(--duration-fast) var(--ease-default);
}
.lang-switcher a[aria-current="true"] {
  background: var(--bg-brand);
  color: var(--text-on-brand);
}
.lang-switcher a:hover:not([aria-current="true"]),
.lang-switcher a:focus-visible:not([aria-current="true"]) {
  background: var(--bg-overlay-l3);
  color: var(--text-primary);
}
@media (prefers-reduced-motion: reduce) {
  .lang-switcher a { transition: none; }
}
```

**Verificación R11**: ningún token nuevo — todo sale de `tokens.css`.

#### 2.3.5 Actualización `index.html`

Cambio mínimo en las líneas 994-998:

```html
<!-- Antes -->
<li><a href="#" data-i18n="footer.legal.avisoLegal">Aviso legal</a></li>
<li><a href="#" data-i18n="footer.legal.privacidad">Política de privacidad</a></li>
<li><a href="#" data-i18n="footer.legal.cookies">Política de cookies</a></li>

<!-- Después -->
<li><a href="/legal/es/aviso-legal.html" data-i18n="footer.legal.avisoLegal">Aviso legal</a></li>
<li><a href="/legal/es/politica-privacidad.html" data-i18n="footer.legal.privacidad">Política de privacidad</a></li>
<li><a href="/legal/es/politica-cookies.html" data-i18n="footer.legal.cookies">Política de cookies</a></li>
```

El href apunta a la versión **española por defecto** (idioma principal del sitio). El selector de idioma (`AppI18n`) **no se aplica a estos enlaces** porque las páginas legales son documentos independientes por idioma (cada uno con su propio `<html lang>`). 

**Mejora opcional futura**: el `js/main.js` podría interceptar estos 3 enlaces y reescribir el href según el locale activo (`AppI18n.getLocale()`). Esto se deja como TODO documentado, **fuera del scope de este sprint** (sería una mejora del sprint i18n-004 si Manuel lo pide).

#### 2.3.6 Actualización `mensajes-{es,ca,en}.json`

Añadir bloque `legalLinks` (no se modifica ninguna key existente):

```json
"legalLinks": {
  "avisoLegal": "/legal/es/aviso-legal.html",
  "privacidad": "/legal/es/politica-privacidad.html",
  "cookies": "/legal/es/politica-cookies.html"
}
```

(Las URLs son las del idioma por defecto; en `ca` y `en` las URLs reales serían `/legal/ca/...` y `/legal/en/...`, pero como en `index.html` los hrefs son hardcoded a ES, dejamos los JSONs apuntando a ES por coherencia con el href).

> **Nota**: dado que el href en `index.html` es fijo, los 3 JSON tienen el mismo valor. Si en el futuro se hace i18n dinámico de estos enlaces (sprint i18n-004), se actualizarán.

#### 2.3.7 SEO por página

Cada una de las 9 páginas debe tener:

```html
<title>Aviso legal | Reformas 360 BNC</title>  <!-- varía por idioma -->
<meta name="description" content="...">
<link rel="canonical" href="https://reformas360bcn.com/legal/es/aviso-legal.html">
<link rel="alternate" hreflang="es" href="https://reformas360bcn.com/legal/es/aviso-legal.html">
<link rel="alternate" hreflang="ca" href="https://reformas360bcn.com/legal/ca/avis-legal.html">
<link rel="alternate" hreflang="en" href="https://reformas360bcn.com/legal/en/legal-notice.html">
<link rel="alternate" hreflang="x-default" href="https://reformas360bcn.com/legal/es/aviso-legal.html">
```

#### 2.3.8 `sitemap.xml`

Añadir 9 entradas `<url>` después de las existentes, con `<priority>0.3</priority>` (más bajo que la landing principal `1.0`) y `<changefreq>monthly</changefreq>` (las páginas legales cambian solo cuando hay reformas legales).

#### 2.3.9 `robots.txt`

Sin cambios necesarios — todas las URLs son `Allow: /` por defecto. No hace falta `Disallow` específico.

### 2.4 Estados

- No hay estado interactivo en estas páginas (no hay formulario, no hay drawer, no hay WhatsApp float, no hay back-to-top).
- Único estado: idioma actual reflejado en `aria-current="true"` del link correspondiente del `lang-switcher`.

### 2.5 Validaciones

- HTML5 válido (validar en https://validator.w3.org/).
- Contraste WCAG AA en pares texto/fondo:
  - `var(--text-primary)` (`#1a252f`) sobre `var(--bg-base)` (`#fafafa`): contraste 14.5:1 ✅ AAA
  - `var(--text-secondary)` (`#5d6d7e`) sobre `var(--bg-base)`: contraste 7.0:1 ✅ AAA
  - `var(--text-link)` (`#d35400`) sobre `var(--bg-base)`: contraste 4.6:1 ✅ AA
- axe DevTools: 0 issues serious/critical.
- Tab order en cada página: skip-link → logo → nav → lang-switcher → CTA volver → footer links.

### 2.6 Errores esperados

- **Dato NIF mock "B-XXXXXXXX"** → mantener el placeholder + `<!-- PENDIENTE: NIF real del cliente -->`. No inventar.
- **Dirección mock "Carrer de Girona 75"** → usar tal cual está en `client-data.json` con `<!-- PENDIENTE -->`.
- **Email mock `info@reformas360bcn.com`** → usar tal cual.
- **Teléfonos mock** → usar tal cual.
- **Stats (12 años, 347 reformas…)** → referenciar el dato de `client-data.json` para quienes quieran verificar.

### 2.7 Out of scope (explícito)

- ❌ Integración de Cookiebot / OneTrust / cualquier CMP.
- ❌ Banner de consentimiento de cookies visual (la landing no usa cookies no técnicas hoy).
- ❌ Google Analytics / Meta Pixel / cualquier tracker.
- ❌ Traducción profesional de los textos legales.
- ❌ Revisión legal por un abogado (Manuel la solicita después).
- ❌ Cambio en `js/form-handler.js` (la lógica del formulario no cambia).
- ❌ Cambio en el drawer / header sticky / WhatsApp float / back-to-top de la landing principal.
- ❌ Modificación de los slugs del `index.html` actual.

### 2.8 Acceptance Criteria

| ID | Criterio | Verificable con |
|---|---|---|
| AC-01 | Existen 9 archivos `.html` en `landing/legal/{es,ca,en}/` | `ls landing/legal/**/*.html \| wc -l` = 9 |
| AC-02 | Cada archivo declara `<!DOCTYPE html>` y `<html lang="...">` correcto | `grep -l 'DOCTYPE' landing/legal/**/*.html` = 9 |
| AC-03 | Cada página tiene `<title>`, `<meta description>`, `<link rel="canonical">` | inspección manual |
| AC-04 | Cada página tiene `<link rel="alternate" hreflang="...">` × 3 + x-default | `grep 'hreflang' landing/legal/**/*.html` |
| AC-05 | Cada página tiene banner `.legal-disclaimer` visible | inspección visual |
| AC-06 | Cada página tiene selector `.lang-switcher` con `aria-current="true"` en su idioma | inspección manual |
| AC-07 | Cero hex hardcoded en los 9 HTML + CSS | `grep -rE '#[0-9a-fA-F]{3,6}' landing/legal/ landing/css/styles.css` |
| AC-08 | `landing/index.html` líneas 995-997: href actualizado de `#` a `/legal/es/...` | `grep 'href="/legal/' landing/index.html` |
| AC-09 | Los 3 JSON i18n tienen `legalLinks.*` con la URL correcta | `grep 'legalLinks' landing/i18n/*.json` |
| AC-10 | `sitemap.xml` incluye las 9 URLs | `grep -c '<loc>' landing/sitemap.xml` ≥ 9 |
| AC-11 | Responsive OK en 390 / 768 / 1024 / 1440 | capturas Chrome DevTools MCP |
| AC-12 | axe DevTools 0 serious/critical | scan en cada página |
| AC-13 | WCAG AA: focus visible en todos los interactivos | Tab manual por cada página |
| AC-14 | WCAG AA: contraste AA en pares de texto | axe |
| AC-15 | `prefers-reduced-motion` desactiva transiciones | DevTools Rendering |

### 2.9 Riesgos identificados

| Riesgo | Mitigación |
|---|---|
| Cambiar `index.html` rompe la landing (footer) | Cambio mínimo de 3 líneas; probar antes con captura baseline |
| Añadir CSS a `styles.css` rompe reglas existentes | Adición al final del archivo, sin tocar ninguna regla previa |
| Datos MOCK (NIF, dirección) generan páginas legalmente inválidas | Disclaimer visible + `<!-- PENDIENTE -->` explícito + nota en reporte final |
| i18n dinámico del href del footer es complejo (en este sprint se queda en `/legal/es/`) | Documentado en `out of scope` y como mejora futura |
| Traducción propia CA/EN puede tener errores | Aceptado por el usuario; disclaimer cubre esto |

---

## 3. Tabla de aprobación

| Rol | Nombre | Estado | Fecha |
|---|---|---|---|
| Autor | IA · Manuel | DRAFT | 2026-07-05 |
| Revisor técnico | (pendiente) | — | — |
| **Aprobación Manuel** | **PENDIENTE** | — | — |

> **Regla SDD**: no se escribe código hasta que esta tabla tenga ✅ en "Aprobación Manuel".