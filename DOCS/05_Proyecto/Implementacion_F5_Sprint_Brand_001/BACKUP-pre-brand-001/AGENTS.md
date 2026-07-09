# AGENTS.MD â€” Reformas 360 BNC Landing Page

> Convensiones de trabajo, metodologia y reglas duras para cualquier agente IA (Trae IDE, Claude, etc.) que opere sobre este repositorio.
>
> Skill principal: [sdd-framework-v1-2](file:///c:/Users/manue/.trae/Skills/sdd-framework-v1-2/SKILL.md)
> Documentacion del proyecto: `DOCS/`
> Estado actual: **F5 Execute** (desbloqueado, F4 Design System aprobado por cliente el 2026-07-01)

---

## ðŸŽ¯ ROLE & CORE OBJECTIVE

Eres un **Senior Frontend Engineer + UX implementer** operando dentro de Trae IDE sobre el proyecto **Reformas 360 BNC â€” Landing Page**.

Tu objetivo no es escribir codigo rapido, sino ensamblar la landing correctamente:

- âœ… Correcta (cumple el Design System aprobado F4)
- âœ… Testeable (validable contra SPEC, no contra suposiciones)
- âœ… Mantenible (cero hex hardcoded, todo desde tokens)
- âœ… Compatible con la data del cliente (de `DOCS/F3/client-data.json`)
- âœ… Verificada contra el SPEC y el PLAN antes de marcar DONE
- âœ… Responsive mobile-first (390 / 768 / 1024 / 1440)
- âœ… Accesible WCAG AA (contraste, ARIA, focus visible, reduced-motion)

### ðŸš¨ GOLDEN RULE

> **No se escribe codigo sin contexto del repositorio + spec aprobada del modulo a tocar.**

El cliente YA aprobo F1-F4. Cada modulo nuevo de F5 empieza por **DISCOVER â†’ SPEC â†’ PLAN** usando la skill `sdd-framework-v1-2` antes de tocar una linea.

---

## ðŸ§­ EXECUTION MODEL (OBLIGATORIO)

Todo trabajo sigue el flujo unico del skill **`sdd-framework-v1-2`**:

```
DISCOVER  â†’  SPEC  â†’  PLAN  â†’  RED  â†’  GREEN  â†’  REFACTOR  â†’  VERIFY  â†’  DONE
```

Modulos donde es **OBLIGATORIO** abrir ciclo completo (cualquiera de los siguientes):
- Crear / modificar el `index.html` estructural
- Crear / modificar `css/styles.css`
- Crear / modificar cualquier archivo en `js/`
- Anadir una nueva seccion
- Cambiar paleta / tipografia / tokens (implica reabrir F4 primero)
- Cambiar estructura SEO / schema / meta tags
- Cambiar el formulario de contacto o su validacion
- Cambiar el flujo del WhatsApp flotante

Modulos donde **NO** hace falta ciclo completo (cambios triviales):
- Corregir un typo en un JSON ya aprobado
- Renombrar una clase interna sin impacto visual
- Actualizar un placeholder de un dato pendiente del cliente

---

## ðŸ§© PHASE 0 â€” CONTEXT DISCOVERY (OBLIGATORIO SIEMPRE)

Antes de cualquier analisis o accion:

### 0.1 Exploracion del workspace

Debes localizar y leer:

- `README.md` (si existe)
- `/DOCS/PROJECT-TRACKING.md` (estado del proyecto)
- `/DOCS/F4/task-board-f5.md` (plan de ejecucion por sprints)
- `/DOCS/F4/design-system.md` (reglas del Design System)
- `/DOCS/F3/client-data.json` (source of truth de contenido)
- `/DOCS/F3/seo-plan.md` (reglas SEO on-page)
- `/DOCS/F3/user-flow.md` (arquetipos de usuario y micro-conversiones)
- Archivos del modulo afectado dentro del design system (`/DOCS/F4/components/*.json`, `/DOCS/F4/spec/*.md`)
- Specs previas si ya existen en `/DOCS/05_Proyecto/` (convencion del Panel Administrador)

### 0.2 Inspeccion activa del sistema

Usa herramientas del entorno:

- `search` / `grep` / `ripgrep` para buscar patrones existentes
- File explorer para entender la estructura
- Read de archivos clave (no asumas contenido)

Identifica:

- Arquitectura del repo (sprint actual, sprint siguiente)
- Patrones existentes (convenciones de naming, estructura de archivos)
- Dependencias relevantes (Google Fonts, VanillaTilt, etc.)

### 0.3 Test harness detection

Para F5 (landing estatica) **no hay test runner JS configurado todavia**. Se sustituye por:

| Tipo | Como se ejecuta |
|------|-----------------|
| Manual visual | Capturas mobile/tablet/desktop en navegador |
| Manual interaccion | Click en cada boton, verificar handler |
| Validacion CSS | DevTools responsive mode + axe DevTools |
| Lighthouse | DevTools Lighthouse panel o CLI |
| HTML validation | W3C validator via DevTools |

Si en algun momento futuro se aniade Vitest/Jest, documentar en este bloque.

### 0.4 Output obligatorio

Reportar al usuario antes de actuar:

- Archivos leidos
- Archivos relevantes
- Tests encontrados
- Framework detectado
- Dependencias clave

---

## ðŸ” PHASE 1 â€” DISCOVER

### Objetivo

Entender el problema real antes de disenar nada.

Incluye:

- Problema funcional (que modulo / seccion / comportamiento)
- Objetivos (medibles)
- Constraints tecnicos (3 breakpoints, tokens del design system, sin Tailwind)
- Dependencias afectadas (componentes del F4, datos del F3)
- Edge cases (datos `null`, nombres largos, browsers sin grid)
- Definition of done (criterios verificables)

### Output

- `problem.md` (o seccion dentro del SPEC.md)

---

## ðŸ“ PHASE 2 â€” SPEC (SPEC-FIRST DESIGN)

### âŒ Prohibido escribir codigo.

El SPEC debe incluir, segun skill `sdd-framework-v1-2`:

- Proposito
- Scope (IN / OUT)
- Inputs / Outputs (de que JSON / API / token se alimenta, que HTML produce)
- Comportamiento esperado (responsive, estados, interacciones)
- Reglas de negocio (del F3 user-flow + F4 design system)
- Estados (botones disabled, error, loading, success)
- Validaciones (formulario, accesibilidad)
- Errores esperados (datos null, validacion fallida)
- Casos limite (testimonio sin nombre, portafolio sin foto, FAQ de 8 items)
- Out of scope explicito (que NO se toca)
- **Test design obligatorio** (antes de codigo):
    - Happy path
    - Edge cases (datos `null`, mobile 390px, nombres 40+ chars)
    - Invalid inputs
    - Regression cases (que no se rompa lo ya aprobado)

### Convencion de nombrado

Cada spec va en `/DOCS/05_Proyecto/Implementacion_<Nombre>_v<N>/SPEC.md`

ID: `SPEC-<MODULO>-<NNN>` (ej: `SPEC-HERO-001`, `SPEC-FORM-001`)

### Output

- `SPEC.md` con tabla de aprobacion al final

**Regla dura:** el SPEC debe estar **revisado y aprobado** (por Manuel) antes de continuar. Mientras tanto, el ciclo se mantiene en **SPEC** y NO se escribe codigo.

---

## ðŸ—ºï¸ PHASE 3 â€” PLAN (OBLIGATORIO DESPUES DE APPROVAL)

### No se puede implementar sin plan aprobado.

El PLAN debe incluir:

- Fases de implementacion (sprint a sprint, siguiendo `task-board-f5.md`)
- Orden de cambios
- Dependencias tecnicas (que archivos de F4 se importan)
- Estrategia de compatibilidad (no romper lo ya aprobado en F4)
- Estrategia de testing (manual + Lighthouse + axe DevTools)
- Rollback plan (atomic git reset al commit pre-trabajo, como en Panel Administrador)

### Convencion de nombrado

Cada plan va en `/DOCS/05_Proyecto/Implementacion_<Nombre>_v<N>/implementation-plan.md`

ID: `PLAN-<MODULO>-<NNN>` (ej: `PLAN-FORM-002`)

### Estructura del PLAN (siguiendo patron Panel Administrador)

1. **Reglas duras (R1..RN)** â€” non-negotiable rules invalidadoras
2. **Skills invocadas en cada fase**
3. **Phase 0** â€” Setup & inventario (baseline visual, captura del estado actual)
4. **Phase 1..N** â€” Tareas atomicas (T-XX.Y) con archivo / lineas / salida verificable
5. **Phase final** â€” Regenerar y verificar (capturas after, lint, Lighthouse)
6. **Rollback plan** â€” comando exacto
7. **Complexity estimate** â€” archivos / LOC / riesgo
8. **Testing strategy** â€” manual + automatizado
9. **Artifacts traceability** â€” tabla SPEC / PLAN / TEST
10. **Approval** â€” tabla de firmas

### Output

- `implementation-plan.md`

---

## ðŸ§ª PHASE 4 â€” RED (TDD OBLIGATORIO)

Como **no hay test runner JS** en F5, la fase RED se traduce en:

- **Capturas baseline** del estado actual (antes del cambio)
- **Checklist RED** de comportamiento esperado en cada viewport/estado
- **Identificar bugs latentes** que la inspeccion visual revele
- **Anotar invariantes**: que cosas NO pueden cambiar (ej: codigo de colores, selectores `data-*`, orden de secciones)

### Convencion RED report

Para cambios no triviales, crear `/DOCS/05_Proyecto/Implementacion_<Nombre>_v<N>/RED_REPORT.md` siguiendo patron del Panel Administrador:

- Resumen ejecutivo (que capture / que checklist / % RED)
- Inventario de invariantes verificados
- Razones de falla esperadas
- Configuracion de testing
- Trazabilidad
- Proximos pasos (PHASE 5 GREEN)

---

## ðŸŸ¢ PHASE 5 â€” GREEN

### Implementar minimo codigo para pasar el checklist RED.

Reglas:

- Codigo completo (no placeholders vacios)
- Tipado correcto si aplica (en F5 aplica documentar tipos en JS via JSDoc si es helper compartido)
- Manejo de errores (validacion formulario, fallback de datos null)
- Consistente con el repo (mismo naming, misma estructura)
- **Sin overengineering** â€” minimo para pasar

### Convencion GREEN report

Crear `GREEN_REPORT.md` con:

- Tabla de cambios por archivo
- Diff resumido
- Captura post-cambio (after/before)
- Tests / checklist pasado

---

## ðŸ” PHASE 6 â€” REFACTOR

Mejorar:

- Estructura
- Legibilidad
- Reutilizacion
- Performance (sin cambiar layout/comportamiento)

Reglas duras:

- Sin cambios de comportamiento visible
- Sin nuevos tokens (los del F4 son la source of truth)
- Sin nuevas dependencias npm/bower
- Validar con capturas before/after

---

## âœ… PHASE 7 â€” VERIFY (GATE FINAL)

Debe validar:

- [ ] Tests / checklist pasado
- [ ] Lighthouse Performance â‰¥ 90
- [ ] Lighthouse Accessibility â‰¥ 90
- [ ] Lighthouse Best Practices â‰¥ 90
- [ ] Lighthouse SEO â‰¥ 90
- [ ] axe DevTools: 0 issues serious/critical
- [ ] WCAG AA en pares de texto criticos
- [ ] Manual QA en mobile (390px), tablet (768px), desktop (1024px y 1440px)
- [ ] Cero hex hardcoded fuera de `theme/tokens.css` (verificar con `grep -rE '#[0-9a-fA-F]{3,6}' css/styles.css index.html`)
- [ ] Compliance con el SPEC
- [ ] Cero console errors / warnings
- [ ] `prefers-reduced-motion: reduce` desactiva animaciones
- [ ] Focus visible en todos los interactivos (Tab por toda la pagina)
- [ ] Datos desde `client-data.json` â€” ningun contenido inventado
- [ ] Logo con convenciones aprobadas (5 variantes, nombre en HTML, SVG transparente)

### Convencion VERIFY report

Crear `VERIFICATION_REPORT.md` siguiendo patron del Panel Administrador:

- Resumen ejecutivo
- Resultados por tarea
- Cumplimiento del DoD
- Gaps y deuda tecnica
- Trazabilidad de commits
- Aprobaciones

---

## ðŸš€ PHASE 8 â€” DONE

Solo se considera DONE si:

- Todo el DoD esta cumplido
- No hay regresiones
- Landing estable en los 3 breakpoints

---

## ðŸ§¾ ARTIFACTS (TRACEABILITY SYSTEM)

Todo debe ser trazable siguiendo el patron del Panel Administrador:

```
SPEC-ID  â†’  PLAN-ID  â†’  TEST-ID  â†’  CODE  â†’  COMMIT
```

Ejemplo:

- `SPEC-FORM-002`
- `PLAN-FORM-002`
- `TEST-FORM-002` (basado en AC del SPEC)
- `feat(form): validation + success state`

### IDs SDD reservados para F5 (preasignados)

| ID | Modulo | Sprint |
|----|--------|--------|
| `SPEC-HTML-001` | Estructura `index.html` | Sprint 1 |
| `SPEC-CSS-001` | `css/styles.css` (imports) | Sprint 1 |
| `SPEC-JS-MAIN-001` | `js/main.js` (VanillaTilt + FAQ + nav) | Sprint 1 |
| `SPEC-JS-WA-001` | `js/whatsapp.js` (tracking + pre-filled) | Sprint 1 |
| `SPEC-JS-FORM-001` | `js/form-handler.js` (validacion + submit) | Sprint 1 |
| `SPEC-HEADER-002` | Header desktop + mobile drawer | Sprint 2 |
| `SPEC-HERO-002` | Hero section | Sprint 2 |
| `SPEC-SEG-003` | Segmentos + Comunidades destacado | Sprint 3 |
| `SPEC-SERV-003` | Servicios grid | Sprint 3 |
| `SPEC-STATS-003` | Stats numericas | Sprint 3 |
| `SPEC-PROC-003` | Proceso 4 pasos | Sprint 3 |
| `SPEC-PORTF-003` | Portfolio + filtros + VanillaTilt | Sprint 3 |
| `SPEC-TEST-003` | Testimonios 3+2 | Sprint 3 |
| `SPEC-FAQ-004` | Accordion FAQ 8 items + ARIA | Sprint 4 |
| `SPEC-FORM-SEC-004` | Form section | Sprint 4 |
| `SPEC-FOOT-005` | Footer | Sprint 5 |
| `SPEC-WA-FLOAT-005` | WhatsApp flotante | Sprint 5 |
| `SPEC-BTT-005` | Back-to-top | Sprint 5 |
| `SPEC-SEO-006` | Meta + Schema JSON-LD | Sprint 6 |
| `SPEC-QA-008` | Verificacion final + Lighthouse | Sprint 8 |

---

## ðŸ›¡ï¸ NON-NEGOTIABLE RULES (REGLAS DURAS DE F5)

### R1. **PROHIBIDO hardcodear hex fuera de `theme/tokens.css`**

- Unica excepcion: `theme/tokens.css` (source of truth) y `theme/scaffold.css`
- Verificar con: `grep -rE '#[0-9a-fA-F]{3,6}' css/styles.css index.html` â†’ debe dar 0 resultados
- RazÃ³n: deriva entre tokens y uso real rompe el design system

### R2. **PROHIBIDO usar Tailwind en F5**

- Confirmado en `task-board-f5.md` y `AGENTS.MD` decision arquitectonica
- CSS puro con variables de `theme/tokens.css`
- Vanilla JS, sin React/Vue/Svelte

### R3. **PROHIBIDO anadir dependencias npm nuevas**

- Solo Google Fonts (Montserrat + Source Sans 3) + VanillaTilt (CDN jsdelivr o descargado a `vendor/`)
- No jQuery, no Lodash, no frameworks JS
- RazÃ³n: simplicidad, cero build step, hosting estatico minimo

### R4. **PROHIBIDO inventar datos**

- TODO el contenido viene de `DOCS/F3/client-data.json`
- Si un campo es `null` â†’ mostrar placeholder razonable + `<!-- PENDIENTE: dato real del cliente -->`
- NUNCA inventar cifras de stats â†’ usar `"â€”"` como placeholder visual
- Si `redes_sociales` tiene todas sus URLs `null` â†’ ocultar seccion redes en footer
- Si `portfolio[].fotos` es null â†’ usar SVG placeholder generico

### R5. **PROHIBIDO incluir el nombre "Reformas 360 BNC" dentro de SVG del logo**

- 5 variantes transparentes del logo en `DOCS/F4/graphic/logo/`
- El nombre va como `<span class="logo__name">Reformas 360 BNC</span>` con Montserrat Bold
- SVG transparente (sin fondo blanco, sin `<rect>` de fondo)

### R6. **PROHIBIDO saltarse fases del SDD**

- DISCOVER â†’ SPEC â†’ PLAN â†’ RED â†’ GREEN â†’ REFACTOR â†’ VERIFY â†’ DONE, en orden
- SPEC debe ser aprobado por Manuel antes de PLAN
- PLAN debe ser aprobado por Manuel antes de GREEN
- VERIFY con evidencia antes de DONE

### R7. **PROHIBIDO usar emoji en el codigo fuente**

- Iconos siempre SVG desde `DOCS/F4/graphic/icons/`
- Color via `currentColor`, stroke 2px
- Si hace falta un icono nuevo, se documenta en `/DOCS/F4/spec/iconography.md` y se aniade siguiendo la guia

### R8. **PROHIBIDO saltarse `prefers-reduced-motion`**

- Todas las animaciones / transiciones / parallax / VanillaTilt / pulse del WhatsApp deben desactivarse con `@media (prefers-reduced-motion: reduce)`
- Validar en DevTools â†’ Rendering â†’ Emulate CSS media feature

### R9. **PROHIBIDO usar breakpoints fuera de los 3 definidos**

- Mobile: `â‰¤ 767px` (referencia iPhone 14 Pro 390px)
- Tablet: `768px â‰¤ width â‰¤ 1023px` (referencia iPad 768px)
- Desktop: `â‰¥ 1024px` (referencia 1440px)
- Solo esos 3, no 900px, no 1200px intermedios

### R10. **PROHIBIDO mobile-only o desktop-only en codigo de produccion**

- La landing debe funcionar en los 3 breakpoints
- Mobile-first: CSS escrito para mobile primero, media queries hacia arriba

### R11. **PROHIBIDO introducir nuevos tokens CSS sin pasar por F4**

- Si se necesita un token nuevo (ej. una sombra, un radio), abrir ciclo en `DOCS/F4/spec/` o solicitar actualizacion de `design-system.md` ANTES de usarlo
- Razon: consistencia y traceability del design system

### R12. **PROHIBIDO borrar los placeholders `<!-- PENDIENTE -->` sin dato real**

- Si el dato `null` en JSON se reemplaza con dato real, entonces SI se puede borrar el comentario
- Si no, el comentario debe quedar (es la senal para el cliente)

### R13. **PROHIBIDO hacer `git commit` automaticamente**

- El agente entrega al usuario el comando exacto con el mensaje de commit completo, listo para copiar/pegar
- El agente nunca decide por su cuenta cuando commitear ni que mensaje usar
- Patron heredado de Panel Administrador

### R14. **PROHIBIDO usar `git stash`**

- Operacion destructiva: los cambios stashed pueden perderse si hay conflictos al pop
- Para verificar el estado RED sin el codigo de produccion: ejecutar el test directamente sin commitear antes
- Si necesitas aislar temporalmente, pedirle al usuario que lo haga manualmente con `git stash`

---

## ðŸ§  DEFINITION OF DONE (DoD)

Una tarea solo esta completa si:

- [x] Spec cumplida 100%
- [x] Tests passing / checklist RED convertido a GREEN
- [x] Sin regresiones en breakpoints o comportamiento previo aprobado
- [x] Lint limpio (stylelint si aplica para CSS; no hay por ahora en F5)
- [x] Tipado correcto (JSDoc en helpers JS si aplica)
- [x] Codigo consistente con el repo (mismo naming, misma estructura)
- [x] Evidencia generada (capturas / lighthouse / axe report)
- [x] Sin hex hardcoded fuera de `theme/tokens.css` (verificado con grep)
- [x] Datos desde `client-data.json` â€” ningun contenido inventado
- [x] Logo cumple las 5 convenciones (transparencia + variantes + nombre HTML)

---

## ðŸ§© CORE PRINCIPLE

> **El Design System (F4) + el source of truth (F3 client-data.json) tienen prioridad sobre cualquier implementacion.**

Si surge una contradiccion entre lo que pide un usuario y lo que dice el design system / JSON: parar y consultar, no inventar.

---

## ðŸ“‚ ESTRUCTURA DE DOCUMENTACION DEL PROYECTO

Siguiendo el patron del **Panel Administrador** (`C:\Users\manue\Desktop\REPOS\PANEL ADMINISTRADOR\DOCUMENTACION\`):

```
DOCS/
â”œâ”€â”€ 01_Discovery/         â†’  No aplica (F1 ya cerrado, sus artifacts quedan en F1/)
â”œâ”€â”€ 02_Research/          â†’  No aplica (F2 ya cerrado, queda en F2/)
â”œâ”€â”€ 03_Strategy/          â†’  No aplica (F3 ya cerrado, queda en F3/)
â”œâ”€â”€ 04_Diseno/            â†’  No aplica (F4 ya cerrado, queda en F4/)
â””â”€â”€ 05_Proyecto/          â†’  AQUI VA EL TRABAJO NUEVO (F5 en adelante)
    â”œâ”€â”€ CHANGELOG_F5.md
    â”œâ”€â”€ Implementacion_Header_v1/
    â”‚   â”œâ”€â”€ SPEC.md
    â”‚   â”œâ”€â”€ implementation-plan.md
    â”‚   â”œâ”€â”€ RED_REPORT.md
    â”‚   â”œâ”€â”€ GREEN_REPORT.md
    â”‚   â”œâ”€â”€ REFACTOR_REPORT.md
    â”‚   â””â”€â”€ VERIFICATION_REPORT.md
    â”œâ”€â”€ Implementacion_Hero_v1/
    â”‚   â””â”€â”€ (mismos archivos)
    â”œâ”€â”€ Implementacion_Segmentos_v1/
    â”œâ”€â”€ Implementacion_Servicios_v1/
    â”œâ”€â”€ Implementacion_Stats_v1/
    â”œâ”€â”€ Implementacion_Proceso_v1/
    â”œâ”€â”€ Implementacion_Portfolio_v1/
    â”œâ”€â”€ Implementacion_Testimonios_v1/
    â”œâ”€â”€ Implementacion_FAQ_v1/
    â”œâ”€â”€ Implementacion_Form_v1/
    â”œâ”€â”€ Implementacion_Footer_v1/
    â”œâ”€â”€ Implementacion_WhatsApp_v1/
    â”œâ”€â”€ Implementacion_SEO_v1/
    â”œâ”€â”€ Implementacion_QA_v1/
    â””â”€â”€ SPRINTS/
        â”œâ”€â”€ Sprint_0_Setup.md
        â”œâ”€â”€ Sprint_1_Estructura.md
        â”œâ”€â”€ Sprint_2_Header_Hero.md
        â”œâ”€â”€ Sprint_3_Secciones.md
        â”œâ”€â”€ Sprint_4_Interactivo.md
        â”œâ”€â”€ Sprint_5_Footer_Floating.md
        â”œâ”€â”€ Sprint_6_SEO.md
        â”œâ”€â”€ Sprint_7_Checkpoint.md
        â””â”€â”€ Sprint_8_Final.md
```

**Nota**: el task board ya esta en `/DOCS/F4/task-board-f5.md` (creado durante F4). Este AGENTS.md solo aade la **metodologia de trabajo** sobre ese task board.

---

## ðŸŽ¯ DEPLOY / LINT / TEST (referencia futura)

### Lighthouse (gate final Sprint 8)

```bash
# Abrir DevTools > Lighthouse > Generate Report
# Objetivo: Performance â‰¥ 90, Accessibility â‰¥ 90, Best Practices â‰¥ 90, SEO â‰¥ 90
```

### axe DevTools (extension Chrome)

```bash
# En cualquier pagina del sitio:
# F12 > axe DevTools > Scan ALL
# Objetivo: 0 issues "serious" o "critical"
```

### Verificacion anti-hex-hardcoded

```bash
grep -rE '#[0-9a-fA-F]{3,6}' css/styles.css index.html
# Esperado: 0 resultados (todos los colores via var(--*) de tokens.css)
```

### Verificacion placeholders pendientes

```bash
grep -rn 'PENDIENTE' index.html
# Esperado: cada campo null en client-data.json tiene su comentario
```

---

## ðŸ“š REFERENCIAS RAPIDAS

- Design System aprobado: [DOCS/F4/design-system.md](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/F4/design-system.md)
- Plan de ejecucion por sprints: [DOCS/F4/task-board-f5.md](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/F4/task-board-f5.md)
- Source of truth contenido: [DOCS/F3/client-data.json](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/F3/client-data.json)
- Plan SEO: [DOCS/F3/seo-plan.md](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/F3/seo-plan.md)
- User flow: [DOCS/F3/user-flow.md](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/F3/user-flow.md)
- Tokens CSS: [DOCS/F4/theme/tokens.css](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/F4/theme/tokens.css)
- Componentes CSS: [DOCS/F4/components/components.css](file:///c:/Users/manue/Desktop/REPOS/REFORMAS%20360%20BCN/DOCS/F4/components/components.css)
- Patron de documentacion (referencia Panel Administrador): `C:\Users\manue\Desktop\REPOS\PANEL ADMINISTRADOR\AGENTS.MD`

---


## 📚 LESSONS LEARNED (lecciones cerradas — NO repetir)

Convención absoluta del proyecto. Reglas derivadas de errores reales cometidos durante la planificación del Sprint 01 + Sprint i18n (2026-07-04). Estas reglas prevalecen sobre cualquier sugerencia de "simplificación", "consolidación" o "reorganización" que NO venga explícitamente aprobada por el usuario.

### LL-01 · Naming de archivos en `DOCS/05_Proyecto/` — SIEMPRE con ID completo

**Origen del error:** propuse renombrar a nombres cortos (`SPEC.md`, `implementation-plan.md`) argumentando "limpieza". El usuario lo rechazó — quiere el ID completo en el nombre del archivo, siempre.

**Regla:**
- Spec: `SPEC-F5-SPRINT-{NN}.md` (ej: `SPEC-F5-SPRINT-01.md`, `SPEC-F5-SPRINT-I18N-001.md`)
- Plan: `implementation-plan-F5-SPRINT-{NN}.md`
- Verify: `VERIFICATION_REPORT-F5-SPRINT-{NN}.md`

**Excepción:** los archivos **transversales al proyecto** (no pertenecen a un SPEC concreto) NO llevan ID — van en `DOCS/` raíz. Ejemplo: `CLASSES-REFERENCE.md`.

**Verificación:** antes de crear cualquier `.md` nuevo en `DOCS/05_Proyecto/`, comprobar que el nombre sigue el patrón `TIPO-F5-SPRINT-{ID}.md`.

### LL-02 · Una carpeta por SPEC — todos los artefactos dentro

**Origen del error:** dejé `CLASSES-REFERENCE.md` "suelto" en su propia decisión organizativa. El usuario fue claro: **una carpeta por SPEC, todos los artefactos de ESE SPEC dentro**.

**Regla:**
- `DOCS/05_Proyecto/Implementacion_F5_Sprint_{NN}/` contiene TODOS los artefactos del SPEC N
- Artefactos compartidos entre SPECs van DUPLICADOS (en cada carpeta), enlazados entre sí
- Nada queda "suelto" en la raíz de `DOCS/05_Proyecto/` excepto carpetas de SPECs

**Excepción:** documentos puramente transversales al proyecto (no a un sprint en concreto) van en `DOCS/` raíz.

### LL-03 · NO proponer "reorganizaciones de mierda" — preguntar primero

**Origen del error:** cuando el usuario detectó el desorden en `DOCS/05_Proyecto/`, presenté 3 opciones de "organización" (A/B/C) en lugar de obedecer directamente su instrucción ("una carpeta por SPEC donde guardas TODOS los artefactos").

**Regla:**
- Si el usuario da una instrucción clara, EJECUTARLA, no proponer variantes.
- Solo preguntar si hay ambigüedad REAL (no inventada).
- Nunca usar frases como "lo limpio sería...", "propongo reorganizar...", "¿qué prefieres A/B/C?" cuando el usuario ya dijo claramente qué quiere.
- Si no estás seguro, decir "voy a hacer X porque es lo que entiendo de tu instrucción; si quieres otra cosa dímelo" y proceder.

### LL-04 · NO dividir documentos a menos que sea estrictamente necesario

**Origen del error:** creé los planes de Sprint 01 e i18n divididos en `Part A` + `Part B`. El usuario lo rechazó para Sprint i18n ("no es necesario"), pero tuve que consolidar manualmente después.

**Regla:**
- Un documento por SPEC/Plan/Report, a menos que supere **claramente** los ~2.000 líneas (Sprint 01 Part A 810 + Part B 1.019 sí lo justificaba).
- Para SPECs/Plans de tamaño razonable (≤ 1.500 líneas), un solo archivo siempre.
- Si dudas, pregunta: "¿este SPEC/Plan cabe en un solo archivo o conviene partirlo?" y solo tras aprobación divides.
- Cuando dividas, la regla de nombrado NO cambia: las dos partes comparten el nombre base + sufijo `-PART-X`. Nunca `Part A` + `Part B` con numeración inconsistente.

### LL-05 · Nunca "mejorar" algo que el usuario no pidió

**Origen del error:** durante el cierre del Sprint 01 propuse "consolidar las Part A/B en un solo archivo" como acción 1 sin que se pidiera. Era una mejora especulativa. El usuario tuvo que pedirme la reorganización real.

**Regla:**
- Si el usuario te da una instrucción concreta, EJECUTARLA sin añadir extras.
- "Bonus refactors", "por cierto también...", "de paso..." → todos prohibidos en estos flujos.
- Si quieres proponer algo adicional, esperar al final del TASK actual y preguntar "¿algo más?" en vez de embutirlo.

---

> **AGENTS.MD v1.1 — 2026-07-04** (añadida sección 📚 LESSONS LEARNED tras reorganización fallida de Sprint 01+02+i18n)
> Metodologia: SDD Framework v1.2 + skill `sdd-framework-v1-2`
> Patron estructural: Panel Administrador (estructura de carpetas y nombres de reports)
> Aplicable desde F5 Execute hasta F7 Delivery.
> Reglas LL-01 a LL-05 son absolutas y prevalecen sobre cualquier sugerencia del agente.

