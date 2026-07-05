# CHECKPOINT REPORT · F5 Sprint 07 — Revisión visual integral

> **Sprint 07 Checkpoint. Revisión visual de la landing renderizada en navegador con Chrome DevTools MCP antes del Sprint 08 (QA formal).**

| Campo | Valor |
|---|---|
| **CHECKPOINT-ID** | CHECKPOINT-F5-SPRINT-07 |
| **Fecha** | 2026-07-05 |
| **Estado** | ✅ COMPLETADO — 2 bugs encontrados |
| **Siguiente** | Sprint 08 — fixes + Lighthouse + axe DevTools |

---

## 1. Inventario del estado

### 1.1 Secciones presentes (9/9 ✅)

| # | Sección | Estado | Height (px) |
|---|---------|--------|-------------|
| 1 | `#hero` | ✅ visible | 658 |
| 2 | `#segmentos` | ✅ visible | 564 |
| 3 | `#servicios` | ✅ visible | 747 |
| 4 | `#stats` | ✅ visible | 339 |
| 5 | `#proceso` | ✅ visible | 418 |
| 6 | `#portfolio` | ✅ visible | 1298 |
| 7 | `#testimonios` | ✅ visible | 805 |
| 8 | `#faq` | ✅ visible | 908 |
| 9 | `#contacto` | ✅ visible | 832 |

### 1.2 Elementos interactivos

| Elemento | Estado |
|----------|--------|
| Header CTA | ✅ visible desktop |
| Hamburger | ✅ display none desktop, flex mobile |
| Lang selectors (×2) | ✅ desktop header + drawer |
| FAQ items | ✅ 8 items |
| Form fields | ✅ 6 (nombre, tel, email, tipo, mensaje, privacidad) |
| Submit button | ✅ |
| WhatsApp float | ✅ bottom-right con pulse |
| Back-to-top | ✅ bottom-right encima WhatsApp |
| Footer cols | ✅ 4 columnas |
| Footer legal links | ✅ 3 (aviso, privacidad, cookies) |

### 1.3 i18n

| Test | Resultado |
|------|-----------|
| `<html lang>` inicial | `es-ES` ✅ BCP-47 |
| Cambio a `ca` | `<html lang="ca-ES">` ✅ |
| Cambio a `en` | `<html lang="en">` ✅ |
| Hero traducido a en | "Renovate your home without surprises" ✅ |

---

## 2. Bugs identificados

### 🟡 BUG-07-01 — Header CTA visible en mobile (MEDIO)

**Severidad:** Media
**Sprint origen:** Sprint 02
**Viewport afectado:** mobile (≤767px) y parcialmente tablet (768-1023px)

**Descripción:**
El botón "Presupuesto gratis" del header (`.site-header__cta`) se muestra en todos los breakpoints, incluido mobile. En mobile 390px ocupa 180px de 390px (46% del ancho), desplazando el hamburger a la derecha.

**Evidencia Chrome DevTools MCP (390x844):**
```json
{
  "viewport": { "w": 390, "h": 844 },
  "headerOverflow": false,    // no se sale pero está apretado
  "elements": {
    "logo":      { "left": 24, "right": 56 },          // 32px
    "cta":       { "left": 130, "right": 310, "display": "flex" }, // 180px ❌
    "hamburger": { "left": 326, "right": 366, "display": "flex" }  // 40px
  }
}
```

**Causa raíz:**
```css
/* landing/css/styles.css línea 204 */
.site-header__cta { margin-left: auto; }
/* Sin media query para ocultar en mobile */
```

**Fix propuesto (Sprint 08):**
```css
@media (max-width: 1023px) {
  .site-header__cta { display: none; }
}
```

**Impacto:**
- Cosmético/UX — apretura visual en mobile
- No afecta funcionalidad
- Tablet (768-1023px) puede vivir con él pero mejor ocultarlo en <1024px

---

### 🟡 BUG-07-02 — Header comprimido en tablet 768 (MENOR)

**Severidad:** Menor
**Sprint origen:** Sprint 02
**Viewport afectado:** tablet (768-1023px)

**Descripción:**
En tablet 768px el header se comprime: el nombre del logo "Reformas 360 BNC" se parte en dos líneas y los links del nav se hacen más pequeños.

**Evidencia:** Screenshot capturado durante checkpoint muestra "Reformas" en una línea + "360 BNC" en otra línea, los nav links visiblemente más estrechos.

**Causa raíz:**
```css
/* El nav + CTA + lang-selector + hamburger compiten por 768px de ancho */
/* Sin breakpoint específico para tablet */
```

**Fix propuesto (Sprint 08):**
- Opción A: ocultar CTA en <1024px (mismo fix que BUG-07-01)
- Opción B: reducir padding del nav en tablet
- Opción C: combinar ambas

**Recomendación:** A (solución más simple, cubre ambos bugs).

---

## 3. Tests que pasaron ✅

### 3.1 FAQ one-open

```
Click FAQ-1 → 1 abierto
Click FAQ-3 → solo 1 abierto (FAQ-3), FAQ-1 cerrado
```
✅ Funciona correctamente desde Sprint 04.

### 3.2 i18n BCP-47 dinámico

| Locale | HTML lang | Funciona |
|--------|-----------|----------|
| es | `es-ES` | ✅ |
| ca | `ca-ES` | ✅ |
| en | `en` | ✅ |

### 3.3 Sin scroll horizontal mobile

```
docWidth: 390 = windowWidth: 390 → no overflow
```

### 3.4 Sin console errors

`list_console_messages` → vacío ✅

### 3.5 Responsive grids (tablet 768-1023)

| Grid | Cols en tablet |
|------|---------------|
| Servicios | 2 cols ✅ |
| Portfolio | 2 cols ✅ |
| Footer | 2 cols ✅ |
| Header nav | flex (no colapsa a hamburger hasta <1024) |

---

## 4. Recomendaciones para Sprint 08

### 4.1 Fixes críticos / medios (Sprint 08)

| # | Bug | Severidad | Fix |
|---|-----|-----------|-----|
| 1 | BUG-07-01 CTA visible mobile | Media | `@media (max-width: 1023px) { .site-header__cta { display: none; } }` |
| 2 | BUG-07-02 Header comprimido tablet | Menor | Mismo fix #1 |

### 4.2 QA formal (Sprint 08)

| Check | Herramienta |
|-------|-----------|
| Lighthouse Performance ≥90 | Chrome DevTools → Lighthouse |
| Lighthouse Accessibility ≥90 | Chrome DevTools → Lighthouse |
| Lighthouse Best Practices ≥90 | Chrome DevTools → Lighthouse |
| Lighthouse SEO ≥90 | Chrome DevTools → Lighthouse |
| axe DevTools 0 serious/critical | Extension Chrome |
| Contraste WCAG AA | DevTools color picker |
| Cross-browser | Manual Chrome + Firefox + Safari + Edge |

### 4.3 Screenshots finales (Sprint 08)

- Desktop 1440: hero, segmentos+servicios, stats+proceso, portfolio+testimonios, faq+form, footer
- Tablet 768: mismas 6 capturas
- Mobile 390: mismas 6 capturas
- 3 idiomas × 1 captura cada uno (es/ca/en) del hero para verificar i18n visual

### 4.4 Pendiente F7 (no Sprint 08)

- Generar PNGs de favicon desde SVG (16×16, 32×32, 180×180 Apple touch)
- OG image PNG final con fotos reales del cliente (reemplaza SVG placeholder)
- Deploy a hosting (Netlify / Vercel)
- Configurar dominio real + SSL
- Analytics (GA4 / Plausible)
- Cookie banner

---

## 5. Verificación de no-regresión

| Sprint anterior | Funcionalidad | Estado |
|----------------|---------------|--------|
| Sprint 01 | Estructura base + tokens | ✅ Intacto |
| Sprint 02 | Header sticky + drawer + i18n selector | ✅ Funcional |
| Sprint 03 | 5 secciones de contenido | ✅ Renderizan |
| Sprint 04 | FAQ + Form validación | ✅ Funcional |
| Sprint 05 | Footer + WhatsApp + Back-to-top | ✅ Funcional |
| Sprint 06 | SEO + Schema + OG image | ✅ Funcional |
| Sprint i18n | Multiidioma es/ca/en | ✅ Funcional |

---

## 6. Aprobación

| Rol | Nombre | Fecha | Firma |
|-----|--------|-------|-------|
| Autor | IA | 2026-07-05 | ✅ |
| Revisor | PENDIENTE | — | Manuel revisa CHECKPOINT_REPORT y aprueba fixes Sprint 08 |

---

## 7. Próximo paso

**Sprint 08 — Revisión final + Fixes**

Tareas:
- 8.1 Fix BUG-07-01 + BUG-07-02 (CSS: ocultar CTA en <1024px)
- 8.2 Lighthouse Performance/A11y/Best Practices/SEO ≥90
- 8.3 axe DevTools 0 issues serious/critical
- 8.4 Screenshots finales 3 breakpoints × 6 secciones + 3 idiomas
- 8.5 Verificación final grep anti-hex + prefers-reduced-motion + ARIA

---

*CHECKPOINT-F5-SPRINT-07 v1.0 — 2026-07-05*