# Iconografía — Reformas 360 BNC Design System

## Regla de oro

**Solo SVGs propios en `graphic/icons/` — NO emojis, NO icon libraries externas en CDN.**

Todos los iconos del proyecto viven en `DOCS/F4/graphic/icons/`.

## Tamaños estándar

| Tamaño | Uso | Token equivalente |
|--------|-----|-------------------|
| **16px** | Default — iconos en texto, buttons | `--space-4` (base) |
| **14px** | Dense — nav items, breadcrumbs, chips | Espaciado denso |
| **20px** | Supporting — FAQ accordion, cards | Más pequeño que texto |
| **24px** | Feature — section headers, section eyebrow | Iconos decorativos |
| **48px** | Large — segment cards, hero icons | Iconos de sección |

## stroke vs fill

| Tipo | Cuándo usar | Ejemplo |
|------|-------------|---------|
| **stroke (outline)** | Iconos funcionales (UI actions) | Flechas, check, chevron, menu, search |
| **fill (solid)** | Iconos decorativos, logos | Logo de la marca, badges |

## stroke-width

- **Iconos de 16-20px**: `stroke-width="2"`
- **Iconos de 24px+**: `stroke-width="2"` o `1.5` (depende del density)
- **No mezclar weights** dentro de un mismo contexto

## Color de los iconos

Los iconos usan `currentColor` — heredan el color del elemento que los contiene:

```css
.ds-btn .ds-icon {
  color: currentColor; /* Hereda el color del botón */
}

.ds-service-card .ds-icon {
  color: var(--icon-default); /* Por defecto, azul primary */
}

.ds-service-card:hover .ds-icon {
  color: var(--icon-accent); /* Accent en hover */
}
```

### Cuándo usar cada color de icono

| Token | Uso |
|-------|-----|
| `--icon-default` | Iconos en elementos de contenido (cards, stats) |
| `--icon-secondary` | Iconos en texto secundario |
| `--icon-tertiary` | Placeholder, estados pending |
| `--icon-accent` | Iconos de acción en hover, iconos destacados |
| `--icon-on-brand` | Iconos sobre fondo brand (header nav, footer) |
| `--icon-white` | Iconos sobre fondos oscuros o de color |

## Atributos requeridos en todos los SVGs

```svg
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <!-- paths -->
</svg>
```

- `aria-hidden="true"` en SVGs decorativos (la mayoría)
- `aria-label` en SVGs que son interactivos y no tienen texto adyacente

## Estructura de archivos

```
graphic/
└── icons/
    ├── icon-phone.svg        (click-to-call en header)
    ├── icon-whatsapp.svg    (botón flotante)
    ├── icon-mail.svg        (formulario, footer)
    ├── icon-location.svg    (footer)
    ├── icon-chevron-down.svg (FAQ accordion)
    ├── icon-chevron-right.svg (breadcrumb)
    ├── icon-check.svg       (proceso completado, listas de servicios)
    ├── icon-arrow-right.svg (card arrows, CTA)
    ├── icon-home.svg        (nav)
    ├── icon-tools.svg       (servicios)
    ├── icon-building.svg    (comunidades)
    ├── icon-briefcase.svg   (empresas)
    ├── icon-star.svg        (testimonios, ratings)
    ├── icon-calendar.svg    (proceso)
    ├── icon-shield.svg      (garantía)
    ├── icon-users.svg       (equipo)
    ├── icon-clock.svg       (plazos)
    └── icon-menu.svg        (hamburger mobile)
```

## Iconos de servicios (placeholder hasta que cliente facilite fotos)

Los iconos de servicios se usan como placeholders. Cuando el cliente facilite fotos reales de proyectos, estos iconos pasan a segundo plano o se eliminan.

```
graphic/icons/services/
├── icon-reforma-integral.svg
├── icon-reforma-cocinas.svg
├── icon-reforma-banos.svg
├── icon-pintura.svg
├── icon-comunidades.svg
└── icon-empresas.svg
```

## Anti-patrones

- ❌ No usar emoji como icono (🔨, 🏠, 💼) — SVGs propios
- ❌ No usar icon libraries via CDN (Font Awesome, etc.) — inline SVG o archivo local
- ❌ No hardcodear color en el SVG (`fill="#2c3e50"`) — usar `currentColor`
- ❌ No usar SVGs rasterizados (PNG disfrazado de SVG)
- ❌ No usar iconos de diferente stroke-width en el mismo contexto visual

## Checklist de iconos antes de F5

- [ ] Todos los iconos de la lista existen como archivo SVG
- [ ] Todos usan `currentColor` y no color hardcoded
- [ ] Todos tienen `aria-hidden="true"` o `aria-label` según corresponda
- [ ] Los SVGs están en `graphic/icons/` (no en línea dentro del HTML)
- [ ] No hay emojis en ningún componente
