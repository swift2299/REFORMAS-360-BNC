# Brief Técnico

**Proyecto:** Landing Page Reformas 360 BNC
**Cliente:** Reformas 360 BNC
**Fecha:** 2026-07-01
**Servicio:** Landing Page (`landing`)
**Versión:** 1.0 — Draft

---

## 1. Stack Tecnológico

| Capa | Tecnología | Justificación |
|------|------------|---------------|
| Frontend | HTML5 + CSS3 + JavaScript (ES6 vanilla) | Sin framework, carga rápida, hosting mínimo |
| Estilos | CSS custom (variables nativas, sin preprocesador) | Mantenimiento simple, cero build step |
| Fuentes | Google Fonts (fuentes system fonts como fallback) | Tipografía profesional sin coste |
| Iconos | Lucide Icons (SVG inline) | Iconos ligeros, sin dependencia de librería pesada |
| Formulario | HTML5 validation + Netlify Forms / Web3Forms | Formulario funcional sin backend (email directo) |
| Hosting | Netlify (static) o Cloudflare Pages | CDN global, SSL gratis, deploy automático desde git |
| Dominio | A contratar por el cliente | Sugerido: reformas360bnc.es o similar |

---

## 2. Arquitectura

```
landing-reformas360bnc/
├── index.html          (página única)
├── css/
│   └── styles.css      (estilos completos)
├── js/
│   └── main.js         (interactividad, formulario, smooth scroll)
├── assets/
│   ├── images/         (imágenes optimizadas WebP)
│   └── icons/          (SVG icons inline)
├── docs/               (documentación del proyecto)
└── README.md           (info del proyecto)
```

---

## 3. Páginas / Secciones

Landing de página única (SPA style):

| Sección | ID | Descripción |
|---------|----|-------------|
| Hero | `#hero` | Título, subtítulo, CTA principal, imagen de fondo o color sólido |
| Servicios | `#servicios` | Grid de 4-6 servicios con icono + descripción corta |
| Portfolio | `#portfolio` | Galería de trabajos antes/después |
| Testimonios | `#testimonios` | Cards con quotes de clientes |
| Contacto | `#contacto` | Formulario + datos de contacto |
| Footer | `#footer` | Datos legales, redes sociales, copyright |

---

## 4. SEO On-Page

| Elemento | Valor |
|----------|-------|
| Title | "Reformas 360 BNC — Reformas y Remodelaciones en Barcelona" |
| Meta description | "Empresa de reformas y remodelaciones en Barcelona. Servicios de baño, cocina, suelo, pintura y más. Presupuesto gratuito. Llámanos." |
| Canonical | URL del dominio final |
| OG tags | Title, description, image para redes sociales |
| Schema markup | LocalBusiness schema (JSON-LD) |

**Keywords objetivo:**
- "reformas barcelona"
- "reformas 360"
- "reformas y remodelaciones barcelona"
- "empresa reformas barcelona"
- "presupuesto reformas"

---

## 5. Data Model

No aplica — proyecto estático sin base de datos.

---

## 6. Integraciones Externas

| Servicio | Purpose | Auth |
|----------|---------|------|
| Netlify Forms / Web3Forms |接收formulario de contacto por email | API key pública (forms) |
| Google Fonts | Tipografía | CDN público |
| Lucide Icons | Iconos SVG | CDN o npm |
| Google Search Console | SEO y monitoring | Cuenta Google del cliente |

---

## 7. Non-Functional Requirements

**Performance:**
- Lighthouse performance >= 80 (mobile)
- First Contentful Paint < 2s
- Images optimizadas WebP con lazy loading
- CSS/JS mínimo y minificado

**Security:**
- SSL obligatoriamente (https)
- Formulario con protección anti-spam (honeypot o Netlify spam filter)
- No almacenar datos sensibles

**Accessibility:**
- Contraste WCAG AA
- Navegación por teclado funcional
- Alt text en todas las imágenes
- Form labels correctamente asociados

**Scalability:**
- Arquitectura preparada para añadir páginas en el futuro (links internos ya pensados)
- Si cliente necesita CMS más adelante, se migra a medida que WordPress con el mismo diseño

---

## 8. Hosting y Domain

| Item | Opción recomendada |
|------|--------------------|
| Hosting | Netlify (gratis) o Cloudflare Pages (gratis) |
| Dominio | reformas360bnc.es (disponibilidad a verificar) |
| SSL | Incluido en Netlify/Cloudflare Pages |
| Email | Redirigido a email del cliente (Netlify Forms notifica) |

---

## 9. Entregables Técnicos

- Código fuente completo en repositorio Git.
- Landing publicada en dominio.
- Documentación README con instrucciones de edición.
- Acceso a hosting transferido al cliente.
