# Breakpoints — Reformas 360 BNC Design System

## Definición de breakpoints

```css
--bp-mobile:  390px;  /* Smartphones pequeños */
--bp-tablet: 768px;  /* Tablets, iPads */
--bp-desktop: 1024px; /* Desktop, laptops */
--bp-wide:    1440px; /* Pantallas grandes */
--bp-max:     1920px; /* Máximo diseño */
```

## Media query helpers (CSS custom media — si el navegador soporta)

```css
@custom-media --from-mobile  (min-width: 390px);
@custom-media --from-tablet  (min-width: 768px);
@custom-media --from-desktop (min-width: 1024px);
@custom-media --until-tablet (max-width: 767px);
@custom-media --until-mobile (max-width: 389px);
```

## Comportamiento por breakpoint

### Mobile (< 768px)

| Elemento | Comportamiento |
|----------|----------------|
| **Header nav** | Hidden — hamburger menu con drawer |
| **Hero** | Stack vertical, imagen arriba, título 3xl |
| **Segmentos** | 1 columna |
| **Servicios** | 1 columna |
| **Stats** | Grid 2x2 |
| **Proceso** | 1 columna |
| **Portfolio** | 1 columna |
| **Testimonios** | 1 columna |
| **Footer** | 1 columna, centrado |
| **WhatsApp float** | Visible, tamaño 52px |
| **Hero actions** | Stack vertical, botones full-width |

### Tablet (768px – 1023px)

| Elemento | Comportamiento |
|----------|----------------|
| **Header nav** | Hidden — hamburger |
| **Header phone** | Oculto (solo visible desktop) |
| **Hero** | Grid 2 columnas, imagen arriba |
| **Segmentos** | Grid 2 columnas |
| **Servicios** | Grid 2 columnas |
| **Stats** | Grid 2x2 |
| **Proceso** | Grid 2x2 (sin línea de conexión) |
| **Portfolio** | Grid 2 columnas |
| **Testimonios** | Grid 2 columnas (top row) + 1 columna (secondary) |
| **Footer** | Grid 2 columnas |

### Desktop (≥ 1024px)

| Elemento | Comportamiento |
|----------|----------------|
| **Header nav** | Visible, horizontal |
| **Header phone** | Visible |
| **Header CTA** | Visible |
| **Hero** | Grid 2 columnas 50/50 |
| **Segmentos** | Grid 3 columnas |
| **Servicios** | Grid 4 columnas |
| **Stats** | Grid 4 columnas |
| **Proceso** | Grid 4 columnas con línea de conexión |
| **Portfolio** | Grid 3 columnas |
| **Testimonios** | Grid 3 columnas + 2 columnas secondary |
| **Footer** | Grid 4 columnas |

## Responsive utilities

```css
/* Mostrar solo en mobile */
.show-mobile { display: none; }
@media (max-width: 767px) {
  .show-mobile { display: block; }
  .hide-mobile { display: none !important; }
}

/* Mostrar solo en tablet */
.show-tablet { display: none; }
@media (min-width: 768px) and (max-width: 1023px) {
  .show-tablet { display: block; }
  .hide-tablet { display: none !important; }
}

/* Mostrar solo en desktop */
.show-desktop { display: none; }
@media (min-width: 1024px) {
  .show-desktop { display: block; }
  .hide-desktop { display: none !important; }
}
```

## Reglas de implementación

1. **Mobile-first**: escribe CSS para mobile primero, añade media queries hacia arriba
2. **Touch targets mínimo 44x44px** en mobile para todos los interactivos
3. **No usar hover como único estado** — hover solo existe en desktop
4. **El breakpoint de tablet es 768px**, no 800px ni 1024px
5. **La línea de conexión del proceso solo se muestra en desktop** (`min-width: 1024px`)
