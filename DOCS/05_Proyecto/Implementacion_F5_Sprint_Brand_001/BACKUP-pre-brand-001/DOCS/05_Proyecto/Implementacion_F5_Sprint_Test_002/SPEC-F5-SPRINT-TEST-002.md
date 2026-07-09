# SPEC-F5-SPRINT-TEST-002 — Igualar alturas de tarjetas de testimonios

**Tipo:** Bug fix visual (sección `#testimonios`)
**Origen:** petición del cliente en conversación 2026-07-05: *"en la sección lo que dicen nuestros clientes las tarjetas no son todas del mismo tamaño"*
**Estado:** ⏳ PENDIENTE DE APROBACIÓN (Phase 2 → Phase 3)
**Sprint:** F5 Execute — micro-sprint correctivo (no incluido en `task-board-f5.md` original)
**Relación:** extiende `SPEC-TEST-003` (Sprint 03)

---

## 1. Propósito

Forzar que las **5 tarjetas de testimonios** (variante `grid-3-plus-2` del Design System F4) tengan la misma altura dentro de cada fila del grid, sin alterar el contenido, el copy, los datos, ni la cantidad de tarjetas (la petición original de "6 tarjetas" se descartó en fase DISCOVER para no romper el invariante `doNotInvent` de `testimonials.json`).

---

## 2. Scope

### 2.1 IN scope

- Modificar **únicamente** el bloque `.testimonial-card*` en [landing/css/styles.css](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/landing/css/styles.css#L1388-L1466) (líneas ~1388-1466).
- Ajustes permitidos: `height`, `min-height`, `flex-grow`, `margin-top`, ya presentes o equivalentes que **no introduzcan** nuevos tokens CSS.
- Mobile-first + 3 breakpoints (390 / 768 / 1024 / 1440).
- Reset del comportamiento de la variante `grid-3-plus-2` en desktop (la fila de 2 debe mantener la simetría izquierda/derecha que ya existe en margin-left/margin-right de items 4 y 5).

### 2.2 OUT of scope

- NO se añade una 6ª tarjeta (decisión confirmada en DISCOVER).
- NO se modifica `client-data.json`.
- NO se modifica `index.html` (el HTML ya tiene la estructura correcta con `__inner > __header + __quote > p + __cite`).
- NO se modifica `landing/i18n/mensajes-{es,ca,en}.json` (no se recorta ni reescribe copy).
- NO se introduce ningún token CSS nuevo (R11 del AGENTS).
- NO se reabre `DOCS/F4/components/testimonials.json` ni `design-system.md`.
- NO se cambian los colores, tipografías, radios, paddings aprobados en F4.

---

## 3. Inputs

| Input | Fuente | Notas |
|-------|--------|-------|
| Estructura HTML actual | [index.html líneas 659-765](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/landing/index.html#L659-L765) | 5 `<li class="testimonial-card">` con `<article class="testimonial-card__inner">` |
| CSS actual | [styles.css líneas 1388-1466](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/landing/css/styles.css#L1388-L1466) | `__inner` flex column, `__quote` flex-grow 1, `__cite` margin-top auto |
| Reglas DS | [testimonials.json](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/F4/components/testimonials.json) | variant `grid-3-plus-2`, 5 testimonios exactos |
| Tokens | [tokens.css](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/F4/theme/tokens.css) | `spacing`, `radius`, sombras (sin nuevos) |

## 4. Outputs

- `landing/css/styles.css` modificado: bloque `.testimonial-card*` con tarjetas de altura uniforme en cada fila del grid.
- Captura before/after en 3 breakpoints (390 / 768 / 1440).
- Sin cambios visuales en header, footer u otras secciones.
- Sin console errors.

---

## 5. Comportamiento esperado

### 5.1 Desktop (≥ 1024px) — variante `grid-3-plus-2`

**Antes (estado actual reportado):**
- Fila 1: items 1, 2, 3. El item con quote más largo (Anna P., "La cocina quedó preciosa...") tiene la card más alta. Los otros 2 quedan visualmente "más cortos" porque su `__quote` empuja el `__cite` hacia abajo, pero el `__inner` en sí SÍ estira a la altura del item más alto (es grid, items de misma fila misma altura). El problema real percibido por el cliente es que el avatar + estrellas quedan alineados arriba y al ver los items 1 y 2 con quote corto, queda un hueco vacío entre el final del quote y el inicio del cite.
- Fila 2: items 4, 5 centrados con margin-left/margin-right 16.6667%. Misma lógica.

**Después (objetivo):**
- Todas las cards de la misma fila visualmente balanceadas con la misma altura real.
- El bloque `__cite` (con name + service) anclado al fondo del card en todos los items de la fila.
- Avatar + rating alineados arriba en todos los items.
- El quote ocupa el espacio disponible entre header y cite con `flex-grow: 1`.

### 5.2 Tablet (768px ≤ width < 1024px)

Grid actual: `repeat(2, 1fr)` con 5 items. Distribución: 2 + 2 + 1 huérfano. Las cards de cada par deben quedar a la misma altura.

### 5.3 Mobile (≤ 767px)

Grid actual: `1fr`. Cada card tiene su altura natural. **Mismo comportamiento que ahora** (no afecta al mobile porque no hay comparación fila-a-fila).

---

## 6. Reglas de negocio (del Design System)

- Mantener `border`, `border-radius: var(--radius-input)`, `padding: var(--space-6)`, `bg-surface` ya definidos (no tocar).
- Mantener la variante visual `grid-3-plus-2` (CSS ya posiciona items 4 y 5 con `margin-left: 16.6667%` / `margin-right: 16.6667%`).
- No introducir nuevos tokens.
- Mantener `prefers-reduced-motion` intacto en transiciones de testimonios (R8 del AGENTS).

---

## 7. Estados

- **Happy path:** 5 tarjetas renderizadas, alturas uniformes en filas de 2 y de 3.
- **Edge case 1:** quote de 1 línea larga (¿futuro?) → card no se rompe, sigue teniendo altura de fila.
- **Edge case 2:** nombre de cliente de 40+ chars en futura i18n → cite sigue anclado al fondo (no se descuadra).
- **Estado i18n:** cambio de idioma (es/ca/en) regenera textos pero la estructura CSS es agnóstica → comportamiento idéntico.

---

## 8. Validaciones

### 8.1 Visuales

- [ ] Mobile 390px: 5 cards apiladas, alturas naturales, sin regresión.
- [ ] Tablet 768px: 5 cards en grid 2+2+1, pares a misma altura.
- [ ] Desktop 1024px: 5 cards en grid 3+2, filas a misma altura.
- [ ] Desktop 1440px: idéntico a 1024 (salvo el ancho de container).

### 8.2 Anti-regresión

- [ ] `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css` → **0 hex hardcoded** nuevos.
- [ ] Ningún token nuevo introducido en `tokens.css`.
- [ ] Sin console errors en DevTools (Chrome / Edge).
- [ ] Comportamiento de hover (`box-shadow: var(--shadow-card)`) intacto.
- [ ] Accesibilidad WCAG AA: focus visible en cards interactivas (no las hay, son `<article>`, OK).
- [ ] `prefers-reduced-motion: reduce` → sin transiciones.

### 8.3 Compliance

- [ ] Sin modificación de `index.html`.
- [ ] Sin modificación de `landing/i18n/*`.
- [ ] Sin modificación de `DOCS/F3/*` ni `DOCS/F4/*`.
- [ ] Sin nueva dependencia npm/CDN.
- [ ] Cero emojis añadidos.

---

## 9. Errores esperados / casos límite

| Caso | Comportamiento esperado |
|------|-------------------------|
| Testimonio futuro con quote vacío (`""`) | Card mantiene altura de fila por `min-height` o `height: 100%` |
| Testimonio futuro con 8 líneas de quote | Card no se sale del grid; crecimiento controlado |
| Cliente con nombre 50+ caracteres | `cite` y `service` se apilan, no se desbordan (CSS actual `display: flex; flex-direction: column; gap: var(--space-1)` ya los contiene) |
| Cambio de idioma con texto +30% más largo | Card no rompe altura de fila; quote ocupa el espacio sobrante |

---

## 10. Test design (antes de codificar)

### 10.1 Casos a verificar

1. **Happy path desktop 3 cards (fila 1)**: items 1, 2, 3 misma altura.
2. **Happy path desktop 2 cards (fila 2)**: items 4, 5 misma altura.
3. **Tablet 2 cards**: item 1↔2 misma altura, item 3↔4 misma altura.
4. **Tablet huérfano item 5**: altura natural (no debe estirarse).
5. **Mobile 1 card por fila**: cada una con su altura natural.
6. **Cross-language**: comportamiento idéntico en ES, CA, EN.

### 10.2 Invariantes a NO romper

- Selector `.testimonios-grid > li:nth-child(4) { grid-column: 1 / span 1; margin-left: 16.6667%; }` y `(5) margin-right: 16.6667%`.
- Bloque `@media (prefers-reduced-motion: reduce)` que apaga transiciones en `.testimonial-card__inner`.
- Borde `1px solid var(--border-default)`, radius `var(--radius-input)`, padding `var(--space-6)`, fondo `var(--bg-surface)` del `__inner`.

---

## 11. Out of scope explícito

- Implementación de slider/carousel.
- Botón "ver más testimonios" o paginación.
- Cambio de copy/i18n de cualquier testimonio.
- Cambio de avatar (sigue siendo iniciales en círculo).
- Cambio de estrellas (siguen siendo 5 fijas).
- Cambio de grid variant (sigue siendo `grid-3-plus-2`).

---

## 12. Notas para el PLAN

La causa raíz es estructural, no de copy:
- `__inner` ya es `display: flex; flex-direction: column; height: 100%`.
- Pero los `<blockquote class="testimonial-card__quote">` tiene `flex-grow: 1` y dentro tiene el `<p>` con texto libre.
- En grid de 3 columnas, cada item de la misma fila recibe `height: 100%` automáticamente. PERO el contenido del quote varía → efecto visual de desalineación entre avatar y cite.
- **Fix sugerido para el PLAN**: declarar `display: flex; flex-grow: 1` en el `<p>` del quote o equivalente (la decisión exacta de la regla CSS concreta la toma el PLAN/RED).

---

## 13. Tabla de aprobación

| Rol | Nombre | Estado | Fecha |
|-----|--------|--------|-------|
| Cliente | Manuel | ⏳ Pendiente | 2026-07-05 |
| Implementador IA | (Trae) | 🟢 SPEC redactado | 2026-07-05 |

**Próximo paso:** tras aprobación → escribir `implementation-plan-F5-SPRINT-TEST-002.md` en la misma carpeta (Phase 3 PLAN) → esperar aprobación → ejecutar Phase 4-5.
