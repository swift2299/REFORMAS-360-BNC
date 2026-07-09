# Inventario de textos — Landing Reformas 360 BNC

> **Proposito:** guia de referencia rapida para localizar cualquier texto visible de la landing
> (`landing/index.html` + `landing/i18n/*.json`) y saber donde editarlo. Generado automaticamente
> a partir del codigo real, no de suposiciones. Cualquier edicion de copy debe quedar reflejada aqui
> en la siguiente regeneracion del inventario.

---

## Indice

1. [Como se genera este documento](#como-se-genera-este-documento)
2. [Estructura del copy en el repo](#estructura-del-copy-en-el-repo)
3. [Resumen rapido](#resumen-rapido)
4. [Inventario por seccion](#inventario-por-seccion)
5. [Textos duplicados (misma clave, varias ubicaciones)](#textos-duplicados-misma-clave-varias-ubicaciones)
6. [Cambios tipicos](#cambios-tipicos)
7. [Como regenerar el inventario](#como-regenerar-el-inventario)

---

## Como se genera este documento

Extractor one-shot en Python (sin dependencias externas) que vive en `landing/_inv_*.py` y se ha borrado tras generar este fichero. Pasos:

1. Lee `landing/index.html` y detecta todos los atributos `data-i18n` y `data-i18n-attr`.
2. Resuelve cada clave contra `landing/i18n/mensajes-es.json`, `mensajes-ca.json`, `mensajes-en.json`.
3. Captura textos fuera del i18n: `<title>`, `<meta description / og:* / twitter:*>`, y campos de copy de los `<script type="application/ld+json">`.
4. Agrupa por seccion visual (Hero, Segmentos, Servicios, etc.) y vuelca este `.md`.

> **Limitacion:** el extractor NO cubre el copy que se inyecta desde `landing/js/*.js` en runtime
> (mensajes dinamicos del formulario, mensajes de error JS, toasts del WhatsApp, etc.). Esos viven en
> `js/form-handler.js` y `js/whatsapp.js` directamente y deben editarse ahi.

---

## Estructura del copy en el repo

| Origen | Donde | Como se edita |
|---|---|---|
| Textos del body (la mayoria) | `landing/i18n/mensajes-{es,ca,en}.json` | Modificar el JSON y traducir en los 3 archivos |
| Meta tags y `<title>` | `landing/index.html` (lineas 1-50) | Editar directamente el HTML |
| Open Graph / Twitter Card | `landing/index.html` (lineas 23-39) | Editar directamente el HTML |
| Schema JSON-LD (Organization, LocalBusiness, FAQ, etc.) | `landing/index.html` (lineas ~60-140) | Editar el bloque JSON embebido |
| Textos legales (`aviso-legal.html`, etc.) | `landing/legal/{ca,en,es}/*.html` | Cada idioma en su carpeta |
| Textos del cliente (Stats, FAQ array, portfolio) | `DOCS/F3/client-data.json` (F3 cerrado) | Solicitar actualizacion al cliente |
| Mensajes dinamicos de JS (errores form, WhatsApp) | `landing/js/form-handler.js`, `landing/js/whatsapp.js` | Editar el JS correspondiente |

> **REGLA DE ORO:** si un texto aparece en `landing/index.html` con atributo `data-i18n="algo"`,
> **NO** se modifica directamente en el HTML. El HTML solo guarda el fallback en ES.
> La fuente de verdad es `mensajes-es.json` (y sus hermanos `ca`/`en`).

---

## Resumen rapido

- **Entradas i18n detectadas:** 208
- **Claves unicas (sin duplicados):** 190
- **Claves con traduccion pendiente (faltan ES/CA/EN):** 0
- **Entradas meta/SEO (no i18n):** 31
- **Claves con texto duplicado en varias ubicaciones:** 14

### Claves con duplicados

Suelen ser el mismo texto que aparece en cabecera desktop + drawer mobile, o una entrada repetida en cada card (testimonios). Esto es **esperado**, no un bug.

| Clave | Ocurrencias | Lineas (HTML) |
|---|---|---|
| `header.ctaLabel` | 2 | L236, L321 |
| `header.langOptionCa` | 2 | L259, L304 |
| `header.langOptionEn` | 2 | L263, L308 |
| `header.langOptionEs` | 2 | L255, L300 |
| `header.langSelectorLabel` | 2 | L245, L290 |
| `header.logoName` | 2 | L224, L1002 |
| `header.nav.contacto` | 2 | L233, L319 |
| `header.nav.faq` | 2 | L232, L318 |
| `header.nav.portfolio` | 2 | L230, L316 |
| `header.nav.proceso` | 2 | L231, L317 |
| `header.nav.segmentos` | 2 | L228, L314 |
| `header.nav.servicios` | 2 | L229, L315 |
| `portfolio.types.comunidades` | 2 | L644, L692 |
| `testimonios.ratingAriaLabel` | 6 | L720, L741, L762, L783, L804, L826 |

---

## Inventario por seccion

### Head — title

_Entradas: 1._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `title` | meta/SEO | — | L14 | Reformas Integrales en Barcelona \| Reformas 360 BNC | Reformas Integrales en Barcelona \| Reformas 360 BNC | (no aplica · sólo ES) | (no aplica · sólo ES) |

### Head — meta

_Entradas: 1._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `description` | meta/SEO | — | L8 | Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantía escrita. Expertos en Comunidades. Presupuest | Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantía escrita. Expertos en Com | (no aplica · sólo ES) | (no aplica · sólo ES) |

### Head — Open Graph

_Entradas: 3._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `og:title` | meta/SEO | — | L26 | Reformas Integrales en Barcelona \| Reformas 360 BNC | Reformas Integrales en Barcelona \| Reformas 360 BNC | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 2 | `og:description` | meta/SEO | — | L27 | Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantía escrita. | Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantía escrita. | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 3 | `og:image:alt` | meta/SEO | — | L31 | Reformas 360 BNC — Empresa de reformas integrales en Barcelona | Reformas 360 BNC — Empresa de reformas integrales en Barcelona | (no aplica · sólo ES) | (no aplica · sólo ES) |

### Head — Twitter Card

_Entradas: 2._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `twitter:title` | meta/SEO | — | L37 | Reformas Integrales en Barcelona \| Reformas 360 BNC | Reformas Integrales en Barcelona \| Reformas 360 BNC | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 2 | `twitter:description` | meta/SEO | — | L38 | Empresa de reformas integrales en Barcelona. Equipo propio y garantía escrita. | Empresa de reformas integrales en Barcelona. Equipo propio y garantía escrita. | (no aplica · sólo ES) | (no aplica · sólo ES) |

### Schema JSON-LD

_Entradas: 24._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `name` | meta/SEO | — | L— | Reformas 360 BNC | Reformas 360 BNC | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 2 | `description` | meta/SEO | — | L— | Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantía escrita. | Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantía escrita. | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 3 | `contactPoint.telephone` | meta/SEO | — | L— | +34-93-123-45-67 | +34-93-123-45-67 | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 4 | `name` | meta/SEO | — | L— | Reformas 360 BNC | Reformas 360 BNC | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 5 | `telephone` | meta/SEO | — | L— | +34-93-123-45-67 | +34-93-123-45-67 | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 6 | `email` | meta/SEO | — | L— | info@reformas360bnc.com | info@reformas360bnc.com | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 7 | `address.streetAddress` | meta/SEO | — | L— | Carrer de Girona 75 | Carrer de Girona 75 | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 8 | `address.addressLocality` | meta/SEO | — | L— | Barcelona | Barcelona | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 9 | `address.postalCode` | meta/SEO | — | L— | 08010 | 08010 | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 10 | `address.addressRegion` | meta/SEO | — | L— | Barcelona | Barcelona | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 11 | `address.addressCountry` | meta/SEO | — | L— | ES | ES | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 12 | `areaServed.0.name` | meta/SEO | — | L— | Barcelona | Barcelona | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 13 | `areaServed.1.name` | meta/SEO | — | L— | L'Hospitalet de Llobregat | L'Hospitalet de Llobregat | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 14 | `areaServed.2.name` | meta/SEO | — | L— | Badalona | Badalona | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 15 | `areaServed.3.name` | meta/SEO | — | L— | Santa Coloma de Gramenet | Santa Coloma de Gramenet | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 16 | `areaServed.4.name` | meta/SEO | — | L— | Sant Adrià de Besòs | Sant Adrià de Besòs | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 17 | `mainEntity.0.name` | meta/SEO | — | L— | ¿Cuánto cuesta una reforma integral en Barcelona? | ¿Cuánto cuesta una reforma integral en Barcelona? | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 18 | `mainEntity.1.name` | meta/SEO | — | L— | ¿Cuánto tiempo tarda una reforma integral? | ¿Cuánto tiempo tarda una reforma integral? | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 19 | `mainEntity.2.name` | meta/SEO | — | L— | ¿Trabajáis con personal propio o subcontratáis? | ¿Trabajáis con personal propio o subcontratáis? | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 20 | `mainEntity.3.name` | meta/SEO | — | L— | ¿Ofrecéis garantía en los trabajos? | ¿Ofrecéis garantía en los trabajos? | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 21 | `mainEntity.4.name` | meta/SEO | — | L— | ¿Hacéis reformas en Comunidades de vecinos? | ¿Hacéis reformas en Comunidades de vecinos? | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 22 | `mainEntity.5.name` | meta/SEO | — | L— | ¿Qué zonas de Barcelona cubrís? | ¿Qué zonas de Barcelona cubrís? | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 23 | `mainEntity.6.name` | meta/SEO | — | L— | ¿Cómo es el proceso para pedir un presupuesto? | ¿Cómo es el proceso para pedir un presupuesto? | (no aplica · sólo ES) | (no aplica · sólo ES) |
| 24 | `mainEntity.7.name` | meta/SEO | — | L— | ¿Puedo ver ejemplos de reformas que hayáis hecho? | ¿Puedo ver ejemplos de reformas que hayáis hecho? | (no aplica · sólo ES) | (no aplica · sólo ES) |

### Header — skip-link

_Entradas: 1._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `header.skipLink` | i18n-text | a | L216 | Saltar al contenido principal | Saltar al contenido principal | Saltar al contingut principal | Skip to main content |

### Header — logo + nav

_Entradas: 9._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `header.logoAriaLabel` | i18n-attr | aria-label | L222 | Reformas 360 BNC — Inicio | Reformas 360 BNC — Inicio | Reformes 360 BNC — Inici | Reformas 360 BNC — Home |
| 2 | `header.logoName` | i18n-text | span | L224 | Reformas 360 BNC | Reformas 360 BNC | Reformes 360 BNC | Reformas 360 BNC |
| 3 | `header.nav.segmentos` | i18n-text | a | L228 | Soluciones | Soluciones | Solucions | Solutions |
| 4 | `header.nav.servicios` | i18n-text | a | L229 | Servicios | Servicios | Serveis | Services |
| 5 | `header.nav.portfolio` | i18n-text | a | L230 | Proyectos | Proyectos | Projectes | Projects |
| 6 | `header.nav.proceso` | i18n-text | a | L231 | Proceso | Proceso | Procés | Process |
| 7 | `header.nav.faq` | i18n-text | a | L232 | FAQ | FAQ | Preguntes | FAQ |
| 8 | `header.nav.contacto` | i18n-text | a | L233 | Contacto | Contacto | Contacte | Contact |
| 9 | `header.ctaLabel` | i18n-text | a | L236 | Presupuesto gratis | Presupuesto gratis | Pressupost gratuït | Free quote |

### Header — lang selector

_Entradas: 8._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `header.langSelectorLabel` | i18n-attr | aria-label | L245 | — | Cambiar idioma | Canviar idioma | Change language |
| 2 | `header.langOptionEs` | i18n-text | ? | L255 | Castellano</button> ⏎           </li> ⏎           <li role="presentation"> ⏎             <button type="button" class="lang-option" role="opt | Castellano | Castellano | Castellano |
| 3 | `header.langOptionCa` | i18n-text | ? | L259 | Català</button> ⏎           </li> ⏎           <li role="presentation"> ⏎             <button type="button" class="lang-option" role="option" | Català | Català | Català |
| 4 | `header.langOptionEn` | i18n-text | ? | L263 | English</button> ⏎           </li> ⏎         </ul> ⏎       </div> ⏎  ⏎       <button type="button" class="hamburger" data-i18n-attr="aria-la | English | English | English |
| 5 | `header.langSelectorLabel` | i18n-attr | aria-label | L290 | — | Cambiar idioma | Canviar idioma | Change language |
| 6 | `header.langOptionEs` | i18n-text | ? | L300 | Castellano</button> ⏎               </li> ⏎               <li role="presentation"> ⏎                 <button type="button" class="lang-optio | Castellano | Castellano | Castellano |
| 7 | `header.langOptionCa` | i18n-text | ? | L304 | Català</button> ⏎               </li> ⏎               <li role="presentation"> ⏎                 <button type="button" class="lang-option" r | Català | Català | Català |
| 8 | `header.langOptionEn` | i18n-text | ? | L308 | English</button> ⏎               </li> ⏎             </ul> ⏎           </div> ⏎         </div> ⏎         <nav class="drawer-nav" aria-label= | English | English | English |

### Header — mobile drawer

_Entradas: 10._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `header.hamburgerOpen` | i18n-attr | aria-label | L268 | Abrir menú | Abrir menú | Obrir menú | Open menu |
| 2 | `header.drawerMenuLabel` | i18n-attr | aria-label | L276 | Menú principal | Menú principal | Menú principal | Main menu |
| 3 | `header.drawerCloseAriaLabel` | i18n-attr | aria-label | L279 | Cerrar menú | Cerrar menú | Tancar menú | Close menu |
| 4 | `header.nav.segmentos` | i18n-text | a | L314 | Soluciones | Soluciones | Solucions | Solutions |
| 5 | `header.nav.servicios` | i18n-text | a | L315 | Servicios | Servicios | Serveis | Services |
| 6 | `header.nav.portfolio` | i18n-text | a | L316 | Proyectos | Proyectos | Projectes | Projects |
| 7 | `header.nav.proceso` | i18n-text | a | L317 | Proceso | Proceso | Procés | Process |
| 8 | `header.nav.faq` | i18n-text | a | L318 | FAQ | FAQ | Preguntes | FAQ |
| 9 | `header.nav.contacto` | i18n-text | a | L319 | Contacto | Contacto | Contacte | Contact |
| 10 | `header.ctaLabel` | i18n-text | a | L321 | Presupuesto gratis | Presupuesto gratis | Pressupost gratuït | Free quote |

### Hero

_Entradas: 11._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `hero.kickerNumber` | i18n-text | span | L340 | 347 | 347 | 347 | 347 |
| 2 | `hero.kickerLabel` | i18n-text | span | L341 | reformas entregadas en Barcelona | reformas entregadas en Barcelona | reformes entregades a Barcelona | renovations delivered in Barcelona |
| 3 | `hero.eyebrow` | i18n-text | span | L349 | Equipo propio en Barcelona desde 2014 | Equipo propio en Barcelona desde 2014 | Equip propi a Barcelona des del 2014 | In-house team in Barcelona since 2014 |
| 4 | `hero.title` | i18n-text | h1 | L352 | Reforma tu hogar <span class="ds-hero__title-accent">sin sorpresas</span> | Reforma tu hogar sin sorpresas | Reforma la teva llar sense sorpreses | Renovate your home without surprises |
| 5 | `hero.subtitle` | i18n-text | p | L357 | Más de 12 años y 347 reformas en Barcelona. Presupuesto cerrado, garantía escrita y equipo propio. | Más de 12 años y 347 reformas en Barcelona. Presupuesto cerrado, garantía escrita y equipo propio. | Més de 12 anys i 347 reformes a Barcelona. Pressupost tancat, garantia escrita i equip propi. | Over 12 years and 347 renovations in Barcelona. Fixed quote, written warranty and in-house team. |
| 6 | `hero.badges.0` | i18n-text | span | L367 | Presupuesto cerrado | Presupuesto cerrado | Pressupost tancat | Fixed quote |
| 7 | `hero.badges.1` | i18n-text | span | L373 | Garantía escrita | Garantía escrita | Garantia escrita | Written warranty |
| 8 | `hero.badges.3` | i18n-text | span | L385 | Sin intermediarios | Sin intermediarios | Sense intermediaris | No middlemen |
| 9 | `hero.ctaPrimary` | i18n-text | a | L390 | Pedir presupuesto gratis | Pedir presupuesto gratis | Demanar pressupost gratuït | Request a free quote |
| 10 | `hero.ctaSecondary` | i18n-text | a | L391 | Ver proyectos realizados ⏎               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"  | Ver proyectos realizados | Veure projectes realitzats | See completed projects |
| 11 | `hero.imageAlt` | i18n-attr | aria-label | L400 | Imagen de proyecto de reforma | Imagen de proyecto de reforma | Imatge de projecte de reforma | Renovation project image |

### Segmentos

_Entradas: 12._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `segmentos.title` | i18n-text | h2 | L417 | Soluciones para cada tipo de cliente | Soluciones para cada tipo de cliente | Solucions per a cada tipus de client | Solutions for every type of client |
| 2 | `segmentos.subtitle` | i18n-text | p | L418 | Adaptamos cada reforma a tu realidad: vivienda, comunidad o negocio. | Adaptamos cada reforma a tu realidad: vivienda, comunidad o negocio. | Adaptem cada reforma a la teva realitat: habitatge, comunitat o negoci. | We tailor every renovation to your reality: home, community or business. |
| 3 | `segmentos.items.particulares.title` | i18n-text | h3 | L425 | Particulares | Particulares | Particulars | Individuals |
| 4 | `segmentos.items.particulares.desc` | i18n-text | p | L426 | Reforma integral de pisos y casas con presupuesto cerrado y plazos por escrito. | Reforma integral de pisos y casas con presupuesto cerrado y plazos por escrito. | Reforma integral de pisos i cases amb pressupost tancat i terminis per escrit. | Full renovation of flats and houses with a fixed quote and written deadlines. |
| 5 | `segmentos.items.particulares.cta` | i18n-text | a | L427 | Ver servicios | Ver servicios | Veure serveis | See services |
| 6 | `segmentos.items.comunidades.badge` | i18n-text | span | L431 | Servicio destacado | Servicio destacado | Servei destacat | Featured service |
| 7 | `segmentos.items.comunidades.title` | i18n-text | h3 | L435 | Comunidades de vecinos | Comunidades de vecinos | Comunitats de veïns | Homeowners' associations |
| 8 | `segmentos.items.comunidades.desc` | i18n-text | p | L436 | Portales, fachadas, ascensores y zonas comunes con experiencia demostrable. | Portales, fachadas, ascensores y zonas comunes con experiencia demostrable. | Portals, façanes, ascensors i zones comunes amb experiència demostrable. | Portals, facades, lifts and common areas with proven experience. |
| 9 | `segmentos.items.comunidades.cta` | i18n-text | a | L437 | Ver más | Ver más | Veure més | See more |
| 10 | `segmentos.items.empresas.title` | i18n-text | h3 | L444 | Empresas y locales | Empresas y locales | Empreses i locals | Businesses and commercial premises |
| 11 | `segmentos.items.empresas.desc` | i18n-text | p | L445 | Reforma de oficinas y locales comerciales sin interrumpir tu actividad. | Reforma de oficinas y locales comerciales sin interrumpir tu actividad. | Reforma d'oficines i locals comercials sense interrompre la teva activitat. | Renovation of offices and commercial premises without disrupting your activity. |
| 12 | `segmentos.items.empresas.cta` | i18n-text | a | L446 | Ver servicios | Ver servicios | Veure serveis | See services |

### Servicios

_Entradas: 14._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `servicios.title` | i18n-text | h2 | L455 | Nuestros servicios | Nuestros servicios | Els nostres serveis | Our services |
| 2 | `servicios.subtitle` | i18n-text | p | L456 | Cubrimos todo el ciclo de la reforma, desde el proyecto hasta la entrega de llaves. | Cubrimos todo el ciclo de la reforma, desde el proyecto hasta la entrega de llaves. | Cobrim tot el cicle de la reforma, des del projecte fins al lliurament de claus. | We cover the full renovation cycle, from project to key handover. |
| 3 | `servicios.items.reforma-integral.title` | i18n-text | h3 | L464 | Reforma integral | Reforma integral | Reforma integral | Full renovation |
| 4 | `servicios.items.reforma-integral.desc` | i18n-text | p | L465 | Transformamos tu hogar al completo con presupuesto cerrado, proyecto y dirección de obra. | Transformamos tu hogar al completo con presupuesto cerrado, proyecto y dirección de obra. | Transformem el teu habitatge sencer amb pressupost tancat, projecte i direcció d'obra. | We transform your home with a fixed quote, project plan and site management. |
| 5 | `servicios.items.reforma-cocinas.title` | i18n-text | h3 | L476 | Reforma de cocinas | Reforma de cocinas | Reforma de cuines | Kitchen renovation |
| 6 | `servicios.items.reforma-cocinas.desc` | i18n-text | p | L477 | Diseño, derribo, instalaciones y mobiliario. Cocinas funcionales y con estilo. | Diseño, derribo, instalaciones y mobiliario. Cocinas funcionales y con estilo. | Disseny, enderroc, instal·lacions i mobiliari. Cuines funcionals i amb estil. | Design, demolition, installations and furniture. Functional, stylish kitchens. |
| 7 | `servicios.items.reforma-banos.title` | i18n-text | h3 | L488 | Reforma de baños | Reforma de baños | Reforma de banys | Bathroom renovation |
| 8 | `servicios.items.reforma-banos.desc` | i18n-text | p | L489 | Cambio de distribución, sanitarios nuevos, grifería y revestimientos de calidad. | Cambio de distribución, sanitarios nuevos, grifería y revestimientos de calidad. | Canvi de distribució, sanitaris nous, aixeteria i revestiments de qualitat. | New layout, new sanitaryware, taps and high-quality wall and floor finishes. |
| 9 | `servicios.items.pintura-acabados.title` | i18n-text | h3 | L500 | Pintura y acabados | Pintura y acabados | Pintura i acabats | Painting and finishes |
| 10 | `servicios.items.pintura-acabados.desc` | i18n-text | p | L501 | Alisado de paredes, pintura interior y exterior, papeles pintados y microcemento. | Alisado de paredes, pintura interior y exterior, papeles pintados y microcemento. | Anivellament de parets, pintura interior i exterior, papers pintats i microciment. | Wall levelling, interior and exterior painting, wallpaper and microcement. |
| 11 | `servicios.items.comunidades.title` | i18n-text | h3 | L512 | Reforma de comunidades | Reforma de comunidades | Reforma de comunitats | Homeowners' association renovation |
| 12 | `servicios.items.comunidades.desc` | i18n-text | p | L513 | Portales, fachadas, cubiertas, ascensores y zonas comunes con permisos al día. | Portales, fachadas, cubiertas, ascensores y zonas comunes con permisos al día. | Portals, façanes, cobertes, ascensors i zones comunes amb permisos al dia. | Portals, facades, roofs, lifts and common areas with all permits in place. |
| 13 | `servicios.items.empresas.title` | i18n-text | h3 | L524 | Reforma de empresas | Reforma de empresas | Reforma d'empreses | Business renovation |
| 14 | `servicios.items.empresas.desc` | i18n-text | p | L525 | Oficinas, locales comerciales y naves con planificación adaptada a tu negocio. | Oficinas, locales comerciales y naves con planificación adaptada a tu negocio. | Oficines, locals comercials i naus amb planificació adaptada al teu negoci. | Offices, commercial premises and warehouses planned around your business. |

### Stats

_Entradas: 5._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `stats.title` | i18n-text | h2 | L538 | Nuestra trayectoria | Nuestra trayectoria | La nostra trajectòria | Our track record |
| 2 | `stats.anos_experiencia` | i18n-text | span | L544 | años de experiencia | años de experiencia | anys d'experiència | years of experience |
| 3 | `stats.reformas_completadas` | i18n-text | span | L548 | reformas completadas | reformas completadas | reformes completades | completed renovations |
| 4 | `stats.clientes_satisfechos` | i18n-text | span | L552 | clientes satisfechos | clientes satisfechos | clients satisfets | satisfied clients |
| 5 | `stats.equipo_en_plantilla` | i18n-text | span | L556 | profesionales | profesionales | professionals | professionals |

### Proceso

_Entradas: 10._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `proceso.title` | i18n-text | h2 | L565 | Cómo trabajamos | Cómo trabajamos | Com treballem | How we work |
| 2 | `proceso.subtitle` | i18n-text | p | L566 | Un proceso claro, con plazos cerrados y comunicación constante en cada fase. | Un proceso claro, con plazos cerrados y comunicación constante en cada fase. | Un procés clar, amb terminis tancats i comunicació constant en cada fase. | A clear process, with fixed deadlines and constant communication in every stage. |
| 3 | `proceso.steps.1.title` | i18n-text | h3 | L571 | Contacto | Contacto | Contacte | Contact |
| 4 | `proceso.steps.1.desc` | i18n-text | p | L572 | Llámanos, escríbenos por WhatsApp o usa el formulario. Te respondemos en menos de 24h. | Llámanos, escríbenos por WhatsApp o usa el formulario. Te respondemos en menos de 24h. | Truca'ns, escriu-nos per WhatsApp o usa el formulari. Et responem en menys de 24h. | Call us, message us on WhatsApp or use the form. We reply in less than 24 hours. |
| 5 | `proceso.steps.2.title` | i18n-text | h3 | L576 | Visita gratuita | Visita gratuita | Visita gratuïta | Free visit |
| 6 | `proceso.steps.2.desc` | i18n-text | p | L577 | Vamos a tu vivienda o local, tomamos medidas y evaluamos el estado actual. | Vamos a tu vivienda o local, tomamos medidas y evaluamos el estado actual. | Anem al teu habitatge o local, prenem mesures i avaluem l'estat actual. | We visit your home or premises, take measurements and assess the current state. |
| 7 | `proceso.steps.3.title` | i18n-text | h3 | L581 | Presupuesto cerrado | Presupuesto cerrado | Pressupost tancat | Fixed quote |
| 8 | `proceso.steps.3.desc` | i18n-text | p | L582 | Te entregamos un presupuesto detallado por escrito en 48-72h, sin sorpresas. | Te entregamos un presupuesto detallado por escrito en 48-72h, sin sorpresas. | T'entreguem un pressupost detallat per escrit en 48-72h, sense sorpreses. | We deliver a detailed written quote in 48-72h, with no surprises. |
| 9 | `proceso.steps.4.title` | i18n-text | h3 | L586 | Ejecución | Ejecución | Execució | Execution |
| 10 | `proceso.steps.4.desc` | i18n-text | p | L587 | Equipo propio ejecuta la obra con plazos cerrados y garantía por escrito. | Equipo propio ejecuta la obra con plazos cerrados y garantía por escrito. | Equip propi executa l'obra amb terminis tancats i garantia per escrit. | Our in-house team carries out the work with fixed deadlines and a written warranty. |

### Portfolio

_Entradas: 40._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `portfolio.title` | i18n-text | h2 | L596 | Proyectos realizados | Proyectos realizados | Projectes realitzats | Completed projects |
| 2 | `portfolio.subtitle` | i18n-text | p | L597 | Una selección de reformas recientes en Barcelona y área metropolitana. | Una selección de reformas recientes en Barcelona y área metropolitana. | Una selecció de reformes recents a Barcelona i àrea metropolitana. | A selection of recent renovations in Barcelona and the metropolitan area. |
| 3 | `portfolio.filtersAriaLabel` | i18n-attr | aria-label | L599 | — | Filtrar proyectos por categoría | Filtrar projectes per categoria | Filter projects by category |
| 4 | `portfolio.filters.todos` | i18n-text | button | L600 | Todos | Todos | Tots | All |
| 5 | `portfolio.filters.particulares` | i18n-text | button | L601 | Particulares | Particulares | Particulars | Individuals |
| 6 | `portfolio.filters.comunidades` | i18n-text | button | L602 | Comunidades | Comunidades | Comunitats | Homeowners' associations |
| 7 | `portfolio.filters.cocinas` | i18n-text | button | L603 | Cocinas | Cocinas | Cuines | Kitchens |
| 8 | `portfolio.filters.banos` | i18n-text | button | L604 | Baños | Baños | Banys | Bathrooms |
| 9 | `portfolio.filters.empresas` | i18n-text | button | L605 | Empresas | Empresas | Empreses | Businesses |
| 10 | `portfolio.types.reforma-integral` | i18n-text | span | L612 | Reforma integral | Reforma integral | Reforma integral | Full renovation |
| 11 | `portfolio.items.1.title` | i18n-text | h3 | L615 | Reforma integral en el Eixample | Reforma integral en el Eixample | Reforma integral a l'Eixample | Full renovation in Eixample |
| 12 | `portfolio.items.1.desc` | i18n-text | p | L616 | Reforma completa de piso de 85m² con redistribución de la zona de día y actualización de instalaciones. | Reforma completa de piso de 85m² con redistribución de la zona de día y actualización de instalaciones. | Reforma completa de pis de 85m² amb redistribució de la zona de dia i actualització d'instal·lacions. | Full renovation of an 85m² flat with day-area reconfiguration and updated installations. |
| 13 | `portfolio.items.1.zona` | i18n-text | li | L618 | Eixample, Barcelona | Eixample, Barcelona | Eixample, Barcelona | Eixample, Barcelona |
| 14 | `portfolio.items.1.duracion` | i18n-text | li | L619 | 8 semanas | 8 semanas | 8 setmanes | 8 weeks |
| 15 | `portfolio.types.reforma-cocinas` | i18n-text | span | L628 | Reforma cocinas | Reforma cocinas | Reforma cuines | Kitchen renovation |
| 16 | `portfolio.items.2.title` | i18n-text | h3 | L631 | Cocina abierta en Gràcia | Cocina abierta en Gràcia | Cuina oberta a Gràcia | Open kitchen in Gràcia |
| 17 | `portfolio.items.2.desc` | i18n-text | p | L632 | Reforma de cocina con derribo de tabique, isla central y electrodomésticos integrados. | Reforma de cocina con derribo de tabique, isla central y electrodomésticos integrados. | Reforma de cuina amb enderroc de paret, illa central i electrodomèstics integrats. | Kitchen renovation with wall removal, central island and integrated appliances. |
| 18 | `portfolio.items.2.zona` | i18n-text | li | L634 | Gràcia, Barcelona | Gràcia, Barcelona | Gràcia, Barcelona | Gràcia, Barcelona |
| 19 | `portfolio.items.2.duracion` | i18n-text | li | L635 | 6 semanas | 6 semanas | 6 setmanes | 6 weeks |
| 20 | `portfolio.types.comunidades` | i18n-text | span | L644 | Comunidades | Comunidades | Comunitats | Homeowners' associations |
| 21 | `portfolio.items.3.title` | i18n-text | h3 | L647 | Portal y escalera en Sant Martí | Portal y escalera en Sant Martí | Portal i escala a Sant Martí | Portal and stairwell in Sant Martí |
| 22 | `portfolio.items.3.desc` | i18n-text | p | L648 | Renovación de portal, iluminación LED, buzones y acabados en comunidades de vecinos. | Renovación de portal, iluminación LED, buzones y acabados en comunidades de vecinos. | Renovació de portal, il·luminació LED, bústies i acabats en comunitats de veïns. | Portal renovation, LED lighting, mailboxes and finishes in a homeowners' association. |
| 23 | `portfolio.items.3.zona` | i18n-text | li | L650 | Sant Martí, Barcelona | Sant Martí, Barcelona | Sant Martí, Barcelona | Sant Martí, Barcelona |
| 24 | `portfolio.items.3.duracion` | i18n-text | li | L651 | 10 semanas | 10 semanas | 10 setmanes | 10 weeks |
| 25 | `portfolio.types.reforma-banos` | i18n-text | span | L660 | Reforma baños | Reforma baños | Reforma banys | Bathroom renovation |
| 26 | `portfolio.items.4.title` | i18n-text | h3 | L663 | Baño principal en Sarrià | Baño principal en Sarrià | Bany principal a Sarrià | Main bathroom in Sarrià |
| 27 | `portfolio.items.4.desc` | i18n-text | p | L664 | Reforma integral de baño con plato de ducha, sanitarios suspendidos y grifería termostática. | Reforma integral de baño con plato de ducha, sanitarios suspendidos y grifería termostática. | Reforma integral de bany amb plat de dutxa, sanitaris suspesos i aixeteria termostàtica. | Full bathroom renovation with shower tray, wall-hung sanitaryware and thermostatic taps. |
| 28 | `portfolio.items.4.zona` | i18n-text | li | L666 | Sarrià, Barcelona | Sarrià, Barcelona | Sarrià, Barcelona | Sarrià, Barcelona |
| 29 | `portfolio.items.4.duracion` | i18n-text | li | L667 | 5 semanas | 5 semanas | 5 setmanes | 5 weeks |
| 30 | `portfolio.types.empresas` | i18n-text | span | L676 | Empresas | Empresas | Empreses | Businesses |
| 31 | `portfolio.items.5.title` | i18n-text | h3 | L679 | Oficina creativa en Eixample | Oficina creativa en Eixample | Oficina creativa a l'Eixample | Creative office in Eixample |
| 32 | `portfolio.items.5.desc` | i18n-text | p | L680 | Reforma de oficina de 120m² con sala de reuniones, zona open-space y área de descanso. | Reforma de oficina de 120m² con sala de reuniones, zona open-space y área de descanso. | Reforma d'oficina de 120m² amb sala de reunions, zona open-space i àrea de descans. | 120m² office renovation with meeting room, open-space area and break zone. |
| 33 | `portfolio.items.5.zona` | i18n-text | li | L682 | Eixample, Barcelona | Eixample, Barcelona | Eixample, Barcelona | Eixample, Barcelona |
| 34 | `portfolio.items.5.duracion` | i18n-text | li | L683 | 7 semanas | 7 semanas | 7 setmanes | 7 weeks |
| 35 | `portfolio.types.comunidades` | i18n-text | span | L692 | Comunidades | Comunidades | Comunitats | Homeowners' associations |
| 36 | `portfolio.items.6.title` | i18n-text | h3 | L695 | Fachada y cubierta en Sants | Fachada y cubierta en Sants | Façana i coberta a Sants | Facade and roof in Sants |
| 37 | `portfolio.items.6.desc` | i18n-text | p | L696 | Rehabilitación de fachada, aislamiento de cubierta y mejora de accesibilidad en finca. | Rehabilitación de fachada, aislamiento de cubierta y mejora de accesibilidad en finca. | Rehabilitació de façana, aïllament de coberta i millora d'accessibilitat en finca. | Facade refurbishment, roof insulation and accessibility improvements in a residential building. |
| 38 | `portfolio.items.6.zona` | i18n-text | li | L698 | Sants, Barcelona | Sants, Barcelona | Sants, Barcelona | Sants, Barcelona |
| 39 | `portfolio.items.6.duracion` | i18n-text | li | L699 | 14 semanas | 14 semanas | 14 setmanes | 14 weeks |
| 40 | `portfolio.empty` | i18n-text | p | L705 | No hay proyectos en esta categoría todavía. | No hay proyectos en esta categoría todavía. | No hi ha projectes en aquesta categoria encara. | There are no projects in this category yet. |

### Testimonios

_Entradas: 26._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `testimonios.title` | i18n-text | h2 | L712 | Lo que dicen nuestros clientes | Lo que dicen nuestros clientes | El que diuen els nostres clients | What our clients say |
| 2 | `testimonios.subtitle` | i18n-text | p | L713 | Opiniones reales de personas que ya han confiado en nosotros. | Opiniones reales de personas que ya han confiado en nosotros. | Opinions reals de persones que ja han confiat en nosaltres. | Real feedback from people who have already trusted us. |
| 3 | `testimonios.ratingAriaLabel` | i18n-attr | aria-label | L720 | — | 5 estrellas sobre 5 | 5 estrelles sobre 5 | 5 stars out of 5 |
| 4 | `testimonios.items.1.quote` | i18n-text | p | L729 | Estamos muy contentos con la reforma. Cumplieron los plazos que nos dieron y el acabado final es exactamente lo que esperábamos. | Estamos muy contentos con la reforma. Cumplieron los plazos que nos dieron y el acabado final es exactamente lo que espe | Estem molt contents amb la reforma. Van complir els terminis que ens van donar i l'acabat final és exactament el que esp | We are very happy with the renovation. They met the agreed deadlines and the final finish is exactly what we expected. |
| 5 | `testimonios.items.1.name` | i18n-text | cite | L731 | María G. | María G. | María G. | María G. |
| 6 | `testimonios.items.1.service` | i18n-text | span | L732 | Reforma integral · Eixample | Reforma integral · Eixample | Reforma integral · Eixample | Full renovation · Eixample |
| 7 | `testimonios.ratingAriaLabel` | i18n-attr | aria-label | L741 | — | 5 estrellas sobre 5 | 5 estrelles sobre 5 | 5 stars out of 5 |
| 8 | `testimonios.items.2.quote` | i18n-text | p | L750 | Hicieron el portal y la escalera de la finca con muy buena coordinación con los vecinos. Recomendados al 100%. | Hicieron el portal y la escalera de la finca con muy buena coordinación con los vecinos. Recomendados al 100%. | Van fer el portal i l'escala de la finca amb molt bona coordinació amb els veïns. Recomanats al 100%. | They renovated the building's portal and stairwell with great coordination with the neighbours. Highly recommended. |
| 9 | `testimonios.items.2.name` | i18n-text | cite | L752 | Jordi M. | Jordi M. | Jordi M. | Jordi M. |
| 10 | `testimonios.items.2.service` | i18n-text | span | L753 | Reforma comunidades · Sant Martí | Reforma comunidades · Sant Martí | Reforma comunitats · Sant Martí | HOA renovation · Sant Martí |
| 11 | `testimonios.ratingAriaLabel` | i18n-attr | aria-label | L762 | — | 5 estrellas sobre 5 | 5 estrelles sobre 5 | 5 stars out of 5 |
| 12 | `testimonios.items.3.quote` | i18n-text | p | L771 | La cocina quedó preciosa. El equipo fue muy limpio y respetuoso durante toda la obra. | La cocina quedó preciosa. El equipo fue muy limpio y respetuoso durante toda la obra. | La cuina va quedar preciosa. L'equip va ser molt net i respectuós durant tota l'obra. | The kitchen turned out beautiful. The team was very clean and respectful throughout the works. |
| 13 | `testimonios.items.3.name` | i18n-text | cite | L773 | Anna P. | Anna P. | Anna P. | Anna P. |
| 14 | `testimonios.items.3.service` | i18n-text | span | L774 | Reforma cocinas · Sarrià | Reforma cocinas · Sarrià | Reforma cuines · Sarrià | Kitchen renovation · Sarrià |
| 15 | `testimonios.ratingAriaLabel` | i18n-attr | aria-label | L783 | — | 5 estrellas sobre 5 | 5 estrelles sobre 5 | 5 stars out of 5 |
| 16 | `testimonios.items.4.quote` | i18n-text | p | L792 | Reformaron el baño en cinco semanas y el resultado es moderno y muy funcional. Buen trato y seriedad. | Reformaron el baño en cinco semanas y el resultado es moderno y muy funcional. Buen trato y seriedad. | Van reformar el bany en cinc setmanes i el resultat és modern i molt funcional. Bon tracte i serietat. | They renovated the bathroom in five weeks and the result is modern and very functional. Great service and professionalis |
| 17 | `testimonios.items.4.name` | i18n-text | cite | L794 | Carles F. | Carles F. | Carles F. | Carles F. |
| 18 | `testimonios.items.4.service` | i18n-text | span | L795 | Reforma baños · Gràcia | Reforma baños · Gràcia | Reforma banys · Gràcia | Bathroom renovation · Gràcia |
| 19 | `testimonios.ratingAriaLabel` | i18n-attr | aria-label | L804 | — | 5 estrellas sobre 5 | 5 estrelles sobre 5 | 5 stars out of 5 |
| 20 | `testimonios.items.5.quote` | i18n-text | p | L813 | Adaptaron la reforma a nuestros horarios para no parar la actividad del despacho. Todo perfecto. | Adaptaron la reforma a nuestros horarios para no parar la actividad del despacho. Todo perfecto. | Van adaptar la reforma als nostres horaris per no parar l'activitat del despatx. Tot perfecte. | They adapted the renovation to our schedule so the practice could keep running. Everything turned out perfect. |
| 21 | `testimonios.items.5.name` | i18n-text | cite | L815 | Laia S. | Laia S. | Laia S. | Laia S. |
| 22 | `testimonios.items.5.service` | i18n-text | span | L816 | Reforma oficinas · Eixample | Reforma oficinas · Eixample | Reforma oficines · Eixample | Office renovation · Eixample |
| 23 | `testimonios.ratingAriaLabel` | i18n-attr | aria-label | L826 | — | 5 estrellas sobre 5 | 5 estrelles sobre 5 | 5 stars out of 5 |
| 24 | `testimonios.items.6.quote` | i18n-text | p | L835 | Testimonio pendiente de validación. | Contratamos pintura y acabados para dejar el piso listo para entrar a vivir. Fueron limpios, cuidadosos con los detalles | Vam contractar pintura i acabats per deixar el pis a punt per entrar-hi. Van ser nets, curosos amb els detalls i van com | We hired them for painting and finishing to get the flat ready to move in. They were tidy, detail-oriented and met the d |
| 25 | `testimonios.items.6.name` | i18n-text | cite | L837 | Pendiente | Sergio R. | Sergio R. | Sergio R. |
| 26 | `testimonios.items.6.service` | i18n-text | span | L838 | Testimonio pendiente | Pintura y acabados · Sants | Pintura i acabats · Sants | Painting & finishing · Sants |

### FAQ

_Entradas: 17._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `faq.title` | i18n-text | h2 | L850 | Preguntas frecuentes | Preguntas frecuentes | Preguntes freqüents | Frequently asked questions |
| 2 | `faq.items.0.question` | i18n-text | span | L856 | ¿Cuánto cuesta una reforma integral en Barcelona? | ¿Cuánto cuesta una reforma integral en Barcelona? | Quant costa una reforma integral a Barcelona? | How much does a full renovation cost in Barcelona? |
| 3 | `faq.items.0.answer` | i18n-text | p | L860 | El coste depende de los metros cuadrados, el estado actual de la vivienda y la calidad de acabados elegida. Para un presupuesto preciso nece | El coste depende de los metros cuadrados, el estado actual de la vivienda y la calidad de acabados elegida. Para un pres | El cost depèn dels metres quadrats, l'estat actual de l'habitatge i la qualitat d'acabats escollida. Per a un pressupost | The cost depends on the square metres, the current state of the home and the chosen finish quality. For an accurate quot |
| 4 | `faq.items.1.question` | i18n-text | span | L865 | ¿Cuánto tiempo tarda una reforma integral? | ¿Cuánto tiempo tarda una reforma integral? | Quant de temps dura una reforma integral? | How long does a full renovation take? |
| 5 | `faq.items.1.answer` | i18n-text | p | L869 | Una reforma integral de un piso de 80m² suele durar entre 6 y 10 semanas. | Una reforma integral de un piso de 80m² suele durar entre 6 y 10 semanas, dependiendo de la complejidad. | Una reforma integral d'un pis de 80m² sol durar entre 6 i 10 setmanes, depenent de la complexitat. | A full renovation of an 80m² apartment usually takes between 6 and 10 weeks, depending on the complexity. |
| 6 | `faq.items.2.question` | i18n-text | span | L874 | ¿Trabajáis con personal propio o subcontratáis? | ¿Trabajáis con personal propio o subcontratáis? | Treballeu amb personal propi o subcontracteu? | Do you use your own staff or subcontractors? |
| 7 | `faq.items.2.answer` | i18n-text | p | L878 | Trabajamos con equipo propio en las partidas principales (albañilería, fontanería, electricidad). | Trabajamos con equipo propio en las partidas principales (albañilería, fontanería, electricidad). | Treballem amb equip propi en les partides principals (paleteria, lampisteria, electricitat). | We use our own in-house team for the main trades (masonry, plumbing, electricity). |
| 8 | `faq.items.3.question` | i18n-text | span | L883 | ¿Ofrecéis garantía en los trabajos? | ¿Ofrecéis garantía en los trabajos? | Ofereix garantia en els treballs? | Do you offer a warranty on the work? |
| 9 | `faq.items.3.answer` | i18n-text | p | L887 | Sí, garantía por escrito de 2 años para baños/cocinas y 1 año para pintura. | Sí. Garantía por escrito de 2 años para reformas de baños y cocinas, y de 1 año para pintura y acabados. | Sí. Garantia per escrit de 2 anys per a reformes de banys i cuines, i d'1 any per a pintura i acabats. | Yes. Written warranty of 2 years for bathroom and kitchen renovations, and 1 year for painting and finishing. |
| 10 | `faq.items.4.question` | i18n-text | span | L892 | ¿Hacéis reformas en Comunidades de vecinos? | ¿Hacéis reformas en Comunidades de vecinos? | Feu reformes en Comunitats de veïns? | Do you work on Homeowners Associations? |
| 11 | `faq.items.4.answer` | i18n-text | p | L896 | Sí, somos especialistas en comunidades de vecinos: portales, fachadas, ascensores. | Sí, somos especialistas en comunidades de vecinos: portales, fachadas, instalaciones de ascensores y zonas comunes. | Sí, som especialistes en comunitats de veïns: portals, façanes, instal·lacions d'ascensors i zones comunes. | Yes, we are specialists in homeowners' association renovations: portals, facades, lift installations and common areas. |
| 12 | `faq.items.5.question` | i18n-text | span | L901 | ¿Qué zonas de Barcelona cubrís? | ¿Qué zonas de Barcelona cubrís? | Quines zones de Barcelona cobriu? | Which areas of Barcelona do you cover? |
| 13 | `faq.items.5.answer` | i18n-text | p | L905 | Toda Barcelona ciudad y área metropolitana. | Toda Barcelona ciudad y área metropolitana: Eixample, Gràcia, Sarrià, Horta, Sant Martí, Sants. | Tota Barcelona ciutat i àrea metropolitana: Eixample, Gràcia, Sarrià, Horta, Sant Martí, Sants. | The whole city of Barcelona and its metropolitan area: Eixample, Gràcia, Sarrià, Horta, Sant Martí, Sants. |
| 14 | `faq.items.6.question` | i18n-text | span | L910 | ¿Cómo es el proceso para pedir un presupuesto? | ¿Cómo es el proceso para pedir un presupuesto? | Com és el procés per demanar un pressupost? | What is the process to request a quote? |
| 15 | `faq.items.6.answer` | i18n-text | p | L914 | 1) Contacta · 2) Visita gratuita · 3) Presupuesto cerrado en 48-72h · 4) Firma y arranca. | 1) Contacta por teléfono, WhatsApp o el formulario. 2) Visita gratuita. 3) Presupuesto cerrado en 48-72h. | 1) Contacta per telèfon, WhatsApp o el formulari. 2) Visita gratuïta. 3) Pressupost tancat en 48-72h. | 1) Contact us by phone, WhatsApp or the form. 2) Free visit. 3) Fixed quote in 48-72h. |
| 16 | `faq.items.7.question` | i18n-text | span | L919 | ¿Puedo ver ejemplos de reformas que hayáis hecho? | ¿Puedo ver ejemplos de reformas que hayáis hecho? | Puc veure exemples de reformes que hàgiu fet? | Can I see examples of renovations you have done? |
| 17 | `faq.items.7.answer` | i18n-text | p | L923 | Sí, en nuestra sección de proyectos verás trabajos por barrios de Barcelona. | Sí. En nuestra sección de proyectos verás trabajos por barrios de Barcelona. | Sí. A la nostra secció de projectes veuràs treballs per barris de Barcelona. | Yes. In our projects section you can see work done in different neighbourhoods of Barcelona. |

### Contacto (form)

_Entradas: 18._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `contacto.title` | i18n-text | h2 | L933 | Solicita tu presupuesto gratis | Solicita tu presupuesto gratis | Sol·licita el teu pressupost gratuït | Request your free quote |
| 2 | `contacto.subtitle` | i18n-text | p | L934 | Te contactamos en menos de 24h. Sin compromiso. | Te contactamos en menos de 24h. Sin compromiso. | Et contactem en menys de 24h. Sense compromís. | We'll contact you in less than 24 hours. No commitment. |
| 3 | `contacto.form.help` | i18n-text | p | L938 | <span data-i18n="contacto.form.help">Los campos marcados con</span> <span aria-hidden="true">*</span> <span data-i18n="contacto.form.helpSuf | Los campos marcados con | Els camps marcats amb | Fields marked with |
| 4 | `contacto.form.labels.nombre` | i18n-text | label | L942 | <span data-i18n="contacto.form.labels.nombre">Nombre</span> <span aria-hidden="true">*</span> | Nombre | Nom | Name |
| 5 | `contacto.form.labels.telefono` | i18n-text | label | L947 | <span data-i18n="contacto.form.labels.telefono">Teléfono</span> <span aria-hidden="true">*</span> | Teléfono | Telèfon | Phone |
| 6 | `contacto.form.labels.email` | i18n-text | label | L955 | <span data-i18n="contacto.form.labels.email">Email</span> <span aria-hidden="true">*</span> | Email | Correu electrònic | Email |
| 7 | `contacto.form.labels.tipo` | i18n-text | label | L960 | <span data-i18n="contacto.form.labels.tipo">Tipo de proyecto</span> <span aria-hidden="true">*</span> | Tipo de proyecto | Tipus de projecte | Project type |
| 8 | `contacto.form.tipoOptions.0.label` | i18n-text | option | L962 | Selecciona... | Selecciona... | Selecciona... | Select... |
| 9 | `contacto.form.tipoOptions.1.label` | i18n-text | option | L963 | Reforma integral | Reforma integral | Reforma integral | Full renovation |
| 10 | `contacto.form.tipoOptions.2.label` | i18n-text | option | L964 | Reforma de cocina | Reforma de cocina | Reforma de cuina | Kitchen renovation |
| 11 | `contacto.form.tipoOptions.3.label` | i18n-text | option | L965 | Reforma de baño | Reforma de baño | Reforma de bany | Bathroom renovation |
| 12 | `contacto.form.tipoOptions.4.label` | i18n-text | option | L966 | Reforma de comunidad | Reforma de comunidad | Reforma de comunitat | Homeowners' Association renovation |
| 13 | `contacto.form.tipoOptions.5.label` | i18n-text | option | L967 | Reforma de local / oficina | Reforma de local / oficina | Reforma de local / oficina | Commercial / office renovation |
| 14 | `contacto.form.tipoOptions.6.label` | i18n-text | option | L968 | Otro | Otro | Altres | Other |
| 15 | `contacto.form.labels.mensaje` | i18n-text | label | L975 | <span data-i18n="contacto.form.labels.mensaje">Mensaje</span> | Mensaje | Missatge | Message |
| 16 | `contacto.form.placeholders.mensaje` | i18n-attr | placeholder | L976 | Cuéntanos brevemente sobre tu proyecto (opcional) | Cuéntanos brevemente sobre tu proyecto (opcional) | Explica'ns breument el teu projecte (opcional) | Tell us briefly about your project (optional) |
| 17 | `contacto.form.privacidadLabelPrefix` | i18n-text | span | L982 | <span data-i18n="contacto.form.privacidadLabelPrefix">Acepto la</span> <a href="/politica-privacidad.html" data-i18n="contacto.form.privacid | Acepto la | Accepto la | I accept the |
| 18 | `contacto.form.submitLabel` | i18n-text | button | L987 | Enviar solicitud | Enviar solicitud | Enviar sol·licitud | Send request |

### Footer

_Entradas: 25._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `footer.logoAriaLabel` | i18n-attr | aria-label | L1000 | Reformas 360 BNC — Inicio | Reformas 360 BNC — Inicio | Reformes 360 BNC — Inici | Reformas 360 BNC — Home |
| 2 | `header.logoName` | i18n-text | span | L1002 | Reformas 360 BNC | Reformas 360 BNC | Reformes 360 BNC | Reformas 360 BNC |
| 3 | `empresa.tagline` | i18n-text | p | L1004 | Reforma tu hogar sin sorpresas — Equipo propio en Barcelona | Reforma tu hogar sin sorpresas — Equipo propio en Barcelona | Reforma la teva llar sense sorpreses — Equip propi a Barcelona | Renovate your home with no surprises — In-house team in Barcelona |
| 4 | `footer.social.ariaLabel` | i18n-attr | aria-label | L1005 | Redes sociales | Redes sociales | Xarxes socials | Social media |
| 5 | `footer.cols.servicios.title` | i18n-text | h3 | L1014 | Servicios | Servicios | Serveis | Services |
| 6 | `footer.cols.servicios.items.reforma-integral` | i18n-text | li | L1016 | <a href="#servicios" data-i18n="footer.cols.servicios.items.reforma-integral">Reforma integral</a> | Reforma integral | Reforma integral | Full renovation |
| 7 | `footer.cols.servicios.items.reforma-cocinas` | i18n-text | li | L1017 | <a href="#servicios" data-i18n="footer.cols.servicios.items.reforma-cocinas">Reforma cocinas</a> | Reforma cocinas | Reforma de cuines | Kitchen renovation |
| 8 | `footer.cols.servicios.items.reforma-banos` | i18n-text | li | L1018 | <a href="#servicios" data-i18n="footer.cols.servicios.items.reforma-banos">Reforma baños</a> | Reforma baños | Reforma de banys | Bathroom renovation |
| 9 | `footer.cols.servicios.items.pintura-acabados` | i18n-text | li | L1019 | <a href="#servicios" data-i18n="footer.cols.servicios.items.pintura-acabados">Pintura y acabados</a> | Pintura y acabados | Pintura i acabats | Painting & finishes |
| 10 | `footer.cols.servicios.items.comunidades` | i18n-text | li | L1020 | <a href="#servicios" data-i18n="footer.cols.servicios.items.comunidades">Reforma comunidades</a> | Reforma comunidades | Reforma de comunitats | HOA renovation |
| 11 | `footer.cols.servicios.items.empresas` | i18n-text | li | L1021 | <a href="#servicios" data-i18n="footer.cols.servicios.items.empresas">Reforma empresas</a> | Reforma empresas | Reforma d'empreses | Commercial renovation |
| 12 | `footer.cols.empresa.title` | i18n-text | h3 | L1027 | Empresa | Empresa | Empresa | Company |
| 13 | `footer.cols.empresa.items.proceso` | i18n-text | li | L1029 | <a href="#proceso" data-i18n="footer.cols.empresa.items.proceso">Cómo trabajamos</a> | Cómo trabajamos | Com treballem | How we work |
| 14 | `footer.cols.empresa.items.portfolio` | i18n-text | li | L1030 | <a href="#portfolio" data-i18n="footer.cols.empresa.items.portfolio">Proyectos</a> | Proyectos | Projectes | Projects |
| 15 | `footer.cols.empresa.items.testimonios` | i18n-text | li | L1031 | <a href="#testimonios" data-i18n="footer.cols.empresa.items.testimonios">Testimonios</a> | Testimonios | Testimonis | Testimonials |
| 16 | `footer.cols.empresa.items.faq` | i18n-text | li | L1032 | <a href="#faq" data-i18n="footer.cols.empresa.items.faq">Preguntas frecuentes</a> | Preguntas frecuentes | Preguntes freqüents | FAQ |
| 17 | `footer.cols.contacto.title` | i18n-text | h3 | L1038 | Contacto | Contacto | Contacte | Contact |
| 18 | `footer.cols.contacto.telefono` | i18n-text | a | L1044 | +34 93 123 45 67 | +34 93 123 45 67 | +34 93 123 45 67 | +34 93 123 45 67 |
| 19 | `footer.cols.contacto.email` | i18n-text | a | L1051 | info@reformas360bnc.com | info@reformas360bnc.com | info@reformes360bcn.com | info@reformas360bnc.com |
| 20 | `footer.cols.contacto.direccion` | i18n-text | address | L1058 | Carrer de Girona 75, Principal, 08010 Barcelona | Carrer de Girona 75, Principal, 08010 Barcelona | Carrer de Girona 75, Principal, 08010 Barcelona | Carrer de Girona 75, Principal, 08010 Barcelona |
| 21 | `footer.cols.contacto.horario` | i18n-text | span | L1065 | L-V 9:00-18:00, S 10:00-14:00 | L-V 9:00-18:00, S 10:00-14:00 | Dl-Dv 9:00-18:00, Ds 10:00-14:00 | Mon-Fri 9:00-18:00, Sat 10:00-14:00 |
| 22 | `footer.copyright` | i18n-text | p | L1072 | © 2026 Reformas 360 BNC. Todos los derechos reservados. | © 2026 Reformas 360 BNC. Todos los derechos reservados. | © 2026 Reformes 360 BNC. Tots els drets reservats. | © 2026 Reformas 360 BNC. All rights reserved. |
| 23 | `footer.legal.avisoLegal` | i18n-text | li | L1074 | <a href="/legal/es/aviso-legal.html" data-i18n="footer.legal.avisoLegal">Aviso legal</a> | Aviso legal | Avís legal | Legal notice |
| 24 | `footer.legal.privacidad` | i18n-text | li | L1075 | <a href="/legal/es/politica-privacidad.html" data-i18n="footer.legal.privacidad">Política de privacidad</a> | Política de privacidad | Política de privacitat | Privacy policy |
| 25 | `footer.legal.cookies` | i18n-text | li | L1076 | <a href="/legal/es/politica-cookies.html" data-i18n="footer.legal.cookies">Política de cookies</a> | Política de cookies | Política de cookies | Cookies policy |

### Floating (WA + back-top)

_Entradas: 2._

| # | Clave / Campo | Tipo | Tag / Atributo | Linea HTML | ES (HTML · fallback o directo) | ES (JSON) | CA (JSON) | EN (JSON) |
|---|---|---|---|---|---|---|---|---|
| 1 | `floating.backToTop` | i18n-attr | aria-label | L1082 | Volver arriba | Volver arriba | Tornar a dalt | Back to top |
| 2 | `floating.whatsappLabel` | i18n-attr | aria-label | L1088 | Contactar por WhatsApp | Contactar por WhatsApp | Contactar per WhatsApp | Contact via WhatsApp |

---

## Textos duplicados (misma clave, varias ubicaciones)

Esto **no es un bug**: la mayoria son entradas compartidas entre header desktop y drawer mobile
(los dos necesitan traducirse a la vez para coherencia) o entradas repetidas en cada card
de testimonios. Si modificas una, modifica todas las ocurrencias.

| Clave | # Ocurrencias | Lineas HTML (orden) |
|---|---|---|
| `header.ctaLabel` | 2 | L236, L321 |
| `header.langOptionCa` | 2 | L259, L304 |
| `header.langOptionEn` | 2 | L263, L308 |
| `header.langOptionEs` | 2 | L255, L300 |
| `header.langSelectorLabel` | 2 | L245, L290 |
| `header.logoName` | 2 | L224, L1002 |
| `header.nav.contacto` | 2 | L233, L319 |
| `header.nav.faq` | 2 | L232, L318 |
| `header.nav.portfolio` | 2 | L230, L316 |
| `header.nav.proceso` | 2 | L231, L317 |
| `header.nav.segmentos` | 2 | L228, L314 |
| `header.nav.servicios` | 2 | L229, L315 |
| `portfolio.types.comunidades` | 2 | L644, L692 |
| `testimonios.ratingAriaLabel` | 6 | L720, L741, L762, L783, L804, L826 |

---

## Cambios tipicos

### Cambiar un texto traducido en los 3 idiomas (caso habitual)

1. Abre `landing/index.html` y busca la cadena exacta — la columna **ES (HTML)** de este inventario la tiene.
2. Apunta el numero de linea y la clave `data-i18n="..."` asociada.
3. Edita el valor en los 3 archivos JSON (ES, CA, EN): `landing/i18n/mensajes-{es,ca,en}.json`.
4. Recarga la pagina — `js/i18n.js` re-pinta los nodos `[data-i18n]` automaticamente.

### Cambiar un atributo (aria-label, alt, etc.)

Aparece como `data-i18n-attr="<atributo>:<clave>"` en este inventario.
Mismo flujo que el caso anterior, edita los 3 JSON.

### Cambiar meta-descripcion / og / twitter

Esos viven en `landing/index.html`, lineas 8, 27, 38 y siguientes. **No** en los JSON.

### Cambiar el schema JSON-LD (Organization, etc.)

Bloques `<script type="application/ld+json">` entre las lineas ~60-150 del HTML.
Cualquier modificacion debe preservar el JSON valido (sin comas finales, comillas dobles, etc.).

### Anadir un nuevo texto traducible

1. En `landing/index.html`, marca el nodo con `data-i18n="seccion.nuevo.clave"` (texto fallback ES).
2. Anade la clave en `mensajes-es.json` (con valor = fallback ES).
3. Traduce a CA y EN en sus correspondientes JSON.
4. Regenera este inventario.

### Quitar un texto traducible

1. Borra el atributo `data-i18n` del HTML.
2. Borra la clave de los 3 JSON (evita claves huerfanas que ensucian el inventario).

### Cambiar texto del cliente (stats, FAQ, proyectos, etc.)

Vive en `DOCS/F3/client-data.json` (no en i18n). Solicitar actualizacion al cliente o seguir el
flujo de Sprint 03 si el campo ya esta aprobado.

---

## Como regenerar el inventario

Cuando cambian los JSON o `index.html`, regenera este fichero ejecutando (desde la raiz del repo):

```powershell
# 1. Extractor principal (data-i18n + data-i18n-attr)
python "landing/_inv_textos_tmp.py"
# 2. Extractor complementario (meta + JSON-LD)
python "landing/_inv_meta_tmp.py"
# 3. Volcado del artefacto .md
python "landing/_inv_md_tmp.py"
```

Los `_inv_*_tmp.py` son one-shot del agente y deben borrarse tras la generacion para no contaminar el repo.
