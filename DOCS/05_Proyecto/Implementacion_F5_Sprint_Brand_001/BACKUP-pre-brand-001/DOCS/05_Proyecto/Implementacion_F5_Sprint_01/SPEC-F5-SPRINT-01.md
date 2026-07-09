# SPEC Â· F5 SPRINT 01 â€” Estructura base HTML + CSS + JS

> **Skeleton navegable de la landing Reformas 360 BNC: carpetas, assets, HTML semÃ¡ntico, imports de tokens, JS core, SEO meta + schema.**
>
> Estado: **DRAFT v1** Â· Pendiente de aprobaciÃ³n Â· Antes de pasar a PLAN.

| Campo | Valor |
|---|---|
| **SPEC-ID** | SPEC-F5-SPRINT-01 |
| **VersiÃ³n** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-04 |
| **Autor** | IA Â· generado en sesiÃ³n de brainstorming |
| **Framework** | SDD v1.2 ([sdd-framework-v1-2](file:///c:/Users/manue/.trae/Skills/sdd-framework-v1-2/SKILL.md)) |
| **Skill stack** | `sdd-framework-v1-2` + `brainstorming` + `systematic-debugging` |
| **Sprint previo** | F4 Design System âœ… APROBADO por cliente el 2026-07-01 |
| **Sprint siguiente** | Sprint 02 â€” Header + Hero |
| **AprobaciÃ³n previa** | AGENTS.md v1.0 creado el 2026-07-04 |
| **Decisiones de brainstorming** | SPEC por sprint desde inicio Â· Solo SPEC + PLAN + VERIFY Â· Detallado estilo Panel Admin Â· Mocks redactados por nosotros Â· VanillaTilt via CDN |

---

## 1. DISCOVER

### 1.1 Problem statement

El proyecto **Reformas 360 BNC** tiene toda la fase de discovery, research, strategy y design system cerrada (F1â€“F4 âœ…). Falta ejecutar **F5 Execute**: ensamblar la landing Reformas 360 BNC en `/landing/` a partir del design system aprobado, con contenido procedente de `DOCS/F3/client-data.json`, publicado como sitio estÃ¡tico sin build step.

El sprint actual (Sprint 0 + Sprint 1 del `task-board-f5.md`) es la **base sobre la que se construye todo lo demÃ¡s**: sin estructura de carpetas + assets copiados + esqueleto HTML + imports de tokens + JS core + SEO meta, ningÃºn otro sprint puede avanzar. Si esta base estÃ¡ mal hecha (hex hardcoded, schema invÃ¡lido, drawer sin focus trap), los 7 sprints siguientes heredan el problema.

Actualmente existen dos riesgos concretos que este spec previene:

- **Sprint 0 nunca se ejecutÃ³** â†’ `client-data.json` tiene todos los campos sensibles en `null` (telÃ©fono, direcciÃ³n, stats, testimonios.nombre, portfolio.fotos, redes sociales). Sin enriquecimiento de mocks coherentes, las secciones de Sprints 2-5 renderizarÃ­an tarjetas vacÃ­as o `"undefined"` literal.
- **No existe `landing/`** todavÃ­a â†’ no hay carpeta de proyecto deployable. Cualquier cosa que produzcan Sprints 2-8 tendrÃ­a que moverse/copiarse al final, lo que introduce drift entre lo que se prueba y lo que se publica.

### 1.2 Goals (objetivos medibles)

| # | Goal | MÃ©trica de Ã©xito |
|---|---|---|
| G1 | Crear la estructura de carpetas `/landing/` siguiendo exactamente el Ã¡rbol definido en `DOCS/F4/task-board-f5.md` Â§"Estructura de carpetas del proyecto final" | Las 11 carpetas/archivos del Ã¡rbol existen y estÃ¡n vacÃ­os o poblados |
| G2 | Enriquecer `DOCS/F3/client-data.json` con mocks redactados por nosotros (stats, testimonios, portfolio, redes) coherentes con el tono aprobado en F1 | El JSON pasa un `jq` parse sin errores; campos `null` â‰¤ 5 (solo los realmente imposibles de inventar como telÃ©fono fiscal) |
| G3 | Crear `index.html` semÃ¡ntico con 11 secciones vacÃ­as y landmarks ARIA | View-source muestra los 11 `<section id="...">`; axe DevTools: 0 serious/critical |
| G4 | `css/styles.css` importa los 3 CSS de F4 en el orden correcto + override de section-level | `styles.css` tiene 4 `@import` en el orden exacto; grep anti-hex: 0 matches en `styles.css` y `index.html` |
| G5 | 3 archivos JS (`main.js`, `whatsapp.js`, `form-handler.js`) funcionan con consola vacÃ­a | DevTools Console: 0 errors / 0 warnings; drawer abre/cierra; form valida y simula submit |
| G6 | SEO tÃ©cnico completo: meta, OG, Twitter, canonical, schema JSON-LD (LocalBusiness + FAQPage + Organization) | View-source muestra los 3 bloques `<script type="application/ld+json">`; schema.org validator pasa sin errores |
| G7 | Drawer mobile con focus trap + ESC close + accesibilidad AA | Manual QA en viewport 390px; axe DevTools: 0 issues ARIA |
| G8 | `prefers-reduced-motion: reduce` desactiva smooth scroll + drawer slide + WhatsApp pulse | DevTools â†’ Rendering â†’ emulate reduce; inspecciÃ³n visual |

### 1.3 Constraints (limitaciones duras)

| # | Constraint | Origen |
|---|---|---|
| C1 | **No romper el Design System aprobado en F4** â€” solo consumir tokens, nunca redefinirlos | F4 design-system.md Â§"Regla" |
| C2 | **CSS puro con variables** (NO Tailwind en F5) â€” sin build step, sin npm, sin PostCSS | F4 task-board-f5.md Â§"Decisiones arquitectÃ³nicas cerradas" |
| C3 | **Logo: 5 variantes transparentes** en `DOCS/F4/graphic/logo/`, nombre "Reformas 360 BNC" en `<span class="logo__name">` (NUNCA dentro del SVG) | F4 task-board-f5.md Â§"Convenciones del logo" |
| C4 | **Cero hex hardcoded** fuera de `DOCS/F4/theme/tokens.css` y `DOCS/F4/theme/scaffold.css` â€” verificable con `grep -rE '#[0-9a-fA-F]{3,6}'` | F4 design-system.md Â§"Lo que NO se inventÃ³" + AGENTS.md R1 |
| C5 | **Sin emoji en el cÃ³digo fuente** â€” iconos siempre SVG desde `DOCS/F4/graphic/icons/` con `currentColor` | F4 design-system.md + AGENTS.md R7 |
| C6 | **Mobile-first CSS** â€” escrito para mobile primero, media queries hacia arriba; 3 breakpoints exactos: mobile < 768px, tablet 768-1023px, desktop â‰¥ 1024px | F4 spec/breakpoints.md + AGENTS.md R9+R10 |
| C7 | **`prefers-reduced-motion: reduce` obligatorio** en todas las animaciones | F4 spec/motion.md + AGENTS.md R8 |
| C8 | **Datos mock redactados por nosotros** â€” los datos reales del cliente se facilitarÃ¡n mÃ¡s adelante durante F7 Delivery | DecisiÃ³n de brainstorming 2026-07-04 |
| C9 | **VanillaTilt via CDN jsdelivr** (no descargado a `vendor/`) â€” carga condicional desktop â‰¥ 1024px, desactivado si `prefers-reduced-motion: reduce` | DecisiÃ³n de brainstorming 2026-07-04 |
| C10 | **Sin frameworks JS** (sin jQuery, sin React, sin Vue) â€” vanilla JS en 3 archivos con `defer` y `DOMContentLoaded` | F4 task-board-f5.md Â§"Dependencias externas" |
| C11 | **Sin `git stash`** ni **`git commit` automÃ¡tico** â€” el agente entrega al usuario los comandos exactos | AGENTS.md non-negotiable rules |
| C12 | **Git working tree debe estar limpio** al empezar Sprint 1 (commit o stash manual del usuario si hay cambios pendientes) | ConvenciÃ³n heredada de Panel Administrador Â§"Rollback plan" |

### 1.4 Dependencies (dependencias tÃ©cnicas y de contenido)

| # | Dependencia | Estado actual | Notas |
|---|---|---|---|
| D1 | `DOCS/F4/theme/tokens.css` (310 lÃ­neas, todos los tokens) | âœ… Existe y aprobado | Importable vÃ­a `@import` |
| D2 | `DOCS/F4/theme/scaffold.css` (reset + base typography + container helpers) | âœ… Existe y aprobado | Importable vÃ­a `@import` |
| D3 | `DOCS/F4/components/components.css` (clases `.ds-*` para todos los componentes) | âœ… Existe y aprobado | Importable vÃ­a `@import` |
| D4 | `DOCS/F4/graphic/logo/` con 5 variantes SVG transparentes | âœ… Existe | Copiar todas a `/landing/graphic/logo/` |
| D5 | `DOCS/F4/graphic/icons/` con 10 iconos SVG | âœ… Existe | Copiar todos a `/landing/graphic/icons/` |
| D6 | `DOCS/F4/spec/breakpoints.md` + `motion.md` + `accessibility.md` + `iconography.md` | âœ… Existe | Consumir como referencia; cierre de este spec, no implementaciÃ³n |
| D7 | `DOCS/F3/client-data.json` (actualmente todos los campos sensibles en `null`) | âš ï¸ Pendiente enriquecer | Este SPEC redacta los mocks (Sprint 0) |
| D8 | `DOCS/F3/seo-plan.md` (title, description, keywords, schema, OG image) | âœ… Existe | Consumir para meta tags |
| D9 | `DOCS/F3/user-flow.md` (3 segmentos, copy por secciÃ³n, micro-conversiones) | âœ… Existe | Consumir para futuros sprints, este sprint solo deja estructura |
| D10 | Google Fonts (Montserrat + Source Sans 3) via `fonts.googleapis.com` | âœ… Disponible | `<link rel="preconnect">` + `<link href="...&display=swap">` |
| D11 | VanillaTilt 1.8.1 via CDN jsdelivr `https://cdn.jsdelivr.net/npm/vanilla-tilt@1.8.1/dist/vanilla-tilt.min.js` | âœ… Disponible | Solo cargar si hay `<article class="tilt">` y viewport â‰¥ 1024px |
| D12 | Data URI para placeholder de fotos de portafolio (sin assets externos) | âœ… N/A | SVG inline con dimensiones del ratio |
| D13 | Schema.org validator (extensiÃ³n o web) | âœ… Disponible | VerificaciÃ³n manual durante Sprint 8 |
| D14 | axe DevTools (extensiÃ³n Chrome) | âœ… Disponible | VerificaciÃ³n manual durante Sprint 8 |
| D15 | Editor con preview en vivo (VSCode + Live Server, o equivalente) | âš ï¸ Depende del usuario | Necesario para verificaciÃ³n rÃ¡pida |

### 1.5 Edge cases identificados (datos `null` que la landing debe manejar)

| Campo JSON | Estado actual | SoluciÃ³n Sprint 1 (mock) | SoluciÃ³n Sprint 8 (real) |
|---|---|---|---|
| `empresa.contacto.telefono_principal` | `null` | `"+34 93 123 45 67"` (placeholder formato Barcelona) | Reemplazar por dato real |
| `empresa.contacto.telefono_whatsapp` | `null` | `"+34 600 123 456"` | Reemplazar por dato real |
| `empresa.contacto.email` | `"info@reformas360bnc.com"` | Mantener | Mantener o reemplazar |
| `empresa.direccion.calle.numero` | `"XX"` | `"75"` (placeholder plausible) | Reemplazar por dato real |
| `empresa.geolocalizacion.lat/lng` | Coordinates Barcelona (`41.3891`, `2.1749`) | Mantener | Mantener |
| `empresa.redes_sociales.*` | Todos `null` | Dejar `null` â†’ Sprint 5 (footer) ocultarÃ¡ secciÃ³n redes | Activar cuando se facilite |
| `stats.*` (4 campos) | Todos `null` | Redactar nÃºmeros plausibles: `12` aÃ±os, `347` reformas, `98%` satisfacciÃ³n, `18` profesionales | Reemplazar por dato real |
| `testimonios[].nombre` | `null` en los 5 | Redactar nombres hispanos plausibles: `MarÃ­a G.`, `Jordi M.`, `Anna P.`, `Carles F.`, `Laura S.` | Reemplazar cuando cliente dÃ© consentimiento |
| `testimonios[].foto` | `null` en los 5 | Usar SVG placeholder con iniciales (no foto) | Reemplazar cuando cliente envÃ­e fotos |
| `portafolio[].fotos.{antes,despues}` | `null` en los 6 | Usar SVG placeholder con `<svg viewBox="0 0 16 9">` (ratio 16/9) + `<rect>` con tokens de color + `<text>` con el tÃ­tulo | Reemplazar cuando cliente envÃ­e fotos |
| `legal.*` | `null` en los 3 | Dejar `null` â†’ Sprint 5 usarÃ¡ `href="#"` con comentario PENDIENTE + texto genÃ©rico provisional "Aviso legal â€” PENDIENTE" | Activar cuando se redacten |
| `empresa.nif` | `"B-XXXXXXXX"` | Mantener formato, no es bloqueante | Reemplazar cuando se facilite |

### 1.6 Definition of Done (DoD)

Una tarea solo se considera DONE si se cumplen **TODAS**:

| Check | Criterio |
|---|---|
| âœ… DoD-1 | Spec aprobada por Manuel (este documento con respuesta "APROBADO") |
| âœ… DoD-2 | Plan de implementaciÃ³n aprobado por Manuel (prÃ³ximo artefacto) |
| âœ… DoD-3 | `client-data.json` enriquecido con mocks redactados; pasa `jq` sin errores |
| âœ… DoD-4 | `/landing/` creado con la estructura de carpetas exacta del `task-board-f5.md` |
| âœ… DoD-5 | Los 5 logos + 10 iconos copiados desde F4 a `/landing/graphic/` |
| âœ… DoD-6 | `index.html` renderiza 11 secciones vacÃ­as con landmarks ARIA |
| âœ… DoD-7 | `css/styles.css` importa los 3 CSS de F4 en orden correcto + override section-level |
| âœ… DoD-8 | 3 archivos JS funcionan con consola vacÃ­a en Chrome/Firefox/Edge |
| âœ… DoD-9 | Drawer mobile abre/cierra con focus trap + ESC + animaciÃ³n |
| âœ… DoD-10 | Header sticky con `is-scrolled` tras scroll > 4px |
| âœ… DoD-11 | WhatsApp float con `wa.me/` pre-rellenado (placeholder hasta datos reales) |
| âœ… DoD-12 | Form valida (required + email + tel) + simula submit + muestra success |
| âœ… DoD-13 | SEO meta + OG + Twitter + canonical + schema JSON-LD (3 bloques) presente y vÃ¡lido |
| âœ… DoD-14 | 404.html con link a `/` |
| âœ… DoD-15 | robots.txt + sitemap.xml creados |
| âœ… DoD-16 | Back-to-top funciona tras scroll > 400px |
| âœ… DoD-17 | `prefers-reduced-motion: reduce` desactiva transiciones de drawer, smooth scroll, pulse WhatsApp |
| âœ… DoD-18 | Cero hex hardcoded fuera de `theme/tokens.css` (verificado con grep) |
| âœ… DoD-19 | Cero console errors / warnings |
| âœ… DoD-20 | Mobile 390px + tablet 768px + desktop 1024px y 1440px se ven sin scroll horizontal |
| âœ… DoD-21 | axe DevTools: 0 issues serious/critical en cualquier viewport |
| âœ… DoD-22 | VERIFICATION_REPORT.md generado con tabla PASS/FAIL para los 25 AC |

---

## 2. SPEC

### 2.1 Purpose (propÃ³sito)

Ejecutar **Sprint 0 (Prep) + Sprint 1 (Estructura HTML + CSS + JS)** del `task-board-f5.md` consolidado en un Ãºnico SPEC-F5-SPRINT-01, produciendo el **esqueleto navegable de la landing Reformas 360 BNC en `/landing/`** sobre el que se construirÃ¡n los Sprints 2-8.

El esqueleto incluye:

1. Estructura de carpetas y assets grÃ¡ficos copiados desde F4.
2. `client-data.json` enriquecido con mocks redactados coherentemente con el tono aprobado en F1.
3. `index.html` semÃ¡ntico con las 11 secciones marcadas (vacÃ­as de contenido, pobladas de markup).
4. `css/styles.css` que importa los 3 CSS de F4 en el orden correcto y contiene overrides section-level.
5. 3 archivos JS vanilla: `main.js`, `whatsapp.js`, `form-handler.js` con interactividad base (drawer, scroll, form).
6. SEO tÃ©cnico completo: meta + OG + Twitter + canonical + 3 bloques JSON-LD.
7. Archivos de soporte: `404.html`, `robots.txt`, `sitemap.xml`.

### 2.2 Scope (alcance)

#### 2.2.1 IN SCOPE

| Archivo / artefacto | Tipo | AcciÃ³n |
|---|---|---|
| `DOCS/F3/client-data.json` | Datos | Modificar (enriquecer con mocks) |
| `landing/` raÃ­z | Carpeta | Crear |
| `landing/index.html` | Markup | Crear (estructura semÃ¡ntica vacÃ­a) |
| `landing/404.html` | Markup | Crear (header + footer + link a `/`) |
| `landing/robots.txt` | Config | Crear (allow /, sitemap) |
| `landing/sitemap.xml` | SEO | Crear (1 URL canÃ³nica + lastmod) |
| `landing/css/styles.css` | Estilos | Crear (@import F4 + overrides section-level) |
| `landing/js/main.js` | Interactividad | Crear (drawer + scroll + smooth + VanillaTilt init condicional) |
| `landing/js/whatsapp.js` | Interactividad | Crear (pre-filled wa.me + click tracking stub) |
| `landing/js/form-handler.js` | Interactividad | Crear (validaciÃ³n + submit simulation) |
| `landing/graphic/logo/*.svg` | Assets | Copiar 5 variantes desde F4 |
| `landing/graphic/icons/*.svg` | Assets | Copiar 10 iconos desde F4 |
| `landing/graphic/favicon.svg` | Asset | Crear (placeholder inline `<svg>` con sÃ­mbolo del logo) |
| `landing/graphic/og-image.png` | Asset | Crear placeholder 1200Ã—630 (regenerado en F7) |
| `DOCS/05_Proyecto/Implementacion_F5_Sprint_01/VERIFICATION_REPORT.md` | DocumentaciÃ³n | Crear al final |

#### 2.2.2 OUT OF SCOPE (explÃ­citamente excluido, van a SPECs posteriores)

| Elemento | RazÃ³n | SPEC futuro |
|---|---|---|
| Contenido copy real de cada secciÃ³n (Hero H1, descripciones de servicios, etc.) | Este sprint solo deja markup vacÃ­o con placeholders | `SPEC-F5-SPRINT-02` y siguientes |
| Animaciones de filtros del portafolio (Sprint 3.5) | JS de filtros con `data-filter` atributo | `SPEC-F5-SPRINT-03` |
| FAQ accordion funcional con state y ARIA completo | Solo este sprint deja `<details><summary>` HTML5 con `open=false` como fallback accesible | `SPEC-F5-SPRINT-04` |
| Conteo real de stats con animaciÃ³n numÃ©rica | Solo este sprint pinta los nÃºmeros | `SPEC-F5-SPRINT-03` |
| Proces real del formulario (POST a Netlify / Formspree / backend) | Solo este sprint simula el submit con `console.log` + mensaje de Ã©xito | `SPEC-F5-FINAL-Forms` (Fase 7) o Sprint 7 |
| Lighthouse score â‰¥ 90 real (Performance, A11y, BP, SEO) | Solo este sprint verifica "no rompe" con axe â‰¥ sin issues serious/critical | `SPEC-F5-SPRINT-08` (VERIFY gate final) |
| OG image real con fotos del cliente | Solo placeholder con logo + tagline | `SPEC-F7-OG-Real` (F7) |
| Datos reales del cliente (telÃ©fono fiscal, NIF, direcciÃ³n exacta, etc.) | Solo mocks | `SPEC-F5-Mocks-Replacement` o F7 |
| Netlify/Vercel deploy, CI/CD, dominio | Hosting no decidido | `SPEC-F7-Deploy` |
| Cookies banner, analytics | Decisiones pendientes F7 | `SPEC-F7-Analytics-Cookies` |

### 2.3 Inputs

#### 2.3.1 Data inputs (modificaciones al `client-data.json`)

**DecisiÃ³n Sprint 0:** redactar mocks coherentes para los campos `null`. Los mocks siguen el tono aprobado en F1 (profesional, mediterrÃ¡neo, sin promesas falsas, orientado a Barcelona).

**Tabla de mocks (NO todos los campos, solo los sensibles):**

| Path JSON | Mock Sprint 1 | JustificaciÃ³n |
|---|---|---|
| `empresa.contacto.telefono_principal` | `"+34 93 123 45 67"` | Formato fijo Barcelona (93), placeholder realista |
| `empresa.contacto.telefono_whatsapp` | `"+34 600 123 456"` | MÃ³vil espaÃ±ol 9 dÃ­gitos |
| `empresa.direccion.calle.numero` | `"75"` | NÃºmero plausible en `Carrer de Girona 75` (la calle existe en GrÃ cia) |
| `stats.anos_experiencia` | `12` | Coherente con "profesional consolidado" del F1, sin exagerar |
| `stats.reformas_completadas` | `347` | NÃºmero realista para 12 aÃ±os |
| `stats.clientes_satisfechos` | `98` (interpretado como % satisfacciÃ³n) | Doc: aclarar que es %, no absoluto |
| `stats.equipo_en_plantilla` | `18` | Coherente con "equipo propio" |
| `testimonios[0].nombre` | `"MarÃ­a G."` | Cliente reforma integral Eixample |
| `testimonios[1].nombre` | `"Jordi M."` | Presidente comunidad Sant MartÃ­ |
| `testimonios[2].nombre` | `"Anna P."` | Reforma cocina GrÃ cia |
| `testimonios[3].nombre` | `"Carles F."` | Reforma baÃ±o SarriÃ  |
| `testimonios[4].nombre` | `"Laura S."` | Local comercial Eixample |
| `testimonios[*].foto` | `null` (placeholder SVG con iniciales) | Sprint 8 los rellenarÃ¡ |
| `portafolio[*].fotos.{antes,despues}` | `null` (placeholder SVG con ratio 16/9) | Sprint 8 los rellenarÃ¡ |
| `legal.aviso_legal.contenido` | Dejar `null` con `<!-- PENDIENTE -->` | Redactar en F7 |
| `legal.politica_privacidad.contenido` | Dejar `null` con `<!-- PENDIENTE -->` | Redactar en F7 |
| `legal.politica_cookies.contenido` | Dejar `null` con `<!-- PENDIENTE -->` | Redactar en F7 |
| `empresa.redes_sociales.*` | Mantener `null` (cliente no las ha facilitado) | Sprint 5 ocultarÃ¡ secciÃ³n redes |

**ValidaciÃ³n:** `jq . DOCS/F3/client-data.json > /dev/null` â†’ exit code 0.

#### 2.3.2 Configuration inputs (heredados de F4)

- **Breakpoints** (`DOCS/F4/theme/tokens.css`): mobile < 768px, tablet 768-1023px, desktop â‰¥ 1024px.
- **Container max-width**: `1440px` con padding lateral `var(--container-padding)` (24px mobile, 64px desktop).
- **TipografÃ­a**: Montserrat (headings) + Source Sans 3 (body), `display=swap`.
- **Colores**: solo via tokens (`var(--bg-brand)`, `var(--bg-accent)`, etc.). NUNCA hex literal.

#### 2.3.3 External inputs (CDN)

- Google Fonts: `https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Source+Sans+3:wght@300;400;600;700&display=swap`
- VanillaTilt: `https://cdn.jsdelivr.net/npm/vanilla-tilt@1.8.1/dist/vanilla-tilt.min.js` (carga condicional)

### 2.4 Outputs (lo que ve el usuario + lo que se entrega)

#### 2.4.1 AnatomÃ­a del `index.html` Sprint 1

```html
<!DOCTYPE html>
<html lang="es-ES">
<head>
  <!-- Meta tags esenciales Sprint 1 -->
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="theme-color" content="#2c3e50">  <!-- viene del token, se setea con JS -->
  <meta name="description" content="[de seo-plan.md]">
  <meta name="robots" content="index, follow">
  <meta name="geo.region" content="ES-CT">
  <meta name="geo.placename" content="Barcelona">

  <title>Reformas Integrales en Barcelona | Reformas 360 BNC</title>
  <link rel="canonical" href="https://reformas360bnc.com/">

  <!-- OG / Twitter Card -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="...">
  <!-- ... resto de OG + Twitter ... -->

  <!-- Favicons (placeholder Sprint 1, finales en F7) -->
  <link rel="icon" type="image/svg+xml" href="/graphic/favicon.svg">

  <!-- Preconnect -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

  <!-- Google Fonts -->
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Source+Sans+3:wght@300;400;600;700&display=swap">

  <!-- VanillaTilt (carga condicional en main.js) -->
  <!-- Se inyecta dinÃ¡micamente con SRI hash si viewport >= 1024px -->

  <!-- CSS en orden correcto -->
  <link rel="stylesheet" href="/css/styles.css">

  <!-- Schema JSON-LD: 3 bloques -->
  <script type="application/ld+json">{Organization}</script>
  <script type="application/ld+json">{LocalBusiness}</script>
  <script type="application/ld+json">{FAQPage}</script>
</head>
<body>
  <a class="skip-link" href="#main">Saltar al contenido</a>

  <header id="site-header" class="site-header" data-state="top">
    <!-- Logo + nav + telÃ©fono + CTA + hamburger -->
    <!-- Sprint 2 detalle; Sprint 1 solo estructura base -->
  </header>

  <main id="main">
    <section id="hero" class="section section--hero" aria-labelledby="hero-h">
      <div class="container">
        <header class="section-header">
          <h2 id="hero-h" class="section-header__title">Hero</h2>
        </header>
        <!-- Sprint 2 -->
        <p class="section-empty"><!-- Sprint 2: contenido del hero --></p>
      </div>
    </section>

    <section id="segmentos" class="section" aria-labelledby="segmentos-h">
      <!-- ... estructura vacÃ­a ... -->
    </section>

    <section id="servicios" class="section" aria-labelledby="servicios-h">
      <!-- ... -->
    </section>

    <section id="stats" class="section section--alt" aria-labelledby="stats-h">
      <!-- 4 stats placeholder con valores del JSON enriquecido -->
    </section>

    <section id="proceso" class="section" aria-labelledby="proceso-h">
      <!-- 4 pasos vacÃ­os -->
    </section>

    <section id="portfolio" class="section" aria-labelledby="portfolio-h">
      <!-- contenedor .tilt con data-tilt del F4 -->
    </section>

    <section id="testimonios" class="section section--alt" aria-labelledby="testimonios-h">
      <!-- 5 placeholders con iniciales en SVG -->
    </section>

    <section id="faq" class="section" aria-labelledby="faq-h">
      <!-- 8 <details><summary> HTML5 fallback accesible -->
    </section>

    <section id="contacto" class="section" aria-labelledby="contacto-h">
      <!-- Form con 5 campos + textarea + checkbox privacidad -->
    </section>
  </main>

  <footer id="site-footer" class="site-footer">
    <!-- Sprint 5 detalle; Sprint 1 solo wrapper + copyright -->
    <p>&copy; 2026 Reformas 360 BNC. Todos los derechos reservados.</p>
  </footer>

  <a href="#hero" class="back-to-top" data-state="hidden" aria-label="Volver arriba">
    <svg>...</svg>
  </a>

  <a href="https://wa.me/[whatsapp sin +]?text=[pre-filled]" class="whatsapp-float" target="_blank" rel="noopener" aria-label="Contactar por WhatsApp">
    <svg>...</svg>
  </a>

  <!-- JS al final del body con defer (orden: form-handler, whatsapp, main) -->
  <script src="/js/whatsapp.js" defer></script>
  <script src="/js/form-handler.js" defer></script>
  <script src="/js/main.js" defer></script>
</body>
</html>
```

#### 2.4.2 Estructura de carpetas Sprint 1 (output esperado)

```
landing/
â”œâ”€â”€ index.html                                [estructura semÃ¡ntica 11 secciones]
â”œâ”€â”€ 404.html                                  [header + footer + link a /]
â”œâ”€â”€ robots.txt                                [allow /, sitemap]
â”œâ”€â”€ sitemap.xml                               [1 URL canÃ³nica + lastmod ISO 8601]
â”œâ”€â”€ css/
â”‚   â””â”€â”€ styles.css                            [@import 4 archivos en orden + overrides]
â”œâ”€â”€ js/
â”‚   â”œâ”€â”€ main.js                               [DOMContentLoaded + drawer + scroll + VanillaTilt]
â”‚   â”œâ”€â”€ whatsapp.js                           [pre-filled + click tracking stub]
â”‚   â””â”€â”€ form-handler.js                       [validaciÃ³n + submit simulado]
â””â”€â”€ graphic/
    â”œâ”€â”€ logo/
    â”‚   â”œâ”€â”€ logo-symbol.svg                   [copia de F4]
    â”‚   â”œâ”€â”€ logo-symbol--inverted.svg         [copia de F4]
    â”‚   â”œâ”€â”€ logo-symbol--white.svg            [copia de F4]
    â”‚   â”œâ”€â”€ logo-symbol--orange.svg           [copia de F4]
    â”‚   â””â”€â”€ logo-symbol--negative.svg         [copia de F4]
    â”œâ”€â”€ icons/
    â”‚   â”œâ”€â”€ icon-arrow-right.svg              [copia de F4]
    â”‚   â”œâ”€â”€ icon-check.svg                    [copia de F4]
    â”‚   â”œâ”€â”€ icon-chevron-down.svg             [copia de F4]
    â”‚   â”œâ”€â”€ icon-chevron-right.svg            [copia de F4]
    â”‚   â”œâ”€â”€ icon-close.svg                    [copia de F4]
    â”‚   â”œâ”€â”€ icon-location.svg                 [copia de F4]
    â”‚   â”œâ”€â”€ icon-mail.svg                     [copia de F4]
    â”‚   â”œâ”€â”€ icon-menu.svg                     [copia de F4]
    â”‚   â”œâ”€â”€ icon-phone.svg                    [copia de F4]
    â”‚   â””â”€â”€ icon-whatsapp.svg                 [copia de F4]
    â”œâ”€â”€ favicon.svg                           [placeholder basado en logo-symbol.svg]
    â””â”€â”€ og-image.png                          [placeholder 1200x630 regenerable]
```

#### 2.4.3 Outputs visuales (lo que se ve al abrir `index.html`)

| SecciÃ³n | Estado Sprint 1 |
|---|---|
| Header | Sticky, logo + nombre + nav (6 links vacÃ­os) + telÃ©fono + CTA "Presupuesto" + hamburger en mobile |
| Hero | H2 placeholder "Hero" + comentario `<!-- Sprint 2 -->` |
| Segmentos | 3 cards vacÃ­as con borde (Particulares / Comunidades destacado / Empresas) |
| Servicios | 6 cards vacÃ­as con icono placeholder |
| Stats | 4 nÃºmeros renderizados desde JSON enriquecido (12 / 347 / 98% / 18) |
| Proceso | 4 pasos numerados con cÃ­rculos vacÃ­os |
| Portfolio | Grid 3Ã—2 con SVGs placeholder 16/9 |
| Testimonios | 5 cards con inicial en SVG circle + nombre mock + quote del JSON |
| FAQ | 8 `<details>` HTML5 con respuesta completa visible al expandir |
| Contacto | Form completo (5 inputs + textarea + checkbox + submit) |
| Footer | Copyright + placeholder "Sprint 5" |
| WhatsApp float | Bottom-right, animaciÃ³n pulse infinita (controlada por `@media (prefers-reduced-motion)`) |
| Back-to-top | Bottom-right encima del WhatsApp, oculto initially |

### 2.5 Behavior (comportamiento interactivo Sprint 1)

#### 2.5.1 Drawer mobile (`<header>` â†’ hamburger)

| Estado | Comportamiento |
|---|---|
| Cerrado (default) | `transform: translateX(100%)`; `aria-hidden="true"`; sin `inert`; foco salta al `<main>` |
| Abierto (click hamburger) | `transform: translateX(0)`; `aria-expanded="true"`; `inert` en `<main>`; foco se mueve al primer link del drawer; trap focus con Tab/Shift+Tab |
| Cerrado por backdrop | Click en `::backdrop` cierra el drawer; foco vuelve al hamburger |
| Cerrado por ESC | `keydown` `Escape` cierra el drawer; foco vuelve al hamburger |
| Cerrado por resize | Si pasa a desktop (â‰¥1024px), drawer se cierra automÃ¡ticamente y se reorienta al layout horizontal |
| Reduced motion | Sin transiciÃ³n de transform; cambio instantÃ¡neo |

#### 2.5.2 Header sticky

| Trigger | AcciÃ³n |
|---|---|
| `scrollY === 0` | `data-state="top"`; sin `box-shadow` |
| `scrollY > 4` | `data-state="scrolled"`; `box-shadow: var(--shadow-card)` aplicado vÃ­a CSS selector `[data-state="scrolled"]` |
| Reduced motion | Sin sombra animada, aplicada instantÃ¡neamente |

#### 2.5.3 WhatsApp float

| Trigger | AcciÃ³n |
|---|---|
| Click en `.whatsapp-float` | `window.open('https://wa.me/[nÃºmero]?text=[mensaje]', '_blank', 'noopener')`; tracking stub `console.info('whatsapp_click', { location, timestamp })` |
| Reduced motion | La animaciÃ³n `pulse` se desactiva (CSS controla); sigue funcionando el click |
| Viewport < 360px (mobile muy pequeÃ±o) | Visible igualmente (decisiÃ³n Sprint 1) â€” el `padding-right` del WhatsApp es `24px` |

#### 2.5.4 Back-to-top

| Estado | Comportamiento |
|---|---|
| `scrollY < 400` | `data-state="hidden"`; `opacity: 0` + `pointer-events: none` |
| `scrollY >= 400` | `data-state="visible"`; `opacity: 1` + `pointer-events: auto` |
| Click | `window.scrollTo({ top: 0, behavior: reduced-motion ? 'auto' : 'smooth' })` |

#### 2.5.5 Form (`#contacto`)

| Estado del campo | AcciÃ³n |
|---|---|
| Idle | Sin validaciÃ³n visible |
| `blur` sin valor (required) | Mostrar mensaje "Este campo es obligatorio" en `<span class="form-error" role="alert">` + `aria-invalid="true"` |
| Email invÃ¡lido | Verificar `/^[^@]+@[^@]+\.[^@]+$/` en `blur` y `input` (debounced 300ms); mensaje "Introduce un email vÃ¡lido" |
| TelÃ©fono invÃ¡lido | Verificar `/^[+\d\s]{9,}$/` en `blur`; mensaje "Introduce un telÃ©fono vÃ¡lido (mÃ­n. 9 dÃ­gitos)" |
| Submit invÃ¡lido | Prevenir envÃ­o; `aria-invalid="true"` en cada campo errÃ³neo; scroll al primer error; foco al primer campo errÃ³neo |
| Submit vÃ¡lido | `event.preventDefault()`; `button[type=submit]` cambia a `.ds-btn--loading`; tras 1200ms simulaciÃ³n, mostrar `<div role="status">Te contactaremos en 24h</div>`; reset form |

#### 2.5.6 Smooth scroll

| Trigger | AcciÃ³n |
|---|---|
| Click en `<a href="#seccion">` | `event.preventDefault()`; `scrollIntoView({ behavior: 'smooth' })` con header offset de `var(--space-16)` (64px); URL hash actualizado con `history.pushState` |
| Reduced motion | `behavior: 'auto'` |

#### 2.5.7 VanillaTilt init (placeholder Sprint 1)

**DecisiÃ³n Sprint 1:** VanillaTilt se carga **Ãºnicamente** si se cumplen TODAS:

1. `window.matchMedia('(min-width: 1024px)').matches` es `true`
2. `window.matchMedia('(prefers-reduced-motion: no-preference)').matches` es `true`
3. Existe al menos un `<article class="tilt" data-tilt data-tilt-max="3" data-tilt-speed="400" data-tilt-glare data-tilt-max-glare="0.15">`

Si se cumplen las 3, `main.js` inyecta dinÃ¡micamente:

```js
const script = document.createElement('script');
script.src = 'https://cdn.jsdelivr.net/npm/vanilla-tilt@1.8.1/dist/vanilla-tilt.min.js';
script.integrity = 'sha384-...';  // SRI hash (placeholder, validar antes de deploy)
script.crossOrigin = 'anonymous';
script.onload = () => window.VanillaTilt.init(document.querySelectorAll('.tilt'));
document.head.appendChild(script);
```

Si falla la carga (CDN caÃ­do o SRI no vÃ¡lido), `console.warn` y seguir sin tilt â€” las cards siguen visibles sin tilt.

### 2.6 Acceptance Criteria (AC)

Cada criterio se marca como PASS/FAIL durante la fase VERIFY. Los IDs siguen el patrÃ³n `AC-NN`.

| # | Criterio | CÃ³mo verificar |
|---|---|---|
| AC-01 | `/landing/index.html` se renderiza sin errores (carga 200 OK, sin 404 en consola) | DevTools Network tab |
| AC-02 | Las 11 secciones existen con `<section id="hero\|segmentos\|servicios\|stats\|proceso\|portfolio\|testimonios\|faq\|contacto">` (header y footer NO son section sino sus propios landmarks) | DevTools Elements |
| AC-03 | Header es sticky: `position: sticky; top: 0;` aplicado; scroll no lo desplaza | Manual scroll |
| AC-04 | Logo en header se ve con la variante `logo-symbol.svg` (fondo claro actual); nombre "Reformas 360 BNC" como `<span class="logo__name">` (NO dentro del SVG) | InspecciÃ³n DOM + visual |
| AC-05 | Drawer abre con click en hamburger en viewport â‰¤767px | DevTools responsive mode |
| AC-06 | Drawer cierra con ESC | DevTools Console: `document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))` |
| AC-07 | Focus trap funciona dentro del drawer: Tab cicla solo por los links del drawer | Manual QA teclado |
| AC-08 | Drawer cierra automÃ¡ticamente al redimensionar a â‰¥1024px | DevTools resize |
| AC-09 | `js/main.js`, `js/whatsapp.js`, `js/form-handler.js` cargan sin errores ni warnings en consola | DevTools Console |
| AC-10 | Form: campos requeridos validan inline (required + email format + tel format) | Submit con campos vacÃ­os |
| AC-11 | Form: muestra mensaje de Ã©xito tras submit vÃ¡lido | Submit completo |
| AC-12 | WhatsApp float: clic abre `https://wa.me/<numero>?text=<mensaje>` pre-rellenado (mensaje > 5 caracteres) | Click â†’ DevTools Network |
| AC-13 | Meta tags completos en `<head>`: title (51 chars), description (155 chars), og:title, og:description, og:image, og:url, og:type, twitter:card, theme-color, canonical | View source |
| AC-14 | Schema JSON-LD: 3 bloques Organization + LocalBusiness + FAQPage presentes | View source + schema.org validator |
| AC-15 | `robots.txt`: `User-agent: *` + `Allow: /` + `Sitemap: https://reformas360bnc.com/sitemap.xml` | `curl /robots.txt` |
| AC-16 | `sitemap.xml`: 1 `<url>` con `<loc>https://reformas360bnc.com/</loc>` + `<lastmod>` ISO 8601 + `<priority>1.0</priority>` | `curl /sitemap.xml` |
| AC-17 | `404.html`: contiene mismo header + footer del index + `<a href="/">Volver al inicio</a>` prominent | Abrir `404.html` |
| AC-18 | Mobile 390px: sin scroll horizontal en ningÃºn viewport | DevTools 390px |
| AC-19 | Tablet 768px: header colapsado a hamburger, grids a 2 cols donde aplique | DevTools 768px |
| AC-20 | Desktop 1440px: header horizontal con todos los links visibles, grids a 3-4 cols | DevTools 1440px |
| AC-21 | `prefers-reduced-motion: reduce` desactiva: smooth scroll, drawer slide, WhatsApp pulse, header shadow transition | DevTools Rendering â†’ emulate reduce |
| AC-22 | Cero hex hardcoded en `landing/css/styles.css` o `landing/index.html` (excluyendo `<meta name="theme-color" content="#2c3e50">` en `<head>`, que es la ÃšNICA excepciÃ³n documentada porque el navegador no acepta `var(--*)` en meta tags â€” el valor debe coincidir con el token `--color-primary` y se documenta como deuda menor para F7) | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/styles.css landing/index.html landing/js/` |
| AC-23 | Datos mock visibles en cada secciÃ³n (no `null` literal en HTML renderizado) | View source en stats + testimonios |
| AC-24 | `back-to-top` invisible al cargar, aparece tras scroll > 400px, scroll al top al click | Manual scroll |
| AC-25 | axe DevTools: 0 issues serious/critical en mobile 390px + tablet 768px + desktop 1440px | ExtensiÃ³n axe DevTools |

### 2.7 Behavior de error y validaciÃ³n

| Escenario | Comportamiento esperado |
|---|---|
| CDN Google Fonts caÃ­do | Fonts fallback a `system-ui, sans-serif`; layout no rompe (mÃ©tricas similares); warning en consola aceptable |
| CDN jsdelivr caÃ­do | VanillaTilt no se carga; cards funcionan con hover lift CSS bÃ¡sico; warning `console.warn`; layout intacto |
| SRI hash incorrecto en VanillaTilt | `script.onerror` â†’ fallback a sin tilt; warning en consola |
| Form submit con JSON `null` en stats | Section stats muestra `"â€”"` (NO `null` literal); comportamiento ya documentado en client-data enriquecido |
| Resize de mobile a desktop con drawer abierto | Drawer se cierra automÃ¡ticamente; foco se devuelve al hamburger |
| Usuario navega con teclado todo el flujo | `:focus-visible` muestra outline `var(--border-focus)` 2px en cada interactivo; secuencia lÃ³gica header â†’ main â†’ footer |

### 2.8 Validation strategy

**Sin test runner JS** en este sprint. La verificaciÃ³n es 100% manual + herramientas de DevTools:

| Tipo | Comando / acciÃ³n | Cuando |
|---|---|---|
| Manual visual | Capturas en DevTools responsive mode (390 / 768 / 1024 / 1440) | Al final de Sprint 1 |
| Manual interacciÃ³n | Click / Tab / ESC en cada interactivo, lista de verificaciÃ³n de 25 Ã­tems | Al final de Sprint 1 |
| DevTools Console | Capturar screenshot con `0 errors, 0 warnings` | Al final de Sprint 1 |
| axe DevTools | Scan ALL en 3 viewports â†’ 0 serious/critical | Al final de Sprint 1 |
| HTML W3C validator | Pegar view-source en validator.w3.org â†’ 0 errores | Al final de Sprint 1 |
| Schema.org validator | Pegar JSON-LD blocks en validator.schema.org â†’ 0 errores | Al final de Sprint 1 |
| Grep anti-hex | `grep -rE '#[0-9a-fA-F]{3,6}' landing/css/ landing/index.html landing/js/` â†’ solo matches en `theme/tokens.css` | Al final de Sprint 1 |
| Lighthouse | Solo verificar "no rompe" (no hay score objetivo en Sprint 1, eso va a Sprint 8) | Smoke test |

### 2.9 Out of scope (explÃ­citamente excluido)

- Refactor del JSON `client-data.json` schema â†’ se mantiene schema_version 1.0
- Tests automatizados (Vitest/Jest) â†’ no hay test runner en el repo
- PWA / service worker / offline support
- InternacionalizaciÃ³n (i18n) â†’ solo espaÃ±ol `es-ES`
- Tema oscuro (`prefers-color-scheme: dark`) â†’ no decidido en F4
- Soporte de Internet Explorer / legacy browsers â†’ solo Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- Soporte de `prefers-contrast: more` â†’ WCAG AA suficiente por ahora
- Microinteracciones avanzadas (parallax, scroll-trigger animations) â†’ Sprint 8 evalÃºa
- Voice search / accessibility avanzada mÃ¡s allÃ¡ de AA â†’ WCAG AA suficiente
- Optimizaciones de performance especÃ­ficas (critical CSS inline, font subsetting) â†’ Sprint 8

---

## 3. ARTIFACTS TRACEABILITY

| Artefacto | Path | Estado |
|---|---|---|
| **SPEC** (este documento) | `DOCS/05_Proyecto/Implementacion_F5_Sprint_01/SPEC.md` | â³ Pendiente aprobaciÃ³n |
| AGENTS.md (reglas duras) | `AGENTS.md` | âœ… v1.0 creado el 2026-07-04 |
| Spec origen F4 | `DOCS/F4/design-system.md`, `DOCS/F4/task-board-f5.md` | âœ… Aprobado cliente 2026-07-01 |
| Plan de implementaciÃ³n | `DOCS/05_Proyecto/Implementacion_F5_Sprint_01/implementation-plan.md` | â³ PrÃ³ximo artefacto |
| Reporte de verificaciÃ³n | `DOCS/05_Proyecto/Implementacion_F5_Sprint_01/VERIFICATION_REPORT.md` | â³ Al final de Sprint 1 |
| Landing entregable | `landing/**` | â³ Por crear |
| Source of truth contenido | `DOCS/F3/client-data.json` (enriquecido) | â³ Por modificar |
| Commit final | `feat(f5-sprint-01): landing skeleton with html+css+js base` | â³ Al cierre |

### IDs SDD reservados

| ID | Artefacto | Estado |
|---|---|---|
| `SPEC-F5-SPRINT-01` | Este spec | â³ Pendiente |
| `PLAN-F5-SPRINT-01` | Plan de implementaciÃ³n | â³ PrÃ³ximo |
| `TEST-F5-SPRINT-01-AC01..AC25` | 25 tests (uno por AC) | â³ En fase VERIFY |
| `COMMIT-F5-SPRINT-01` | `feat(f5-sprint-01): landing skeleton with html+css+js base` | â³ Al cierre |

---

## 4. CONSIDERACIONES DE IMPLEMENTACIÃ“N

### 4.1 Skills que se invocarÃ¡n en cada fase posterior

| Fase | Skills activas | RazÃ³n |
|---|---|---|
| PLAN | `sdd-framework-v1-2` | Estructura del plan |
| RED | `sdd-framework-v1-2`, `verification-before-completion` | Capturas baseline + checklist RED |
| GREEN | `frontend-desing` | Solo si el sprint toca estÃ©tica (Sprint 1 es estructural, mÃ­nimo) |
| REFACTOR | `verification-before-completion` | Garantizar no romper |
| VERIFY | `verification-before-completion`, `TRAE-code-review` | QA + code review |

### 4.2 Reglas duras a aplicar durante implementaciÃ³n

Estas son las 14 reglas del AGENTS.md Â§"ðŸ›¡ï¸ NON-NEGOTIABLE RULES" que aplican especÃ­ficamente a Sprint 1. Las crÃ­ticas para este sprint son:

- **R1** â€” Cero hex hardcoded fuera de tokens.css
- **R4** â€” No inventar datos (los mocks son explÃ­citos y limitados a los campos sensibles documentados en Â§1.5)
- **R5** â€” Logo nombre en `<span>`, no en SVG
- **R6** â€” No saltarse fases del SDD
- **R7** â€” Sin emoji en el cÃ³digo
- **R8** â€” `prefers-reduced-motion` desde el primer commit
- **R9** â€” Solo los 3 breakpoints (no intermedios)
- **R13** â€” Sin `git commit` automÃ¡tico
- **R14** â€” Sin `git stash`

### 4.3 Dependencias externas â€” checklist de carga

```html
<!-- Sprint 1 index.html <head> secciÃ³n de dependencias -->

<!-- 1. Preconnect SIEMPRE primero -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>

<!-- 2. Google Fonts con display=swap -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Source+Sans+3:wght@300;400;600;700&display=swap">

<!-- 3. VanillaTilt: NO en <head>, se inyecta desde main.js condicionalmente -->
<!-- (no incluir lÃ­nea aquÃ­ â€” main.js lo hace en DOMContentLoaded si hay .tilt y viewport OK) -->
```

```js
// main.js â€” patrÃ³n de carga condicional (NO incluir en Sprint 1 si no se usa aÃºn)
function loadVanillaTiltIfNeeded() {
  if (window.matchMedia('(min-width: 1024px)').matches &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches &&
      document.querySelectorAll('.tilt').length > 0) {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/vanilla-tilt@1.8.1/dist/vanilla-tilt.min.js';
    s.crossOrigin = 'anonymous';
    s.onload = () => window.VanillaTilt?.init(document.querySelectorAll('.tilt'));
    s.onerror = () => console.warn('[vanilla-tilt] CDN no disponible, cards sin tilt');
    document.head.appendChild(s);
  }
}
```

### 4.4 Anti-patrones explÃ­citos a evitar

- âŒ Inline `<style>` en `index.html` (todo debe estar en `css/styles.css`)
- âŒ Inline `<script>` con lÃ³gica (todo en `js/*.js` con `defer`)
- âŒ `onclick="..."` en HTML (usar `addEventListener` en JS)
- âŒ `tabindex` mayores a 0 (romper orden DOM)
- âŒ `<div>` para landmark regions (usar `<section>`, `<header>`, `<footer>`, `<main>`, `<nav>`, `<aside>`)
- âŒ `style="color: #..."` inline
- âŒ `class="btn btn-primary"` estilo Tailwind/Bootstrap (usar `.ds-btn .ds-btn--primary`)
- âŒ Etiquetas `<br>` para espaciado (usar `margin`/`padding` de tokens)
- âŒ ImÃ¡genes con `alt=""` cuando son contenido (reservado para decoraciÃ³n pura)
- âŒ `document.write()` para inyectar CSS/JS

---

## 5. APPROVAL

| Rol | Nombre | Estado | Fecha |
|---|---|---|---|
| Autor | IA | Draft | 2026-07-04 |
| Revisor tÃ©cnico | Manuel (humano) | â³ Pendiente | â€” |
| Aprobador final | Manuel | â³ Pendiente | â€” |

> **Para aprobar:** responde **"APROBADO"** o indica quÃ© secciÃ³n ajustar (scope, AC, dependencias, mocks, etc.). Mientras tanto, el ciclo se mantiene en **SPEC** y NO se escribe cÃ³digo ni se modifica `client-data.json`.
>
> **Al aprobar**, el siguiente paso es crear `implementation-plan.md` siguiendo la skill `sdd-framework-v1-2` PHASE 3 â€” PLAN, con fases, tareas atÃ³micas, y rollback plan al estilo del Panel Administrador.

