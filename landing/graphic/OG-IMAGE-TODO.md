# OG Image — Pendiente

## Estado
🚧 **NO creado en Sprint 01** — marcado como TODO para Sprint 08 o F7 Delivery.

## Por qué
- Sprint 01 no tiene acceso a las fotos reales del cliente (se facilitan en F7 según `task-board-f5.md`)
- El `og-image.png` definitivo debe mostrar `logo-symbol--inverted.svg` sobre fondo `--bg-brand` (#2c3e50) con tagline + foto de un proyecto real
- Crear un placeholder sintético en Sprint 01 introduce deuda técnica y un binario de baja calidad que tendríamos que regenerar

## Qué hace falta para crearlo
1. Cliente facilita 1 foto real de proyecto terminado (mínimo 1200x630 px ratio)
2. Diseño con texto superpuesto:
   - Headline: "Reformas integrales en Barcelona"
   - Subheadline: "Equipo propio · Presupuesto cerrado · Garantía escrita"
   - Logo `--inverted.svg` bottom-left
3. Formato: PNG 1200x630, optimizado < 200 KB
4. Path final: `landing/graphic/og-image.png`

## Placeholder temporal actual
- En `<meta property="og:image" content="https://reformas360bcn.com/graphic/og-image.png">` se apunta a este path
- Cuando el archivo no exista, Facebook/Twitter mostrarán fallback automático (peor experiencia social pero no rompe SEO)

## Trabajo futuro
- Crear `SPEC-F5-SPRINT-08-OG-IMAGE` o incluir en Sprint 08
- O crear `SPEC-F7-OG-IMAGE` si se decide esperar a las fotos reales del cliente
- Decisión: depende de cuándo se reciban las fotos (¿F7 = junto con deploy?, ¿Sprint 08 = antes del QA?)

---
*Creado en Sprint 01 siguiendo decisión de NO crear contenido sin assets del cliente.*
