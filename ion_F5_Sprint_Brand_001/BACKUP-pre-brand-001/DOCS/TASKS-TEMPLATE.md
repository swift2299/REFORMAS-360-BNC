# Plantilla de Tareas — Landing Page Reformas 360 BNC

> **Propósito**: Lista exhaustiva de todas las tareas y sub-tareas del proyecto, organizada por fase. Esta es una **plantilla sin rellenar** — úsala como checklist para tracking o como base para planificación de nuevos proyectos similares.
>
> **Estructura del proyecto**: 8 fases (F1 a F8) con gates de aprobación entre cada una.
>
> **Convención de estados**: `[ ]` pendiente · `[~]` en progreso · `[x]` hecho · `[!]` bloqueado · `[?]` necesita clarificación

---

## F1 — Discovery

**Objetivo**: Entender el negocio del cliente, sus objetivos, su público y el contexto del sector. Producir brief de producto, técnico y 4 opciones de diseño visual.

### 1.1 Brief de Producto
- [ ] **1.1.1** Entrevista inicial con cliente (qué hace, para quién, qué problema resuelve)
- [ ] **1.1.2** Definir propuesta de valor única
- [ ] **1.1.3** Listar servicios principales (6-8 items)
- [ ] **1.1.4** Identificar 3 segmentos de cliente objetivo
- [ ] **1.1.5** Definir objetivo principal de la landing (leads, llamadas, awareness)
- [ ] **1.1.6** Documentar competencia directa conocida por el cliente
- [ ] **1.1.7** Escribir brief de producto (`1-brief-producto.md`)

### 1.2 Brief Técnico
- [ ] **1.2.1** Confirmar stack técnico base (HTML5 + CSS3 + JS vanilla)
- [ ] **1.2.2** Decidir tipografía (Google Fonts vs local, family, weights)
- [ ] **1.2.3** Confirmar responsive breakpoints (mobile/tablet/desktop)
- [ ] **1.2.4** Definir nivel de animaciones (mínimas, moderadas, ricas)
- [ ] **1.2.5** Decidir si incluir VanillaTilt u otras librerías
- [ ] **1.2.6** Definir requisitos de performance (Lighthouse target)
- [ ] **1.2.7** Definir requisitos de accesibilidad (WCAG A / AA / AAA)
- [ ] **1.2.8** Escribir brief técnico (`2-brief-tecnico.md`)

### 1.3 Brief de Diseño (4 opciones visuales)
- [ ] **1.3.1** Diseñar Opción A — estilo X (paleta + tipografía + mood)
- [ ] **1.3.2** Diseñar Opción B — estilo Y (paleta + tipografía + mood)
- [ ] **1.3.3** Diseñar Opción C — estilo Z (paleta + tipografía + mood)
- [ ] **1.3.4** Diseñar Opción D — estilo W (paleta + tipografía + mood)
- [ ] **1.3.5** Crear mockups de 4 secciones clave (Hero, Servicios, Portfolio, Contacto) por opción
- [ ] **1.3.6** Documentar cada opción con justificación estratégica
- [ ] **1.3.7** Escribir brief de diseño (`3-brief-diseno.md`)
- [ ] **1.3.8** Crear HTML showcase interactivo con las 4 opciones (`3-brief-diseno-showcase.html`)

### 1.4 QA Checklist F1
- [ ] **1.4.1** Verificar que los 3 briefs están completos y consistentes
- [ ] **1.4.2** Verificar que el HTML showcase es funcional en navegador
- [ ] **1.4.3** Capturar screenshots del showcase para revisión
- [ ] **1.4.4** Crear `qa-checklist.md` con checklist firmado

### 1.5 Gate F1 — Aprobación cliente
- [ ] **1.5.1** Presentar las 4 opciones al cliente
- [ ] **1.5.2** Recoger feedback documentado
- [ ] **1.5.3** Cliente selecciona opción ganadora
- [ ] **1.5.4** Documentar aprobación en PROJECT-TRACKING
- [ ] **1.5.5** GATE F1 APROBADO ✅

---

## F2 — Research

**Objetivo**: Analizar el sector y los competidores para identificar oportunidades de diferenciación y patrones del mercado.

### 2.1 Identificar competidores
- [ ] **2.1.1** Listar 10 competidores directos locales (Barcelona)
- [ ] **2.1.2** Listar 5 competidores indirectos (referentes visuales)
- [ ] **2.1.3** Priorizar top 9 para análisis en profundidad

### 2.2 Capturar screenshots
- [ ] **2.2.1** Capturar screenshot de homepage de cada competidor (sin cookies)
- [ ] **2.2.2** Capturar screenshot de sección "servicios" de cada uno
- [ ] **2.2.3** Capturar screenshot de sección "portfolio/proyectos" de cada uno
- [ ] **2.2.4** Capturar screenshot de sección "contacto" de cada uno
- [ ] **2.2.5** Limpiar banners de cookies con DevTools antes de capturar
- [ ] **2.2.6** Nombrar archivos `01-09.png` con número + nombre competidor
- [ ] **2.2.7** Subir a `DOCS/F2/competitors/`

### 2.3 Análisis de cada competidor
- [ ] **2.3.1** Analizar H1, propuesta de valor y claim principal
- [ ] **2.3.2** Analizar paleta de colores y tipografía
- [ ] **2.3.3** Analizar estructura de secciones (cuántas y cuáles)
- [ ] **2.3.4** Analizar CTAs primarios y secundarios
- [ ] **2.3.5** Analizar servicios ofrecidos (cobertura vs nichos)
- [ ] **2.3.6** Analizar presencia de testimonios / reviews
- [ ] **2.3.7** Analizar SEO on-page (title, meta, H1, schema)
- [ ] **2.3.8** Analizar precio (si lo publican o no)

### 2.4 Análisis SEO del sector
- [ ] **2.4.1** Identificar 5 keywords principales del sector
- [ ] **2.4.2** Identificar 10 keywords long-tail
- [ ] **2.4.3** Analizar densidad de keywords en competidores
- [ ] **2.4.4** Identificar keyword gaps (oportunidades)

### 2.5 Análisis de servicios y pricing
- [ ] **2.5.1** Listar tipos de reformas más comunes en el sector
- [ ] **2.5.2** Investigar rangos de precios (si son públicos)
- [ ] **2.5.3** Identificar servicios diferenciadores (lo que pocos ofrecen)
- [ ] **2.5.4** Documentar si los competidores publican pricing

### 2.6 Análisis de UI patterns
- [ ] **2.6.1** Identificar patrones comunes de hero section
- [ ] **2.6.2** Identificar patrones comunes de servicios
- [ ] **2.6.3** Identificar patrones de portfolio / proyectos
- [ ] **2.6.4** Identificar patrones de FAQ
- [ ] **2.6.5** Identificar patrones de contacto / lead form

### 2.7 Documento de hallazgos
- [ ] **2.7.1** Sintetizar insights clave del análisis
- [ ] **2.7.2** Listar oportunidades de diferenciación
- [ ] **2.7.3** Listar amenazas (qué hace muy bien la competencia)
- [ ] **2.7.4** Escribir `research.md` con todos los hallazgos
- [ ] **2.7.5** Crear HTML visual con hallazgos (`research-findings.html`)

---

## F3 — Strategy

**Objetivo**: Convertir los insights de F1 y F2 en una estrategia concreta: wireframes, SEO plan, user flows y cliente data artefact.

### 3.1 Wireframes sin estilo (estructura pura)
- [ ] **3.1.1** Wireframe Desktop (1440px) con outline de cada sección
- [ ] **3.1.2** Wireframe Tablet (768-1024px) con adaptación de grids a 2 columnas
- [ ] **3.1.3** Wireframe Mobile (390px) con stack vertical + hamburger
- [ ] **3.1.4** Wireframe debe incluir las 11 secciones base de la landing
- [ ] **3.1.5** Wireframe debe mostrar los 3 segmentos (Particulares / Comunidades / Empresas)
- [ ] **3.1.6** Wireframe debe mostrar card destacado de Comunidades en sección Segmentos
- [ ] **3.1.7** Wireframe debe mostrar WhatsApp flotante en todas las vistas
- [ ] **3.1.8** Anotaciones: indicar dónde va cada componente (card, form, testimonial, etc.)

### 3.2 SEO on-page plan
- [ ] **3.2.1** Definir meta title (50-60 caracteres, keyword principal al inicio)
- [ ] **3.2.2** Definir meta description (150-160 caracteres, incluye CTA)
- [ ] **3.2.3** Definir jerarquía H1/H2/H3 por sección
- [ ] **3.2.4** Identificar keyword target principal
- [ ] **3.2.5** Lista de keywords secundarias
- [ ] **3.2.6** Lista de keywords long-tail
- [ ] **3.2.7** Definir alt texts para imágenes
- [ ] **3.2.8** Definir schema markup (Organization, LocalBusiness, etc.)
- [ ] **3.2.9** Escribir `seo-plan.md`

### 3.3 User flow / flujo de conversión
- [ ] **3.3.1** Definir journey del usuario Particular (llega → CTA → contacto)
- [ ] **3.3.2** Definir journey del usuario Comunidad (llega → CTA → contacto)
- [ ] **3.3.3** Definir journey del usuario Empresa (llega → CTA → contacto)
- [ ] **3.3.4** Identificar puntos de fricción y cómo resolverlos
- [ ] **3.3.5** Definir micro-conversiones intermedias (WhatsApp click, scroll depth)
- [ ] **3.3.6** Escribir `user-flow.md`

### 3.4 Stack técnico final
- [ ] **3.4.1** Confirmar HTML5 semántico
- [ ] **3.4.2** Confirmar custom CSS variables (sin Tailwind)
- [ ] **3.4.3** Confirmar VanillaTilt para efectos hover
- [ ] **3.4.4** Confirmar JS vanilla (sin frameworks)
- [ ] **3.4.5** Decidir hosting (Netlify / Vercel / hosting cliente) — PENDIENTE F7
- [ ] **3.4.6** Plan de deployment (CI/CD o manual) — PENDIENTE F7

### 3.5 Mapa de secciones definitivo
- [ ] **3.5.1** Header con navegación
- [ ] **3.5.2** Hero con claim + CTA
- [ ] **3.5.3** Segmentos de cliente (3 columnas con Comunidades destacado)
- [ ] **3.5.4** Servicios destacados (6 cards)
- [ ] **3.5.5** Stats numéricas (4 números)
- [ ] **3.5.6** Proceso (4 pasos)
- [ ] **3.5.7** Portafolio (6 proyectos)
- [ ] **3.5.8** Testimonios (5 items)
- [ ] **3.5.9** FAQ (8 preguntas)
- [ ] **3.5.10** Formulario de contacto
- [ ] **3.5.11** Footer
- [ ] **3.5.12** Comunidades como card destacado en Segmentos

### 3.6 Decisión sobre Comunidades
- [ ] **3.6.1** Evaluar opción A: card destacado en Segmentos
- [ ] **3.6.2** Evaluar opción B: sub-página `/comunidades`
- [ ] **3.6.3** Documentar decisión con justificación
- [ ] **3.6.4** Documentar decisión final en PROJECT-TRACKING

### 3.7 Keywords target
- [ ] **3.7.1** Keyword principal (1)
- [ ] **3.7.2** Keywords secundarias (3-5)
- [ ] **3.7.3** Keywords long-tail (10-15)
- [ ] **3.7.4** Keywords Comunidades (3-5)
- [ ] **3.7.5** Keywords Empresas/Locales (3-5)
- [ ] **3.7.6** Keywords Particulares (3-5)

### 3.8 Gate F3 — Aprobación cliente de wireframes
- [ ] **3.8.1** Presentar 3 wireframes (desktop/tablet/mobile) al cliente
- [ ] **3.8.2** Recoger feedback
- [ ] **3.8.3** Aplicar cambios si son menores
- [ ] **3.8.4** Documentar aprobación
- [ ] **3.8.5** GATE F3 APROBADO ✅

### 3.X Cliente Data Artefact
- [ ] **3.X.1.1** Crear `client-data.json` con estructura completa de datos de empresa, servicios, FAQ, testimonios y portafolio
- [ ] **3.X.1.2** Datos mock para campos conocidos (servicios, FAQ genérico)
- [ ] **3.X.1.3** Placeholders `null` para campos pendientes del cliente
- [ ] **3.X.1.4** Incluir `checklist_datos_cliente` para tracking de qué falta

---

## F4 — Design System

**Objetivo**: Construir el sistema de diseño completo (tokens, componentes, graphic assets, spec docs) que servirá como "gating asset" para que F5 sea ensamblaje puro.

### 4.1 Theme tokens (PRIMERO)
- [ ] **4.1.1** Derivar escalas semánticas completas (`bg-brand`, `bg-overlay l1..l4`, `border-neutral l1..l3`, `text-default..disabled`, status info/success/warning/error)
- [ ] **4.1.2** Definir typography scale completa (heading-1..6, body-base/sm/xs, caption, code, metric con family+size+line-height+weight+letter-spacing)
- [ ] **4.1.3** Definir spacing scale (spacer-2..64)
- [ ] **4.1.4** Definir radius scale (radius-2..32 + radius-full + semantic aliases)
- [ ] **4.1.5** Definir shadow scale (shadow-card, shadow-hover, shadow-modal)
- [ ] **4.1.6** Definir motion scale (duration-fast 120ms, duration-base 200ms, duration-slow 300ms + easings + `prefers-reduced-motion`)
- [ ] **4.1.7** Definir breakpoints variables para JS
- [ ] **4.1.8** Escribir `theme/tokens.css` (source of truth) y `theme/tokens.json` (machine-readable)
- [ ] **4.1.9** Escribir `theme/scaffold.css` (reset, tipografía, layout helpers compartidos)
- [ ] **4.1.10** Escribir `theme/aliases.css` solo si hace falta compatibilidad legacy
- [ ] **4.1.11** Verificar que ningún `#hex` aparezca en `components.css` que no esté en `tokens.css`

### 4.2 Components (clase `.ds-*` con contrato JSON)
- [ ] **4.2.1** `components/index.json` — whitelist del proyecto
- [ ] **4.2.2** Por cada componente: contrato JSON (`tokensConsumed`, `domAnatomy`, `variants`, `states`, `sizes`, `doNotInvent`) + CSS en `components.css`
- [ ] **4.2.3** Componentes base: Hero, Button, Form inputs (text/email/tel/textarea/select/checkbox/radio/switch)
- [ ] **4.2.4** Componentes card: service, portfolio, testimonial, stat, process-step
- [ ] **4.2.5** Componentes layout: Header, Segmentos, Servicios, Stats, Proceso, Portafolio, Testimonios, FAQ, Form contacto, Footer
- [ ] **4.2.6** Componentes interactivo: WhatsApp float, FAQ accordion, mobile nav
- [ ] **4.2.7** Componentes auxiliares: Tag, Alert, Avatar, Breadcrumb
- [ ] **4.2.8** Regla: si un elemento aparece 2+ veces en la wireframe F3, va como componente. Si aparece 1 vez, inline hasta segunda aparición

### 4.3 Preview por componente
- [ ] **4.3.1** Generar `preview/component-{slug}.html` para cada componente, mostrando TODAS sus variantes y estados renderizados
- [ ] **4.3.2** Verificar que cada preview es navegable y muestra todos los tokens consumidos

### 4.4 UI kit landing (showcase cliente)
- [ ] **4.4.1** `ui_kits/landing/index.html` — ensamblaje completo de las 11 secciones con los componentes reales (no wireframe, no mockup gris)
- [ ] **4.4.2** Showcase navegable que demuestra el look & feel final antes de F5
- [ ] **4.4.3** Capturar screenshots para revisión con cliente

### 4.5 Graphic assets
- [ ] **4.5.1** Logo en SVG — recibir del cliente + generar variantes de color según tokens
- [ ] **4.5.2** Logo: 5 variantes transparentes (default/inverted/white/orange/negative)
- [ ] **4.5.3** Favicons representados en design-system.html (PNG a generar en F5/F7: 16x16, 32x32, 180x180 Apple touch)
- [ ] **4.5.4** OG image 1200×630 (placeholder + versión final con fotos reales en F7)
- [ ] **4.5.5** Bundle de fotos marca en `graphic/photos/` (cuando cliente facilite)
- [ ] **4.5.6** SVGs propios del proyecto en `graphic/icons/` (NO emojis) — iconos de teléfono, mail, whatsapp, check, arrow, chevron, location, menu, close, etc.
- [ ] **4.5.7** README con tabla de uso por variante de logo

### 4.6 Spec docs
- [ ] **4.6.1** `spec/spacing-scale.md` — cuándo usar cada nivel
- [ ] **4.6.2** `spec/breakpoints.md` — mobile/tablet/desktop con qué cambia en cada uno
- [ ] **4.6.3** `spec/motion.md` — duraciones, translate máximo 4px, escala max 1.05, `prefers-reduced-motion`
- [ ] **4.6.4** `spec/accessibility.md` — checklist WCAG AA con contraste pares críticos
- [ ] **4.6.5** `spec/iconography.md` — solo SVGs locales, 16/14/24 px, `currentColor`

### 4.7 HTML entregable cliente
- [ ] **4.7.1** `design-system.html` — HTML único autocontenido con 4 tabs (radio buttons + CSS sibling selector, sin JS, sin CDN)
- [ ] **4.7.2** Tab 1 Theme: color (sections bg-brand/bg/border/icon/text/status) + typography scale + spacing scale + radius scale + shadow scale
- [ ] **4.7.3** Tab 2 Components: catálogo interactivo de 18 componentes con nombre + descripción + HTML copy-pasteable + render en todas las variantes + lista de tokens consumidos
- [ ] **4.7.4** Tab 3 Graphic: logo (5 variantes) + favicons + OG image + SVGs
- [ ] **4.7.5** Tab 4 Design Spec: spacing + breakpoints + motion + accesibilidad + iconografía + brand color discipline + card composition

### 4.8 Task board F5 + doc interna
- [ ] **4.8.1** `task-board-f5.md` — orden de ensamblaje F5 con decisiones arquitectónicas cerradas
- [ ] **4.8.2** `design-system.md` — índice interno del paquete + decisiones tomadas en F4 + mapa de archivos

### 4.9 Logo real del cliente (cuando se recibe)
- [ ] **4.9.1** Recibir logo del cliente
- [ ] **4.9.2** Mover a `DOCS/F4/graphic/logo/logo-symbol.svg`
- [ ] **4.9.3** Generar 5 variantes de color (default/inverted/white/orange/negative)
- [ ] **4.9.4** Eliminar path blanco de fondo → SVG 100% transparente
- [ ] **4.9.5** Actualizar SVGs inline en `design-system.html` (sección Logo, favicons, OG image)
- [ ] **4.9.6** Crear README-logo.md con tabla de uso por variante
- [ ] **4.9.7** Actualizar `header.json` y `footer.json` con `assets[]` + `logoUsage` (variants + selectionRule)
- [ ] **4.9.8** GATE — Aprobación cliente de las convenciones del logo

### 4.10 Gate F4 final
- [ ] **4.10.1** Logo real del cliente integrado en 5 variantes transparentes
- [ ] **4.10.2** Tema coherente con opción de diseño ganadora
- [ ] **4.10.3** 18 componentes documentados cubren todos los elementos del wireframe F3
- [ ] **4.10.4** UI kit showcase sirve como preview de F5
- [ ] **4.10.5** Spec rules (spacing, breakpoints, motion, a11y, iconografía) documentados
- [ ] **4.10.6** Convenciones del logo APROBADAS
- [ ] **4.10.7** GATE F4 APROBADO ✅

---

## F5 — Execute

**Objetivo**: Ensamblar la landing completa usando el design system de F4 como catálogo de componentes. El resultado debe pasar todos los criterios de ✅.

### Decisiones arquitectónicas cerradas (heredadas de revisión pre-F5)

- **CSS puro con variables** — sin Tailwind, sin build step. Usar `theme/tokens.css` directamente
- **Comunidades** = card destacado dentro de Segmentos (NO sección dedicada)
- **Logo** = 5 variantes transparentes con colores tokens (`#2c3e50` + `#d35400`)

### Sprint 0 — Prep (ANTES de codear)
- [ ] **0.1** Solicitar al cliente datos mock pendientes en `DOCS/F3/client-data.json`:
  - [ ] Teléfono real y WhatsApp
  - [ ] Dirección completa (calle + número + CP)
  - [ ] Email real
  - [ ] Stats numéricas (años experiencia, reformas completadas, clientes satisfechos, equipo)
  - [ ] 5 testimonios con nombre + foto (o permiso para usar placeholder)
  - [ ] Mínimo 3 fotos de proyectos reales (CRÍTICO: 1 de Comunidades)
  - [ ] URLs redes sociales (si existen)
- [ ] **0.2** Crear estructura de carpetas del proyecto final:
  ```
  landing/
  ├── index.html
  ├── 404.html
  ├── robots.txt
  ├── sitemap.xml
  ├── css/styles.css
  ├── js/{main,whatsapp,form-handler}.js
  └── graphic/{logo,icons}/
  ```

### Sprint 1 — Estructura HTML + CSS
- [ ] **1.1** Crear `index.html` con estructura semántica de 11 secciones + preconnect Google Fonts
- [ ] **1.2** Crear `css/styles.css` con `@import` de tokens.css + scaffold.css + components.css
- [ ] **1.3** Crear `js/main.js` con VanillaTilt init + FAQ accordion + mobile nav toggle + header scroll shadow
- [ ] **1.4** Crear `js/whatsapp.js` con click tracking + pre-filled message desde client-data.json
- [ ] **1.5** Crear `js/form-handler.js` con validación inline + submit simulation
- [ ] **1.6** Crear `404.html` con link a home + mismo header/footer
- [ ] **1.7** Crear `robots.txt` + `sitemap.xml`

### Sprint 2 — Header + Hero
- [ ] **2.1** Header: sticky top, logo con variante según fondo, nav (6 links + teléfono + CTA), hamburger mobile, drawer funcional
- [ ] **2.2** Logo en header: aplicar convenciones (transparencia + nombre como HTML)
- [ ] **2.3** Hero: H1 con claim diferenciador, subtitle, 2 CTAs (primary + ghost), imagen placeholder 16/9
- [ ] **2.4** Skip-to-content link (accesibilidad)
- [ ] **2.5** Responsive: tablet (768px) + mobile (390px) breakpoints

### Sprint 3 — Secciones de contenido
- [ ] **3.1** Segmentos: 3 cards (Particulares, Comunidades destacado, Empresas). Comunidades con borde accent + badge
- [ ] **3.2** Servicios: grid 4→2→1 cols. 6 cards con icono SVG + título + descripción + arrow
- [ ] **3.3** Stats: 4 números desde client-data.json. Si null → placeholder "—", NUNCA inventar
- [ ] **3.4** Proceso: 4 pasos con números + línea conectora (desktop). Línea desaparece en mobile
- [ ] **3.5** Portfolio: grid 3 cols + filtros + 6 cards. Imagen placeholder si fotos null. VanillaTilt en hover
- [ ] **3.6** Testimonios: grid 3+2 (3 arriba, 2 centrados abajo). 5 testimonios. Avatar/nombre placeholder si null

### Sprint 4 — Interactivo
- [ ] **4.1** FAQ: accordion con 8 items. ARIA (aria-expanded, aria-controls). Chevron animado. Solo uno abierto a la vez
- [ ] **4.2** Formulario contacto: 2 cols desktop (Nombre+Tel / Email+Tipo) → 1 col mobile. Textarea full-width. Checkbox privacidad required
- [ ] **4.3** Validación JS inline: required + email format + tel format + error messages con aria-invalid
- [ ] **4.4** Form submit: simulación (console.log + success message) hasta tener backend real. Loading state

### Sprint 5 — Footer + Floating
- [ ] **5.1** Footer: 4 columnas (brand+tagline, Servicios, Empresa, Contacto) + social icons (ocultar si todas null) + legal + copyright
- [ ] **5.2** WhatsApp floating button: fixed bottom-right (24px), animación pulse, pre-filled mensaje
- [ ] **5.3** Back-to-top button: fixed bottom-right encima del WhatsApp (offset 80px), aparece tras scroll > 400px

### Sprint 6 — SEO + Meta + Datos estructurados
- [ ] **6.1** Meta tags: title (50-60), description (150-160), og:title, og:description, og:image, og:url, og:type, twitter:card, theme-color
- [ ] **6.2** Structured data: LocalBusiness JSON-LD con nombre, dirección, teléfono, horarios, geo, servicios, área
- [ ] **6.3** Canonical URL
- [ ] **6.4** Favicons: 16x16, 32x32, Apple touch icon 180x180 desde logo-symbol.svg
- [ ] **6.5** Open Graph image 1200x630 (placeholder en F5, final en F7 con fotos reales)

### Sprint 7 — Checkpoint a mitad de F5
- [ ] **7.1** Revisar landing renderizada en navegador desktop (1440px)
- [ ] **7.2** Revisar tablet (768px)
- [ ] **7.3** Revisar mobile (390px)
- [ ] **7.4** Verificar contenido dinámico desde client-data.json
- [ ] **7.5** Feedback temprano al cliente antes de continuar (opcional)

### Sprint 8 — Revisión + Fixes finales
- [ ] **8.1** Verificar cero hex hardcoded fuera de `theme/tokens.css` (grep -rE '#[0-9a-fA-F]{3,6}' css/ index.html)
- [ ] **8.2** Verificar contraste WCAG AA en pares críticos con axe DevTools. Cero issues serious/critical
- [ ] **8.3** Probar breakpoints con DevTools responsive mode. Capturar screenshots para QA
- [ ] **8.4** Validar ARIA en FAQ, navegación, form (axe). Cero issues
- [ ] **8.5** Verificar focus visible en todos los interactivos (Tab por toda la página)
- [ ] **8.6** Test de `prefers-reduced-motion` (DevTools → Rendering → Emulate)
- [ ] **8.7** Lighthouse ≥ 90 en Performance, Accessibility, Best Practices, SEO

### Criterios de ✅ para F5
- [ ] Landing completa visible en `index.html`
- [ ] Lighthouse ≥ 90 en las 4 categorías
- [ ] WCAG AA en todos los textos (axe: 0 issues serious/critical)
- [ ] Todos los CTAs funcionales (`mailto:`, `tel:`, `https://wa.me/`)
- [ ] Form con validación JS funcionando (errores visibles + accesibilidad)
- [ ] Accordion FAQ con ARIA correcto
- [ ] Mobile nav drawer funcional (abre/cierra, focus trap, ESC cierra)
- [ ] VanillaTilt en portfolio cards (desktop, no mobile)
- [ ] Cero console errors ni warnings
- [ ] Cero hex hardcoded fuera de `theme/tokens.css`
- [ ] Datos desde `client-data.json` — ningún contenido inventado
- [ ] Logo con convenciones aprobadas

---

## F6 — QA

**Objetivo**: Hacer QA exhaustivo cross-device, cross-browser y de accesibilidad antes de entregar.

### 6.1 Cross-browser testing
- [ ] **6.1.1** Chrome (última versión) en desktop
- [ ] **6.1.2** Chrome en Android
- [ ] **6.1.3** Safari (última versión) en macOS
- [ ] **6.1.4** Safari en iOS
- [ ] **6.1.5** Firefox (última versión) en desktop
- [ ] **6.1.6** Edge (última versión) en desktop

### 6.2 Cross-device testing
- [ ] **6.2.1** Mobile 375px (iPhone SE)
- [ ] **6.2.2** Mobile 390px (iPhone 12/13/14)
- [ ] **6.2.3** Mobile 428px (iPhone Pro Max)
- [ ] **6.2.4** Tablet 768px (iPad portrait)
- [ ] **6.2.5** Tablet 1024px (iPad landscape)
- [ ] **6.2.6** Desktop 1280px
- [ ] **6.2.7** Desktop 1440px
- [ ] **6.2.8** Desktop 1920px

### 6.3 Accessibility audit (WCAG AA)
- [ ] **6.3.1** axe DevTools — cero issues serious/critical
- [ ] **6.3.2** Lighthouse Accessibility ≥ 95
- [ ] **6.3.3** Contraste de texto ≥ 4.5:1 (texto normal) / ≥ 3:1 (texto grande)
- [ ] **6.3.4** Navegación con teclado completa (Tab, Shift+Tab, Enter, ESC)
- [ ] **6.3.5** Screen reader test (VoiceOver macOS / NVDA Windows)
- [ ] **6.3.6** Focus visible en todos los elementos interactivos
- [ ] **6.3.7** ARIA labels correctos en todos los componentes interactivos

### 6.4 Performance audit
- [ ] **6.4.1** Lighthouse Performance ≥ 90
- [ ] **6.4.2** First Contentful Paint < 1.8s
- [ ] **6.4.3** Largest Contentful Paint < 2.5s
- [ ] **6.4.4** Cumulative Layout Shift < 0.1
- [ ] **6.4.5** Total Blocking Time < 200ms
- [ ] **6.4.6** Time to Interactive < 3.8s
- [ ] **6.4.7** Optimizar imágenes (formato WebP, lazy loading, srcset)

### 6.5 SEO audit
- [ ] **6.5.1** Lighthouse SEO ≥ 95
- [ ] **6.5.2** Meta title y description correctos
- [ ] **6.5.3** Open Graph tags correctos
- [ ] **6.5.4** Schema LocalBusiness validado en Google Rich Results Test
- [ ] **6.5.5** Canonical URL correcto
- [ ] **6.5.6** Sitemap.xml válido
- [ ] **6.5.7** Robots.txt correcto
- [ ] **6.5.8** Alt texts en todas las imágenes

### 6.6 Contenido y datos
- [ ] **6.6.1** Verificar que ningún contenido inventado (todo desde client-data.json)
- [ ] **6.6.2** Verificar que no hay lorem ipsum residual
- [ ] **6.6.3** Verificar que todos los placeholders null están manejados correctamente
- [ ] **6.6.4** Verificar enlaces internos (anchor links funcionan)
- [ ] **6.6.5** Verificar enlaces externos (no hay links rotos)

### 6.7 Formularios
- [ ] **6.7.1** Form de contacto envía correctamente (submit simulado en F5)
- [ ] **6.7.2** Validación JS funciona (errores visibles + accesibles)
- [ ] **6.7.3** Email y teléfono son obligatorios
- [ ] **6.7.4** Mensaje de éxito visible tras submit
- [ ] **6.7.5** Estados de error con aria-invalid

### 6.8 WhatsApp y CTAs
- [ ] **6.8.1** Botón flotante WhatsApp con mensaje pre-rellenado
- [ ] **6.8.2** Todos los teléfonos son `tel:` links funcionales
- [ ] **6.8.3** Todos los emails son `mailto:` links funcionales
- [ ] **6.8.4** WhatsApp links son `https://wa.me/` formato correcto

### 6.9 QA Report
- [ ] **6.9.1** Documentar todos los issues encontrados en `qa-checklist.md`
- [ ] **6.9.2** Categorizar issues (critical/serious/minor)
- [ ] **6.9.3** Aplicar fixes
- [ ] **6.9.4** Re-test después de fixes
- [ ] **6.9.5** Escribir `test-report.md` final

### 6.10 Gate F6 — QA aprobado
- [ ] **6.10.1** Cero issues critical
- [ ] **6.10.2** Cero issues serious
- [ ] **6.10.3** Issues minor documentados y aceptados
- [ ] **6.10.4** GATE F6 APROBADO ✅

---

## F7 — Delivery

**Objetivo**: Desplegar la landing en producción, entregar todo al cliente y dejar tutorial de mantenimiento.

### 7.1 Hosting y deployment
- [ ] **7.1.1** Decidir hosting (Netlify / Vercel / hosting cliente)
- [ ] **7.1.2** Configurar DNS y dominio (reformas360bnc.com)
- [ ] **7.1.3** Configurar SSL/HTTPS
- [ ] **7.1.4** Configurar redirects (www → no-www o viceversa)
- [ ] **7.1.5** Setup CI/CD (GitHub Actions / GitLab CI / manual)
- [ ] **7.1.6** Configurar auto-deploy desde rama `main`

### 7.2 Form backend
- [ ] **7.2.1** Decidir solución form backend (Formspree / Netlify Forms / backend propio / mailto)
- [ ] **7.2.2** Configurar endpoint de envío
- [ ] **7.2.3** Test de envío de formulario end-to-end
- [ ] **7.2.4** Configurar notificaciones por email al cliente

### 7.3 Analytics y tracking
- [ ] **7.3.1** Decidir solución analytics (Google Analytics 4 / Plausible / ninguno)
- [ ] **7.3.2** Configurar tracking de conversiones (WhatsApp clicks, form submits)
- [ ] **7.3.3** Configurar goals/events
- [ ] **7.3.4** Verificar que analytics funciona en producción

### 7.4 Cookies y privacidad
- [ ] **7.4.1** Decidir solución cookies banner (Cookiebot / OneTrust / custom)
- [ ] **7.4.2** Implementar banner de cookies
- [ ] **7.4.3** Escribir política de privacidad
- [ ] **7.4.4** Escribir aviso legal
- [ ] **7.4.5** Escribir política de cookies

### 7.5 Contenido final
- [ ] **7.5.1** Reemplazar placeholders con datos reales del cliente
- [ ] **7.5.2** Reemplazar fotos placeholder con fotos reales del cliente
- [ ] **7.5.3** Generar OG image final con fotos reales del cliente
- [ ] **7.5.4** Verificar que todos los teléfonos y emails son los reales

### 7.6 Performance y monitoring
- [ ] **7.6.1** Optimizar imágenes finales (WebP, lazy loading, srcset)
- [ ] **7.6.2** Minificar CSS y JS
- [ ] **7.6.3** Configurar cache headers
- [ ] **7.6.4** Configurar monitoring (uptime, errors)

### 7.7 Entrega al cliente
- [ ] **7.7.1** Capturar screenshots del sitio en producción
- [ ] **7.7.2** Crear tutorial de mantenimiento (`tutorial-mantenimiento.md`)
- [ ] **7.7.3** Documentar cómo actualizar contenido (client-data.json + regenerar)
- [ ] **7.7.4** Documentar cómo añadir nuevos testimonios/portfolio
- [ ] **7.7.5** Documentar cómo regenerar OG image
- [ ] **7.7.6** Entregar repositorio Git al cliente
- [ ] **7.7.7** Generar factura

### 7.8 Gate F7 — Entrega aprobada
- [ ] **7.8.1** Landing en producción
- [ ] **7.8.2** Todos los CTAs funcionando
- [ ] **7.8.3** Form backend enviando emails correctamente
- [ ] **7.8.4** Analytics tracking
- [ ] **7.8.5** Cliente valida entrega final
- [ ] **7.8.6** GATE F7 APROBADO ✅

---

## F8 — Learn

**Objetivo**: Hacer retrospectiva del proyecto para extraer learnings y actualizar templates.

### 8.1 Retrospectiva del proyecto
- [ ] **8.1.1** ¿Qué salió bien? (tiempos, decisiones, procesos)
- [ ] **8.1.2** ¿Qué salió mal? (retrabajos, bloqueos, malentendidos)
- [ ] **8.1.3** ¿Qué se puede mejorar? (procesos, comunicación, herramientas)
- [ ] **8.1.4** ¿Qué aprendimos sobre el cliente/sector?

### 8.2 Actualización de templates
- [ ] **8.2.1** Actualizar `agency-os` skill con learnings de F1-F8
- [ ] **8.2.2** Actualizar `landing-f4-design-system` con mejoras
- [ ] **8.2.3** Actualizar `landing-f5-execute` con mejoras
- [ ] **8.2.4** Crear nuevos skills si surgieron workflows no documentados
- [ ] **8.2.5** Actualizar este `TASKS-TEMPLATE.md` con mejoras

### 8.3 Métricas del proyecto
- [ ] **8.3.1** Tiempo total invertido por fase
- [ ] **8.3.2** Número de iteraciones por fase
- [ ] **8.3.3** Issues encontrados en QA vs fixes aplicados
- [ ] **8.3.4** Satisfacción del cliente (encuesta NPS)

### 8.4 Knowledge base
- [ ] **8.4.1** Documentar decisiones arquitectónicas clave y por qué se tomaron
- [ ] **8.4.2** Documentar pitfalls encontrados y cómo evitarlos en futuros proyectos
- [ ] **8.4.3** Guardar snippets de código reutilizables
- [ ] **8.4.4** Actualizar prompt templates si fue necesario

### 8.5 Cierre del proyecto
- [ ] **8.5.1** Archivo del proyecto en repositorio
- [ ] **8.5.2** Backup del repositorio
- [ ] **8.5.3** Comunicación final al cliente
- [ ] **8.5.4** Cierre financiero (factura cobrada)
- [ ] **8.5.5** GATE F8 CERRADO ✅

---

## Resumen de gates de aprobación

| Gate | Fase | Criterio principal |
|------|------|--------------------|
| GATE F1 | F1 → F2 | Cliente selecciona opción de diseño ganadora |
| GATE F2 | F2 → F3 | Análisis de competidores completo + insights documentados |
| GATE F3 | F3 → F4 | Cliente aprueba wireframes finales |
| GATE F4 | F4 → F5 | Cliente aprueba design system completo + convenciones del logo |
| GATE F5 | F5 → F6 | Landing completa + criterios de ✅ cumplidos |
| GATE F6 | F6 → F7 | QA aprobado sin issues critical/serious |
| GATE F7 | F7 → F8 | Cliente valida entrega final en producción |
| GATE F8 | F8 cerrado | Retrospectiva + templates actualizados |

---

## Convenciones de uso de esta plantilla

1. **Copia este archivo** al inicio de cada proyecto nuevo
2. **Renombra** a `TASKS-{nombre-proyecto}.md`
3. **Personaliza** las fases según el proyecto (no todos los proyectos necesitan las 8 fases)
4. **Marca estados** según avanzas: `[ ]` → `[~]` → `[x]`
5. **Marca bloqueos** con `[!]` y describe el bloque en un comentario
6. **Marca dudas** con `[?]` y pregunta al cliente/equipo
7. **Genera estadísticas** al final: `grep -c "\[ \]" TASKS-*.md` para contar pendientes

---

*Plantilla de tareas — Landing Page Reformas 360 BNC — generada 2026-07-01*
*Basada en metodología agency-os + aprendizajes del proyecto real*