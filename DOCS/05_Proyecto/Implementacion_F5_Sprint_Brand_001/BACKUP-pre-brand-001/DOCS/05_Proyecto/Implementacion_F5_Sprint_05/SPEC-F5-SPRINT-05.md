# SPEC · F5 SPRINT 05 — Footer + Floating elements

> **Sprint desbloqueado tras Sprint 04 (FAQ + Form cerrados ✅). Implementa el footer completo con 4 columnas + redes sociales + legal, refina el WhatsApp flotante con animación pulse, y verifica el back-to-top.**

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-05 |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-04 |
| **Autor** | IA · tras Sprint 04 ✅ |
| **Framework** | SDD v1.2 ([sdd-framework-v1-2](file:///c:/Users/manue/.trae/Skills/sdd-framework-v1-2/SKILL.md)) |
| **Sprint previo** | F5 Sprint 01 ✅ + Sprint 02 ✅ + Sprint 03 ✅ + Sprint 04 ✅ + Sprint i18n-001 ✅ + Sprint i18n-002 ✅ |
| **Sprint siguiente (tras este)** | Sprint 06 — SEO + Meta + Datos estructurados |
| **Origen** | [task-board-f5.md §Sprint 5](../../F4/task-board-f5.md) + [client-data.json](../../F3/client-data.json) + [SPEC-F5-SPRINT-04.md](../Implementacion_F5_Sprint_04/SPEC-F5-SPRINT-04.md) |

---

## 1. DISCOVER

### 1.1 Problem statement

Sprint 01 puso como skeleton el footer + WhatsApp float + back-to-top. Sprint 04 cerró FAQ + Form. Quedan **3 huecos funcionales** para cerrar la landing:

**Huecos:**

- **A · Footer casi vacío.** Inspeccionado con Chrome DevTools MCP (2026-07-04): el `<footer id="site-footer">` solo contiene `<p class="site-footer__copyright">`. Faltan 4 columnas (brand+tagline, Servicios, Empresa, Contacto) + redes sociales (condicional si no son null) + legal links (aviso legal, privacidad, cookies) + dirección + horario.

- **B · WhatsApp float sin verificar.** El HTML existe con SVG path completo, `whatsapp.js` construye el link dinámico. Pendiente: verificar que la animación pulse funciona + z-index correcto + aria-label traducido.

- **C · Back-to-top funcional pero sin verificar.** El HTML existe + JS en `main.js` (initBackToTop) detecta scroll > 400px. Pendiente: verificar visibilidad + smooth scroll + aria-label traducido.

### 1.2 Goals (objetivos medibles)

| # | Goal | Métrica de éxito |
|---|---|---|
| G1 | Footer con 4 columnas desktop | En ≥1024px el footer muestra 4 columnas: brand + Servicios + Empresa + Contacto |
| G2 | Footer responsive | En <768px las 4 columnas se apilan a 1 col; en 768-1023px se apilan a 2×2 |
| G3 | Footer con logo + tagline | Logo `--inverted.svg` (fondo `--bg-brand`) + tagline desde `client-data.json` |
| G4 | Redes sociales condicionales | Si `redes_sociales.instagram/facebook/linkedin/google_reviews` tienen URL no-null → renderizar iconos. Si todos son null → ocultar la fila de iconos (R4 del AGENTS) |
| G5 | Legal links | 3 enlaces: aviso legal, política de privacidad, política de cookies. Pueden ser `#` si `legal.*.contenido` es null (placeholder) |
| G6 | Datos de contacto en footer | Teléfono, email, dirección, horario desde `client-data.json` |
| G7 | WhatsApp pulse animation | En estado normal: animación `pulse` infinita con box-shadow expandiéndose (sin `prefers-reduced-motion`) |
| G8 | WhatsApp z-index | `--z-whatsapp` (definido en tokens.css), encima de back-to-top |
| G9 | WhatsApp aria-label i18n | `aria-label` traducido a 3 idiomas (es/ca/en) vía `data-i18n-attr` |
| G10 | Back-to-top scroll detection | Aparece tras `window.scrollY >= 400`, oculto si `< 400`. Transición suave |
| G11 | Back-to-top aria-label i18n | `aria-label` traducido a 3 idiomas |
| G12 | i18n 3 idiomas en footer | Todas las columnas del footer traducidas (Servicios, Empresa, Contacto labels + items) |
| G13 | Sin regresión FAQ + Form | Sprint 04 intacto (FAQ + Form + validación + loading state) |
| G14 | Sin hex hardcoded nuevos | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html` → 0 nuevos |
| G15 | Cero emojis | Iconos SVG desde `graphic/icons/` (instagram, facebook, linkedin, google, email, phone, location, clock) |
| G16 | WCAG AA mantenido | Contraste texto blanco sobre `--bg-brand` (`#2c3e50`) ≥ 4.5:1 |

### 1.3 Constraints (no negociables)

1. **Stack**: HTML5 + CSS variables de `theme/tokens.css` + JS vanilla. Cero build step. (R2, R3 del AGENTS)
2. **3 breakpoints únicamente**: `≤ 767` (mobile), `768–1023` (tablet), `≥ 1024` (desktop). R9.
3. **Tokens son la source of truth**: cero hex hardcoded. R1.
4. **`prefers-reduced-motion: reduce`** desactiva pulse de WhatsApp y transición de back-to-top. R8.
5. **Datos del cliente desde `client-data.json`**: empresa.contacto, empresa.direccion, empresa.horario, redes_sociales (condicional). R4.
6. **Sin emojis**: solo SVG. R7.
7. **Sin `!important`**: solo si lo autoriza el SPEC.
8. **Sin `git commit` automático**: el agente entrega el comando, Manuel ejecuta. R13.
9. **Convención de nombres F5** (LL-01): `SPEC-F5-SPRINT-05.md`.

### 1.4 Dependencies

| # | Dependencia | Estado actual | Notas |
|---|---|---|---|
| D1 | `DOCS/F4/components/footer.json` | ✅ Existe | Tokens del footer (`--bg-brand`, `--text-on-brand`, `--space-*`) |
| D2 | `DOCS/F4/components/whatsapp.json` | ✅ Existe | Tokens del WhatsApp float (`--color-whatsapp`, `--shadow-float`, `--z-whatsapp`) |
| D3 | `DOCS/F4/graphic/logo/logo-symbol--inverted.svg` | ✅ Existe | Variante para footer (fondo `--bg-brand`) |
| D4 | `DOCS/F4/graphic/icons/icon-phone.svg` | ✅ Existe | Icono teléfono |
| D5 | `DOCS/F4/graphic/icons/icon-mail.svg` | ✅ Existe | Icono email |
| D6 | `DOCS/F4/graphic/icons/icon-location.svg` | ✅ Existe | Icono ubicación |
| D7 | `landing/js/whatsapp.js` | ✅ Existe | Tracking + link dinámico |
| D8 | `landing/js/main.js` (initBackToTop) | ✅ Existe | Scroll detection |
| D9 | `landing/index.html` (`<footer>` skeleton) | ⚠️ Solo copyright | Hay que poblar las 4 columnas |
| D10 | `landing/css/styles.css` (footer styles) | ⚠️ Básico | Solo background y copyright |
| D11 | `landing/i18n/mensajes-{es,ca,en}.json` | ✅ Existe | Añadir claves del footer |

### 1.5 Edge cases

| Caso | Comportamiento esperado |
|---|---|
| Todas las redes sociales son null | Ocultar fila de iconos sociales (no renderizar) |
| `legal.aviso_legal.contenido` es null | Link a `#` con placeholder "Avís legal (pendent)" |
| `empresa.telefono_whatsapp` es null | WhatsApp float usa fallback `+34600123456` (mock) |
| `prefers-reduced-motion: reduce` | Pulse de WhatsApp desactivado, fade de back-to-top instantáneo |
| Viewport < 768px | 4 columnas se apilan; WhatsApp y back-to-top visibles pero no se solapan |
| Back-to-top click | Scroll suave al top (respeta reduced-motion → scroll instantáneo) |
| WhatsApp click en mobile | Abre WhatsApp app o web según dispositivo |
| Footer demasiado alto en mobile | max-width + padding generoso para que no se vea apretado |

---

## 2. SPEC (detalle técnico)

### 2.1 Footer — Estructura HTML

**Estructura de 4 columnas (desktop) + 1 columna stack (mobile):**

```html
<footer id="site-footer" class="site-footer">
  <div class="container">
    <div class="site-footer__grid">
      <!-- Columna 1: Brand + tagline + redes sociales -->
      <div class="site-footer__col site-footer__col--brand">
        <a href="/" class="site-footer__logo" aria-label="Reformas 360 BNC — Inicio">
          <img src="/graphic/logo/logo-symbol--inverted.svg" alt="" aria-hidden="true" width="40" height="40">
        </a>
        <p class="site-footer__tagline" data-i18n="empresa.tagline">Reforma tu hogar sin sorpresas...</p>
        <ul class="site-footer__social" role="list" aria-label="Redes sociales">
          <!-- Render condicional: solo si redes_sociales.*.url no es null -->
          <li><a href="..." aria-label="Instagram"><svg>icon-instagram</svg></a></li>
          ...
        </ul>
      </div>

      <!-- Columna 2: Servicios -->
      <div class="site-footer__col">
        <h3 class="site-footer__col-title" data-i18n="footer.cols.servicios.title">Servicios</h3>
        <ul class="site-footer__links" role="list">
          <li><a href="#servicios" data-i18n="footer.cols.servicios.items.reforma-integral">Reforma integral</a></li>
          <li><a href="#servicios" data-i18n="footer.cols.servicios.items.reforma-cocinas">Reforma cocinas</a></li>
          ...
        </ul>
      </div>

      <!-- Columna 3: Empresa -->
      <div class="site-footer__col">
        <h3 class="site-footer__col-title" data-i18n="footer.cols.empresa.title">Empresa</h3>
        <ul class="site-footer__links" role="list">
          <li><a href="#proceso" data-i18n="footer.cols.empresa.items.proceso">Cómo trabajamos</a></li>
          <li><a href="#portfolio" data-i18n="footer.cols.empresa.items.portfolio">Proyectos</a></li>
          <li><a href="#testimonios" data-i18n="footer.cols.empresa.items.testimonios">Testimonios</a></li>
        </ul>
      </div>

      <!-- Columna 4: Contacto -->
      <div class="site-footer__col">
        <h3 class="site-footer__col-title" data-i18n="footer.cols.contacto.title">Contacto</h3>
        <ul class="site-footer__contact" role="list">
          <li>
            <svg class="icon-phone" ...></svg>
            <a href="tel:+34931234567" data-i18n-attr="href:footer.contacto.telefonoHref">+34 93 123 45 67</a>
          </li>
          <li>
            <svg class="icon-mail" ...></svg>
            <a href="mailto:info@reformas360bnc.com" data-i18n-attr="href:footer.contacto.emailHref">info@reformas360bnc.com</a>
          </li>
          <li>
            <svg class="icon-location" ...></svg>
            <address data-i18n="footer.contacto.direccion">Carrer de Girona 75, Principal, 08010 Barcelona</address>
          </li>
          <li>
            <svg class="icon-clock" ...></svg>
            <span data-i18n="footer.contacto.horario">L-V 9:00-18:00, S 10:00-14:00</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Bottom bar: copyright + legal links -->
    <div class="site-footer__bottom">
      <p class="site-footer__copyright" data-i18n="footer.copyright">© 2026 Reformas 360 BNC. Todos los derechos reservados.</p>
      <ul class="site-footer__legal" role="list">
        <li><a href="#" data-i18n="footer.legal.avisoLegal">Aviso legal</a></li>
        <li><a href="#" data-i18n="footer.legal.privacidad">Política de privacidad</a></li>
        <li><a href="#" data-i18n="footer.legal.cookies">Política de cookies</a></li>
      </ul>
    </div>
  </div>
</footer>
```

### 2.2 Footer — CSS Layout

```css
.site-footer {
  background: var(--bg-brand);
  color: var(--text-on-brand);
  padding: var(--space-16) 0 var(--space-6);
}

.site-footer__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

@media (min-width: 768px) {
  .site-footer__grid { grid-template-columns: 1fr 1fr; }
}

@media (min-width: 1024px) {
  .site-footer__grid { grid-template-columns: 1.5fr 1fr 1fr 1.5fr; }
}

.site-footer__col-title {
  font-family: var(--font-heading);
  font-size: var(--text-xl);
  font-weight: var(--weight-semibold);
  margin-bottom: var(--space-4);
}

.site-footer__links li,
.site-footer__contact li {
  padding: var(--space-2) 0;
}

.site-footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border-neutral-l1);
  padding-top: var(--space-6);
  margin-top: var(--space-8);
}

.site-footer__legal {
  display: flex;
  gap: var(--space-4);
}

@media (max-width: 767px) {
  .site-footer__bottom { flex-direction: column; gap: var(--space-3); }
}
```

### 2.3 WhatsApp Float — Pulse Animation

**Estado actual:** el botón existe con SVG path completo en `index.html`. Falta verificar/agregar CSS `pulse`.

```css
.whatsapp-float {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: var(--z-whatsapp);
  width: 56px;
  height: 56px;
  background: var(--color-whatsapp);
  color: #ffffff; /* excepción documentada: brand WhatsApp */
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-float);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: whatsapp-pulse 2s infinite;
}

@keyframes whatsapp-pulse {
  0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.6); }
  70% { box-shadow: 0 0 0 14px rgba(37, 211, 102, 0); }
  100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .whatsapp-float { animation: none; }
}
```

### 2.4 Back-to-Top — Verificación

**Estado actual:** `initBackToTop()` en `main.js` ya funciona. Pendiente verificar:
- Threshold scrollY >= 400 → visible
- Smooth scroll al top
- Transición fade-in / fade-out
- aria-label traducido

CSS:
```css
.back-to-top {
  position: fixed;
  bottom: 96px; /* encima del WhatsApp */
  right: 24px;
  z-index: calc(var(--z-whatsapp) - 1);
  width: 48px;
  height: 48px;
  background: var(--bg-brand);
  color: var(--text-on-brand);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--duration-base) var(--ease-default);
}

.back-to-top[data-state="visible"] {
  opacity: 1;
  pointer-events: auto;
}

@media (prefers-reduced-motion: reduce) {
  .back-to-top { transition: none; }
}
```

### 2.5 i18n — Claves nuevas

Añadir a `mensajes-es.json`, `mensajes-ca.json`, `mensajes-en.json`:

```json
{
  "footer": {
    "copyright": "© 2026 Reformas 360 BNC. Todos los derechos reservados.",
    "cols": {
      "brand": {
        "tagline": "Reforma tu hogar sin sorpresas..."
      },
      "servicios": {
        "title": "Servicios",
        "items": {
          "reforma-integral": "Reforma integral",
          "reforma-cocinas": "Reforma cocinas",
          "reforma-banos": "Reforma baños",
          "pintura-acabados": "Pintura y acabados",
          "comunidades": "Reforma comunidades",
          "empresas": "Reforma empresas"
        }
      },
      "empresa": {
        "title": "Empresa",
        "items": {
          "proceso": "Cómo trabajamos",
          "portfolio": "Proyectos",
          "testimonios": "Testimonios",
          "faq": "Preguntas frecuentes"
        }
      },
      "contacto": {
        "title": "Contacto",
        "telefono": "+34 93 123 45 67",
        "telefonoHref": "tel:+34931234567",
        "email": "info@reformas360bnc.com",
        "emailHref": "mailto:info@reformas360bnc.com",
        "direccion": "Carrer de Girona 75, Principal, 08010 Barcelona",
        "horario": "L-V 9:00-18:00, S 10:00-14:00"
      }
    },
    "social": {
      "ariaLabel": "Redes sociales"
    },
    "legal": {
      "avisoLegal": "Aviso legal",
      "privacidad": "Política de privacidad",
      "cookies": "Política de cookies"
    }
  }
}
```

---

## 3. TEST DESIGN

### 3.1 Happy path

| Test ID | Test | Pasos | Resultado esperado |
|---------|------|-------|-------------------|
| T-01 | Footer 4 cols desktop | DevTools 1440px | 4 columnas visibles (brand + servicios + empresa + contacto) |
| T-02 | Footer 1 col mobile | DevTools 390px | 4 secciones stack vertical |
| T-03 | Logo footer | Inspección | `logo-symbol--inverted.svg` (fondo brand) |
| T-04 | Redes sociales | Si `redes_sociales` tiene URLs | Iconos visibles (Instagram, Facebook, LinkedIn, Google) |
| T-05 | Redes sociales null | Si todas son null | Sección social oculta |
| T-06 | Legal links | Click en "Política de privacidad" | Lleva a `#` (placeholder) |
| T-07 | WhatsApp pulse | Inspección CSS | `animation: whatsapp-pulse 2s infinite` |
| T-08 | WhatsApp z-index | Inspección computed | `z-index: 999` (var(--z-whatsapp)) |
| T-09 | WhatsApp aria-label | Cambiar locale | aria-label traducido |
| T-10 | Back-to-top hidden | ScrollY < 400 | `opacity: 0`, `pointer-events: none` |
| T-11 | Back-to-top visible | ScrollY >= 400 | `opacity: 1`, `pointer-events: auto` |
| T-12 | Back-to-top click | Click → smooth scroll | Scroll al top suave |
| T-13 | i18n footer | Cambiar locale a ca | Columnas traducidas |
| T-14 | Sin regresión FAQ | Click FAQ | Funciona como Sprint 04 |

### 3.2 Edge cases

| Test ID | Test | Pasos | Resultado esperado |
|---------|------|-------|-------------------|
| T-15 | Todas redes null | client-data.json todas URLs null | Fila social oculta en footer |
| T-16 | prefers-reduced-motion | DevTools → emulate reduce | WhatsApp pulse desactivado |
| T-17 | Footer overflow mobile | DevTools 360px | Sin scroll horizontal |
| T-18 | WhatsApp click | Click → abrir WhatsApp | Link funcional |

---

## 4. OUT OF SCOPE

- Cookie banner (solución Cookiebot/OneTrust — PENDIENTE F7)
- Deploy / hosting (PENDIENTE F7)
- OG image 1200×630 (Sprint 06)
- Schema JSON-LD LocalBusiness extendido (Sprint 06)
- analytics (PENDIENTE F7)
- Cambios en otras secciones (Header, Hero, Segmentos, Servicios, Stats, Proceso, Portfolio, Testimonios, FAQ, Form)
- Nuevas dependencias npm

---

## 5. ARCHIVOS A TOCAR

| Archivo | Cambio |
|---------|--------|
| `landing/index.html` | Poblar footer con 4 columnas + legal links + bottom bar |
| `landing/css/styles.css` | Layout 4-cols del footer + pulse WhatsApp + back-to-top |
| `landing/js/whatsapp.js` | Sin cambios (ya funciona) — verificar |
| `landing/js/main.js` (initBackToTop) | Sin cambios — verificar |
| `landing/i18n/mensajes-es.json` | Claves nuevas de footer |
| `landing/i18n/mensajes-ca.json` | Claves nuevas de footer |
| `landing/i18n/mensajes-en.json` | Claves nuevas de footer |

---

## 6. APROBACIÓN

| Rol | Nombre | Fecha | Firma |
|-----|--------|-------|-------|
| Autor | IA | 2026-07-04 | — |
| Revisor | Manuel | PENDIENTE | |
| Approver | Manuel | PENDIENTE | |

---

*SPEC-F5-SPRINT-05 v1.0 — 2026-07-04*