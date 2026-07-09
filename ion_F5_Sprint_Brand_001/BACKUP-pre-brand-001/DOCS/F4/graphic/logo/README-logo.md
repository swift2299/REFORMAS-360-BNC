# Logo — Reformas 360 BNC

**Estado**: ✅ APROBADO por cliente (2026-07-01)
**Convención**: usar las 5 variantes transparentes según el fondo donde se coloque
**Colores**: las 5 variantes usan los **tokens del design system** (`#2c3e50` azul brand + `#d35400` naranja accent), NO los colores originales del archivo SVG del cliente

## Archivos (5 variantes)

| Archivo | Uso | Símbolo | Recortes | Acento |
|---------|-----|---------|----------|--------|
| `logo-symbol.svg` | **Default** — fondos claros | `#2c3e50` azul brand | `#ffffff` blanco | `#d35400` naranja accent |
| `logo-symbol--inverted.svg` | **Inverted** — fondos `--bg-brand` | `#ffffff` blanco | `#2c3e50` azul brand | `#d35400` naranja accent |
| `logo-symbol--white.svg` | **White** — fondos muy oscuros / negro | `#ffffff` blanco | `#2c3e50` azul brand | `#ffffff` blanco (sin acento) |
| `logo-symbol--orange.svg` | **Orange** — destacar el acento naranja (CTAs, badges) | `#ffffff` blanco | `#d35400` naranja accent | `#d35400` naranja accent |
| `logo-symbol--negative.svg` | **Negative completo** — inversión pura de los 3 colores | `#d35400` naranja accent | `#ffffff` blanco | `#2c3e50` azul brand |

**Regla de oro**: nombre "Reformas 360 BNC" siempre como HTML `<span>` con Montserrat Bold — **NUNCA** dentro del SVG.

**Regla crítica de transparencia**: Los 5 SVG son **completamente transparentes** (sin fondo blanco). Solo contienen las formas visibles del símbolo en 2 colores sólidos. Esto permite que el logo se **mezcle con el fondo** donde se coloque, sin mostrar un rectángulo blanco detrás.

## Cuándo usar cada variante

### `logo-symbol.svg` — Default
Fondos blancos o claros (`--bg-surface`, secciones claras de la landing).

```
<a href="/" class="logo">
  <img src="graphic/logo/logo-symbol.svg" alt="Reformas 360 BNC" class="logo__symbol">
  <span class="logo__name">Reformas 360 BNC</span>
</a>
```

### `logo-symbol--inverted.svg` — Inverted
Sobre el azul oscuro de la marca (`--bg-brand #374d63`). El símbolo blanco + el acento naranja se mantienen visibles.

```
<a href="/" class="logo">
  <img src="graphic/logo/logo-symbol--inverted.svg" alt="Reformas 360 BNC" class="logo__symbol">
  <span class="logo__name">Reformas 360 BNC</span>
</a>
```

### `logo-symbol--white.svg` — White
Sobre fondos muy oscuros o negros. Sin acento — todo blanco y el detalle interior en azul oscuro (mantiene legibilidad sin romper el contraste).

```
<a href="/" class="logo">
  <img src="graphic/logo/logo-symbol--white.svg" alt="Reformas 360 BNC" class="logo__symbol">
  <span class="logo__name">Reformas 360 BNC</span>
</a>
```

### `logo-symbol--orange.svg` — Orange
Cuando necesitas que el naranja destaque (botones hero, badges, sección "llamada a la acción"). El símbolo principal es blanco y el acento naranja se duplica para más impacto.

```
<a href="/" class="logo">
  <img src="graphic/logo/logo-symbol--orange.svg" alt="Reformas 360 BNC" class="logo__symbol">
  <span class="logo__name">Reformas 360 BNC</span>
</a>
```

### `logo-symbol--negative.svg` — Negative completo
Inversión total de los 3 colores: el azul se vuelve naranja y viceversa. Para contextos muy específicos donde quieres una versión rotada de la identidad (ej. merchandising, presentaciones en ferias, packaging).

```
<a href="/" class="logo">
  <img src="graphic/logo/logo-symbol--negative.svg" alt="Reformas 360 BNC" class="logo__symbol">
  <span class="logo__name">Reformas 360 BNC</span>
</a>
```

## Variantes responsive

### Header — Desktop (≥768px)
Símbolo + nombre "Reformas 360 BNC" como texto HTML.
Variante del SVG según fondo del header:
- Header claro → `logo-symbol.svg`
- Header oscuro → `logo-symbol--inverted.svg`

### Header — Mobile (<768px)
Solo el símbolo (el nombre se oculta con CSS).

### Footer
Solo el símbolo (el nombre "Reformas 360 BNC" ya aparece en la sección de marca del footer).
Variante según fondo del footer:
- Footer claro → `logo-symbol.svg`
- Footer oscuro (`--bg-brand`) → `logo-symbol--inverted.svg`

### Favicon / OG Image / Impresos
Solo el símbolo. Generar PNGs desde la variante `logo-symbol.svg` para los tamaños 16x16, 32x32, 180x180.

## CSS sugerido para el header

```css
.logo {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  text-decoration: none;
}

.logo__symbol {
  width: 40px;
  height: auto;
}

.logo__name {
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: var(--weight-bold);
  color: var(--text-primary);
}

@media (max-width: 767px) {
  .logo__name {
    display: none;
  }
}
```

## Colores base del logo

| Token | Hex | RGB | Uso |
|-------|-----|-----|-----|
| Brand | `#2c3e50` | `rgb(44,62,80)` | Símbolo principal (azul brand del design system) |
| Accent | `#d35400` | `rgb(211,84,0)` | Acento / detalle (naranja accent del design system) |
| White | `#ffffff` | `rgb(255,255,255)` | Recortes / invertido |

**Nota**: estos colores coinciden con los tokens del design system (`theme/tokens.css → --color-primary` y `--color-accent`). NO se usan los colores originales del SVG entregado por el cliente para mantener coherencia visual con el resto de la landing.

## Notas

- **Los SVG son transparentes** — no tienen fondo blanco ni rectángulo de fondo. Solo 2 paths con los colores del símbolo.
- **No redimensionar el SVG manualmente** — usar CSS `width`/`height`
- **No cambiar los colores del SVG inline** — usar la variante adecuada
- **No añadir efectos** (drop-shadow, filtros) directamente al SVG — usar CSS wrapper
- **El nombre de la empresa NUNCA va dentro del SVG** — siempre como `<span class="logo__name">Reformas 360 BNC</span>` con la tipografía Montserrat Bold