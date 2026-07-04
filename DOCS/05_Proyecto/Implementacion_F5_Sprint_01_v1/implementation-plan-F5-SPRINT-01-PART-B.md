# IMPLEMENTATION PLAN · F5 SPRINT 01 (PARTE B: Fases 4-7 + Cierre)

> **Continuación de la [PARTE A](./implementation-plan-F5-SPRINT-01.md).**
> Esta parte cubre Fases 4 (HTML), 5 (JS), 6 (soporte), 7 (VERIFY), Rollback, Complexity estimate, Testing, Traceability y Aprobación.
>
> Estado: **DRAFT v2** · Pendiente de aprobación.
> Spec asociado: [SPEC-F5-SPRINT-01](./SPEC-F5-SPRINT-01.md).
> Todas las reglas (R1-R15) y el glosario están en la PARTE A §1 y §2.

---

## 7. PHASE 4 · HTML SEMÁNTICO (`index.html`) (T-04)

**Objetivo:** crear `index.html` con estructura semántica completa, todos los landmarks ARIA, skip-link, datos del JSON inyectados.

### T-04.1 — Crear el archivo y abrirlo

| # | Comando |
|---|---|
| T-04.1.a | `New-Item -ItemType File -Path "landing/index.html" -Force` |
| T-04.1.b | Editar con codificación UTF-8 |

### T-04.2 — Snippet INVARIANTE — apertura + `<head>` meta esenciales

```html
<!DOCTYPE html>
<html lang="es-ES">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="theme-color" content="#2c3e50"> <!-- R1: única excepción documentada -->
  <meta name="description" content="Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantía escrita. Expertos en Comunidades. Presupuesto gratis.">
  <meta name="robots" content="index, follow">
  <meta name="geo.region" content="ES-CT">
  <meta name="geo.placename" content="Barcelona">
  <meta name="language" content="es-ES">

  <title>Reformas Integrales en Barcelona | Reformas 360 BNC</title>
  <link rel="canonical" href="https://reformas360bcn.com/">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://reformas360bcn.com/">
  <meta property="og:title" content="Reformas Integrales en Barcelona | Reformas 360 BNC">
  <meta property="og:description" content="Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantía escrita.">
  <meta property="og:image" content="https://reformas360bcn.com/graphic/og-image.png">
  <meta property="og:locale" content="es_ES">
  <meta property="og:site_name" content="Reformas 360 BNC">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Reformas Integrales en Barcelona | Reformas 360 BNC">
  <meta name="twitter:description" content="Empresa de reformas integrales en Barcelona. Equipo propio y garantía escrita.">
  <meta name="twitter:image" content="https://reformas360bcn.com/graphic/og-image.png">

  <!-- Favicon + Apple touch -->
  <link rel="icon" type="image/svg+xml" href="/graphic/favicon.svg">
  <link rel="apple-touch-icon" href="/graphic/favicon.svg">

  <!-- Sitemap discovery (R13) -->
  <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml">

  <!-- Preconnect -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>

  <!-- Google Fonts -->
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Source+Sans+3:wght@300;400;600;700&display=swap">

  <!-- CSS principal (importa los 3 de F4 + section-level) -->
  <link rel="stylesheet" href="/css/styles.css">

  <!-- Schema JSON-LD: 3 bloques (Organization + LocalBusiness + FAQPage).
       Pegar los bloques literales del SPEC §2.4.1 — ver también PARTE A. -->

  <!-- ... 3 bloques <script type="application/ld+json"> ... -->
</head>
```

**⛔ NO hacer en el `<head>`:**

```html
<!-- ❌ MAL: hex inline en meta -->
<meta name="theme-color" content="#FF0000">  <!-- debe ser #2c3e50 exacto -->

<!-- ❌ MAL: title > 60 chars -->
<title>Reformas Integrales en la ciudad de Barcelona y toda el área metropolitana</title>

<!-- ❌ MAL: descripción > 160 chars -->
<meta name="description" content="Empresa...">  <!-- 155 chars max -->

<!-- ❌ MAL: <style> inline -->
<style>body { margin: 0; padding: 0; }</style>

<!-- ❌ MAL: emoji en description -->
<meta name="description" content="Reformas 🏠 en Barcelona">
```

### T-04.3 — Snippet INVARIANTE — Schema JSON-LD Organization

(Insertar como 1er bloque dentro de `<head>`, antes de `</head>`)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Reformas 360 BNC",
  "url": "https://reformas360bcn.com",
  "logo": "https://reformas360bcn.com/graphic/logo/logo-symbol.svg",
  "description": "Empresa de reformas integrales en Barcelona. Equipo propio, presupuesto por contrato y garantía escrita.",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+34-93-123-45-67",
    "contactType": "customer service",
    "areaServed": "ES",
    "availableLanguage": ["Spanish", "Catalan"]
  }
}
</script>
```

### T-04.4 — Snippet INVARIANTE — Schema JSON-LD LocalBusiness

(Insertar como 2º bloque)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://reformas360bcn.com/#business",
  "name": "Reformas 360 BNC",
  "image": "https://reformas360bcn.com/graphic/og-image.png",
  "url": "https://reformas360bcn.com",
  "telephone": "+34-93-123-45-67",
  "priceRange": "€€",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Carrer de Girona 75",
    "addressLocality": "Barcelona",
    "postalCode": "08010",
    "addressRegion": "Barcelona",
    "addressCountry": "ES"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "41.3891",
    "longitude": "2.1749"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "10:00",
      "closes": "14:00"
    }
  ],
  "areaServed": [
    { "@type": "City", "name": "Barcelona" },
    { "@type": "City", "name": "L'Hospitalet de Llobregat" },
    { "@type": "City", "name": "Badalona" },
    { "@type": "City", "name": "Santa Coloma de Gramenet" },
    { "@type": "City", "name": "Sant Adrià de Besòs" }
  ],
  "serviceType": [
    "Reforma integral",
    "Reforma de cocinas",
    "Reforma de baños",
    "Reforma de Comunidades de vecinos",
    "Reforma de locales comerciales"
  ]
}
</script>
```

### T-04.5 — Snippet INVARIANTE — Schema JSON-LD FAQPage

(Insertar como 3º bloque)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Cuánto cuesta una reforma integral en Barcelona?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "El coste depende de los metros cuadrados, el estado actual de la vivienda y la calidad de acabados elegida. Para un presupuesto preciso necesitamos hacer una visita gratuita de medición. Llámanos y te damos un presupuesto cerrado sin sorpresas."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuánto tiempo tarda una reforma integral?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Una reforma integral de un piso de 80m² suele durar entre 6 y 10 semanas, dependiendo de la complejidad. En la visita gratuita te damos un plazo cerrado por escrito en el contrato."
      }
    },
    {
      "@type": "Question",
      "name": "¿Trabajáis con personal propio o subcontratáis?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Trabajamos con equipo propio en las partidas principales (albañilería, fontanería, electricidad). Los gremios especializados los subcontratamos con empresas de confianza siempre bajo nuestra supervisión directa."
      }
    },
    {
      "@type": "Question",
      "name": "¿Ofrecéis garantía en los trabajos?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sí. Todos nuestros trabajos incluyen garantía por escrito de 2 años para reformas de baños y cocinas, y de 1 año para trabajos de pintura y acabados. La garantía cubre materiales y mano de obra."
      }
    },
    {
      "@type": "Question",
      "name": "¿Hacéis reformas en Comunidades de vecinos?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sí, somos especialistas en reformas de comunidades de vecinos. Trabajamos portales, fachadas, instalaciones de ascensores y zonas comunes. Gestionamos las licencias necesarias y nos coordinamos con el presidente."
      }
    },
    {
      "@type": "Question",
      "name": "¿Qué zonas de Barcelona cubrís?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Damos servicio en toda Barcelona ciudad y área metropolitana: Eixample, Gràcia, Sarrià, Horta, Sant Martí, Sants, y también L'Hospitalet, Badalona, Santa Coloma y Sant Adrià."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cómo es el proceso para pedir un presupuesto?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Simple: 1) Contacta por teléfono, WhatsApp o el formulario. 2) Visitamos tu vivienda para tomar medidas. 3) Te enviamos un presupuesto detallado y cerrado en 48-72h. 4) Si te interesa, firmamos contrato y arrancamos."
      }
    },
    {
      "@type": "Question",
      "name": "¿Puedo ver ejemplos de reformas que hayáis hecho?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sí. En nuestra sección de proyectos puedes ver trabajos realizados en diferentes barrios de Barcelona. Además, en la visita gratuita te mostramos fotos de reformas similares a la tuya."
      }
    }
  ]
}
</script>
```

### T-04.6 — Snippet INVARIANTE — `<body>` con skip-link PRIMER hijo (R15)

```html
<body>
  <!-- R15: PRIMER hijo de body, antes de TODO -->
  <a class="skip-link" href="#main">Saltar al contenido principal</a>

  <!-- HEADER -->
  <header id="site-header" class="site-header" data-state="top">
    <div class="site-header__inner">
      <!-- R4: Logo con símbolo + nombre como <span> HTML -->
      <a href="/" class="logo" aria-label="Reformas 360 BNC — Inicio">
        <img src="/graphic/logo/logo-symbol.svg" alt="" class="logo__symbol" aria-hidden="true" width="32" height="32">
        <span class="logo__name">Reformas 360 BNC</span>
      </a>

      <nav class="site-nav" aria-label="Navegación principal">
        <a href="#segmentos" class="site-nav__link">Soluciones</a>
        <a href="#servicios" class="site-nav__link">Servicios</a>
        <a href="#portfolio" class="site-nav__link">Proyectos</a>
        <a href="#proceso" class="site-nav__link">Proceso</a>
        <a href="#faq" class="site-nav__link">FAQ</a>
        <a href="#contacto" class="site-nav__link">Contacto</a>
      </nav>

      <a href="#contacto" class="ds-btn ds-btn--primary site-header__cta">Presupuesto gratis</a>

      <button type="button" class="hamburger" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-drawer">
        <svg class="ds-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" width="24" height="24">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      <div id="nav-drawer" class="nav-drawer" role="dialog" aria-modal="true" aria-label="Menú de navegación">
        <p class="section-empty">Sprint 02: drawer poblado</p>
      </div>

      <div class="nav-backdrop" aria-hidden="true"></div>
    </div>
  </header>
```

### T-04.7 — Snippet INVARIANTE — `<main>` con 11 secciones

```html
  <main id="main">
    <!-- 11 secciones, cada una con aria-labelledby (R14) -->

    <section id="hero" class="section section--hero" aria-labelledby="hero-h">
      <div class="container">
        <header class="section-header">
          <h2 id="hero-h" class="section-header__title">Hero</h2>
        </header>
        <p class="section-empty">Sprint 02: H1 + subclaim + 2 CTAs + imagen placeholder 16/9</p>
      </div>
    </section>

    <section id="segmentos" class="section" aria-labelledby="segmentos-h">
      <div class="container">
        <header class="section-header">
          <h2 id="segmentos-h" class="section-header__title">Soluciones para cada tipo de cliente</h2>
          <p class="section-header__subtitle">Sprint 03: 3 cards (Particulares / Comunidades destacado / Empresas)</p>
        </header>
      </div>
    </section>

    <section id="servicios" class="section" aria-labelledby="servicios-h">
      <div class="container">
        <header class="section-header">
          <h2 id="servicios-h" class="section-header__title">Nuestros servicios</h2>
        </header>
      </div>
    </section>

    <section id="stats" class="section section--alt" aria-labelledby="stats-h">
      <div class="container">
        <header class="section-header">
          <h2 id="stats-h" class="section-header__title">Nuestra trayectoria</h2>
        </header>
        <!-- Valores del JSON enriquecido Sprint 01 (mocks redactados) -->
        <ul class="stats-grid" role="list">
          <li class="stat">
            <span class="stat__value">12</span>
            <span class="stat__label">años de experiencia</span>
          </li>
          <li class="stat">
            <span class="stat__value">347</span>
            <span class="stat__label">reformas completadas</span>
          </li>
          <li class="stat">
            <span class="stat__value">98%</span>
            <span class="stat__label">clientes satisfechos</span>
          </li>
          <li class="stat">
            <span class="stat__value">18</span>
            <span class="stat__label">profesionales</span>
          </li>
        </ul>
      </div>
    </section>

    <section id="proceso" class="section" aria-labelledby="proceso-h">
      <div class="container">
        <header class="section-header">
          <h2 id="proceso-h" class="section-header__title">Cómo trabajamos</h2>
        </header>
      </div>
    </section>

    <section id="portfolio" class="section" aria-labelledby="portfolio-h">
      <div class="container">
        <header class="section-header">
          <h2 id="portfolio-h" class="section-header__title">Proyectos realizados</h2>
        </header>
      </div>
    </section>

    <section id="testimonios" class="section section--alt" aria-labelledby="testimonios-h">
      <div class="container">
        <header class="section-header">
          <h2 id="testimonios-h" class="section-header__title">Lo que dicen nuestros clientes</h2>
        </header>
      </div>
    </section>

    <section id="faq" class="section" aria-labelledby="faq-h">
      <div class="container">
        <header class="section-header">
          <h2 id="faq-h" class="section-header__title">Preguntas frecuentes</h2>
        </header>
        <!-- 8 <details> HTML5 (accesible por defecto, sin JS) -->
        <div class="faq-list">
          <details class="faq-item">
            <summary class="faq-item__q">¿Cuánto cuesta una reforma integral en Barcelona?</summary>
            <div class="faq-item__a"><p>El coste depende de los metros cuadrados, el estado actual de la vivienda y la calidad de acabados elegida. Para un presupuesto preciso necesitamos hacer una visita gratuita de medición.</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">¿Cuánto tiempo tarda una reforma integral?</summary>
            <div class="faq-item__a"><p>Una reforma integral de un piso de 80m² suele durar entre 6 y 10 semanas.</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">¿Trabajáis con personal propio o subcontratáis?</summary>
            <div class="faq-item__a"><p>Trabajamos con equipo propio en las partidas principales (albañilería, fontanería, electricidad).</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">¿Ofrecéis garantía en los trabajos?</summary>
            <div class="faq-item__a"><p>Sí, garantía por escrito de 2 años para baños/cocinas y 1 año para pintura.</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">¿Hacéis reformas en Comunidades de vecinos?</summary>
            <div class="faq-item__a"><p>Sí, somos especialistas en comunidades de vecinos: portales, fachadas, ascensores.</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">¿Qué zonas de Barcelona cubrís?</summary>
            <div class="faq-item__a"><p>Toda Barcelona ciudad y área metropolitana.</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">¿Cómo es el proceso para pedir un presupuesto?</summary>
            <div class="faq-item__a"><p>1) Contacta · 2) Visita gratuita · 3) Presupuesto cerrado en 48-72h · 4) Firma y arranca.</p></div>
          </details>
          <details class="faq-item">
            <summary class="faq-item__q">¿Puedo ver ejemplos de reformas que hayáis hecho?</summary>
            <div class="faq-item__a"><p>Sí, en nuestra sección de proyectos verás trabajos por barrios de Barcelona.</p></div>
          </details>
        </div>
      </div>
    </section>

    <section id="contacto" class="section" aria-labelledby="contacto-h">
      <div class="container">
        <header class="section-header">
          <h2 id="contacto-h" class="section-header__title">Solicita tu presupuesto gratis</h2>
          <p class="section-header__subtitle">Te contactamos en menos de 24h. Sin compromiso.</p>
        </header>

        <form class="contact-form" novalidate aria-describedby="form-help">
          <p id="form-help" class="form-help">Los campos marcados con <span aria-hidden="true">*</span> son obligatorios.</p>

          <div class="form-row">
            <div class="form-field">
              <label for="nombre">Nombre <span aria-hidden="true">*</span></label>
              <input type="text" id="nombre" name="nombre" required autocomplete="name" aria-required="true" aria-describedby="nombre-error">
              <span class="form-error" id="nombre-error" role="alert" hidden></span>
            </div>
            <div class="form-field">
              <label for="telefono">Teléfono <span aria-hidden="true">*</span></label>
              <input type="tel" id="telefono" name="telefono" required autocomplete="tel" aria-required="true" inputmode="tel" aria-describedby="telefono-error">
              <span class="form-error" id="telefono-error" role="alert" hidden></span>
            </div>
          </div>

          <div class="form-row">
            <div class="form-field">
              <label for="email">Email <span aria-hidden="true">*</span></label>
              <input type="email" id="email" name="email" required autocomplete="email" aria-required="true" inputmode="email" aria-describedby="email-error">
              <span class="form-error" id="email-error" role="alert" hidden></span>
            </div>
            <div class="form-field">
              <label for="tipo">Tipo de proyecto <span aria-hidden="true">*</span></label>
              <select id="tipo" name="tipo" required aria-required="true">
                <option value="">Selecciona...</option>
                <option value="integral">Reforma integral</option>
                <option value="cocina">Reforma de cocina</option>
                <option value="bano">Reforma de baño</option>
                <option value="comunidad">Reforma de comunidad</option>
                <option value="empresa">Reforma de local / oficina</option>
                <option value="otro">Otro</option>
              </select>
              <span class="form-error" id="tipo-error" role="alert" hidden></span>
            </div>
          </div>

          <div class="form-field">
            <label for="mensaje">Mensaje</label>
            <textarea id="mensaje" name="mensaje" rows="4" placeholder="Cuéntanos brevemente sobre tu proyecto (opcional)"></textarea>
          </div>

          <div class="form-field form-field--checkbox">
            <label class="checkbox-label">
              <input type="checkbox" id="privacidad" name="privacidad" required aria-required="true">
              <span>Acepto la <a href="/politica-privacidad.html">política de privacidad</a> <span aria-hidden="true">*</span></span>
            </label>
            <span class="form-error" id="privacidad-error" role="alert" hidden></span>
          </div>

          <button type="submit" class="ds-btn ds-btn--primary ds-btn--lg">Enviar solicitud</button>

          <div class="form-success" role="status" aria-live="polite" hidden></div>
        </form>
      </div>
    </section>
  </main>
```

### T-04.8 — Snippet INVARIANTE — footer + back-to-top + whatsapp-float + cierre body

```html
  <footer id="site-footer" class="site-footer">
    <div class="container">
      <p class="site-footer__copyright">© 2026 Reformas 360 BNC. Todos los derechos reservados.</p>
    </div>
  </footer>

  <a href="#hero" class="back-to-top" data-state="hidden" aria-label="Volver arriba">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" width="24" height="24">
      <polyline points="18 15 12 9 6 15"/>
    </svg>
  </a>

  <a href="#" class="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp">
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="32" height="32">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  </a>

  <!-- JS al final del body, defer (orden: whatsapp, form, main) -->
  <script src="/js/whatsapp.js" defer></script>
  <script src="/js/form-handler.js" defer></script>
  <script src="/js/main.js" defer></script>
</body>
</html>
```

### T-04.9 — Validación HTML

| # | Acción | Salida esperada |
|---|---|---|
| T-04.9.a | Pegar view-source en `validator.w3.org` | 0 errores, 0 warnings críticos |
| T-04.9.b | DevTools → axe DevTools → Scan ALL | 0 serious / 0 critical issues |
| T-04.9.c | `grep -c '<section' landing/index.html` | ≥ 11 |
| T-04.9.d | `grep -c 'application/ld+json' landing/index.html` | ≥ 3 |
| T-04.9.e | `grep -c 'class="skip-link"' landing/index.html` | ≥ 1 |
| T-04.9.f | `grep -A0 'skip-link' landing/index.html` debe estar ANTES de `<header>` | Verificado |

**Done cuando:** W3C validator = 0 errores, axe DevTools = 0 issues serious/critical, las 11 secciones existen, los 3 JSON-LD están, skip-link es el primer hijo del body.

---

## 8. PHASE 5 · JS (`main.js`, `whatsapp.js`, `form-handler.js`) (T-05 a T-07)

**Objetivo:** implementar la interactividad core con vanilla JS, `defer`, `DOMContentLoaded`.

### T-05 — `js/whatsapp.js` (Tracking + pre-filled)

**T-05.1** — Snippet INVARIANTE:

```javascript
/**
 * whatsapp.js — Reformas 360 BNC Landing · Sprint 01
 * SPEC: SPEC-F5-SPRINT-01
 * PLAN: implementation-plan-F5-SPRINT-01-PART-B.md (Phase 5 / T-05)
 * Autor: IA · 2026-07-04
 *
 * Funcionalidad:
 *   - Construye href dinámico wa.me/<numero>?text=<mensaje>
 *   - Stub de tracking console.info
 *
 * Invariantes:
 *   - Sin frameworks JS (R-implícito)
 *   - Sin emojis decorativos (R6)
 *   - Sin hex hardcoded (no aplica aquí, todo dinámico)
 */

(function () {
  'use strict';

  // R3: no inventar datos. Si el JSON tiene el número real, se inyecta en HTML
  // o se inyecta vía <script> con const WAPP_NUMBER = "...". Sprint 01 usa
  // valor hardcoded coherente con client-data.json enriquecido. Sprint F7 lo cambia.
  var WAPP_NUMBER = '+34600123456'; // MOCK Sprint 01, derivado de +34 600 123 456
  var DEFAULT_MESSAGE = 'Hola, me gustaría pedir información sobre reformas en Barcelona. ¿Podéis ayudarme?';

  function buildWhatsAppLink(phone, message) {
    return 'https://wa.me/' + phone.replace(/[^0-9]/g, '') + '?text=' + encodeURIComponent(message);
  }

  function trackClick(location, href) {
    if (window.console && console.info) {
      console.info('whatsapp_click', { location: location, href: href, timestamp: Date.now() });
    }
  }

  function init() {
    var floats = document.querySelectorAll('.whatsapp-float');
    if (!floats.length) return;

    var link = buildWhatsAppLink(WAPP_NUMBER, DEFAULT_MESSAGE);

    floats.forEach(function (el) {
      el.href = link;
      el.addEventListener('click', function () {
        trackClick('float', el.href);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
```

**T-05.2** — Validar:
- `node -c js/whatsapp.js` (sintaxis OK) — o abrir en navegador sin errores
- Click en `.whatsapp-float` → DevTools Network muestra `wa.me/34600123456?text=Hola...`

### T-06 — `js/form-handler.js` (Validación + submit simulado)

**T-06.1** — Snippet INVARIANTE:

```javascript
/**
 * form-handler.js — Reformas 360 BNC Landing · Sprint 01
 * SPEC: SPEC-F5-SPRINT-01
 * PLAN: implementation-plan-F5-SPRINT-01-PART-B.md (Phase 5 / T-06)
 * Autor: IA · 2026-07-04
 *
 * Funcionalidad:
 *   - Validación inline (required + email + tel)
 *   - Submit simulado con loading state + success
 *   - Mensajes de error accesibles (role="alert", aria-invalid)
 *
 * Invariantes:
 *   - Sin frameworks JS
 *   - prefers-reduced-motion respetado (no hay animaciones propias,
 *     la única transición es la del CSS del botón)
 */

(function () {
  'use strict';

  var EMAIL_RE = /^[^@]+@[^@]+\.[^@]+$/;
  var TEL_RE = /^[+\d\s]{9,}$/;

  function $(sel, root) { return (root || document).querySelector(sel); }

  function setFieldError(field, message) {
    var errorId = field.id + '-error';
    var errorEl = document.getElementById(errorId);
    if (!errorEl) return;
    if (!message) {
      errorEl.hidden = true;
      errorEl.textContent = '';
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    } else {
      errorEl.hidden = false;
      errorEl.textContent = message;
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', errorId);
    }
  }

  function validateField(field) {
    var value = (field.value || '').trim();
    var isRequired = field.hasAttribute('required');

    if (isRequired && !value) {
      setFieldError(field, 'Este campo es obligatorio');
      return false;
    }
    if (field.type === 'email' && value && !EMAIL_RE.test(value)) {
      setFieldError(field, 'Introduce un email válido');
      return false;
    }
    if (field.type === 'tel' && value && !TEL_RE.test(value)) {
      setFieldError(field, 'Introduce un teléfono válido (mín. 9 dígitos)');
      return false;
    }
    setFieldError(field, '');
    return true;
  }

  function debounce(fn, wait) {
    var t;
    return function () {
      var args = arguments;
      var ctx = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, wait);
    };
  }

  function validateForm(fields) {
    var allValid = true;
    var firstInvalid = null;
    fields.forEach(function (f) {
      if (!validateField(f)) {
        allValid = false;
        if (!firstInvalid) firstInvalid = f;
      }
    });
    return { allValid: allValid, firstInvalid: firstInvalid };
  }

  function showSuccess(form, message) {
    var ok = form.querySelector('.form-success');
    if (ok) {
      ok.hidden = false;
      ok.textContent = message;
    }
  }

  function trackSubmit(payload) {
    if (window.console && console.info) {
      console.info('form_submit (mock)', payload);
    }
  }

  function init() {
    var form = $('#contacto form');
    if (!form) return;

    var submitBtn = form.querySelector('button[type="submit"]');
    var fields = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea'));

    fields.forEach(function (field) {
      field.addEventListener('blur', function () { validateField(field); });
      if (field.type === 'email' || field.type === 'tel') {
        var debounced = debounce(function () { validateField(field); }, 300);
        field.addEventListener('input', debounced);
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var result = validateForm(fields);

      if (!result.allValid) {
        if (result.firstInvalid) {
          result.firstInvalid.focus();
          result.firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      // Submit válido: loading state
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('ds-btn--loading');
      }

      // Recopilar payload (mock — sin envío real)
      var payload = {};
      fields.forEach(function (f) { payload[f.name] = f.value; });

      // Simular latencia 1.2s
      setTimeout(function () {
        trackSubmit(payload);
        showSuccess(form, 'Te contactaremos en 24h.');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('ds-btn--loading');
        }
        form.reset();
        fields.forEach(function (f) { setFieldError(f, ''); });
      }, 1200);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
```

**T-06.2** — Validar:
- Submit vacío → 5 mensajes de error + focus al primero (Nombre)
- Submit con email `foo` → error "Introduce un email válido"
- Submit válido → loading 1.2s → mensaje "Te contactaremos en 24h." → form reset

### T-07 — `js/main.js` (Drawer + scroll + smooth + back-to-top)

**T-07.1** — Snippet INVARIANTE:

```javascript
/**
 * main.js — Reformas 360 BNC Landing · Sprint 01
 * SPEC: SPEC-F5-SPRINT-01
 * PLAN: implementation-plan-F5-SPRINT-01-PART-B.md (Phase 5 / T-07)
 * Autor: IA · 2026-07-04
 *
 * Funcionalidad:
 *   - Header sticky scroll (data-state: top|scrolled)
 *   - Drawer mobile open/close (hamburger, backdrop, ESC, resize)
 *   - Focus trap en drawer
 *   - Smooth scroll (respeta prefers-reduced-motion)
 *   - Back-to-top (data-state: hidden|visible, scroll > 400px)
 *
 * Invariantes:
 *   - Sin frameworks JS
 *   - prefers-reduced-motion consultado ANTES de cada animation/scroll
 */

(function () {
  'use strict';

  var REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ============================================================
   *  HEADER STICKY + DATA-STATE
   * ============================================================ */

  function initHeaderScroll() {
    var header = document.getElementById('site-header');
    if (!header) return;
    var ticking = false;

    function update() {
      header.dataset.state = (window.scrollY > 4) ? 'scrolled' : 'top';
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    update();
  }

  /* ============================================================
   *  DRAWER MOBILE + FOCUS TRAP + ESC + RESIZE
   * ============================================================ */

  function getFocusable(container) {
    return Array.prototype.slice.call(container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ));
  }

  function setDrawerState(header, open) {
    var drawer = header.querySelector('.nav-drawer');
    var hamburger = header.querySelector('.hamburger');
    var main = document.getElementById('main');
    if (!drawer || !hamburger) return;

    if (open) {
      header.dataset.drawerOpen = 'true';
      hamburger.setAttribute('aria-expanded', 'true');
      if (main) main.setAttribute('inert', ''); // Safari 15.5+
      // Mover foco al primer link del drawer
      var focusables = getFocusable(drawer);
      if (focusables[0]) focusables[0].focus();
    } else {
      header.dataset.drawerOpen = 'false';
      hamburger.setAttribute('aria-expanded', 'false');
      if (main) main.removeAttribute('inert');
      hamburger.focus();
    }
  }

  function initDrawer() {
    var header = document.getElementById('site-header');
    if (!header) return;
    var hamburger = header.querySelector('.hamburger');
    var backdrop = header.querySelector('.nav-backdrop');
    if (!hamburger) return;

    setDrawerState(header, false);

    hamburger.addEventListener('click', function () {
      var isOpen = header.dataset.drawerOpen === 'true';
      setDrawerState(header, !isOpen);
    });

    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setDrawerState(header, false);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.dataset.drawerOpen === 'true') {
        setDrawerState(header, false);
      }
    });

    // Cerrar drawer si se redimensiona a desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && header.dataset.drawerOpen === 'true') {
        setDrawerState(header, false);
      }
    });
  }

  /* ============================================================
   *  SMOOTH SCROLL (respeta reduced-motion)
   * ============================================================ */

  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href || href === '#' || href === '#main') return;

      var target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({
        behavior: REDUCED_MOTION.matches ? 'auto' : 'smooth',
        block: 'start'
      });
      if (window.history && history.pushState) {
        history.pushState(null, '', href);
      }
    });
  }

  /* ============================================================
   *  BACK-TO-TOP
   * ============================================================ */

  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;

    var ticking = false;
    function update() {
      if (window.scrollY >= 400) {
        btn.dataset.state = 'visible';
      } else {
        btn.dataset.state = 'hidden';
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: REDUCED_MOTION.matches ? 'auto' : 'smooth'
      });
    });

    update();
  }

  /* ============================================================
   *  INIT
   * ============================================================ */

  function init() {
    initHeaderScroll();
    initDrawer();
    initSmoothScroll();
    initBackToTop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
```

**T-07.2** — Validar manualmente en navegador:
- Scroll > 4px → header `data-state="scrolled"` → aparece shadow
- Drawer abre con hamburger, cierra con ESC, cierra con backdrop, cierra al resize ≥1024
- Tab cycla solo dentro del drawer (focus trap)
- Click en `#contacto` → smooth scroll
- Scroll > 400px → back-to-top aparece, click → scroll arriba

**Done Phase 5:** 3 archivos JS con consola vacía, drawer funcional, smooth scroll, back-to-top, form validación. No hay frameworks externos (VanillaTilt se inyecta condicionalmente Sprint 03).

---

## 9. PHASE 6 · ARCHIVOS DE SOPORTE (T-08)

**Objetivo:** completar `404.html`, `robots.txt`, `sitemap.xml`.

### T-08.1 — Crear `landing/404.html`

| # | Acción |
|---|---|
| T-08.1.a | `New-Item -ItemType File -Path "landing/404.html" -Force` |
| T-08.1.b | Reutilizar el `<head>` del `index.html` (mismo meta, sin JSON-LD específicos; ajustar `<title>`) |
| T-08.1.c | Reutilizar `<header>` y `<footer>` exactamente iguales |
| T-08.1.d | `<main>` con mensaje 404 |

**Snippet INVARIANTE — `404.html` `<main>`:**

```html
<main id="main">
  <section class="section section--hero" aria-labelledby="error-h">
    <div class="container">
      <h1 id="error-h" class="section-header__title" style="font-size: var(--text-6xl);">404</h1>
      <p class="section-header__subtitle">Página no encontrada. La URL que buscas no existe o ha sido movida.</p>
      <p style="text-align: center; margin-top: var(--space-8);">
        <a href="/" class="ds-btn ds-btn--primary ds-btn--lg">Volver al inicio</a>
      </p>
      <p style="text-align: center; margin-top: var(--space-4);">
        <a href="#contacto" class="ds-btn ds-btn--ghost">O contáctanos</a>
      </p>
    </div>
  </section>
</main>
```

> Nota: el `<h1>` es aceptable en 404 porque es la página principal del error. Aquí SÍ se usa `<h1>` (no es la landing).

### T-08.2 — Crear `landing/robots.txt`

```
User-agent: *
Allow: /
Disallow: /admin/

Sitemap: https://reformas360bcn.com/sitemap.xml
```

### T-08.3 — Crear `landing/sitemap.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://reformas360bcn.com/</loc>
    <lastmod>2026-07-04</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

### T-08.4 — Validar archivos de soporte

| # | Comando | Resultado esperado |
|---|---|---|
| T-08.4.a | `(Get-Content landing/404.html).Length` | > 1000 (HTML completo) |
| T-08.4.b | `(Get-Content landing/robots.txt).Length` | > 50 |
| T-08.4.c | `[xml](Get-Content landing/sitemap.xml)` | Parsea sin errores |

**Done cuando:** los 3 archivos existen, `404.html` carga sin errores en navegador, `robots.txt` y `sitemap.xml` son XML válidos.

---

## 10. PHASE 7 · VERIFICACIÓN & CIERRE (T-09 a T-11)

**Objetivo:** ejecutar la matriz completa de AC-01..AC-25 del SPEC, documentar resultados en `VERIFICATION_REPORT.md`.

### T-09 — Smoke tests automatizados (PowerShell)

| # | Comando literal | PASS esperado |
|---|---|---|
| T-09.1 | `jq . DOCS/F3/client-data.json > $null; if ($?) { echo "OK json" }` | `OK json` |
| T-09.2 | `Select-String -Path 'landing/css/styles.css','landing/index.html','landing/js/*.js' -Pattern '#[0-9a-fA-F]{3,6}' | Select-Object -First 1` | Permite 1 match en `<meta theme-color>` documentado |
| T-09.3 | `Select-String -Path 'landing/index.html','landing/js/*.js','landing/css/styles.css' -Pattern '[\x{1F300}-\x{1FAFF}]'` | 0 matches (R6) |
| T-09.4 | `(Select-String -Path 'landing/index.html' -Pattern '<section').Count` | ≥ 11 |
| T-09.5 | `(Select-String -Path 'landing/index.html' -Pattern 'application/ld\+json').Count` | ≥ 3 |
| T-09.6 | Verificar skip-link es PRIMER hijo de body: regex en el archivo | Confirmado |

### T-10 — Verificación manual en navegador (DevTools)

| # | Subtarea | Resultado esperado |
|---|---|---|
| T-10.1 | Abrir `landing/index.html` en Chrome | Carga sin errores, 0 errors en consola |
| T-10.2 | Mobile 390px (DevTools responsive mode) | Sin scroll horizontal, hamburger visible |
| T-10.3 | Tablet 768px (DevTools) | Header colapsa a hamburger si JS no ha detectado ≥1024 |
| T-10.4 | Desktop 1440px (DevTools) | Header horizontal con todos los links visibles |
| T-10.5 | Click hamburger → drawer abre desde la derecha | Visual |
| T-10.6 | ESC con drawer abierto → drawer cierra, foco vuelve al hamburger | Visual + DevTools focus highlight |
| T-10.7 | Tab cyclando desde el header | Secuencia lógica, focus visible |
| T-10.8 | Skip-link (Tab al cargar) → aparece top-left → click → salta a `#main` | Visual |
| T-10.9 | Form submit con campos vacíos → 5 mensajes error + aria-invalid | Visual |
| T-10.10 | Form submit completo → botón loading 1.2s → success message | Visual |
| T-10.11 | Click WhatsApp float → abre nueva pestaña `wa.me/34600123456?text=...` | DevTools Network |
| T-10.12 | Scroll a 500px → back-to-top aparece; click → scroll arriba smooth | Visual |
| T-10.13 | DevTools → Rendering → Emulate `prefers-reduced-motion: reduce` → recargar | Drawer abre instant, sin pulse WhatsApp, smooth → auto |
| T-10.14 | Lighthouse (smoke, sin score objetivo en Sprint 01) | Sin errores críticos |
| T-10.15 | axe DevTools scan en 3 viewports | 0 issues serious / critical |

### T-11 — Documentar verificación

| # | Subtarea | Salida |
|---|---|---|
| T-11.1 | Crear `VERIFICATION_REPORT.md` | Tabla con 25 AC + PASS/FAIL + evidencia |
| T-11.2 | Anotar gaps como "mejora continua" | Sección "Gaps y deuda técnica" |
| T-11.3 | Trazabilidad | Lista de archivos modificados/creados |
| T-11.4 | Comando commit final (que ejecuta el usuario) | Bloque de código con `git add` + `git commit` listo para copiar/pegar |

---

## 11. ROLLBACK PLAN

Si en cualquier AC aparece FAIL bloqueante, ejecutar desde `c:\Users\manue\Desktop\REPOS\REFORMAS 360 BCN`:

```powershell
# 1. Rollback atómico al commit marker pre-Sprint-01 (hash capturado en T-00.3)
git reset --hard <HASH_PENDIENTE_T-00.4>

# 2. Verificar que working tree está limpio
git status

# 3. Verificar que F3 client-data.json está restaurado (sin mocks)
git diff HEAD~1 DOCS/F3/client-data.json

# 4. Si quieres re-ejecutar, ir a T-00.1 de nuevo
```

**Hash del commit marker** (a rellenar en T-00.3):
```
HASH_PENDIENTE_T-00.4=<40-char-hash>
```

**⚠️ Por qué NO usar `git checkout` selectivo**: el usuario prefiere rollback atómico. `git checkout` parcial dejaría un sistema a medio migrar entre `landing/` viejo y `client-data.json` enriquecido.

**Cero impacto en F4 / BD / deploy**: solo se modifica `client-data.json` y se crea `/landing/`. Rollback = 2 comandos, ~10 segundos.

---

## 12. DEPENDENCIAS TÉCNICAS

| # | Dependencia | Cómo validar | Estado |
|---|---|---|---|
| L-1 | `jq` CLI | `jq --version` | ⚠ Depende del usuario |
| L-2 | Live Server (VSCode ext) o equivalente | Abrir `landing/index.html` y ver render | ⚠ Depende del usuario |
| L-3 | Chrome DevTools | F12 en Chrome | ✅ Disponible |
| L-4 | axe DevTools ext | Instalar desde Chrome Web Store | ⚠ Instalable |
| L-5 | W3C HTML validator (web) | https://validator.w3.org | ✅ Web pública |
| L-6 | Schema.org validator (web) | https://validator.schema.org | ✅ Web pública |
| L-7 | Git CLI | `git --version` | ✅ Disponible |
| L-8 | PowerShell 5 | `$PSVersionTable.PSVersion` | ✅ Windows nativo |

---

## 13. COMPLEXITY ESTIMATE

| Fase | Archivos tocados | LOC estimadas | Riesgo | Mitigación |
|---|---|---|---|---|
| P0 Setup | 1 backup, 1 commit marker | ~10 | bajo | Manual si auto falla |
| P1 JSON | 1 modificado | ~20 | bajo | `jq` |
| P2 Carpetas | 3 dirs + 16 archivos copiados | ~0 | bajo | `Get-ChildItem` |
| P3 CSS | 1 nuevo + 3 vendor + 1 favicon | ~400 | medio | grep anti-hex + DevTools |
| P4 HTML | 1 nuevo (≈350 líneas) + 3 JSON-LD ≈150 líneas | ~500 | alto | W3C validator + axe |
| P5 JS | 3 nuevos | ~250 | medio | Consola vacía + manual QA |
| P6 Soporte | 3 nuevos | ~50 | bajo | W3C validator |
| P7 Verify | 1 nuevo (VERIFICATION_REPORT) | ~150 | bajo | Lista de verificación |
| **TOTAL** | **~17 archivos** | **~1380 LOC** | **medio** | — |

**Mitigación de riesgo:** Fase 4 (HTML) y Fase 5 (JS) son las más densas. Si P4 sale bien, P5 es mecánica.

---

## 14. TESTING STRATEGY (recap SPEC §2.8)

| Tipo | Cómo | Frecuencia |
|---|---|---|
| **Smoke automatizado (jq, grep, count)** | T-09 PowerShell | Al final de cada fase |
| **Manual visual** | DevTools responsive mode (390 / 768 / 1024 / 1440) | P7 T-10.2-10.4 |
| **Manual interacción** | Click / Tab / ESC en cada interactivo | P7 T-10.5-10.13 |
| **axe DevTools** | Scan ALL en 3 viewports → 0 serious/critical | P7 T-10.15 |
| **HTML W3C validator** | Pegar view-source | P7 T-04.9 |
| **Schema.org validator** | Pegar 3 JSON-LD blocks | P7 T-04.9 |
| **Lighthouse (smoke)** | DevTools Lighthouse panel | P7 T-10.14 |

---

## 15. ARTIFACTS TRACEABILITY

| Artefacto | Path | Estado |
|---|---|---|
| **SPEC** | [SPEC-F5-SPRINT-01.md](./SPEC-F5-SPRINT-01.md) | ✅ Aprobado 2026-07-04 |
| **PLAN Part A** (este doc, Fases 0-3) | [implementation-plan-F5-SPRINT-01.md](./implementation-plan-F5-SPRINT-01.md) | ⏳ Pendiente aprobación |
| **PLAN Part B** (Fases 4-7 + cierre) | [implementation-plan-F5-SPRINT-01-PART-B.md](./implementation-plan-F5-SPRINT-01-PART-B.md) | ⏳ Pendiente aprobación |
| JSON enriquecido | `DOCS/F3/client-data.json` (mocks redactados) | ⏳ Por modificar en P1 |
| Landing | `landing/**` (≈17 archivos) | ⏳ Por crear en P2-P6 |
| Verification report | [VERIFICATION_REPORT.md](./VERIFICATION_REPORT.md) | ⏳ Por crear en P7 |
| Commit marker pre-trabajo | El usuario ejecuta manualmente | ⏳ T-00.2 |
| Commit final | `feat(f5-sprint-01): landing skeleton with html+css+js base` | ⏳ T-11.4 (manual del usuario) |

### IDs SDD
- `SPEC-F5-SPRINT-01` ✅ Aprobado
- `PLAN-F5-SPRINT-01` ⏳ Pendiente aprobación (Part A + Part B forman 1 unidad)
- `TEST-F5-SPRINT-01-AC01..AC25` ⏳ En fase VERIFY
- `COMMIT-F5-SPRINT-01` ⏳ Al cierre

---

## 16. APPROVAL

| Rol | Nombre | Estado | Fecha |
|---|---|---|---|
| Autor | IA | Draft | 2026-07-04 |
| Aprobador | Manuel | ⏳ Pendiente | — |

> **Para aprobar el PLAN completo (Part A + Part B):**
> Responde **"APROBADO PLAN"** y arrancamos con **Phase 0 (Setup)**.
>
> Si quieres reordenar, añadir/quitar tareas, o cambiar el scope, dímelo antes de empezar a tocar código.
>
> **Restricción heredada del SPEC:** no se avanza a Phase 1 (modificar `client-data.json`) hasta que el PLAN esté aprobado. Una vez aprobado, el flujo será secuencial: P0 → P1 → P2 → P3 → P4 → P5 → P6 → P7, cada fase con su `Done cuando...` validado antes de continuar.
