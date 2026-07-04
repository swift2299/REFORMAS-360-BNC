# RED REPORT · F5 SPRINT i18n (002)

> **Baseline fallido capturado antes de empezar el sprint.** Confirma los 2 fallos materiales que este sprint va a corregir.

| Campo | Valor |
|---|---|
| **Fecha** | 2026-07-04 |
| **Autor** | IA |
| **Hash pre-trabajo** | `62f56be7c24bded0d09b93d07f923dd5810a862a` |
| **URL de auditoría** | http://127.0.0.1:9090/ (Chrome DevTools MCP, viewport 1440×900) |

---

## 1. Resumen ejecutivo

Estado **🔴 RED — 100%**. Dos fallos materiales confirmados en runtime:

1. **Cobertura de traducción = 4 elementos traducibles** (objetivo: ≥ 70).
2. **Contraste WCAG AA en `.site-nav__link` = 4.17** (objetivo: ≥ 4.5).

La infraestructura i18n (selector, `setLocale`, persistencia, JSON-LD, hooks JS) **sigue funcionando correctamente** del Sprint i18n-001, pero el HTML no está conectado.

---

## 2. Métricas medidas en runtime (Chrome DevTools MCP)

### 2.1 Cobertura `data-i18n`

```javascript
document.querySelectorAll('[data-i18n]').length       // 3
document.querySelectorAll('[data-i18n-attr]').length  // 1
total = 4
```

| Elemento | Selector | `data-i18n` actual |
|---|---|---|
| Botón `Castellano` | `.lang-option[data-locale="es"]` | `header.langOptionEs` |
| Botón `Català` | `.lang-option[data-locale="ca"]` | `header.langOptionCa` |
| Botón `English` | `.lang-option[data-locale="en"]` | `header.langOptionEn` |
| Botón toggle | `.lang-toggle` | `aria-label:header.langSelectorLabel` |

### 2.2 Cambio a `ca` — qué se traduce

Solo los 4 elementos anteriores:

| Elemento | Antes (`es`) | Después (`ca`) | Estado |
|---|---|---|---|
| `.lang-toggle` aria-label | "Cambiar idioma" | "Canviar idioma" | ✅ |
| `.lang-option[data-locale="es"]` | "Castellano" | "Castellano" | ✅ |
| `.lang-option[data-locale="ca"]` | "Català" | "Català" | ✅ |
| `.lang-option[data-locale="en"]` | "English" | "English" | ✅ |
| **Resto de la landing** | castellano | **sigue en castellano** | ❌ |

Texto medido tras `AppI18n.setLocale('ca')`:

```
navLinksCa       = ["Soluciones", "Servicios", "Proyectos", "Proceso", "FAQ", "Contacto"]
faqTitleCa       = "Preguntas frecuentes"
formTitleCa      = "Solicita tu presupuesto gratis"
footerCa         = "© 2026 Reformas 360 BNC. Todos los derechos reservados."
ctaCa            = "Presupuesto gratis"
faqQuestionsCa   = ["¿Cuánto cuesta...", "¿Cuánto tiempo...", ... 8 preguntas en castellano]
```

### 2.3 Contraste WCAG AA en `.site-nav__link`

```javascript
getComputedStyle(document.querySelector('.site-nav__link')).color
// → "rgb(211, 84, 0)" = #d35400 (token --color-accent)
```

| Métrica | Valor |
|---|---|
| Foreground | `#d35400` |
| Background | `#ffffff` |
| Ratio WCAG | **4.17** |
| Mínimo AA (texto normal) | 4.5 |
| Estado | ❌ **FAIL** |

### 2.4 Lighthouse baseline

| Categoría | Score |
|---|:---:|
| Accessibility | 96 |
| Best Practices | 100 |
| SEO | 100 |
| Agentic Browsing | 100 |

Auditorías pasadas: **55 / 56**. Única que falla:

- `color-contrast` (score 0) — 11 elementos `.site-nav__link` en `landing/index.html`.

---

## 3. Razones de fallo esperadas

| Fallo | Causa raíz |
|---|---|
| Cobertura 4/70 | Sprint i18n-001 construyó la infraestructura pero **NO tocó el HTML** para añadir `data-i18n` en los textos de las secciones |
| Contraste 4.17 | Token `--color-accent: #d35400` heredado del design system F4, insuficiente para texto normal sobre blanco |

---

## 4. Configuración de testing

- Chrome DevTools MCP (Trae IDE), viewport desktop 1440×900
- Servidor HTTP local: `python -m http.server 9090` (cwd: `landing/`)
- Sin caché (`navigate_page ignoreCache: true` no aplicado — el primer load ya estaba fresco)
- Datos del cliente: siguen siendo MOCKS (relevante para §2.13 del SPEC)

---

## 5. Trazabilidad

| Artefacto | Path |
|---|---|
| RED_REPORT (este doc) | [RED_REPORT.md](./RED_REPORT.md) |
| Screenshots baseline | `./RED-screenshots/desktop-1440-{es,ca}-before.png` |
| Lighthouse baseline | `./RED-screenshots/report.json` + `report.html` |
| SPEC | [SPEC-F5-SPRINT-I18N-002.md](./SPEC-F5-SPRINT-I18N-002.md) |
| PLAN | [implementation-plan-F5-SPRINT-I18N-002.md](./implementation-plan-F5-SPRINT-I18N-002.md) |

---

## 6. Próximos pasos

Phase 2 GREEN-HTML: añadir `data-i18n` a ≥ 70 elementos del `landing/index.html`.
Phase 3 GREEN-CSS: override `.site-nav__link { color: var(--color-accent-dark) }` en `landing/css/styles.css`.
Phase 4 GREEN-JSON: añadir 2 claves (`privacidadLabelPrefix` + `privacidadLabelLink`) × 3 idiomas.
Phase 5 VERIFY: re-auditoría MCP.