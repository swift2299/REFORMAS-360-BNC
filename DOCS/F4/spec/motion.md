# Motion — Reformas 360 BNC Design System

## Duraciones

| Token | Valor | Uso |
|-------|-------|-----|
| `--duration-fast` | 120ms | Hover de botones, iconos, micro-interacciones |
| `--duration-base` | 200ms | State changes: hover card, menu open, focus |
| `--duration-slow` | 300ms | Transiciones de layout, accordion, dropdown |
| `--duration-slower` | 400ms | Transiciones complejas |
| `--duration-slowest` | 600ms | Reserved para animaciones entrance |

## Easings

| Token | Easing | Uso |
|-------|--------|-----|
| `--ease-default` | `cubic-bezier(0.4, 0, 0.2, 1)` | Transiciones generales |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Elementos que entran |
| `--ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | Elementos que salen |
| `--ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Elementos que entran y salen |
| `--ease-bounce` | `cubic-bezier(0.68, -0.55, 0.265, 1.55)` | Feedback positivo (éxito) |

## Límites de movimiento

```css
--motion-translate: 4px;   /* Máximo translate en hover */
--motion-scale: 1.05;      /* Máximo scale en hover */
```

### Reglas:
- **Translate máximo: 4px** — no hacer movimientos grandes
- **Scale máximo: 1.05** — no ampliar más del 5%
- **No rotar elementos** — solo translate y scale

## Aplicación por componente

### Botones

```css
.ds-btn {
  transition:
    background-color var(--duration-fast) var(--ease-default),
    color var(--duration-fast) var(--ease-default),
    border-color var(--duration-fast) var(--ease-default),
    box-shadow var(--duration-fast) var(--ease-default),
    transform var(--duration-fast) var(--ease-default);
}

.ds-btn:hover {
  transform: translateY(-1px); /* 1px — no más */
}
```

### Cards (hover lift)

```css
.ds-portfolio-card {
  transition:
    box-shadow var(--duration-base) var(--ease-default),
    transform var(--duration-base) var(--ease-default);
}

.ds-portfolio-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}
```

### FAQ accordion

```css
.ds-faq-item__answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height var(--duration-slow) var(--ease-out);
}

.ds-faq-item--open .ds-faq-item__answer {
  max-height: 500px; /* Valor arbitrario suficientemente grande */
}

.ds-faq-item__icon {
  transition: transform var(--duration-base) var(--ease-default);
}
```

### WhatsApp pulse

```css
@keyframes ds-whatsapp-pulse {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.4), var(--shadow-float);
  }
  50% {
    box-shadow: 0 0 0 12px rgba(37, 211, 102, 0), var(--shadow-float);
  }
}
```

## prefers-reduced-motion

**SIEMPRE** respetar `prefers-reduced-motion: reduce`. El token `--duration-fast` ya se pone a `0ms` cuando esta preferencia está activa.

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## Anti-patrones

- ❌ No usar `transition: all` — especificar cada propiedad
- ❌ No usar duración mayor a `--duration-slow` para interacciones de usuario
- ❌ No usar animaciones de entrada para elementos que ya están en viewport
- ❌ No usar `linear` easing — siempre usar las curvas definidas
- ❌ No crear animaciones que duren más de 300ms sin propósito claro
- ❌ No mover elementos más de 4px horizontal o verticalmente

## Orden de transición recomendado

Cuando encadenes transiciones, va de más rápido a más lento:

```css
.ds-btn {
  transition:
    color 120ms ease-out,
    background-color 120ms ease-out,
    border-color 120ms ease-out,
    box-shadow 200ms ease-out,
    transform 120ms ease-out;
}
```
