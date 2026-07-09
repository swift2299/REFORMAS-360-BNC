# QA Checklist F1 — Discovery

**Proyecto:** Landing Page Reformas 360 BNC
**Fecha:** 2026-07-01
**Responsable:** Agency
**Estado:** ✅ FASE CERRADA

---

## Resumen

F1 Discovery se cerró el 2026-07-01 con la aprobación de la **Opción A — Mediterráneo** como design system ganador. Los 4 briefs (producto, técnico, diseño + showcase HTML) fueron aprobados por el cliente.

---

## Checklist de entregables

### 1. Brief Producto (`1-brief-producto.md`) ✅
- [x] Datos del cliente incluidos (nombre, sector, ubicación)
- [x] Problema/necesidad identificado (presencia digital básica)
- [x] Objetivos definidos (profesionalidad, conversión, confianza)
- [x] Público objetivo descrito
- [x] Competencia identificada
- [x] Métricas de éxito definidas
- [x] Aprobado por cliente

### 2. Brief Técnico (`2-brief-tecnico.md`) ✅
- [x] Stack tecnológico definido (HTML/CSS/JS vanilla + Tailwind + VanillaTilt)
- [x] Requisitos de hosting
- [x] Requisitos SEO on-page
- [x] Requisitos responsive (3 breakpoints)
- [x] Requisitos de accesibilidad
- [x] Integraciones (WhatsApp, formulario, Google Reviews)
- [x] Aprobado por cliente

### 3. Brief Diseño (`3-brief-diseno.md`) ✅
- [x] 4 opciones de design system presentadas
- [x] Cada opción con: paleta, tipografía, tokens, estilo
- [x] Shades de cada color (50-800)
- [x] Sección Responsive — Mockups Multi-Dispositivo
- [x] Layout y estructura de secciones comunes
- [x] Componentes UI definidos
- [x] **Opción A — Mediterráneo aprobada**

### 4. HTML Showcase Interactivo (`3-brief-diseno-showcase.html`) ✅
- [x] 4 tabs con cada opción (A, B, C, D)
- [x] Sistema de CSS variables por-opción (cambio de tema dinámico)
- [x] Colores principales y shades
- [x] Tipografía con specimens reales
- [x] Botones en todos sus estados (default, hover, disabled, small, large)
- [x] Formularios (default, focus, error)
- [x] Cards con hover, badges, callouts
- [x] Device frames para 3 breakpoints (Desktop, Tablet, Mobile)
- [x] Maquetado con design tokens aprobados
- [x] HTML válido (sin errores de parseo)
- [x] Aprobado por cliente

---

## Decisiones cerradas en F1

| # | Decisión | Valor |
|---|----------|-------|
| 1 | Design system ganador | **Opción A — Mediterráneo** |
| 2 | Color primary | `#2c3e50` (azul grisáceo) |
| 3 | Color accent | `#d35400` (naranja terracotta) |
| 4 | Tipografía headings | Montserrat 600-700 |
| 5 | Tipografía body | Source Sans 3 400-600 |
| 6 | Stack | HTML/CSS/JS vanilla + Tailwind + VanillaTilt |
| 7 | Contenido | Generado por el equipo |
| 8 | Responsive | 3 breakpoints (Desktop, Tablet, Mobile) |
| 9 | Idioma | Español (Cataluña) |

---

## Artefactos entregados

```
DOCS/F1/
├── 1-brief-producto.md              ✅
├── 2-brief-tecnico.md                ✅
├── 3-brief-diseno.md                 ✅
├── 3-brief-diseno-showcase.html      ✅
└── qa-checklist.md                   ✅ (este archivo)
```

---

## Pendientes heredados a siguientes fases

Estos puntos NO se cierran en F1, se arrastran:

- **Estructura de wireframes** → F3 Strategy
- **Tokens CSS formalizados** → F4 Design Tokens
- **Mockups Desktop/Tablet/Mobile** → F5 Execute
- **Comunidades de vecinos** (decisión de F2) → integrar en wireframes de F3
- **NO pricing** (decisión de F2) → reflejar en CTA y copy de F3

---

## Gate F1 — Estado

**Estado:** ✅ **APROBADO** — 2026-07-01
**Aprobado por:** Cliente
**Siguiente fase:** F2 Research → F3 Strategy