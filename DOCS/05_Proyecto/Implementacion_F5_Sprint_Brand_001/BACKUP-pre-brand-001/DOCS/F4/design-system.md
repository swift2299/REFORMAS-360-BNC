# Design System — Reformas 360 BNC

**Estado**: ✅ APROBADO por cliente (2026-07-01)
**Fase**: F4 Design System — F5 Execute desbloqueado

## Índice interno

1. [Propósito y stack](#propósito-y-stack)
2. [Decisiones de diseño](#decisiones-de-diseño)
3. [Tokens CSS (source of truth)](#tokens-css-source-of-truth)
4. [Componentes documentados](#componentes-documentados)
5. [Graphic assets](#graphic-assets)
6. [Spec docs](#spec-docs)
7. [Lo que NO se inventó](#lo-que-no-se-inventó)

---

## Propósito y stack

Este Design System existe para que **F5 Execute** pueda ensamblar la landing sin tomar decisiones de diseño. Todo está decidido, tokenizado y especificado.

- **CSS puro** — No Tailwind en F4; Tailwind entra en F5 si se decide (pero no está en los specs de F4)
- **Vanilla JS** — VanillaTilt para efectos 3D en portfolio
- **Fonts**: Montserrat (headings) + Source Sans 3 (body) — vía Google Fonts
- **Animaciones**: CSS custom properties, no librerías externas

---

## Decisiones de diseño

### Paleta

| Rol | Token | Hex | Uso |
|-----|-------|-----|-----|
| Primary | `--bg-brand` | `#2c3e50` | Header, footer, secciones destacadas |
| Primary hover | `--bg-brand-hover` | `#3d5a73` | Hover en botones secondary |
| Accent | `--bg-accent` | `#d35400` | CTAs, elementos destacados |
| Accent hover | `--bg-accent-hover` | `#e8650a` | Hover en botones primary |
| Background | `--bg-base` | `#fafafa` | Fondo general de secciones |
| Background secondary | `--bg-base-secondary` | `#f0f2f5` | Fondo stats, FAQ |
| Surface | `--bg-surface` | `#ffffff` | Cards, elementos elevados |
| Overlay | `--bg-overlay` | `#2c3e50` | Overlays con opacidad |
| On brand | `--text-on-brand` | `#ffffff` | Texto sobre bg-brand |
| On accent | `--text-on-accent` | `#ffffff` | Texto sobre bg-accent |
| Primary text | `--text-primary` | `#1a252f` | Texto principal |
| Secondary text | `--text-secondary` | `#5d6d7e` | Texto secundario |
| Tertiary text | `--text-tertiary` | `#8c99a4` | Texto de apoyo |
| Link | `--text-link` | `#d35400` | Enlaces (mismo accent) |

### Tipografía

- **Heading**: Montserrat (weights: 400, 600, 700, 800)
- **Body**: Source Sans 3 (weights: 300, 400, 600, 700)
- **Scale**: 12, 14, 16, 18, 20, 24, 32, 36, 48, 60, 72px
- **No usar** Inter, Roboto, Arial, Open Sans — solo las dos familias definidas

### Border-radius

- `--radius-sm`: 4px — elementos pequeños (chips, badges)
- `--radius-input`: 8px — inputs, selects
- `--radius-button`: 8px — botones
- `--radius-lg`: 12px — cards pequeñas, testimonial
- `--radius-xl`: 16px — cards grandes, hero, modales
- `--radius-full`: 9999px — avatars, pills, floats

### Sombras

- `--shadow-card`: `0 1px 3px rgba(44,62,80,0.08), 0 1px 2px rgba(44,62,80,0.06)` — elevación sutil
- `--shadow-hover`: `0 4px 12px rgba(44,62,80,0.12), 0 2px 4px rgba(44,62,80,0.08)` — elevación en hover
- `--shadow-float`: `0 4px 14px rgba(44,62,80,0.15), 0 2px 6px rgba(44,62,80,0.10)` — elementos flotantes
- **No inventar más sombras** — estas tres cubren todos los casos

### Espaciado

Ver `spec/spacing-scale.md` — la regla es:
- `--space-2` → icon + label (inline)
- `--space-4` → padding elemento
- `--space-6` → gap entre cards
- `--space-8` → gap grande entre componentes
- `--space-16` → entre secciones

### Motion

- Fast: 120ms — hover micro (botones, iconos)
- Base: 200ms — state changes (card hover, focus)
- Slow: 300ms — layout transitions (accordion, drawer)
- Easing default: `cubic-bezier(0.4, 0, 0.2, 1)`
- **prefers-reduced-motion** obligatorio

---

## Tokens CSS (source of truth)

```bash
F4/theme/tokens.css        ← 310 líneas, tokens completos en CSS custom properties
F4/theme/tokens.json       ← 157 líneas, mismo contenido en JSON (para scripts/tooling)
F4/theme/scaffold.css      ← reset + base typography + container helpers
F4/theme/aliases.css        ← semantic aliases sobre los primitives (pendiente — crear si F5 lo necesita)
```

**Regla**: todo componente en `components.css` usa tokens, nunca hex hardcoded.

---

## Componentes documentados

### Core (con CSS + JSON)
| Componente | Archivo CSS | Archivo JSON | Preview |
|-----------|------------|-------------|---------|
| Buttons | `components.css` | `buttons.json` | `preview/component-buttons.html` |
| Header | `components.css` | `header.json` | `preview/component-header.html` |
| Hero | `components.css` | `hero.json` | `preview/component-hero.html` |
| Segmentos | `components.css` | `segmentos.json` | `preview/component-segmentos.html` |
| Services | `components.css` | `services.json` | `preview/component-services.html` |
| Stats | `components.css` | `stats.json` | `preview/component-stats.html` |
| Process | `components.css` | `process.json` | `preview/component-process.html` |
| Portfolio | `components.css` | `portfolio.json` | `preview/component-portfolio.html` |
| Testimonials | `components.css` | `testimonials.json` | `preview/component-testimonials.html` |
| FAQ | `components.css` | `faq.json` | `preview/component-faq.html` |
| Form Inputs | `components.css` | `forms.json` | `preview/component-forms.html` |
| Form Section | `components.css` | `form-section.json` | `preview/component-form-section.html` |
| Footer | `components.css` | `footer.json` | `preview/component-footer.html` |
| WhatsApp Float | `components.css` | `whatsapp.json` | `preview/component-whatsapp.html` |
| Tags | `components.css` | `tags.json` | — |
| Alerts | `components.css` | `alerts.json` | — |
| Breadcrumb | `components.css` | `breadcrumb.json` | — |
| Comunidades | `components.css` | `comunidades.json` | `preview/component-comunidades.html` |

**Archivos de preview aún no creados** — son HTML mínimos para visualizar cada componente en aislamiento. Se crean en F5 si el equipo los necesita como referencia visual durante desarrollo.

### Componentes singleton (sin JSON propio — definidos inline en components.css)
- `.ds-tag` — tag/chip reutilizable
- `.ds-alert` — banner de notificación
- `.ds-breadcrumb` — navegación breadcrumb
- `.ds-section-header` — header reutilizable de sección

---

## Graphic assets

```
F4/graphic/
├── logo/
│   ├── logo-symbol.svg              (default — fondos claros)
│   ├── logo-symbol--inverted.svg    (fondos azul oscuro / --bg-brand)
│   ├── logo-symbol--white.svg       (fondos muy oscuros / negro)
│   ├── logo-symbol--orange.svg      (destacar acento naranja — CTAs, badges)
│   ├── logo-symbol--negative.svg    (inversión completa de los 3 colores)
│   └── README-logo.md               (tabla de uso por variante)
├── icons/
│   ├── icon-phone.svg
│   ├── icon-whatsapp.svg
│   ├── icon-mail.svg
│   ├── icon-location.svg
│   ├── icon-check.svg
│   ├── icon-chevron-down.svg
│   ├── icon-chevron-right.svg
│   ├── icon-arrow-right.svg
│   ├── icon-menu.svg
│   └── icon-close.svg
├── favicons/
│   ├── favicon.svg
│   ├── favicon-16.png
│   ├── favicon-32.png
│   ├── favicon-180.png           (Apple touch icon)
│   └── site.webmanifest
├── og-image/
│   └── og-image-reformas360bcn.png (1200x630)
└── photos/
    └── [cliente proporcionará fotos reales en F7]
```

### Logo

**Archivos reales** (5 variantes) en `graphic/logo/`:

| Archivo | Uso | Símbolo | Recortes | Acento |
|---------|-----|---------|----------|--------|
| `logo-symbol.svg` | Default — fondos claros | `#374d63` | `#ffffff` | `#e45b16` |
| `logo-symbol--inverted.svg` | Inverted — fondos `--bg-brand` | `#ffffff` | `#374d63` | `#e45b16` |
| `logo-symbol--white.svg` | White — fondos muy oscuros / negro | `#ffffff` | `#374d63` | `#ffffff` |
| `logo-symbol--orange.svg` | Orange — destacar acento naranja (CTAs, badges) | `#ffffff` | `#e45b16` | `#e45b16` |
| `logo-symbol--negative.svg` | Negative — inversión completa de los 3 colores | `#e45b16` | `#ffffff` | `#374d63` |

**Variantes de uso**:
- **Header desktop**: símbolo + texto "Reformas 360 BNC" en Montserrat Bold junto al símbolo (el texto NO es parte del SVG — se inserta como HTML). Variante del SVG según fondo del header (`logo-symbol.svg` para claro, `logo-symbol--inverted.svg` para `--bg-brand`).
- **Header mobile**: símbolo Only (sin texto). Misma lógica de variante por fondo.
- **Footer**: solo el símbolo. Variante según fondo del footer.
- **Favicon, OG image, materiales impresos**: símbolo solo desde `logo-symbol.svg`.

**Regla**: el nombre de la empresa "Reformas 360 BNC" en texto HTML dentro del header NUNCA como path SVG — usar `<span class="logo-name">Reformas 360 BNC</span>` con la tipografía Montserrat Bold de la brand.

### Decisiones de graphic

- **Logo**: 5 variantes de color del símbolo real del cliente en `graphic/logo/` (`logo-symbol.svg` default, `--inverted` para fondos `--bg-brand`, `--white` para fondos muy oscuros, `--orange` para CTAs/badges, `--negative` inversión completa) — sin texto hardcoded en ningún SVG; el nombre se inserta como HTML
- **Favicon**: usar el símbolo del logo (svg-to-png para los distintos tamaños) sobre fondo `#2c3e50`
- **OG Image**: 1200x630px — aún no creada, dependen de fotos del cliente
- **Iconos**: stroke-based, 2px stroke-width, currentColor — sin fill hardcoded
- **WhatsApp color**: `#25d366` (brand color, no se cambia)

---

## Spec docs

| Archivo | Contenido |
|---------|-----------|
| `spec/spacing-scale.md` | Escala `--space-1` a `--space-64` + aliases semánticos |
| `spec/breakpoints.md` | Mobile < 768px, Tablet 768-1023px, Desktop ≥ 1024px |
| `spec/motion.md` | Duraciones, easings, animation guidelines, prefers-reduced-motion |
| `spec/accessibility.md` | Contraste WCAG AA, ARIA, focus visible, checklist |
| `spec/iconography.md` | Estructura SVG, stroke vs fill, tamaños, anti-patrones |

---

## Lo que NO se inventó

### Paleta
- No se crearon colores "extra" más allá de los 4 primarios + neutros + semantic status
- El `#4b3fe3` del ZIP TRAE Work **no se usó** — los colores del cliente son `--bg-brand: #2c3e50` y `--bg-accent: #d35400`

### Tipografía
- No se mezclaron familias — solo Montserrat + Source Sans 3
- No se creó una escala de tamaño diferente a la definida

### Componentes
- No se crearon: tabs, tooltips, modales, dropdowns, carousels, progress bars, tables, pagination, date pickers
- La landing tiene 11 secciones + 1 floating button — no necesita más componentes

### Iconos
- No hay emojis en ningún lugar del design system
- No hay iconos de CDN (Font Awesome, etc.)
- No hay iconos con color hardcoded diferente a `currentColor`

### Responsive
- Los 3 breakpoints son exactamente: 768px (tablet) y 1024px (desktop)
- No hay breakpoint intermedio a 900px o 1200px
- Mobile-first CSS — se escribe para mobile primero, se añaden media queries hacia arriba

### Hosting/deploy
- **PENDIENTE** — se decide con el cliente en F7
- Opciones: Netlify / Vercel / hosting del cliente
- CI/CD vs manual deployment: depende de hosting elegido

---

*F4 creado: 2026-07-01 — Listo para F5 Execute*
