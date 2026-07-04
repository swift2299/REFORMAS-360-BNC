# Brief Diseño

**Proyecto:** Landing Page Reformas 360 BNC
**Cliente:** Reformas 360 BNC
**Fecha:** 2026-07-01
**Servicio:** Landing Page (`landing`)
**Versión:** 1.2 — **GANADORA: Opción A — Mediterráneo**
**Aprobado:** 2026-07-01

---

## 1. Resumen

Landing page de presencia digital para empresa de reformas y remodelaciones en Barcelona. El diseño debe transmitir profesionalidad, seriedad y confianza. Tono clásico y corporativo, no startup ni creativo. Limpio, accesible y orientado a conversión (contacto/presupuesto).

---

## 2. Dirección Creativa

**Referencias visuales:**
- Empresas de reformas consolidadas (no freelances, no tiendas online)
- Construcción / arquitectura / servicios profesionales
- Confianza y solidez

**Mood palabras clave:**
- Profesional, serio, confiable, establecido
- Limpio, ordenado, estructurado
- Humano, cercano (sector servicios, no tech frío)

**Lo que NO hacer:**
- No colores neón ni vibrantes
- No tipografía creativa/extravagante
- No animaciones elaboradas ni efectos llamativos
- No estética startup ni fintech

---

## 3. Opciones de Design System

Se proponen 3 direcciones visuales distintas para que el cliente escolha.

---

### OPCIÓN A — Mediterráneo / Corporativo

**Personalidad:** Confiable, mediterráneo, profesional pero cálido. Transmite solidez de empresa establecida con cercanía humana.

**Paleta:**

| Rol | Color | Hex |
|-----|-------|-----|
| Primary | Azul grisáceo | `#2c3e50` |
| Secondary | Gris medio | `#7f8c8d` |
| Accent / CTA | Naranja terracotta | `#d35400` |
| Background | Blanco cálido | `#fafafa` |
| Background alt | Gris muy claro | `#ecf0f1` |
| Text primary | Casi negro | `#2c2c2c` |
| Text secondary | Gris oscuro | `#6c757d` |
| Success | Verde | `#27ae60` |
| Error | Rojo | `#c0392b` |
| Border | Gris claro | `#bdc3c7` |

**Tipografía:**

| Uso | Fuente | Peso |
|-----|--------|------|
| Títulos | Montserrat | 600-700 |
| Cuerpo | Source Sans 3 | 400-600 |
| CTAs | Montserrat | 600 |

**Estilo:** Bordes sutiles, sombras suaves, cards con borde-left accent, secciones con fondo alternado.

---

### OPCIÓN B — Industrial / Construccion

**Personalidad:** Técnico, robusto, de confianza. Inspirado en industriales y empresas de construcción. Más masculinity, menos corporate blazer.

**Paleta:**

| Rol | Color | Hex |
|-----|-------|-----|
| Primary | Gris grafito | `#34495e` |
| Secondary | Gris acero | `#95a5a6` |
| Accent / CTA | Naranja Señalización | `#e67e22` |
| Background | Blanco hueso | `#f5f5f0` |
| Background alt | Gris cemento | `#e8e8e3` |
| Text primary | Negro carbón | `#1a1a1a` |
| Text secondary | Gris medio | `#7f8c8d` |
| Success | Verde construcción | `#2ecc71` |
| Error | Rojo alerta | `#e74c3c` |
| Border | Gris estructura | `#d0d0cc` |

**Tipografía:**

| Uso | Fuente | Peso |
|-----|--------|------|
| Títulos | Oswald | 500-700 |
| Cuerpo | Inter | 400-500 |
| CTAs | Oswald | 600 |

**Estilo:** Tipografía bold condensada para títulos (Oswald), bordes rectos sin redondear, sombras con ángulo (como luz industrial), cards sin borde-left sino top-border accent.

---

### OPCIÓN C — Elegante / Premium

**Personalidad:** Sofisticado, premium dentro del sector reformas. Se diferencia de la competencia mostrando calidad y atención al detalle. Para clientes que buscan reforma de calidad, no el precio más bajo.

**Paleta:**

| Rol | Color | Hex |
|-----|-------|-----|
| Primary | Negro profundo | `#1a1a2e` |
| Secondary | Gris topo | `#6b6b6b` |
| Accent / CTA | Dorado cobre | `#b8860b` |
| Background | Blanco puro | `#ffffff` |
| Background alt | Crema | `#f8f6f3` |
| Text primary | Negro | `#1a1a1a` |
| Text secondary | Gris medio | `#888888` |
| Success | Verde esmeralda | `#2d6a4f` |
| Error | Rojo vino | `#9b2226` |
| Border | Gris claro | `#e0e0e0` |

**Tipografía:**

| Uso | Fuente | Peso |
|-----|--------|------|
| Títulos | Playfair Display | 600-700 |
| Cuerpo | DM Sans | 400-500 |
| CTAs | DM Sans | 500 |

**Estilo:** Serif para títulos (Playfair Display da elegancia), mucho white space, bordes redondeados suaves (8px), sombras sutiles en cards, el dorado accent en elementos premium.

---

## 4. Tokens de Diseño (para la opción elegida — se formalizarán en F4)

### Opción A — Mediterráneo

```
--color-primary: #2c3e50
--color-secondary: #7f8c8d
--color-accent: #d35400
--color-bg: #fafafa
--color-bg-alt: #ecf0f1
--color-text: #2c2c2c
--color-text-muted: #6c757d
--font-heading: 'Montserrat', system-ui, sans-serif
--font-body: 'Source Sans 3', system-ui, sans-serif
--space-unit: 8px
--radius: 4px
--shadow-card: 0 2px 8px rgba(0,0,0,0.08)
--shadow-hover: 0 4px 16px rgba(0,0,0,0.12)
--border-card: 1px solid #bdc3c7
```

### Opción B — Industrial

```
--color-primary: #34495e
--color-secondary: #95a5a6
--color-accent: #e67e22
--color-bg: #f5f5f0
--color-bg-alt: #e8e8e3
--color-text: #1a1a1a
--color-text-muted: #7f8c8d
--font-heading: 'Oswald', system-ui, sans-serif
--font-body: 'Inter', system-ui, sans-serif
--space-unit: 8px
--radius: 0px
--shadow-card: 4px 4px 0px rgba(0,0,0,0.1)
--shadow-hover: 6px 6px 0px rgba(0,0,0,0.15)
--border-card: 2px solid #d0d0cc
```

### Opción C — Elegante

```
--color-primary: #1a1a2e
--color-secondary: #6b6b6b
--color-accent: #b8860b
--color-bg: #ffffff
--color-bg-alt: #f8f6f3
--color-text: #1a1a1a
--color-text-muted: #888888
--font-heading: 'Playfair Display', Georgia, serif
--font-body: 'DM Sans', system-ui, sans-serif
--space-unit: 8px
--radius: 8px
--shadow-card: 0 1px 3px rgba(0,0,0,0.06)
--shadow-hover: 0 8px 24px rgba(0,0,0,0.1)
--border-card: 1px solid #e0e0e0
```

---

## 5. Layout y Estructura (común a todas las opciones)

**Ancho máximo contenido:** 1200px centrado
**Espaciado base:** 8px grid system
**Padding secciones:** 80px top/bottom desktop, 48px mobile

**Estructura de secciones (top → bottom):**
```
Header (nav fija)
  └── Hero (100vh o 70vh)
  └── Servicios (grid 3 columnas desktop, 1 mobile)
  └── Portfolio (galería grid)
  └── Testimonios (cards en fila horizontal, carousel en mobile)
  └── Contacto (form + datos contacto lado a lado)
Footer (datos legales, copyright)
```

---

## 6. Componentes UI (común a todas las opciones)

| Componente | Estados |
|------------|---------|
| Navbar | normal / scrolled / mobile |
| CTA Button | default / hover / active / disabled |
| Card Servicio | default / hover |
| Card Portfolio | default / hover |
| Card Testimonio | default |
| Form Input | default / focus / error / disabled |
| Testimonio carousel | dots / swipe |

---

## 7. Responsive — Mockups Multi-Dispositivo

Se entregarán **mockups para cada breakpoint**, no solo desktop. El cliente podrá visualizar cómo se comporta el diseño en móvil y tablet antes de desarrollar.

| Breakpoint | Ancho | Dispositivo de referencia | Entregable |
|------------|-------|---------------------------|------------|
| Desktop | > 1024px | Laptop 15" (1440px) | Mockup completo |
| Tablet | 768px - 1024px | iPad landscape | Mockup con layouts 2 columnas |
| Mobile | < 768px | iPhone 14 Pro (390px) | Mockup 1 columna + nav hamburger |

**Comportamiento responsive por sección:**

| Sección | Desktop | Tablet | Mobile |
|---------|---------|--------|--------|
| Header/Nav | Logo + links horizontal | Logo + hamburger | Hamburger + drawer |
| Hero | Layout 2 columnas (texto + imagen) | 2 columnas compactas | Stack vertical (texto → imagen) |
| Servicios | Grid 3 columnas | Grid 2 columnas | Carrusel horizontal |
| Portfolio | Grid 3-4 columnas | Grid 2 columnas | Grid 1 columna (swipe) |
| Testimonios | Cards en fila | Cards en fila (2 visibles) | Carrusel swipe |
| Contacto | 2 columnas (form + info) | 2 columnas compactas | Stack vertical |
| Footer | 3-4 columnas info | 2 columnas | 1 columna stack |

**Ver mockups interactivos:** `DOCS/F1/X-brief-diseno-showcase.html` — sección "Responsive" con tabs Desktop / Tablet / Mobile

---

## 8. Asset de Referencia

Ver: `DOCS/F1/3-brief-diseno-showcase.html`
HTML interactivo con las 3 opciones de design system para que el cliente pueda visualizar y escolher.

---

## 9. Próximo Paso

Cliente deve escolher uma das 3 opciones antes de avanzar ao wireframing.

---

## OPCIÓN D — Profesional / Azul Naranja

**Personalidad:** Corporativo moderno con carácter. El azul transmite confianza/profesionalidad, el naranja energía/acción. Equilibrio entre seriedad y cercanía. Ideal para empresa de reformas que quiere parecer moderna pero no Startup.

**Paleta:**

| Rol | Color | Hex |
|-----|-------|-----|
| Primary | Azul corporativo | `#11224e` |
| Secondary | Azul grisáceo | `#6b7b8a` |
| Accent / CTA | Naranja energético | `#f87b1b` |
| Background | Blanco puro | `#ffffff` |
| Background alt | Gris azulado claro | `#f0f2f5` |
| Text primary | Negro suave | `#1a1a2e` |
| Text secondary | Gris medio | `#6b7b8a` |
| Success | Verde confirmación | `#10b981` |
| Error | Rojo | `#ef4444` |
| Border | Gris claro | `#d1d5db` |

**Tipografía:**

| Uso | Fuente | Peso |
|-----|--------|------|
| Títulos | Poppins | 600-700 |
| Cuerpo | Inter | 400-500 |
| CTAs | Poppins | 600 |

**Estilo:** Todo redondeado (8-12px), sombras suaves y diffused, cards con hover elevado, mucho white space, el naranja accent en CTAs y elementos de acción. Poppins le da un aire moderno pero accesible.

**Tokens Opción D:**

```
--color-primary: #11224e
--color-secondary: #6b7b8a
--color-accent: #f87b1b
--color-bg: #ffffff
--color-bg-alt: #f0f2f5
--color-text: #1a1a2e
--color-text-muted: #6b7b8a
--font-heading: 'Poppins', system-ui, sans-serif
--font-body: 'Inter', system-ui, sans-serif
--space-unit: 8px
--radius: 8px
--shadow-card: 0 2px 8px rgba(17,34,78,0.08)
--shadow-hover: 0 8px 24px rgba(17,34,78,0.14)
--border-card: 1px solid #d1d5db
```
