# SPEC · F5 SPRINT i18n (002) — Correctivo de cobertura y contraste WCAG

> **Cierra los 2 fallos materiales detectados en la auditoría del Sprint i18n-001 (Chrome DevTools MCP, 2026-07-04):**
> 1. Cobertura de `data-i18n` real en `index.html` (Sprint 001 construyó la infraestructura pero NO conectó el HTML).
> 2. Contraste WCAG AA en `.site-nav__link` (naranja `#d35400` sobre blanco = 4.17, necesita ≥ 4.5).
>
> Estado: **DRAFT v1** · Pendiente de aprobación · Antes de pasar a PLAN.

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-I18N-002 |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-04 |
| **Autor** | IA · tras auditoría con Chrome DevTools MCP |
| **Framework** | SDD v1.2 ([sdd-framework-v1-2](file:///c:/Users/manue/.trae/Skills/sdd-framework-v1-2/SKILL.md)) |
| **Sprint previo** | F5 Sprint 01 ✅ + F5 Sprint i18n-001 ⚠️ (infraestructura ✅, cobertura ❌) |
| **Sprint siguiente (tras este)** | Sprint 02 Header+Hero (vuelve a estar desbloqueado tras cerrar este) |
| **Origen** | [VERIFICATION_REPORT-F5-SPRINT-I18N-001.md §10](../../Implementacion_F5_Sprint_i18n/VERIFICATION_REPORT-F5-SPRINT-I18N-001.md) |

---

## 1. DISCOVER

### 1.1 Problem statement

La auditoría con Chrome DevTools MCP (2026-07-04) encontró **2 fallos materiales** que bloquean el cierre del Sprint i18n y, por extensión, el inicio del Sprint 02:

**Fallo A · Cobertura de traducción (severidad 🔴 P0)**
El Sprint i18n-001 construyó correctamente la **infraestructura** (`AppI18n`, `setLocale`, `localStorage`, 4 hreflang, 3 JSON-LD, hook WhatsApp, hook form errors). Pero **no conectó la infraestructura con el HTML**. Resultado: solo **3 elementos** del HTML tienen `data-i18n` (los 3 botones del selector de idioma). El resto de la landing — nav, hero, secciones, FAQ (8 preguntas), form (labels + opciones), footer, floating buttons — tiene el texto **hardcoded en castellano** directamente en `index.html`. Al cambiar a `ca` o `en`, la UI sigue 100% en castellano.

El **JSON `mensajes-es.json` ya contiene las claves necesarias** para la mayoría de strings (`header.nav.*`, `contacto.form.labels.*`, `contacto.form.tipoOptions.*`, `footer.copyright`, `floating.backToTop`, `floating.whatsappLabel`, etc.). No hay trabajo de traducción adicional — solo **marcado + aplicación en runtime**.

Esto incumple el SPEC §1.2 G2 ("Cobertura de traducción 100% — 0 strings hardcoded") y el DoD-6 ("Cambio de idioma actualiza todos los strings traducibles sin recarga").

**Fallo B · Contraste WCAG AA en nav (severidad 🔴 P0)**
Lighthouse desktop reporta 11 elementos `.site-nav__link` con contraste insuficiente:
- Foreground: `rgb(211, 84, 0)` = `#d35400` (token `--color-accent`)
- Background: `rgb(255, 255, 255)` = `#ffffff`
- Ratio medido: **4.17:1**
- Mínimo WCAG AA (texto normal < 18pt): **4.5:1**
- **Falla por 0.33 puntos**

El token `--color-accent-dark: #a04500` ya existe en `tokens.css` (línea 25) y sobre `#ffffff` da ratio **6.28:1** (cumple AA e incluso AAA para texto normal). Es la solución limpia sin cambiar tokens del design system (R11 del AGENTS).

Esto incumple el DoD-10 ("axe DevTools: 0 issues serious/critical") del SPEC original.

### 1.2 Goals (objetivos medibles)

| # | Goal | Métrica de éxito |
|---|---|---|
| G1 | Cobertura 100% de `data-i18n` en `index.html` para todos los textos traducibles visibles | `document.querySelectorAll('[data-i18n]').length >= 80` (medido en runtime tras cambio) |
| G2 | Cambio a `ca` o `en` traduce toda la UI | Snapshot post-cambio muestra textos catalanes/ingleses en nav, secciones, FAQ, form, footer |
| G3 | Contraste WCAG AA en nav links | Lighthouse `color-contrast` score = 1 (pass) en desktop |
| G4 | Sin regresión en infraestructura Sprint 001 | Selector, persistencia, SEO, JSON-LD, hooks JS siguen pasando los AC de §10.1 del VERIFY |
| G5 | Sin nuevas dependencias, sin hex hardcoded fuera de tokens | grep anti-hex = 0 resultados |

### 1.3 Constraints

| # | Constraint | Origen |
|---|---|---|
| C1 | No tocar `theme/tokens.css` ni `theme/components.css` del design system (F4) | AGENTS.md R11 |
| C2 | Mantener la API `AppI18n` existente | Sprint i18n-001 ya cerrado a nivel API |
| C3 | Compatibilidad con `data-i18n-attr="aria-label:key"` para el selector | ya implementado en Sprint 001 (línea 238 de `index.html`) |
| C4 | Sin nuevos archivos de tokens | solo se modifica `styles.css` (section-level overrides) |
| C5 | Sin emojis en el código | AGENTS.md R7 |
| C6 | `prefers-reduced-motion` respetado | AGENTS.md R8 |
| C7 | Los 3 breakpoints (390/768/1024) funcionan | AGENTS.md R9 |
| C8 | Textos en `mensajes-*.json` son MOCKS — solo cambia el HTML para que los use | acordado en Sprint 001 |

### 1.4 Dependencies

| # | Dependencia | Estado | Notas |
|---|---|---|---|
| D1 | `landing/js/i18n.js` funcionando | ✅ Cerrado Sprint 001 | `AppI18n.t(key)` + auto-aplicación de `[data-i18n]` en `setLocale` |
| D2 | `landing/i18n/mensajes-{es,ca,en}.json` con ~70 claves | ✅ Cerrado Sprint 001 | cubren todo el contenido visible de Sprint 01 |
| D3 | `landing/index.html` con 3 `data-i18n` | ⚠️ Necesita extenderse | objeto de este sprint |
| D4 | `landing/css/styles.css` con clase `.site-nav__link` sin estilos | ⚠️ Necesita color correcto | objeto de este sprint |
| D5 | Token `--color-accent-dark: #a04500` | ✅ Existe en `tokens.css` | ratio 6.28 sobre blanco |

### 1.5 Edge cases

| Escenario | Comportamiento esperado |
|---|---|
| Cambio de idioma mientras el form tiene datos rellenados | Los `value` de los inputs NO se tocan; solo cambian labels, placeholders, options |
| Cambio de idioma con un `<details>` del FAQ abierto | El estado abierto/cerrado se preserva; cambia el texto de la pregunta/respuesta |
| Cambio de idioma con el selector de proyecto abierto | Las `<option>` se reescriben; la selección actual se mantiene por `value` |
| Idioma del navegador = `fr-FR` (no soportado) | Ya cubierto por Sprint 001 → fallback a `es` |
| `data-i18n` apunta a una key que no existe | `i18n.js` ya registra `console.warn` (no rompe) |
| El usuario tiene 8 FAQs pero solo 7 marcados como `data-i18n` | El 7º se queda en castellano (gap visible). SPEC exige 100% |
| El `select.tipo` no tiene `data-i18n-options` para los `<option>` | Hay que inventar el patrón. **Decisión Sprint 002:** usar `data-i18n-attr="label:contacto.form.tipoOptions.N.label"` por cada option con índice N hardcoded en el HTML |

### 1.6 Definition of Done

- [ ] DoD-1 SPEC aprobada por Manuel
- [ ] DoD-2 PLAN aprobado por Manuel
- [ ] DoD-3 `index.html` con `data-i18n` en todos los textos traducibles (≥ 80 elementos)
- [ ] DoD-4 Cambio a `ca` o `en` traduce la landing entera (verificado con snapshot del DOM)
- [ ] DoD-5 Lighthouse `color-contrast` pasa con 0 elementos fallidos en desktop
- [ ] DoD-6 Consola limpia tras cambio de idioma (0 errors, 0 warnings)
- [ ] DoD-7 `prefers-reduced-motion` sigue respetado (no se han añadido animaciones)
- [ ] DoD-8 Sin regresión en los 5 AC ✅ de §10.1 del VERIFY anterior (selector, setLocale, localStorage, hreflang, JSON-LD)
- [ ] DoD-9 VERIFICATION_REPORT-F5-SPRINT-I18N-002.md generado
- [ ] DoD-10 Comando commit preparado (manual, R13 AGENTS)

---

## 2. SPEC

### 2.1 Purpose

Cerrar el Sprint i18n-001 corrigiendo los 2 fallos materiales detectados en la auditoría Chrome DevTools del 2026-07-04. Resultado esperado: la landing **realmente multiidioma** (no solo la infraestructura) y **WCAG AA compliant** en todos los elementos interactivos.

### 2.2 Scope (IN)

1. **Marcado `data-i18n` en `landing/index.html`** para todos los textos traducibles visibles:
   - Skip link (`Saltar al contenido principal`)
   - Header: logo name, 6 nav links, CTA "Presupuesto gratis", aria-labels de hamburger/drawer
   - Selector de idioma: aria-label del botón (ya está con `data-i18n-attr`)
   - Hero section: title + subtitle (placeholders que serán Sprint 02, pero con `data-i18n` para que el sistema los gestione)
   - Segmentos: title + subtitle
   - Servicios: title
   - Stats: title + 4 labels
   - Proceso: title
   - Portfolio: title
   - Testimonios: title
   - FAQ: title + 8 preguntas + 8 respuestas
   - Contacto: title + subtitle + form help + 5 labels + placeholder textarea + error genérico + success + submit button + privacidad label + 6 options del select
   - Footer: copyright
   - Floating: aria-labels de back-to-top y WhatsApp
2. **Override en `landing/css/styles.css`** para `.site-nav__link`:
   - `color: var(--color-accent-dark);` (token existente `#a04500`, ratio 6.28)
   - Mantener `text-decoration: none` y peso de fuente normal
3. **Re-auditoría con Chrome DevTools MCP** para convertir los 8 🟡 / ❌ del VERIFY anterior a ✅

### 2.3 Scope (OUT)

1. **No tocar** `theme/tokens.css` ni `theme/components.css` (F4 cerrado y aprobado).
2. **No añadir** nuevos tokens. Solo consumir `--color-accent-dark` que ya existe.
3. **No traducir** el contenido real de las FAQ answers que el cliente cambiará en F7 — los MOCKS actuales sirven para verificar la infraestructura, no son la copia final.
4. **No tocar** la lógica de `i18n.js` (auto-aplicación de `[data-i18n]` ya funciona).
5. **No tocar** el JSON-LD de FAQPage (sus preguntas/respuestas en castellano son MOCKS que F7 actualizará — no son `data-i18n` traducibles porque Google indexa la página en un solo idioma por URL). **Aclaración explícita de alcance:** el HTML FAQ (los 8 `<details>` con su `<summary>` + `<p>` visible en la landing) **SÍ** se traduce via `data-i18n`; el JSON-LD `FAQPage.mainEntity` dentro del `<script type="application/ld+json">` en `<head>` **NO** se traduce (es schema.org markup, no UI visible, y Google indexa 1 idioma por URL).
6. **No migrar** las stats a `client-data.json` (eso es Sprint 03).
7. **No arreglar** el `<select>` que muestra `invalid="true"` en init (eso es un fix del Sprint 01 form-handler, scope separado).
8. **No traducir el JSON-LD FAQPage** (ver punto 5 — pertenece a `<head>`, no a UI).

### 2.4 Inputs / Outputs

**Inputs:**
- `landing/index.html` actual (1 página, 489 líneas)
- `landing/css/styles.css` actual (section-level overrides)
- `landing/css/vendor/tokens.css` (source of truth de colores)
- `landing/i18n/mensajes-{es,ca,en}.json` (claves de traducción, ~70 cada uno)
- `landing/js/i18n.js` (runtime que aplica `data-i18n` automáticamente)
- `VERIFICATION_REPORT-F5-SPRINT-I18N-001.md §10` (lista concreta de lo que falla)

**Outputs:**
- `landing/index.html` con ≥ 80 atributos `data-i18n` (incluyendo los actuales 3)
- `landing/css/styles.css` con regla `.site-nav__link { color: var(--color-accent-dark); }`
- `DOCS/05_Proyecto/Implementacion_F5_Sprint_i18n_002/VERIFICATION_REPORT-F5-SPRINT-I18N-002.md` con la re-auditoría

### 2.5 Comportamiento esperado

**Comportamiento A · Cambio de idioma:**
1. Usuario hace click en `lang-toggle` → menú con 3 opciones.
2. Click en `Català` → `AppI18n.setLocale('ca')` se ejecuta.
3. `setLocale` actualiza:
   - `<html lang="ca">`
   - Atributo `aria-selected` del botón seleccionado
   - **Todos los `[data-i18n]` del HTML** → buscan su clave en `mensajes-ca.json` → `textContent` actualizado
   - **Atributos `data-i18n-attr="attr:key"`** → buscan la clave → actualizan el atributo
   - Dispara evento `app:localechange` para que hooks JS (`whatsapp.js`, `form-handler.js`) actualicen sus strings internos
4. Sin recarga. Sin parpadeo. Sin errores en consola.

**Comportamiento B · Contraste nav:**
1. Página renderiza.
2. Lighthouse mide contraste de `.site-nav__link`.
3. Foreground `#a04500`, background `#ffffff` → ratio **6.28:1** → ✅ PASS WCAG AA y AAA.

### 2.6 Reglas de negocio

1. **Jerarquía de claves:** todas las nuevas claves siguen el patrón `section.subseccion.elemento` (snake_case para los nombres, dot.case para paths). Ej: `header.nav.segmentos`, `contacto.form.labels.email`.
2. **NO traducir** los placeholders de Sprint 02/03/04 (texto tipo "Sprint 02: H1 + subclaim + 2 CTAs...") — son notas internas que se borrarán cuando se implemente cada sprint.
3. **NO traducir** el copyright numérico `© 2026` — el año es el mismo en los 3 idiomas. Solo se traduce el texto posterior.
4. **El JSON-LD FAQPage** NO se traduce (pertenece a la página indexada, no a la UI traducible). Google rastrea 1 idioma por URL.
5. **`<meta description>` y `<title>`** NO se traducen en runtime (documentado en §5.1 del VERIFY anterior — requiere SSR, fuera de scope).

### 2.7 Estados

| Elemento | Estados |
|---|---|
| Selector idioma | cerrado / abierto |
| Botón lang-option | normal / hover / focus / `aria-selected="true"` |
| `<details>` FAQ | cerrado / abierto |
| `<select>` tipo proyecto | sin selección / con selección (el bug del `invalid` en init NO es objeto de este sprint) |

### 2.8 Validaciones

**Automáticas (verificables con Chrome DevTools MCP):**
- `document.querySelectorAll('[data-i18n]').length >= 80`
- Tras `AppI18n.setLocale('ca')`: `document.querySelector('.site-nav__link').textContent === 'Solucions'` (catalán)
- Tras `AppI18n.setLocale('en')`: `document.querySelector('.site-nav__link').textContent === 'Solutions'` (inglés)
- Lighthouse desktop → `color-contrast` score = 1
- `list_console_messages` → 0 mensajes

**Manuales (pendientes del cliente):**
- Tab por toda la landing → focus visible
- `prefers-reduced-motion: reduce` → selector sin transiciones
- Cambio de idioma con form a medio rellenar → valores preservados

### 2.9 Errores esperados

| Error | Comportamiento |
|---|---|
| `data-i18n` con clave inexistente | `textContent` = la clave literal + `console.warn` (gestionado por `i18n.js`) |
| `localStorage` no disponible (Safari incognito) | Fallback a `navigator.language` (gestionado por `i18n.js`) |
| `fetch()` falla en `mensajes-XX.json` | `i18n.js` ya carga `mensajes-es.json` como fallback (gestionado) |
| Cambio de idioma mientras un `<details>` está animando | `i18n.js` no toca el atributo `open`, solo `textContent` (no rompe) |

### 2.10 Casos limite

| Caso | Resultado esperado |
|---|---|
| 8 FAQs con preguntas largas (>80 chars) en `ca` | Caben en el summary sin truncamiento (CSS ya tiene line-clamp si hace falta) |
| `<select>` con 6 opciones en `en` | Traducidas via `data-i18n-attr="label:contacto.form.tipoOptions.N.label"` por cada option con índice hardcoded |
| Stats en 3 idiomas (label "años de experiencia") | La cifra numérica (`12`, `347`, `98%`, `18`) **NO se traduce** (es dato, no copy); solo el label |
| Footer copyright con `©` | El símbolo se queda; el texto cambia |

### 2.11 Test design (obligatorio antes de codigo)

**Happy path:**
- ✅ Carga `index.html` → landing en castellano
- ✅ Click en selector → menú aparece
- ✅ Click en "Català" → toda la UI cambia a catalán
- ✅ Click en "English" → toda la UI cambia a inglés
- ✅ Refresh → idioma persiste

**Edge cases:**
- ✅ Cambio de idioma rápido (3 clicks en 1s) → no race conditions, no strings mezclados
- ✅ Cambio de idioma con form a medio rellenar → valores preservados
- ✅ Cambio de idioma con FAQ abierto → estado `open` preservado
- ✅ localStorage vacío + navegador `en-GB` → fallback a `en` (no `es`)
- ✅ 8 preguntas FAQ en `ca` → todas las preguntas/respuestas se traducen
- ✅ 6 opciones del `<select>` en `en` → todas traducidas
- ✅ `.site-nav__link` color computado = `rgb(160, 69, 0)` (ratio 6.28)

**Invalid inputs:**
- ✅ `data-i18n="header.inexistente"` → texto = la clave + `console.warn` (no rompe)
- ✅ `mensajes-ca.json` corrupto → fallback a `mensajes-es.json` (gestionado por `i18n.js`)

**Regression cases:**
- ✅ Selector de idioma sigue funcionando (Sprint 001)
- ✅ `<html lang>` sigue cambiando (Sprint 001)
- ✅ 4 hreflang siguen en head (Sprint 001)
- ✅ JSON-LD `inLanguage` sigue presente (Sprint 001)
- ✅ WhatsApp pre-filled URL sigue traduciéndose (Sprint 001)
- ✅ Lighthouse Best Practices y SEO siguen 100

### 2.12 Out of scope explícito

- **No** se rediseña el header (eso es Sprint 02)
- **No** se añaden las secciones reales (hero, segmentos, etc.) — siguen siendo placeholders de Sprint 01
- **No** se actualiza el JSON-LD FAQPage para multiidioma (Google indexa 1 idioma/URL)
- **No** se migra el contenido del cliente real (eso es F7)
- **No** se modifica `theme/tokens.css` (F4 cerrado)
- **No** se añade CI/CD, build step, npm dependency

### 2.13 Principio de entrega (instrucción explícita del cliente, 2026-07-04)

> **"Traducimos incluso las FAQs de mock. Debemos entregar todo 100% funcionando con mock y ya luego si nos piden cambios cambiamos."**

Esto significa:
1. **Sí** se traducen las 8 preguntas + 8 respuestas del HTML FAQ (aunque el contenido sea MOCK).
2. Los 3 JSON (`mensajes-{es,ca,en}.json`) se pueblan con **traducciones completas** de los MOCKS — no se dejan strings vacíos ni placeholders tipo `"TODO"`.
3. La copia final del cliente (cuando llegue en F7) **reemplaza** estos MOCKS sin tocar la estructura de claves ni el HTML.
4. **No** se hacen rebajas del tipo "esto es MOCK, lo dejamos en español" — todo pasa por `data-i18n`.

---

## 3. Trazabilidad

| Artefacto | Path |
|---|---|
| SPEC actual | [SPEC-F5-SPRINT-I18N-002.md](./SPEC-F5-SPRINT-I18N-002.md) (este archivo) |
| PLAN (pendiente) | `./implementation-plan-F5-SPRINT-I18N-002.md` |
| VERIFY (pendiente) | `./VERIFICATION_REPORT-F5-SPRINT-I18N-002.md` |
| Sprint i18n-001 SPEC | [SPEC-F5-SPRINT-I18N-001.md](../../Implementacion_F5_Sprint_i18n/SPEC-F5-SPRINT-I18N-001.md) |
| Sprint i18n-001 VERIFY | [VERIFICATION_REPORT-F5-SPRINT-I18N-001.md](../../Implementacion_F5_Sprint_i18n/VERIFICATION_REPORT-F5-SPRINT-I18N-001.md) |
| Design System | [DOCS/F4/design-system.md](../../../F4/design-system.md) |
| Tokens | [DOCS/F4/theme/tokens.css](../../../F4/theme/tokens.css) |
| Task board | [DOCS/F4/task-board-f5.md](../../../F4/task-board-f5.md) |
| Source of truth contenido | [DOCS/F3/client-data.json](../../../F3/client-data.json) |

---

## 4. Aprobación

| Rol | Estado |
|---|---|
| Autor | IA · DRAFT |
| Revisor técnico (Manuel) | ⏳ Pendiente |

> **Para aprobar:** responde "**APROBADO SPEC i18n-002**" si estás conforme con el alcance (data-i18n + fix contraste nav).
> **Para rechazar / ajustar:** indica el AC o sección a cambiar.
>
> Una vez aprobado, paso a PLAN (`implementation-plan-F5-SPRINT-I18N-002.md`) con la secuencia atómica de cambios (HTML + CSS + re-auditoría MCP).