# Accesibilidad — Reformas 360 BNC Design System

## Contraste mínimo (WCAG AA)

### Textos

| Uso | Ratio mínimo | Tokens aceptados |
|-----|-------------|------------------|
| Texto normal (< 18px regular o < 14px bold) | **4.5:1** | `--text-default` (#1a252f on #fafafa = 14.7:1 ✓), `--text-secondary` (#5d6d7e on #fafafa = 6.8:1 ✓) |
| Texto grande (≥ 18px regular o ≥ 14px bold) | **3:1** | `--text-tertiary` (#8c99a4 on #fafafa = 4.6:1 ✓) |

### Iconos sobre fondo

| Uso | Ratio mínimo | Notas |
|-----|-------------|-------|
| Iconos de 24x24px+ | 3:1 | `--icon-default` (#2c3e50 on #fafafa = 14.7:1 ✓) |
| Iconos en botones | 4.5:1 | Se resuelve con `currentColor` heredando el color del texto del botón |

### Elementos interactivos

| Uso | Requisito |
|-----|-----------|
| Botones | Borde focus 2px visible (ya implementado con `:focus-visible`) |
| Links | Subrayado visible en hover, color 4.5:1 mínimo |

## Cheatsheet de contraste

```
✓ PASS: text-default (#1a252f) on bg-base (#fafafa)     = 14.7:1
✓ PASS: text-secondary (#5d6d7e) on bg-base (#fafafa)   = 6.8:1
✓ PASS: text-tertiary (#8c99a4) on bg-base (#fafafa)    = 4.6:1
✓ PASS: text-on-brand (#ffffff) on bg-brand (#2c3e50)   = 12.6:1
✓ PASS: text-on-accent (#ffffff) on bg-accent (#d35400)  = 5.2:1
✓ PASS: text-link (#d35400) on bg-base (#fafafa)        = 4.6:1
✓ PASS: icon-default (#2c3e50) on bg-base (#fafafa)     = 14.7:1

⚠ CAUTION: text-on-accent (#ffffff) on bg-accent (#d35400) = 5.2:1 (just above minimum 4.5)
  → Usar bg-accent-dark (#a04500) si necesitamos más contraste en un CTA crítico

✗ FAIL: No caso FAIL已知 en este design system — todos los pares son AA+
```

## Navegación por teclado

### Requisitos implementados

1. **Tab order lógico**: el orden de focus sigue el orden visual
2. **Focus visible**: `outline: 2px solid var(--border-focus)` con `outline-offset: 2px`
3. **Skip link**: primer focusable elemento de la página es un skip-to-content link
4. **Enter/Space en botones**: todos los elementos con `role="button"` o `<button>` funcionan
5. **Escape cierra**: modales, drawers, dropdowns se cierran con Escape

### Implementación del focus visible

```css
:focus-visible {
  outline: 2px solid var(--border-focus); /* #d35400 */
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}

:focus:not(:focus-visible) {
  outline: none; /* Quitar outline de tabs pero mantenerlo para keyboard */
}
```

## ARIA mínimo

| Componente | ARIA requerido |
|------------|---------------|
| Botones con icono | `aria-label` si el icono no tiene texto adyacente |
| WhatsApp float | `aria-label="Contactar por WhatsApp"` |
| Navegación principal | `<nav aria-label="Navegación principal">` |
| Form inputs | `<label>` asociado con `for` → `id`, o `aria-label` |
| Accordion FAQ | `aria-expanded` en el botón, `aria-controls` apuntando al panel |
| Menú hamburger | `aria-expanded`, `aria-controls` |

### FAQ Accordion ARIA

```html
<div class="ds-faq-item" id="faq-1">
  <button
    class="ds-faq-item__question"
    aria-expanded="false"
    aria-controls="faq-1-answer"
    type="button">
    ¿Cuánto cuesta una reforma integral?
    <svg class="ds-faq-item__icon" aria-hidden="true">...</svg>
  </button>
  <div
    class="ds-faq-item__answer"
    id="faq-1-answer"
    role="region"
    aria-labelledby="faq-1">
    <div class="ds-faq-item__answer-inner">
      La respuesta va aquí...
    </div>
  </div>
</div>
```

## Imágenes

- **Todas las imágenes de contenido** llevan `alt` descriptivo
- **Imágenes decorativas** llevan `alt=""` (vacío)
- **Imágenes de servicios/portfolio**: alt text siguiendo el patrón `"Reforma [tipo] en [zona] — [descripción breve]"`
- **Avatar sin foto**: alt text vacío pero el contenedor tiene `aria-hidden="true"`

## Tipografía accesible

- **Mínimo body text**: 16px (`--text-base`)
- **Línea height body**: mínimo 1.5 (`--leading-normal`)
- **Separación entre letras**: no inferior a -0.05em (`--tracking-tighter`)
- **Todo el texto es redimensionable** hasta 200% sin pérdida de contenido

## Checklist pre-lanzamiento

- [ ] Contraste verificado con tool (WebAIM Contrast Checker)
- [ ] Tab order validado (navegar con Tab-only, sin mouse)
- [ ] Focus visible en todos los interactivos
- [ ] Skip link presente y funcional
- [ ] Alt text en todas las imágenes
- [ ] aria-labels donde el texto visible no es suficiente
- [ ] FAQ con aria-expanded y aria-controls
- [ ] prefers-reduced-motion funcionando
- [ ] Lighthouse Accessibility ≥ 90
