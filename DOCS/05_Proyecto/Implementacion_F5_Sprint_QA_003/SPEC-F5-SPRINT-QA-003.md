# SPEC · F5 SPRINT QA-003 — Testimonios: tarjetas uniformes + 6 items

> **Issue reportado por Manuel (2026-07-05):** en la sección “Lo que dicen nuestros clientes” las tarjetas no son todas del mismo tamaño. Además, se solicita agregar una tarjeta adicional para que sean **6 en total**.

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-QA-003 |
| **Versión** | 1.0 (DRAFT — pendiente aprobación) |
| **Fecha** | 2026-07-05 |
| **Autor** | IA |
| **Framework** | SDD v1.2 |
| **Fase** | F5 Execute → Sprint 07/08 (fix de checkpoint/QA) |

---

## 1. DISCOVER

### 1.1 Problem statement

**Síntoma:**
- En `#testimonios`, las cards tienen alturas visuales diferentes entre sí.
- Se requiere pasar de 5 a 6 testimonios.

**Causas raíz (inspección del código actual):**
- El contenido del `<p>` dentro de `.testimonial-card__quote` tiene longitudes distintas, lo que hace que el alto final de `.testimonial-card__inner` varíe (aunque exista `min-height: 320px`).
- El layout desktop está optimizado para 5 items con “grid 3+2” (reglas `nth-child(4/5)` con `margin-left/right`), que deja de ser válido con 6 items.

Referencias:
- Markup: [index.html](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/landing/index.html#L653-L767)
- CSS: [styles.css](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/landing/css/styles.css#L1387-L1468)
- i18n ES: [mensajes-es.json](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/landing/i18n/mensajes-es.json#L194-L225)

### 1.2 Goals (medibles)

| # | Goal | Métrica verificable |
|---|---|---|
| G1 | 6 tarjetas renderizadas | `#testimonios .testimonial-card` = 6 elementos en DOM |
| G2 | Tarjetas con dimensiones uniformes (alto visual) | En 390 / 768 / 1024 / 1440: todas las tarjetas muestran mismo alto (captura + inspección) |
| G3 | Layout responsive consistente con 3 breakpoints | Mobile 1 col, Tablet 2 cols, Desktop 3 cols (2 filas) |
| G4 | i18n completo ES/CA/EN | Claves `testimonios.items.6.*` presentes en `mensajes-{es,ca,en}.json` |
| G5 | No se inventa un testimonio “real” | La 6ª tarjeta usa placeholders visuales + comentario `<!-- PENDIENTE -->` |
| G6 | Sin nuevos tokens ni hex hardcoded | No aparecen hex nuevos en `landing/index.html` ni `landing/css/styles.css` |
| G7 | Sin regresiones en accesibilidad | Focus visible intacto, sin cambios en `prefers-reduced-motion` |

### 1.3 Constraints (reglas duras que aplican)

- Sin hex hardcoded fuera de tokens (R1)
- Sin Tailwind, sin nuevas dependencias (R2/R3)
- Solo 3 breakpoints (R9)
- `prefers-reduced-motion` se mantiene (R8)
- No inventar datos (R4): para el 6º testimonio se usan placeholders + `<!-- PENDIENTE: testimonio real del cliente -->`

### 1.4 Scope

**IN**
- Actualizar `landing/index.html` para añadir el 6º `<li class="testimonial-card">`.
- Ajustar CSS de la grilla de testimonios para desktop 3x2 (sin reglas 3+2 para 5 items).
- Ajustar CSS de contenido para forzar altura uniforme (mismo alto visual).
- Añadir traducciones para el item 6 en `landing/i18n/mensajes-es.json`, `mensajes-ca.json`, `mensajes-en.json`.

**OUT**
- No se añade modal “ver más”, carrusel, ni JS adicional.
- No se cambian tokens, tipografías, paleta, ni spacing scale.
- No se toca schema Review (no hay testimonios verificados).

---

## 2. SPEC (contrato de comportamiento)

### 2.1 Markup esperado (anatomía)

- `ul.testimonios-grid` contiene exactamente 6 `li.testimonial-card`.
- La 6ª tarjeta incluye un comentario de pendiente en HTML para evitar que parezca un testimonio real.
- Se mantienen `data-i18n` existentes y se añade `testimonios.items.6.{quote,name,service}`.

### 2.2 Layout responsive

- Mobile (`<768px`): 1 columna
- Tablet (`≥768px`): 2 columnas
- Desktop (`≥1024px`): 3 columnas (2 filas para 6 items)

### 2.3 Regla de “tarjetas con mismas dimensiones”

Para asegurar altura uniforme sin JS:
- El texto del quote se limita visualmente a un número fijo de líneas (clamp CSS), evitando que una tarjeta crezca más que otra por longitud de copy.
- Se mantiene un `min-height` común en `.testimonial-card__inner`.

### 2.4 Test design (manual)

**Happy path**
- Desktop 1440: 6 cards visibles en grid 3x2, todas mismas dimensiones.
- Tablet 768: 6 cards en grid 2x3, todas mismas dimensiones.
- Mobile 390: 6 cards apiladas, mismas dimensiones.

**Edge cases**
- Cambiar idioma (ES/CA/EN) y verificar que el 6º item tiene traducciones y no aparecen claves sin resolver.
- `prefers-reduced-motion: reduce` no cambia el layout ni introduce transiciones nuevas.

---

## 3. Approval

| Rol | Nombre | Aprobado | Fecha |
|---|---|---|---|
| Owner | Manuel | ⬜ | ⬜ |

