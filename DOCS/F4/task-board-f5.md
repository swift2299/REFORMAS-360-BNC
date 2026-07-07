# Task Board — F5 Execute
## Reformas 360 BNC Landing Page

**Estado**: 🟢 DESBLOQUEADO
**Fase anterior**: F4 Design System ✅ APROBADO por cliente (2026-07-01)
**Bloquea**: F6 QA

---

## Decisiones arquitectónicas cerradas

- **CSS puro con variables** (NO Tailwind en F5) — usa `theme/tokens.css` directamente. Sin build step, sin npm, sin postcss.
- **Comunidades = card destacado dentro de Segmentos** (NO sección dedicada) — diferenciador visual pero no añade sección nueva al scroll.
- **Colores del logo = tokens del design system** (`#2c3e50` + `#d35400`), NO los colores originales del SVG del cliente — para mantener coherencia visual.

---

## Convenciones del logo (APROBADAS)

El cliente aprobó las siguientes convenciones para uso del logo en toda la landing:

**5 variantes transparentes en `DOCS/F4/graphic/logo/`** (colores = tokens del design system):
- `logo-symbol.svg` — **Default** (azul `#2c3e50` + naranja `#d35400`) → fondos claros
- `logo-symbol--inverted.svg` — **Inverted** (blanco + naranja) → fondos `--bg-brand` (footer, header oscuro)
- `logo-symbol--white.svg` — **White** (blanco + blanco) → fondos muy oscuros/negro
- `logo-symbol--orange.svg` — **Orange** (blanco + naranja duplicado) → CTAs, badges
- `logo-symbol--negative.svg` — **Negative** (naranja + azul) → ferias, packaging

**Reglas absolutas:**
1. **SVG transparente** — sin fondo blanco, sin `<rect>` de fondo, solo 2 paths sólidos. El logo se mezcla con el fondo donde se coloque.
2. **Nombre "Reformas 360 BNC" NUNCA dentro del SVG** — siempre como `<span class="logo__name">Reformas 360 BNC</span>` con Montserrat Bold.
3. **Header desktop** → símbolo + nombre en Montserrat Bold. Variante según fondo del header.
4. **Header mobile / Footer** → solo símbolo. Footer usa `--inverted` siempre (fondo `--bg-brand`).
5. **Favicon / OG image** → solo símbolo desde variante default (`logo-symbol.svg`).

---

## Orden de ensamblaje (secuencial)

### Sprint 0 — Prep (ANTES de codear)

- [ ] **0.1** Solicitar al cliente datos mock pendientes en `DOCS/F3/client-data.json`:
  - [ ] Teléfono real y WhatsApp
  - [ ] Dirección completa (calle + número)
  - [ ] Email real
  - [ ] Stats numéricas (años experiencia, reformas completadas, clientes satisfechos, equipo)
  - [ ] 5 testimonios con nombre + foto (o permiso para usar placeholder)
  - [ ] Mínimo 3 fotos de proyectos reales (CRÍTICO: 1 de Comunidades)
  - [ ] URLs redes sociales (si existen)
- [ ] **0.2** Crear estructura de carpetas del proyecto final:
  ```
  landing/
  ├── index.html
  ├── 404.html
  ├── robots.txt
  ├── sitemap.xml
  ├── css/
  │   └── styles.css       (importa tokens.css + scaffold.css + components.css desde F4)
  ├── js/
  │   ├── main.js          (VanillaTilt, FAQ, mobile nav, header scroll)
  │   ├── whatsapp.js      (tracking + pre-filled message)
  │   └── form-handler.js  (validación inline + submit simulation)
  └── graphic/             (copia simplificada: logo/ + icons/ + favicon/)
  ```

### Sprint 1 — Estructura HTML + CSS

- [ ] **1.1** Crear `index.html` con estructura semántica de 11 secciones + preconnect Google Fonts (Montserrat + Source Sans 3)
- [ ] **1.2** Crear `css/styles.css` con `@import` de `theme/tokens.css` + `theme/scaffold.css` + `theme/components.css` desde F4
- [ ] **1.3** Crear `js/main.js` con VanillaTilt init en portfolio, FAQ accordion, mobile nav toggle, header scroll shadow
- [ ] **1.4** Crear `js/whatsapp.js` con click tracking + pre-filled message desde `client-data.json`
- [ ] **1.5** Crear `js/form-handler.js` con validación inline (required + email format + tel format) + submit simulation
- [ ] **1.6** Crear `404.html` con link a home + mantener mismo header/footer que index
- [ ] **1.7** Crear `robots.txt` (allow root, disallow /admin/) + `sitemap.xml` con URL del index

### Sprint 2 — Header + Hero

- [ ] **2.1** Header: sticky top, logo con variante según fondo del header, nav (6 links + teléfono + CTA "Presupuesto"), hamburger mobile, drawer funcional
- [ ] **2.2** Logo en header: usar variante `logo-symbol.svg` (default). Si header tiene fondo `--bg-brand` → `--inverted.svg`. Aplicar convenciones del logo (transparencia + nombre como `<span>` HTML)
- [ ] **2.3** Hero: H1 con claim diferenciador (no "Reformas integrales en Barcelona" genérico), subtitle, 2 CTAs (primary + ghost), imagen placeholder con ratio 16/9, stats opcionales
- [ ] **2.4** Skip-to-content link (accesibilidad, oculto visualmente hasta focus)
- [ ] **2.5** Responsive: tablet breakpoint (768px) + mobile breakpoint (390px) — verificar header colapsa a hamburger

### Sprint 3 — Secciones de contenido

- [ ] **3.1** Segmentos: 3 cards en grid (Particulares, Comunidades destacado, Empresas). Card de Comunidades con borde accent + badge "Servicio destacado" para diferenciarlo
- [ ] **3.2** Servicios: grid 4 cols (desktop) → 2 cols (tablet) → 1 col (mobile). 6 cards con icono SVG + título + descripción + arrow. Comunidades aparece aquí también
- [ ] **3.3** Stats: 4 números desde `client-data.json → stats`. Si son `null`, mostrar placeholder "—", NO inventar cifras
- [ ] **3.4** Proceso: 4 pasos con números en círculos + línea conectora en desktop (Contacto → Visita gratuita → Presupuesto cerrado → Ejecución). Línea desaparece en mobile
- [ ] **3.5** Portfolio: grid 3 cols + filtros (Todos/Particulares/Comunidades/Cocinas/Baños/Empresas) + 6 cards desde `client-data.json → portafolio`. Imagen placeholder si `fotos` es null. VanillaTilt en hover
- [ ] **3.6** Testimonios: grid 3+2 (3 arriba, 2 centrados abajo) — 5 testimonios desde `client-data.json → testimonios`. Avatar placeholder si `foto` es null. Nombre placeholder si `nombre` es null

### Sprint 4 — Interactivo

- [ ] **4.1** FAQ: accordion con 8 items desde `client-data.json → faq`. ARIA attributes (`aria-expanded`, `aria-controls`). Chevron animado. Max-height transition. Solo uno abierto a la vez
- [ ] **4.2** Formulario contacto: 2 columnas en desktop (Nombre+Tel / Email+Tipo proyecto) → 1 col en mobile. Textarea full-width. Checkbox privacidad (required). Botón submit
- [ ] **4.3** Validación JS inline: required fields (Nombre, Email, Tel, Privacidad), email format (`/^[^@]+@[^@]+\.[^@]+$/`), teléfono format (mínimo 9 dígitos), error messages con aria-invalid
- [ ] **4.4** Form submit: simulación (`console.log` + success message "Te contactaremos en 24h") hasta tener backend real. Loading state durante submit

### Sprint 5 — Footer + Floating

- [ ] **5.1** Footer: 4 columnas (brand+tagline, Servicios, Empresa, Contacto) + social icons (ocultar sección redes si todas son null) + legal links (aviso legal, privacidad, cookies) + copyright
- [ ] **5.2** WhatsApp floating button: posición fixed bottom-right (24px margin), animación pulse infinita, pre-filled mensaje desde `client-data.json`, icono SVG `icon-whatsapp.svg`
- [ ] **5.3** Back-to-top button: posición fixed bottom-right encima del WhatsApp (offset 80px), aparece tras scroll > 400px, smooth scroll al top

### Sprint 6 — SEO + Meta + Datos estructurados

- [ ] **6.1** Meta tags en `<head>`: title (50-60 chars), description (150-160 chars), og:title, og:description, og:image, og:url, og:type, twitter:card, theme-color
- [ ] **6.2** Structured data: LocalBusiness JSON-LD con nombre, dirección, teléfono, horarios, geo, servicios, área de servicio. Inyectado en `<script type="application/ld+json">`
- [ ] **6.3** Canonical URL: `<link rel="canonical" href="https://reformas360bnc.com/">`
- [ ] **6.4** Favicons: 16x16, 32x32 desde `logo-symbol.svg`, Apple touch icon 180x180 desde el mismo SVG
- [ ] **6.5** Open Graph image 1200x630 (placeholder con logo `--inverted` sobre `--bg-brand` + tagline). Archivo PNG final en F7 cuando haya fotos reales

### Sprint 7 — Checkpoint a mitad de F5

- [ ] **7.1** Revisar la landing renderizada en navegador desktop (1440px) — ¿se ve coherente con la Opción A?
- [ ] **7.2** Revisar tablet (768px) — ¿header colapsa bien? ¿grids a 2 cols?
- [ ] **7.3** Revisar mobile (390px) — ¿hamburger funciona? ¿drawer abre/cierra? ¿forms usables?
- [ ] **7.4** Verificar contenido dinámico desde `client-data.json` — ¿todos los campos placeholder/null se manejan bien?
- [ ] **7.5** Feedback temprano al cliente antes de continuar (opcional)

### Sprint 8 — Revisión + Fixes finales

- [ ] **8.1** Verificar que **ningún** hex literal (`#2c3e50`, `#d35400`, etc.) aparece en `css/styles.css` o HTML — solo en `theme/tokens.css`. Comando: `grep -rE '#[0-9a-fA-F]{3,6}' css/styles.css index.html`
- [ ] **8.2** Verificar contraste WCAG AA en pares críticos con **axe DevTools** (extensión Chrome): texto/brand, texto/accent, texto/white, icon/background. Resolver todos los issues "serious" o "critical"
- [ ] **8.3** Probar breakpoints con DevTools responsive mode: mobile 390px, tablet 768px, desktop 1024px, desktop XL 1440px. Capturar screenshots para QA
- [ ] **8.4** Validar ARIA en FAQ accordion (axe "ARIA" rules), navegación (axe "Navigation" rules), form (axe "Forms" rules). Cero issues
- [ ] **8.5** Verificar focus visible en todos los interactivos: Tab por toda la página — ¿se ve el outline azul brand en cada elemento focuseable?
- [ ] **8.6** Test de `prefers-reduced-motion`: en DevTools → Rendering → Emulate CSS media feature `prefers-reduced-motion: reduce` → ¿se desactivan las animaciones de hover, pulse de WhatsApp, VanillaTilt?
- [ ] **8.7** Lighthouse score ≥ 90 en Performance, Accessibility, Best Practices, SEO. Ejecutar con DevTools → Lighthouse o CLI: `npx lighthouse https://reformas360bnc.com --view`. Repetir si score < 90

---

## Estructura de carpetas del proyecto final

```
landing/                              ← directorio raíz del proyecto deployable
├── index.html                        ← landing principal (11 secciones)
├── 404.html                          ← página de error con link a index
├── robots.txt                        ← permite root, bloquea /admin/
├── sitemap.xml                       ← URL única del index
├── favicon.ico                       ← favicon legacy (16x16, 32x32)
├── favicon-16x16.png                 ← generado desde logo-symbol.svg
├── favicon-32x32.png                 ← generado desde logo-symbol.svg
├── apple-touch-icon.png              ← 180x180 generado desde logo-symbol.svg
├── og-image.png                      ← 1200x630 (placeholder en F5, final en F7)
├── css/
│   └── styles.css                    ← imports tokens.css + scaffold.css + components.css
├── js/
│   ├── main.js                       ← VanillaTilt + FAQ + nav + scroll
│   ├── whatsapp.js                   ← tracking + pre-filled message
│   └── form-handler.js               ← validación + submit simulation
├── graphic/                          ← assets optimizados para web
│   ├── logo/                         ← 5 variantes del logo
│   └── icons/                        ← iconos SVG (10 iconos)
└── vendor/                           ← librerías externas si hace falta
    └── vanilla-tilt.min.js           ← descargado (no CDN)
```

**Notas**:
- El logo se copia desde `DOCS/F4/graphic/logo/` (mismas 5 variantes, mismos colores)
- Los iconos se copian desde `DOCS/F4/graphic/icons/`
- NO se incluye `theme/`, `components/`, `spec/`, `ui_kits/` — eso es solo del design system, no de la landing final

---

## Dependencias externas

- **Google Fonts**: Montserrat + Source Sans 3 (preconnect + display=swap)
- **VanillaTilt**: `https://cdn.jsdelivr.net/npm/vanilla-tilt@1.8.1/dist/vanilla-tilt.min.js` (o descargar a `vendor/vanilla-tilt.min.js`)
- **Sin Tailwind** — confirmado Sprint 0. CSS puro con variables de `theme/tokens.css`
- **Sin frameworks JS** — vanilla JS en `js/main.js`, `js/whatsapp.js`, `js/form-handler.js`

---

## Datos cliente en F5 (source of truth: `DOCS/F3/client-data.json`)

| Campo | Fuente JSON |
|-------|-------------|
| Nombre empresa | `empresa.nombre_completo` |
| Tagline | `empresa.tagline` |
| Descripción corta | `empresa.descripcion_corta` |
| Teléfono | `empresa.contacto.telefono_principal` |
| WhatsApp | `empresa.contacto.telefono_whatsapp` |
| Email | `empresa.contacto.email` |
| Dirección | `empresa.direccion` (calle + número + cp + ciudad) |
| Horarios | `empresa.horario` |
| Servicios | `servicios[]` (6 items, Comunidades con `destacado: true`) |
| Segmentos | derivado de servicios (Particulares / Comunidades / Empresas) |
| Stats | `stats` (si null → placeholder "—", NUNCA inventar) |
| Testimonios | `testimonios[]` (5 items, nombre/foto null → placeholder) |
| FAQ | `faq[]` (8 items) |
| Portfolio | `portafolio[]` (6 items, fotos null → placeholder) |
| Redes sociales | `empresa.redes_sociales` (si todas null → ocultar sección redes) |
| Legal | `legal.aviso_legal` + `politica_privacidad` + `politica_cookies` |

**Reglas absolutas**:
1. Si un campo es `null` en JSON → mostrar placeholder razonable + comentario `<!-- PENDIENTE: dato real del cliente -->` en HTML
2. NUNCA inventar cifras de stats — usar `"—"` como placeholder visual
3. Si `redes_sociales` tiene todas sus URLs `null` → ocultar toda la sección de iconos sociales en footer
4. Si `portfolio[].fotos` es null → usar SVG placeholder genérico con dimensiones del ratio

---

## Decisiones PENDIENTES (para F7 Delivery)

- [ ] **Hosting**: Netlify / Vercel / hosting del cliente
- [ ] **Deployment**: CI/CD automático (GitHub Actions) o manual
- [ ] **Analytics**: Google Analytics 4 / Plausible / ninguno
- [ ] **Form backend**: Formspree / Netlify Forms / backend propio / mailto fallback
- [ ] **Cookies banner**: Cookiebot / OneTrust / solución custom
- [ ] **OG image final**: regenerar cuando el cliente envíe fotos reales

---

## Criterios de ✅ para F5

- [ ] Landing completa visible en `index.html`
- [ ] Lighthouse ≥ 90 en las 4 categorías (Performance, Accessibility, Best Practices, SEO)
- [ ] WCAG AA en todos los textos (axe DevTools: 0 issues serious/critical)
- [ ] Todos los CTAs funcionales (`mailto:`, `tel:`, `https://wa.me/`)
- [ ] Form con validación JS funcionando (errores visibles + accesibilidad)
- [ ] Accordion FAQ con ARIA correcto
- [ ] Mobile nav drawer funcional (abre/cierra, focus trap, ESC cierra)
- [ ] VanillaTilt en portfolio cards (desktop, no mobile)
- [ ] Cero console errors ni warnings
- [ ] Cero hex hardcoded fuera de `theme/tokens.css` (verificar con grep)
- [ ] Datos desde `client-data.json` — ningún contenido inventado
- [ ] Logo con convenciones aprobadas (transparencia + 5 variantes + nombre HTML)

---

*F5 Execute — Assembly instructions para el desarrollador / agente AI*