# Spacing Scale — Reformas 360 BNC Design System

## Escala de referencia

| Token | Valor | Uso principal |
|-------|-------|---------------|
| `--space-1` | 4px | Detalles minúsculos, separadores |
| `--space-2` | 8px | Distancia icon→label, micro-gap |
| `--space-3` | 12px | Padding interno de chips, tags |
| `--space-4` | 16px | Padding interno de buttons, inputs, elementos |
| `--space-5` | 20px | Gap entre elementos relacionados |
| `--space-6` | 24px | **Entre elementos** (componentes entre sí) |
| `--space-8` | 32px | Entre componentes dentro de una sección |
| `--space-10` | 40px | Padding lateral de secciones |
| `--space-12` | 48px | Entre regiones de página |
| `--space-16` | 64px | **Entre secciones** (espaciado principal) |
| `--space-20` | 80px | Separación grande en hero |
| `--space-24` | 96px | Regiones con mucho contenido |
| `--space-32` | 128px | Párrafos con mucho interlineado |
| `--space-48` | 192px | Espaciado visual entre bloques de contenido |
| `--space-64` | 256px | Máximo razonable para una página |

## Alias semánticos

```css
--spacer-section:   var(--space-16);  /* Entre secciones */
--spacer-region:    var(--space-12);  /* Entre regiones */
--spacer-component: var(--space-6);   /* Entre componentes */
--spacer-element:   var(--space-4);   /* Entre elementos */
--spacer-inline:    var(--space-2);   /* Entre inline (icon-label) */
```

## Reglas de uso

### `spacer-inline` (--space-2) — SOLO para:
- Icono + label en buttons
- Icono + texto en nav items
- Badge + texto inline

```css
.ds-btn {
  gap: var(--spacer-inline); /* 8px — icono y texto juntos */
}
```

### `spacer-element` (--space-4) — Para padding interno de:
- Buttons (padding horizontal)
- Inputs
- Cards padding interno
- Nav items

```css
.ds-btn {
  padding: var(--space-3) var(--space-6);
}
```

### `spacer-component` (--space-6) — Entre componentes dentro de una sección:
- Grid gap entre cards de servicios
- Separación entre cards en un mismo row
- Gap entre stat items

```css
.ds-services__grid {
  gap: var(--spacer-component); /* 24px */
}
```

### `spacer-section` (--space-16) — Entre secciones:
- `padding-top` y `padding-bottom` de cada `<section>`
- El espaciado principal de la página

```css
.section {
  padding-top: var(--spacer-section);    /* 64px */
  padding-bottom: var(--spacer-section); /* 64px */
}
```

## Resumen rápido

```
--space-2  → icon + label (inline)
--space-4  → padding elemento/componente
--space-6  → gap entre cards / elementos
--space-8  → gap grande entre componentes
--space-16 → padding secciones enteras
```

**Regla global:** si dudas entre dos niveles, usa el menor. Menos espacio es mejor que más — siempre puedes añadir más pero quitarlo es difícil.
