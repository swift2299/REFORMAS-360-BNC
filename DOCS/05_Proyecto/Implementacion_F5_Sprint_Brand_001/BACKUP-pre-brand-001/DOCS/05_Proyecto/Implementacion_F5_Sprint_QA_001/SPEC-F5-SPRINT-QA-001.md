# SPEC · F5 SPRINT QA-001 — Fix header responsive 768-1023px

> **Bug reportado por Manuel al cerrar Sprint 08:** el header empieza a romperse a partir de 900px de ancho y aparecen 3 vistas distintas en 768 / 767 / 766. Causa raíz: el código solo define `<768px` y `≥1024px` — el rango **768-1023 nunca se ha definido** (R9 rota).
>
> **Decisión cerrada del usuario (2026-07-05):**
> - Mantener visible el nombre del logo (`<span class="logo__name">`) en mobile, tablet y desktop. NO se oculta en ninguna vista.
> - Definir breakpoint tablet 768-1023 con layout intermedio (nav compacta + CTA compacto).
> - Hacer responsive: lo que se ajusta, se ajusta; lo que se mantiene, se mantiene.
>
> **Ampliación descubierta en RED (2026-07-05):**
> - El nombre del logo **actualmente se oculta en mobile** con `@media (max-width: 767px) { .logo__name { display: none; } }` (líneas 161-163 de `styles.css`). Esto viola directamente la decisión cerrada.
> - **Acción:** el fix amplía scope a mobile también. La regla de ocultar el nombre en mobile se elimina; se mantiene el nombre visible en las 3 vistas con `font-size` adaptativo.

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-QA-001 |
| **Versión** | 1.0 (DRAFT — pendiente aprobación) |
| **Fecha** | 2026-07-05 |
| **Autor** | IA |
| **Framework** | SDD v1.2 |
| **Fase** | F6 QA (primer sprint) |
| **Sprint previo** | Sprint 08 ✅ cerrado |
| **Sprint siguiente** | QA-002 (cross-browser + axe + Lighthouse formal) |

---

## 1. DISCOVER

### 1.1 Problem statement

**Síntoma observado por Manuel (2026-07-05):**
> "El header empieza a romperse / encogerse de más a partir de 900px de ancho y en 768, 767 y 766 hay 3 vistas diferentes. Esto no puede ser."

**Causa raíz (diagnosticada por inspección del CSS):**

Inspección de `landing/css/styles.css`:

```bash
# Reglas del header (extracto):
L161  @media (max-width: 767px)   ← mobile
L170  @media (min-width: 768px)   ← OJO: empieza aquí pero NO termina hasta el siguiente breakpoint
L196  @media (min-width: 768px) { .hamburger { display: none; } }
L266  @media (min-width: 1024px)  ← desktop
L391  @media (max-width: 767px) { .site-header__lang { display: none; } }
L939  @media (max-width: 767px) { .site-header__lang { display: none; } }
L940  @media (min-width: 768px) { .site-header__lang { display: block; } }
```

**Ruptura de R9 (regla dura):**

> *"Solo esos 3, no 900px, no 1200px intermedios."*

R9 dice:
- Mobile: `≤ 767px`
- Tablet: `768px ≤ width ≤ 1023px`
- Desktop: `≥ 1024px`

Lo que ocurre en el código:
- `< 768px` se define con `max-width: 767px` ✅
- `≥ 1024px` se define con `min-width: 1024px` ✅
- **`768-1023 no tiene media query dedicada`** → cualquier estilo que entra "en min-width: 768" se aplica a todo el rango 768-∞ sin diferenciación hasta 1024.

**Por eso en 768 / 767 / 766 hay 3 vistas:**
- 766 (< 767) → vista móvil pura
- 767 (límite estricto de `max-width: 767`) → vista móvil
- 768 (entra en `min-width: 768`) → vista "tablet" sin definir

Y a partir de 900 el header se rompe porque:
1. El hamburger se oculta (regla `min-width: 768`)
2. Entra la nav inline de 6 links
3. A 900px no hay sitio para logo + nombre + 6 links + lang + CTA → flex shrink empuja todo y la nav se parte / el nombre se parte / el CTA desborda

### 1.2 Goals (medibles)

| # | Goal | Métrica verificable |
|---|---|---|
| G1 | Header coherente en los 3 breakpoints | Captura visual 390 / 768 / 1024 / 1440 px → todas dentro del contrato del SPEC |
| G2 | Nombre del logo SIEMPRE visible | `<span class="logo__name">` con `display: inline` (o `block`) en mobile, tablet, desktop. `grep -n 'logo__name' landing/css/styles.css` → ninguna regla `display: none` |
| G3 | Definir explícitamente el rango 768-1023 | Media query `@media (min-width: 768px) and (max-width: 1023.98px)` con layout "nav compacta" |
| G4 | Sin overflow horizontal | `document.documentElement.scrollWidth <= window.innerWidth` en 390 / 768 / 900 / 1024 / 1440 px (Chrome DevTools) |
| G5 | Sin solapamiento de items | Inspección visual + medición en DevTools de coordenadas: logo, nav, lang, CTA no se solapan en ningún breakpoint |
| G6 | CTA "Presupuesto gratis" siempre visible y clickable | Visible y dentro de viewport en todos los breakpoints |
| G7 | Cumplir R9 | `grep` confirma 3 breakpoints únicos: 767, 1024 (mobile/max, tablet/min+max, desktop/min) |
| G8 | Cero hex hardcoded nuevos | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css index.html 404.html` → 0 (o solo comentarios heredados) |
| G9 | `prefers-reduced-motion` se mantiene | No nuevas animaciones; las existentes siguen desactivándose |
| G10 | Sin regresiones | FAQ, Form, Footer, i18n, WhatsApp, BTT intactos |

### 1.3 Constraints (reglas duras que aplican)

- **R1**: cero hex hardcoded fuera de `theme/tokens.css`
- **R2**: sin Tailwind (CSS puro con variables)
- **R3**: sin nuevas dependencias npm
- **R7**: sin emojis (solo SVG)
- **R8**: `prefers-reduced-motion` desactiva animaciones
- **R9**: solo 3 breakpoints (mobile ≤767, tablet 768-1023, desktop ≥1024)
- **R11**: sin nuevos tokens CSS sin pasar por F4
- **R13**: sin git commit automático (comando listo para Manuel)
- **Decisión del usuario 2026-07-05**: nombre del logo siempre visible en las 3 vistas

### 1.4 Dependencies

| # | Dependencia | Estado |
|---|---|---|
| D1 | `landing/css/styles.css` | ✅ Existe (header + lang-selector definidos en líneas 124-410, 877-940) |
| D2 | `landing/index.html` | ✅ Existe (header markup con `.site-header__inner`, `.site-header__nav`, `.site-header__cta`) |
| D3 | `landing/js/main.js` | ✅ Existe (`initDrawer()` para < 1024, header scroll shadow) |
| D4 | `landing/vendor/tokens.css` | ✅ Tokens del design system F4 |
| D5 | Chrome DevTools MCP | ✅ Activo para validación visual |

### 1.5 Edge cases

| Caso | Comportamiento esperado |
|---|---|
| Viewport 767px (límite estricto móvil) | Hamburger, nombre visible al lado del símbolo |
| Viewport 768px (entrada tablet) | Nav inline compacta, nombre visible, CTA visible |
| Viewport 900px (punto donde reportas la rotura) | Nav inline compacta sin overflow, todos los items dentro |
| Viewport 1023px (límite estricto tablet) | Igual que 768, sin desbordar |
| Viewport 1024px (entrada desktop) | Nav inline completa, mismo layout actual |
| Viewport 1440px (desktop XL) | Layout actual intacto |
| Texto del navegador +25% | Sin overflow (test accesibilidad zoom) |
| Landscape tablet 1024px+ | Mantiene layout desktop (porque ≥1024) |
| Cambio de idioma drawer abierto | Drawer sigue funcionando (regresión i18n-001) |

### 1.6 Definition of Done

- [ ] Bloque responsive del header reorganizado en 3 vistas claras: mobile (≤767) / tablet (768-1023) / desktop (≥1024)
- [ ] Nombre del logo visible en las 3 vistas
- [ ] Cero overflow horizontal en 390 / 768 / 900 / 1024 / 1440
- [ ] Cero solapamiento de items en los 5 viewports de prueba
- [ ] Capturas antes/después en `RED-screenshots/` y `VERIFY-screenshots/`
- [ ] Cero hex hardcoded nuevos (verificado con grep)
- [ ] `prefers-reduced-motion: reduce` desactiva animaciones nuevas si las hubiera
- [ ] Sin regresiones en FAQ / Form / Footer / i18n / WhatsApp / BTT
- [ ] Sin nuevos tokens (no se introducen `--space-*` ni colores nuevos)

---

## 2. SPEC (detalle técnico)

### 2.1 Estado actual vs estado objetivo

#### 2.1.1 Header mobile (≤767px) — AMPLIACIÓN (RED descubrió bug)

```
[🍔]  [logo símbolo]  [Reformas 360 BNC]              [CTA Presupuesto]
                                     ↑ siempre visible (FIX: antes display:none)
- Hamburger visible (botón ☰)
- Logo: símbolo + nombre a la derecha del símbolo **← NOMBRE VISIBLE (nuevo)**
- CTA: compacto (Sprint 08 fix: 140px @ 390px viewport)
```

**Cambio en mobile (nuevo, descubierto en RED):**

```css
/* ANTES (styles.css L161-163) */
@media (max-width: 767px) {
  .logo__name { display: none; }   /* ❌ viola decisión usuario */
}

/* DESPUÉS — eliminar display:none, encoger con text-sm */
@media (max-width: 767px) {
  .logo__name {
    font-size: var(--text-sm);     /* 14px en lugar de 18px */
  }
}
```

**Justificación del ancho a 390px:**
- Logo símbolo: 32px
- Logo__name a 14px Montserrat Bold: ~150px ("Reformas 360 BNC")
- gap (space-2): 8px
- **Subtotal logo: ~190px**
- Hamburger: 44px (tap target WCAG)
- Gap entre bloque izquierdo y derecho: space-4 = 16px
- CTA compacto Sprint 08: 140px + padding interno
- **Total en 390px:** 44 + 16 + 190 + 16 + 140 = ~406px → SOBRA (~-16px)

**Mitigación:** en mobile, mantener hamburger + logo + nombre + CTA con padding interno `--container-padding` reducido (ya es estándar `--space-4` = 16px cada lado = 32px). Si medición visual muestra overflow → añadir `flex-shrink: 1` al logo__name.

#### 2.1.2 Header tablet (768-1023px) — DEFINIR (NUEVO)

**Justificación del layout:**

A 900px de ancho, el viewport no tiene espacio para:
- Logo símbolo (~40px) + nombre completo "Reformas 360 BNC" (~180px a 16px bold)
- Nav inline con 6 links (~420px a 14px)
- Lang-selector (~50px)
- CTA "Presupuesto gratis" (~160px)

**Total teórico:** 40 + 180 + 420 + 50 + 160 = **850px + gaps** (~24px × 4) = **~950px** → no entra en 900px.

**Estrategia (responsive, no recortar):**

| Elemento | Estrategia en 768-1023 |
|---|---|
| Logo símbolo | Igual (40px) |
| **Nombre del logo** | **Se mantiene visible** (Montserrat Bold, pero `font-size: var(--text-base)` ~14px en lugar de 16px para caber) |
| Nav | Compacta: 4 links principales visibles + menú "Más" o reducir a navegación icon-only |
| Lang-selector | Igual (compacto) |
| CTA "Presupuesto gratis" | Compacto (similar al mobile, ~140px) |

**CSS objetivo (a añadir):**

```css
/* === Sprint QA-001: header tablet 768-1023 === */
@media (min-width: 768px) and (max-width: 1023.98px) {
  .site-header__inner {
    gap: var(--space-3);  /* reducir gaps */
  }
  .logo__name {
    font-size: var(--text-base);  /* ~14px vs ~16px desktop */
  }
  .site-header__nav .nav-link {
    padding: var(--space-2) var(--space-2);  /* reducir padding */
    font-size: var(--text-sm);  /* 14px vs 16px */
  }
  /* Ocultar links menos prioritarios (decisión: 2 últimos) */
  .site-header__nav .nav-link[data-priority="secondary"] {
    display: none;
  }
  .site-header__cta {
    padding: var(--space-2) var(--space-3);
    font-size: var(--text-sm);
  }
}
```

**Decisión de qué links priorizar:**

En `landing/index.html`, marcar los nav links con `data-priority`:

```html
<nav class="site-header__nav">
  <a href="#inicio"      class="nav-link" data-priority="primary">Inicio</a>
  <a href="#servicios"   class="nav-link" data-priority="primary">Servicios</a>
  <a href="#portfolio"   class="nav-link" data-priority="primary">Portfolio</a>
  <a href="#testimonios" class="nav-link" data-priority="primary">Testimonios</a>
  <a href="#contacto"    class="nav-link" data-priority="secondary">Contacto</a>
  <a href="#faq"         class="nav-link" data-priority="secondary">FAQ</a>
</nav>
```

En tablet 768-1023: ocultar `secondary` → quedan 4 links + logo + lang + CTA.

#### 2.1.3 Header desktop (≥1024px) — MANTIENE

```
[logo símbolo]  [Reformas 360 BNC]  [Inicio Servicios Portfolio Testimonios Contacto FAQ]  [🌐 ES]  [CTA Presupuesto]
```

Layout actual intacto, todas las reglas `min-width: 1024px` se mantienen.

### 2.2 Cambio en `landing/index.html`

Marcar cada `<a class="nav-link">` con `data-priority="primary"` o `"secondary"`. **Cero cambio de copy, cero cambio de href.**

### 2.3 Cambio en `landing/css/styles.css`

Añadir una sola media query nueva + ajustar la regla global que actualmente se aplica a "≥768" sin tope superior:

```css
/* === Sprint QA-001: header tablet 768-1023 === */
@media (min-width: 768px) and (max-width: 1023.98px) {
  /* (reglas detalladas arriba) */
}
```

**NO se elimina** ninguna regla existente — se añade especificidad al rango tablet.

### 2.4 Cambio en `landing/js/main.js`

**Ninguno.** El header en tablet mantiene la misma estructura, sin drawer ni toggle nuevo.

### 2.5 Comportamiento esperado por viewport

| Viewport | Hamburger | Logo símbolo | Nombre logo | Nav inline | Lang | CTA |
|----------|-----------|--------------|-------------|------------|------|-----|
| 360px | ✅ visible | ✅ | ✅ pequeño | oculto | oculto (en drawer) | compacto |
| 390px | ✅ visible | ✅ | ✅ pequeño | oculto | oculto (en drawer) | compacto |
| 767px | ✅ visible | ✅ | ✅ pequeño | oculto | oculto (en drawer) | compacto |
| **768px** | ❌ oculto | ✅ | ✅ base | **4 links** | ✅ | compacto |
| 900px | ❌ oculto | ✅ | ✅ base | **4 links** | ✅ | compacto |
| 1023px | ❌ oculto | ✅ | ✅ base | **4 links** | ✅ | compacto |
| **1024px** | ❌ oculto | ✅ | ✅ heading | **6 links** | ✅ | normal |
| 1440px | ❌ oculto | ✅ | ✅ heading | **6 links** | ✅ | normal |

---

## 3. TEST DESIGN

### 3.1 Happy path

| Test ID | Test | Pasos | Esperado |
|---------|------|-------|----------|
| T-01 | Viewport 390px | DevTools responsive → 390 | Hamburger + logo + nombre + CTA compacto, sin overflow |
| T-02 | Viewport 767px | DevTools → 767 | Idéntico a T-01 |
| T-03 | Viewport 768px | DevTools → 768 | Nav inline 4 links + logo + nombre + lang + CTA compacto |
| T-04 | Viewport 900px | DevTools → 900 | Todo cabe sin overflow ni solapamiento |
| T-05 | Viewport 1023px | DevTools → 1023 | Idéntico a T-04 |
| T-06 | Viewport 1024px | DevTools → 1024 | Nav inline 6 links completa (estado desktop) |
| T-07 | Viewport 1440px | DevTools → 1440 | Layout actual intacto |
| T-08 | Nombre visible en las 3 vistas | Click en DevTools "Toggle device toolbar" y variar ancho | `<span class="logo__name">` renderizado en 390, 768, 1440 |
| T-09 | CTA clickable | Click en CTA en cada viewport | Navega a `#contacto` o abre form |
| T-10 | Lang-selector funcional | Click ES en header tablet | Dropdown abre con opciones |

### 3.2 Edge cases

| Test ID | Test | Pasos | Esperado |
|---------|------|-------|----------|
| T-11 | Overflow 0 | `document.documentElement.scrollWidth <= innerWidth` | true en 390/768/900/1024/1440 |
| T-12 | Cambio de idioma drawer | Click CA en drawer mobile | Textos en catalán + drawer cierra |
| T-13 | Reduced motion | DevTools rendering → reduce | Sin animaciones del nuevo CSS (no hay nuevas animaciones definidas) |
| T-14 | Zoom 125% en browser | Browser zoom 125% en 900px | Sin overflow inducido |
| T-15 | iPad portrait 768px | DevTools device "iPad" | Layout tablet correcto |
| T-16 | iPad landscape 1024px | DevTools device "iPad" landscape | Layout desktop correcto |

### 3.3 Invalid inputs / regresiones

| Test ID | Test | Esperado |
|---------|------|----------|
| T-17 | FAQ accordion sigue funcionando | Click pregunta → expande/colapsa |
| T-18 | Form submit sigue validando | Email inválido → mensaje error |
| T-19 | Footer 4 columnas | En ≥1024 layout intacto |
| T-20 | WhatsApp floating sigue visible | Bottom-right, pulse activo |
| T-21 | Back-to-top aparece tras scroll | Scroll > 400px → botón visible |
| T-22 | Idioma cambia toda la landing | Click CA → textos en catalán |
| T-23 | Cero hex hardcoded nuevos | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css` → comentarios heredados o 0 |
| T-24 | Solo 3 breakpoints únicos | `grep -n '@media' landing/css/styles.css` → solo 767/1023.98/1024 + reduced-motion |

---

## 4. OUT OF SCOPE

- Reorganización completa del header (la propuesta es **mínima**, solo el bug)
- Cambio de copy o href en nav links
- Cambio del drawer mobile (ya funcional, Sprint 02)
- i18n (ya cerrado en Sprint i18n-001/002)
- Cross-browser formal (F6 QA Sprint siguiente)
- Lighthouse formal (F6 QA Sprint siguiente)
- Deploy (F7)
- Datos reales del cliente (F7)

---

## 5. ARCHIVOS A TOCAR

| Archivo | Cambio | Líneas estimadas |
|---------|--------|------------------|
| `landing/index.html` | Añadir `data-priority` a nav links | +6 |
| `landing/css/styles.css` | Añadir 1 media query `@media (min-width: 768px) and (max-width: 1023.98px)` | +15-20 |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_QA_001/RED-screenshots/` | Capturas baseline del header actual | 5 archivos |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_QA_001/VERIFY-screenshots/` | Capturas después del fix | 5 archivos |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_QA_001/RED_REPORT.md` | Reporte RED | nuevo |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_QA_001/GREEN_REPORT.md` | Reporte GREEN | nuevo |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_QA_001/VERIFICATION_REPORT.md` | Reporte VERIFY | nuevo |

**Total estimado: 2 archivos de código + 4 docs + 10 capturas = ~35-50 líneas de código.**

---

## 6. RIESGO

| Riesgo | Mitigación |
|--------|-----------|
| Romper regresión desktop (≥1024) | Media query scoped a `max-width: 1023.98px`, no toca reglas `min-width: 1024` |
| Cambio en nav links interfiere con smooth scroll | Solo se añade atributo `data-priority`, no se cambia `href` ni selector JS |
| `logo__name` se sale en tablet con tamaño base | `font-size: var(--text-base)` ya validado en F4 con el texto "Reformas 360 BNC" (~180px → ~160px) |
| CTA móvil cambia de tamaño | La regla móvil actual (≤767) sigue aplicando, no se solapa con tablet |

---

## 7. APROBACIÓN

| Rol | Nombre | Fecha | Firma |
|-----|--------|-------|-------|
| Autor | IA | 2026-07-05 | ✅ |
| Revisor | Manuel | 2026-07-05 | ✅ |
| Approver | Manuel | 2026-07-05 | ✅ |

---

*SPEC-F5-SPRINT-QA-001 v1.0 — 2026-07-05*
