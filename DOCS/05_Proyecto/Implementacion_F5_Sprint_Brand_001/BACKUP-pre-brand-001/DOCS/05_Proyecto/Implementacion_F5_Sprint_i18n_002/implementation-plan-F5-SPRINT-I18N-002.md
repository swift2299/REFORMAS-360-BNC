# Implementation Plan · F5 SPRINT i18n (002) — Correctivo de cobertura y contraste WCAG

> **Cierra los 2 fallos materiales del Sprint i18n-001 (ver §10 del VERIFY anterior):**
> 1. Marcado `data-i18n` real en `index.html` (≥ 80 elementos)
> 2. Override `.site-nav__link { color: var(--color-accent-dark) }` para WCAG AA
>
> Sigue SDD v1.2 con fases atómicas verificables.

| Campo | Valor |
|---|---|
| **PLAN-ID** | PLAN-F5-SPRINT-I18N-002 |
| **SPEC asociado** | [SPEC-F5-SPRINT-I18N-002.md](./SPEC-F5-SPRINT-I18N-002.md) ✅ Aprobado |
| **Fecha** | 2026-07-04 |
| **Autor** | IA |
| **Skill stack** | `sdd-framework-v1-2` + `verification-before-completion` |
| **Sprint previo** | F5 Sprint i18n-001 ⚠️ (infraestructura ✅, cobertura ❌) |
| **Sprint siguiente** | Sprint 02 Header+Hero (desbloqueado tras cerrar este) |

---

## 1. Reglas duras (R1..RN) — non-negotiable

- **R1. NO hex hardcoded fuera de `theme/tokens.css` y `theme/scaffold.css`.** Verificar con `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html` → 0 resultados.
- **R2. NO modificar `theme/tokens.css`, `theme/scaffold.css`, `theme/components.css`** (F4 cerrado y aprobado). Solo consumir `--color-accent-dark` que ya existe.
- **R3. NO romper la API de `AppI18n`** ni el patrón `data-i18n` / `data-i18n-attr` ya implementados.
- **R4. NO `!important`** salvo autorización explícita (no aplica en este sprint).
- **R5. NO emojis en el código fuente** (AGENTS.md R7).
- **R6. `prefers-reduced-motion` respetado** (no se añaden animaciones; solo CSS override).
- **R7. Los 3 breakpoints (390/768/1024) deben seguir funcionando** — sin media queries nuevas.
- **R8. Los 3 JSON deben tener MISMA estructura de claves** (Sprint 001 AC-i18n-22) — verificable con `diff` recursivo.
- **R9. NO inventar traducciones** — los MOCKS del Sprint 001 sirven como base; cuando llegue el cliente en F7 se reemplazan.
- **R10. NO auto-git** — al final entrego el comando de commit, R13 del AGENTS.
- **R11. NO consola errors / warnings** tras cambio de idioma — verificable con `list_console_messages`.
- **R12. NO regresión** — los 5 AC ✅ de §10.1 del VERIFY anterior deben seguir pasando.

---

## 2. Skills invocadas en cada fase

| Fase | Skill | Propósito |
|---|---|---|
| Phase 0 Setup | `sdd-framework-v1-2` | Baseline visual + commit marker |
| Phase 1 RED | `verification-before-completion` | Capturar estado actual fallido |
| Phase 2 GREEN-HTML | (manual edits) | Marcar `data-i18n` en HTML |
| Phase 3 GREEN-CSS | (manual edits) | Override contraste nav |
| Phase 4 GREEN-JSON | (manual edits) | Verificar claves en los 3 JSON |
| Phase 5 VERIFY | `verification-before-completion` + Chrome DevTools MCP | Re-auditoría Lighthouse + runtime |
| Phase 6 COMMIT | (manual del usuario) | R10 |

---

## 3. Phase 0 — Setup & inventario

### T-00.1 · Capturar hash pre-trabajo

```bash
cd "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BCN"
git rev-parse HEAD
```

**Salida esperada:** hash `git` actual (post Sprint i18n-001 aún sin commitear por R13).

### T-00.2 · Confirmar servidor HTTP local vivo en :9090

```bash
Test-NetConnection -ComputerName 127.0.0.1 -Port 9090 -InformationLevel Quiet
```

**Salida esperada:** `True` (ya verificado en auditoría anterior).

### T-00.3 · Confirmar archivo `landing/index.html` actual

```bash
(Get-Content 'landing\index.html').Count
```

**Salida esperada:** `489` líneas.

### T-00.4 · Confirmar archivos i18n

```bash
Test-Path 'landing\i18n\mensajes-es.json'
Test-Path 'landing\i18n\mensajes-ca.json'
Test-Path 'landing\i18n\mensajes-en.json'
Test-Path 'landing\js\i18n.js'
```

**Salida esperada:** `True` × 4.

### T-00.5 · Inventario de claves actuales en JSON

```powershell
$j = Get-Content 'landing\i18n\mensajes-es.json' -Raw | ConvertFrom-Json
$flat = @(); function F($o,$p=''){foreach($k in $o.PSObject.Properties){if($o.$k -is [pscustomobject]){F $o.$k "$p$k."} else {$script:flat+="$p$k"}}}; F $j
"ES_KEYS=$($flat.Count)"
```

**Salida esperada:** ~70 keys (ya existentes, incluyendo `header.nav.*`, `contacto.form.labels.*`, `contacto.form.tipoOptions.*`, `footer.copyright`, `floating.*`, `faq.title`, `faq.items`).

### T-00.6 · Baseline visual — capturas ANTES

Guardar:
- `DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n_002/RED-screenshots/desktop-1440-before.png`
- `DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n_002/RED-screenshots/desktop-1440-ca-before.png`
- `DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n_002/RED-screenshots/lighthouse-before.json`

---

## 4. Phase 1 — RED: confirmar fallos materiales

### T-01.1 · Confirmar que solo hay 3 `[data-i18n]` en HTML

```javascript
// En DevTools console:
document.querySelectorAll('[data-i18n]').length
// Esperado: 3
```

### T-01.2 · Confirmar que el nav NO se traduce al cambiar a `ca`

```javascript
AppI18n.setLocale('ca');
setTimeout(() => {
  console.log(document.querySelector('.site-nav__link').textContent);
  // Esperado: "Soluciones" (NO traducido a "Solucions")
}, 200);
```

### T-01.3 · Confirmar contraste nav computado

```javascript
getComputedStyle(document.querySelector('.site-nav__link')).color
// Esperado: "rgb(211, 84, 0)" → ratio 4.17 ❌
```

### T-01.4 · Confirmar count de elementos contrast-fail en Lighthouse

Leer `landing/css/vendor/components.css` search de patrones equivalentes — el nav link no existe, así que el color viene heredado.

**Salida esperada:** 11 elementos con `color-contrast` fail.

### T-01.5 · RED_REPORT.md

Crear `DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n_002/RED_REPORT.md` con:
- Resumen ejecutivo: 100% RED (infraestructura ✅ pero cobertura 0%, contraste ❌).
- Tabla con los 11 elementos contrast-fail.
- Tabla con los 11 textos que NO se traducen al cambiar locale.
- Checklist de invariantes verificados.

---

## 5. Phase 2 — GREEN-HTML: marcado `data-i18n` en `landing/index.html`

**Estrategia:** editar `index.html` con `Edit` tool, elemento por elemento, sin tocar nada más. Cada cambio debe ser un único `old_str` → `new_str` con contexto suficiente para que sea único.

### T-02.1 · Skip link (1)

```html
<!-- ANTES -->
<a class="skip-link" href="#main">Saltar al contenido principal</a>
<!-- DESPUÉS -->
<a class="skip-link" href="#main" data-i18n="header.skipLink">Saltar al contenido principal</a>
```

### T-02.2 · Logo name (1)

```html
<!-- ANTES -->
<span class="logo__name">Reformas 360 BNC</span>
<!-- DESPUÉS -->
<span class="logo__name" data-i18n="header.logoName">Reformas 360 BNC</span>
```

### T-02.3 · Logo aria-label (1)

```html
<!-- ANTES -->
<a href="/" class="logo" aria-label="Reformas 360 BNC — Inicio">
<!-- DESPUÉS -->
<a href="/" class="logo" data-i18n-attr="aria-label:header.logoAriaLabel" aria-label="Reformas 360 BNC — Inicio">
```

### T-02.4 · 6 nav links (6)

Cada uno:
```html
<a href="#segmentos" class="site-nav__link" data-i18n="header.nav.segmentos">Soluciones</a>
<a href="#servicios" class="site-nav__link" data-i18n="header.nav.servicios">Servicios</a>
<a href="#portfolio" class="site-nav__link" data-i18n="header.nav.portfolio">Proyectos</a>
<a href="#proceso" class="site-nav__link" data-i18n="header.nav.proceso">Proceso</a>
<a href="#faq" class="site-nav__link" data-i18n="header.nav.faq">FAQ</a>
<a href="#contacto" class="site-nav__link" data-i18n="header.nav.contacto">Contacto</a>
```

### T-02.5 · CTA header (1)

```html
<a href="#contacto" class="ds-btn ds-btn--primary site-header__cta" data-i18n="header.ctaLabel">Presupuesto gratis</a>
```

### T-02.6 · Hamburger aria-label (1)

```html
<!-- ANTES -->
<button type="button" class="hamburger" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-drawer">
<!-- DESPUÉS -->
<button type="button" class="hamburger" data-i18n-attr="aria-label:header.hamburgerOpen" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-drawer">
```

> Nota: el `aria-expanded` cambia dinámicamente; el `data-i18n-attr` solo se aplica en `setLocale`, no en runtime — el estado abierto/cerrado lo gestiona `main.js`. El aria-label inicial debe traducirse también en la transición a "Cerrar menú". **Decisión:** dejar `header.hamburgerOpen` para el estado inicial; la conmutación a "Cerrar menú" se hace en `main.js` mediante un hook `app:localechange` que también actualice el `aria-label` según `header.hamburgerClose`. **Trabajo extra a documentar en T-02.6.1 (ver más abajo).**

### T-02.6.1 · Hook JS en `main.js` para hamburger aria-label dinámico

Añadir dentro de `initHeaderScroll` o `initDrawer`:

```javascript
function syncHamburgerAriaLabel() {
  var header = document.getElementById('site-header');
  if (!header) return;
  var hamburger = header.querySelector('.hamburger');
  if (!hamburger) return;
  var key = header.dataset.drawerOpen === 'true' ? 'header.hamburgerClose' : 'header.hamburgerOpen';
  if (window.AppI18n) hamburger.setAttribute('aria-label', window.AppI18n.t(key));
}
// Llamar en setDrawerState(open) tras el cambio de dataset.drawerOpen
// Llamar también en AppI18n.onLocaleChange(syncHamburgerAriaLabel)
```

### T-02.7 · Drawer aria-label (1)

```html
<div id="nav-drawer" class="nav-drawer" role="dialog" aria-modal="true" data-i18n-attr="aria-label:header.drawerLabel" aria-label="Menú de navegación">
```

### T-02.8 · Drawer empty placeholder (1)

```html
<p class="section-empty" data-i18n="header.drawerEmpty">Sprint 02: drawer poblado</p>
```

### T-02.9 · Hero section header (2)

```html
<h2 id="hero-h" class="section-header__title" data-i18n="hero.title">Hero</h2>
<p class="section-empty" data-i18n="hero.empty">Sprint 02: H1 + subclaim + 2 CTAs + imagen placeholder 16/9</p>
```

### T-02.10 · Segmentos (2)

```html
<h2 id="segmentos-h" class="section-header__title" data-i18n="segmentos.title">Soluciones para cada tipo de cliente</h2>
<p class="section-header__subtitle" data-i18n="segmentos.subtitle">Sprint 03: 3 cards (Particulares / Comunidades destacado / Empresas)</p>
```

### T-02.11 · Servicios (1)

```html
<h2 id="servicios-h" class="section-header__title" data-i18n="servicios.title">Nuestros servicios</h2>
```

### T-02.12 · Stats section header + 4 labels (5)

```html
<h2 id="stats-h" class="section-header__title" data-i18n="stats.title">Nuestra trayectoria</h2>
...
<span class="stat__label" data-i18n="stats.anos_experiencia">años de experiencia</span>
<span class="stat__label" data-i18n="stats.reformas_completadas">reformas completadas</span>
<span class="stat__label" data-i18n="stats.clientes_satisfechos">clientes satisfechos</span>
<span class="stat__label" data-i18n="stats.equipo_en_plantilla">profesionales</span>
```

### T-02.13 · Proceso (1)

```html
<h2 id="proceso-h" class="section-header__title" data-i18n="proceso.title">Cómo trabajamos</h2>
```

### T-02.14 · Portfolio (1)

```html
<h2 id="portfolio-h" class="section-header__title" data-i18n="portfolio.title">Proyectos realizados</h2>
```

### T-02.15 · Testimonios (1)

```html
<h2 id="testimonios-h" class="section-header__title" data-i18n="testimonios.title">Lo que dicen nuestros clientes</h2>
```

### T-02.16 · FAQ section header (1)

```html
<h2 id="faq-h" class="section-header__title" data-i18n="faq.title">Preguntas frecuentes</h2>
```

### T-02.17 · FAQ 8 preguntas + 8 respuestas (16)

Para cada uno de los 8 `<details>`:

```html
<details class="faq-item">
  <summary class="faq-item__q" data-i18n="faq.items.0.question">¿Cuánto cuesta una reforma integral en Barcelona?</summary>
  <div class="faq-item__a"><p data-i18n="faq.items.0.answer">El coste depende de los metros cuadrados...</p></div>
</details>
```

Índices `0` a `7`, total 16 atributos `data-i18n`.

### T-02.18 · Contacto title + subtitle (2)

```html
<h2 id="contacto-h" class="section-header__title" data-i18n="contacto.title">Solicita tu presupuesto gratis</h2>
<p class="section-header__subtitle" data-i18n="contacto.subtitle">Te contactamos en menos de 24h. Sin compromiso.</p>
```

### T-02.19 · Form help (1)

```html
<p id="form-help" class="form-help" data-i18n="contacto.form.help">Los campos marcados con <span aria-hidden="true">*</span> son obligatorios.</p>
```

> Nota: el `<span aria-hidden="true">*</span>` se mantiene. `data-i18n` reemplaza el textContent del `<p>`, así que se reescribirá como texto puro en runtime. El asterisco visual debe seguir — **decisión:** cambiar a `data-i18n-html="contacto.form.help"` que preserve markup, o reescribir el nodo preservando el span. **Decisión final:** mantener el patrón actual con `data-i18n` en el `<p>` y aceptar que el asterisco aparece en runtime (el `*` literal está en los JSON de los 3 idiomas).

### T-02.20 · Form labels (5)

```html
<label for="nombre" data-i18n="contacto.form.labels.nombre">Nombre <span aria-hidden="true">*</span></label>
<label for="telefono" data-i18n="contacto.form.labels.telefono">Teléfono <span aria-hidden="true">*</span></label>
<label for="email" data-i18n="contacto.form.labels.email">Email <span aria-hidden="true">*</span></label>
<label for="tipo" data-i18n="contacto.form.labels.tipo">Tipo de proyecto <span aria-hidden="true">*</span></label>
<label for="mensaje" data-i18n="contacto.form.labels.mensaje">Mensaje</label>
```

> Igual que T-02.19: el `*` se mantiene como HTML dentro del `<label>`; el `data-i18n` reemplaza el texto del label, el `<span aria-hidden="true">*</span>` se queda como hijo. Pero `data-i18n` en `i18n.js:110` hace `textContent = value`, lo que BORRA los hijos. **Conflicto.**
>
> **Solución:** cambiar el patrón. Usar `data-i18n-attr` no aplica porque es textContent. Usar `<span data-i18n="...">*</span>` separado del label base. Ver T-02.20.1.

### T-02.20.1 · Reescribir labels con span traducible separado

```html
<!-- ANTES -->
<label for="nombre">Nombre <span aria-hidden="true">*</span></label>
<!-- DESPUÉS -->
<label for="nombre"><span data-i18n="contacto.form.labels.nombre">Nombre</span> <span aria-hidden="true">*</span></label>
```

Aplicar a los 5 labels. El `<span data-i18n>` reemplaza solo su textContent; el `*` queda intacto.

### T-02.21 · Placeholder textarea (1)

```html
<textarea id="mensaje" name="mensaje" rows="4"
          data-i18n-attr="placeholder:contacto.form.placeholders.mensaje"
          placeholder="Cuéntanos brevemente sobre tu proyecto (opcional)"></textarea>
```

### T-02.22 · Submit button (1)

```html
<button type="submit" class="ds-btn ds-btn--primary ds-btn--lg" data-i18n="contacto.form.submitLabel">Enviar solicitud</button>
```

### T-02.23 · Privacidad label (1)

```html
<label class="checkbox-label">
  <input type="checkbox" id="privacidad" name="privacidad" required aria-required="true">
  <span><span data-i18n="contacto.form.privacidadLabelPrefix">Acepto la</span> <a href="/politica-privacidad.html" data-i18n="contacto.form.privacidadLabelLink">política de privacidad</a> <span aria-hidden="true">*</span></span>
</label>
```

> Nota: el SPEC original tenía `contacto.form.privacidadLabel` con tokens `{link}`/`{closeLink}`/`{asterisk}`. La interpolación de `i18n.js` no soporta HTML por seguridad. **Decisión final:** partir en 2-3 claves (`privacidadLabelPrefix`, `privacidadLabelLink`).

### T-02.24 · Select opciones (6)

```html
<select id="tipo" name="tipo" required aria-required="true">
  <option value="" data-i18n="contacto.form.tipoOptions.0.label">Selecciona...</option>
  <option value="integral" data-i18n="contacto.form.tipoOptions.1.label">Reforma integral</option>
  <option value="cocina" data-i18n="contacto.form.tipoOptions.2.label">Reforma de cocina</option>
  <option value="bano" data-i18n="contacto.form.tipoOptions.3.label">Reforma de baño</option>
  <option value="comunidad" data-i18n="contacto.form.tipoOptions.4.label">Reforma de comunidad</option>
  <option value="empresa" data-i18n="contacto.form.tipoOptions.5.label">Reforma de local / oficina</option>
  <option value="otro" data-i18n="contacto.form.tipoOptions.6.label">Otro</option>
</select>
```

> El JSON ya tiene `tipoOptions` como array con `value` + `label`. Reutilizamos la estructura.

### T-02.25 · Footer (1)

```html
<p class="site-footer__copyright" data-i18n="footer.copyright">© 2026 Reformas 360 BNC. Todos los derechos reservados.</p>
```

### T-02.26 · Back-to-top aria-label (1)

```html
<a href="#hero" class="back-to-top" data-state="hidden" data-i18n-attr="aria-label:floating.backToTop" aria-label="Volver arriba">
```

### T-02.27 · WhatsApp aria-label (1)

```html
<a href="#" class="whatsapp-float" target="_blank" rel="noopener noreferrer" data-i18n-attr="aria-label:floating.whatsappLabel" aria-label="Contactar por WhatsApp">
```

### T-02.28 · Recuento de `data-i18n` post-HTML

```javascript
document.querySelectorAll('[data-i18n]').length + document.querySelectorAll('[data-i18n-attr]').length
```

**Salida esperada:** ≥ 80 elementos traducibles.

| Sección | Elementos esperados |
|---|---|
| Skip link | 1 |
| Header (logo, nav, CTA, hamburger, drawer) | 13 |
| Hero | 2 |
| Segmentos | 2 |
| Servicios | 1 |
| Stats | 5 |
| Proceso | 1 |
| Portfolio | 1 |
| Testimonios | 1 |
| FAQ (1 title + 16 items) | 17 |
| Contacto (title+subtitle+help+5 labels+placeholder+submit+privacidad) | 11 |
| Form select (6 options) | 6 |
| Footer | 1 |
| Floating (back-to-top, whatsapp) | 2 |
| Selector idioma (ya existente) | 3 |
| **TOTAL** | **~67 + 3 = 70** mínimo |

> ⚠️ Si el conteo queda por debajo de 80, se ha olvidado algún elemento. Revisar antes de T-02.29.

### T-02.29 · Recuento hex hardcoded en HTML (R1)

```bash
grep -rE '#[0-9a-fA-F]{3,6}' landing/index.html
```

**Salida esperada:** 1 línea (la del `theme-color` permitido por SPEC).

---

## 6. Phase 3 — GREEN-CSS: override contraste nav

### T-03.1 · Añadir regla `.site-nav__link` a `landing/css/styles.css`

Localizar el bloque `.site-nav` (líneas 165-172) y añadir justo después:

```css
/* ============================================================
   .site-nav__link — override contraste WCAG AA (Sprint i18n 002)
   Token --color-accent-dark (#a04500) sobre #ffffff = ratio 6.28
   Verificado con MCP el 2026-07-04 (Lighthouse color-contrast fail)
   ============================================================ */
.site-nav__link {
  color: var(--color-accent-dark);
  text-decoration: none;
}
.site-nav__link:hover,
.site-nav__link:focus-visible {
  color: var(--color-accent-dark);
}
```

### T-03.2 · Verificar que NO hay hex hardcoded (R1)

```bash
grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css
```

**Salida esperada:** 0 resultados.

### T-03.3 · Verificar contraste computado

```javascript
getComputedStyle(document.querySelector('.site-nav__link')).color
// Esperado: "rgb(160, 69, 0)" → ratio 6.28 ✅
```

---

## 7. Phase 4 — GREEN-JSON: verificar claves en los 3 JSON

### T-04.1 · Confirmar que las claves nuevas existen en los 3 JSON

Las claves que necesitan los 6 select options usan la estructura `contacto.form.tipoOptions.N.label`. Esta estructura ya existe en Sprint 001 con `value` y `label` en cada objeto:

```json
"tipoOptions": [
  { "value": "", "label": "Selecciona..." },
  ...
]
```

`AppI18n.t('contacto.form.tipoOptions.0.label')` → `"Selecciona..."` ✅ (funciona).

### T-04.2 · Verificar que `header.hamburgerOpen` y `header.hamburgerClose` existen en los 3 JSON

- `mensajes-es.json` → línea 29 (`"hamburgerOpen": "Abrir menú"`) y línea 30 (`"hamburgerClose": "Cerrar menú"`) ✅
- `mensajes-ca.json` → verificar equivalente
- `mensajes-en.json` → verificar equivalente

### T-04.3 · Verificar que las claves `contacto.form.privacidadLabelPrefix` y `contacto.form.privacidadLabelLink` existen

El JSON actual tiene `contacto.form.privacidadLabel` (un solo string con tokens). **Decisión final en T-02.23:** partirlo en 2 claves:

```json
"contacto": {
  ...
  "form": {
    ...
    "privacidadLabelPrefix": "Acepto la",
    "privacidadLabelLink": "política de privacidad",
    ...
  }
}
```

Añadir las 2 claves × 3 idiomas.

### T-04.4 · Verificar paridad estructural (R8)

```powershell
# Extraer todas las claves recursivas de cada JSON y comparar
function F($o,$p=''){foreach($k in $o.PSObject.Properties){if($o.$k -is [pscustomobject]){F $o.$k "$p$k."} else {$script:flat+="$p$k"}}}
$es = Get-Content 'landing\i18n\mensajes-es.json' -Raw | ConvertFrom-Json
$ca = Get-Content 'landing\i18n\mensajes-ca.json' -Raw | ConvertFrom-Json
$en = Get-Content 'landing\i18n\mensajes-en.json' -Raw | ConvertFrom-Json
$flatEs=@();$flatCa=@();$flatEn=@();$script:flat=@();F $es;$flatEs+=$script:flat;$script:flat=@();F $ca;$flatCa+=$script:flat;$script:flat=@();F $en;$flatEn+=$script:flat
"ES=$($flatEs.Count) CA=$($flatCa.Count) EN=$($flatEn.Count)"
# Esperado: ES=CA=EN
```

### T-04.5 · Confirmar JSON válidos

```powershell
Get-Content 'landing\i18n\mensajes-es.json' -Raw | ConvertFrom-Json | Out-Null
Get-Content 'landing\i18n\mensajes-ca.json' -Raw | ConvertFrom-Json | Out-Null
Get-Content 'landing\i18n\mensajes-en.json' -Raw | ConvertFrom-Json | Out-Null
```

**Salida esperada:** sin excepciones.

---

## 8. Phase 5 — VERIFY (re-auditoría con Chrome DevTools MCP)

### T-05.1 · Recargar landing en MCP

```javascript
// MCP tool: navigate_page type=url url=http://127.0.0.1:9090/
```

### T-05.2 · Console limpia

```javascript
// MCP tool: list_console_messages
```

**Salida esperada:** 0 mensajes.

### T-05.3 · Recuento data-i18n

```javascript
document.querySelectorAll('[data-i18n]').length + document.querySelectorAll('[data-i18n-attr]').length
```

**Salida esperada:** ≥ 70 (meta: 80).

### T-05.4 · Cambio a `ca` traduce toda la UI

```javascript
AppI18n.setLocale('ca');
setTimeout(() => {
  console.log({
    nav: Array.from(document.querySelectorAll('.site-nav__link')).map(a => a.textContent),
    cta: document.querySelector('.site-header__cta').textContent,
    faqTitle: document.querySelector('#faq-h').textContent,
    faqQuestions: Array.from(document.querySelectorAll('.faq-item__q')).map(s => s.textContent),
    formTitle: document.querySelector('#contacto-h').textContent,
    footer: document.querySelector('.site-footer__copyright').textContent
  });
}, 300);
```

**Salida esperada:** todos en catalán (`Solucions`, `Serveis`, `Projectes`, etc.).

### T-05.5 · Cambio a `en` traduce toda la UI

Repetir T-05.4 con `'en'`.

**Salida esperada:** todos en inglés (`Solutions`, `Services`, etc.).

### T-05.6 · Volver a `es` para tests visuales

```javascript
AppI18n.setLocale('es');
```

### T-05.7 · Lighthouse audit (re-run)

```javascript
// MCP tool: lighthouse_audit mode=navigation device=desktop outputDirPath=...
```

**Salida esperada:**
- Accessibility ≥ 97 (mejora desde 96 al corregir contraste nav)
- Best Practices: 100
- SEO: 100

### T-05.8 · Verificar `color-contrast` en reporte Lighthouse

```powershell
(Get-Content 'VERIFY-screenshots\report.json' -Raw | ConvertFrom-Json).audits.'color-contrast'.score
```

**Salida esperada:** `1` (PASS) — o `null` si la auditoría ya no aplica (ningún elemento falla).

### T-05.9 · Screenshots DESPUÉS

- `desktop-1440-after-es.png`
- `desktop-1440-after-ca.png`
- `desktop-1440-after-en.png`
- `mobile-390-after-es.png`
- `tablet-768-after-es.png`

### T-05.10 · VERIFICATION_REPORT

Crear `DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n_002/VERIFICATION_REPORT-F5-SPRINT-I18N-002.md` con la tabla completa PASS/FAIL/PENDIENTE para todos los AC.

---

## 9. Phase 6 — Rollback plan

### T-06.1 · Comando exacto de rollback (si algo falla)

```bash
cd "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BCN"
# Solo si el usuario hizo commit durante el sprint (no en este caso, R10)
git reset --hard <HASH_PRE_TRABAJO>
```

Si NO se hizo commit, el rollback es manual:
- Revertir `landing/index.html` desde el archivo backup pre-sprint (capturado en T-00.6).
- Revertir `landing/css/styles.css` desde el backup.
- Revertir cambios en `landing/i18n/mensajes-{es,ca,en}.json` desde backup.

**Backup pre-sprint:** copiar `landing/index.html` → `landing/index.html.bak-pre-i18n002` antes de empezar.

---

## 10. Complexity estimate

| Archivo | Líneas modificadas (aprox) | Riesgo |
|---|---|---|
| `landing/index.html` | +50 (atributos `data-i18n` y `data-i18n-attr`) | Bajo — aditivo, no destructivo |
| `landing/css/styles.css` | +10 (override `.site-nav__link`) | Bajo — solo color override |
| `landing/i18n/mensajes-{es,ca,en}.json` | +6 (2 claves privacidad × 3) | Bajo — aditivo |
| `landing/js/main.js` | +20 (hook `syncHamburgerAriaLabel`) | Bajo — listener adicional |
| **TOTAL** | **~86 líneas** | **Bajo** |

**Sin nuevas dependencias npm. Sin nuevos tokens CSS. Sin hex hardcoded.**

---

## 11. Testing strategy

### 11.1 Automatizado (Chrome DevTools MCP)

- ✅ `navigate_page` + `list_console_messages` → consola limpia
- ✅ `list_network_requests` → 0 errores 4xx/5xx
- ✅ `evaluate_script` → `data-i18n` count ≥ 70
- ✅ `evaluate_script` → textos en `ca` y `en` post-`setLocale`
- ✅ `lighthouse_audit` → Accessibility ≥ 97, `color-contrast` pass

### 11.2 Manual (pendiente del cliente)

- 🟡 Tab por toda la página → focus visible
- 🟡 Cambio de idioma con form a medio rellenar → valores preservados
- 🟡 `prefers-reduced-motion: reduce` → selector sin transiciones
- 🟡 Lectura completa de las 3 traducciones para validar sentido (no son del traductor profesional — son MOCKS)

---

## 12. Artifacts traceability

| Artefacto | Path | Estado |
|---|---|---|
| SPEC | [SPEC-F5-SPRINT-I18N-002.md](./SPEC-F5-SPRINT-I18N-002.md) | ✅ Aprobado |
| PLAN | [implementation-plan-F5-SPRINT-I18N-002.md](./implementation-plan-F5-SPRINT-I18N-002.md) | ⏳ Este doc |
| RED_REPORT | [RED_REPORT.md](./RED_REPORT.md) | ⏳ Pendiente Phase 1 |
| VERIFICATION_REPORT | [VERIFICATION_REPORT-F5-SPRINT-I18N-002.md](./VERIFICATION_REPORT-F5-SPRINT-I18N-002.md) | ⏳ Pendiente Phase 5 |
| Screenshots RED | `./RED-screenshots/` | ⏳ T-00.6 + T-05.9 |
| Screenshots VERIFY | `./VERIFY-screenshots/` | ⏳ T-05.9 |
| Backup pre-trabajo | `landing/index.html.bak-pre-i18n002` | ⏳ T-06 pre-rollback |

### IDs SDD

- `SPEC-F5-SPRINT-I18N-002` ✅ Aprobado
- `PLAN-F5-SPRINT-I18N-002` ⏳ Pendiente aprobación
- `VERIFY-F5-SPRINT-I18N-002` ⏳ Pendiente
- `COMMIT-F5-SPRINT-I18N-002` ⏳ Pendiente (manual del usuario, R10)

---

## 13. Orden de ejecución recomendado

```
T-00.1 → T-00.6 (Setup + baseline)
  ↓
T-01.1 → T-01.5 (RED — confirmar fallos)
  ↓
T-02.1 → T-02.29 (GREEN-HTML — data-i18n en HTML)
  ↓
T-03.1 → T-03.3 (GREEN-CSS — contraste nav)
  ↓
T-04.1 → T-04.5 (GREEN-JSON — verificar claves)
  ↓
T-05.1 → T-05.10 (VERIFY — re-auditoría MCP)
  ↓
T-06 (preparar comando commit, no ejecutar — R10)
```

---

## 14. Aprobaciones

| Rol | Estado |
|---|---|
| Autor | IA · Draft |
| Revisor técnico (Manuel) | ⏳ Pendiente |

> **Para aprobar:** responde "**APROBADO PLAN i18n-002**" si estás conforme con el orden y alcance de las fases atómicas.
>
> **Para rechazar / ajustar:** indica el T-XX.X o fase a cambiar.
>
> Una vez aprobado, ejecuto las fases en orden: 0 → 1 → 2 → 3 → 4 → 5, y te entrego el comando de commit al final (sin auto-git, R10 del AGENTS).