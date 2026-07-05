# implementation-plan · F5 SPRINT LEGAL-001 — Páginas legales (aviso legal, privacidad, cookies)

> **Plan de ejecución atómico** del SPEC-F5-SPRINT-LEGAL-001.
> Estructura patrón Panel Administrador: reglas duras → fases atómicas → rollback → testing → traceability.

| Campo | Valor |
|---|---|
| **PLAN-ID** | PLAN-F5-SPRINT-LEGAL-001 |
| **SPEC referencia** | [SPEC-F5-SPRINT-LEGAL-001.md](SPEC-F5-SPRINT-LEGAL-001.md) |
| **Versión** | 1.0 (DRAFT) |
| **Fecha** | 2026-07-05 |
| **Autor** | IA |
| **Framework** | SDD v1.2 |
| **Estado** | Pendiente de aprobación Manuel |

---

## 1. Reglas duras (R1..R14) — non-negotiable

Se aplican las reglas del AGENTS.md raíz. Reglas activas para este sprint:

- **R1**: cero hex hardcoded fuera de `theme/tokens.css` y `theme/scaffold.css`. Verificable con `grep -rE '#[0-9a-fA-F]{3,6}' landing/legal/ landing/css/styles.css` → debe dar 0 resultados.
- **R2**: sin Tailwind.
- **R3**: sin nuevas dependencias npm. Solo Google Fonts + CSS propio + nada de JS.
- **R4**: ningún dato inventado. Datos fiscales MOCK se mantienen como están en `client-data.json` con `<!-- PENDIENTE -->`.
- **R5**: logo con 5 variantes + nombre como `<span class="logo__name">`.
- **R6**: ciclo SDD completo (SPEC → PLAN → RED → GREEN → REFACTOR → VERIFY → DONE). No se salta fases.
- **R7**: sin emojis. Solo SVG `currentColor`.
- **R8**: `prefers-reduced-motion: reduce` debe desactivar todas las transiciones.
- **R9**: solo los 3 breakpoints (767/768/1024/1440).
- **R10**: mobile-first.
- **R11**: sin nuevos tokens CSS; todo sale de `tokens.css` existente.
- **R12**: `<!-- PENDIENTE -->` se mantiene en todos los campos null referenciados.
- **R13**: `git commit` NO automático. El agente entrega el comando.
- **R14**: sin `git stash`.

---

## 2. Skills invocadas por fase

| Fase | Skill | Propósito |
|---|---|---|
| Phase 0 | (manual) | Inventario baseline |
| Phase 1 (RED) | `web-dev` (light, opcional) | Referencia patrones HTML estáticos |
| Phase 2 (GREEN) | (manual) | Escritura de HTML y CSS |
| Phase 3 (VERIFY) | `ACCAUDIT` (recomendado) | Auditoría WCAG AA |
| Phase 3 (VERIFY) | Chrome DevTools MCP | Capturas + Lighthouse |
| Phase 4 (DONE) | (manual) | Reporte final + comando commit |

---

## 3. Phase 0 — Setup & inventario (baseline)

### T-00.1 · Capturar estado actual del footer de la landing

- **Acción**: abrir `landing/index.html` en Chrome DevTools (localhost) y capturar el footer en 1440px.
- **Archivo destino**: `DOCS/05_Proyecto/Implementacion_F5_Sprint_Legal_001/RED-screenshots/footer-baseline-1440.png`.
- **Salida**: imagen que muestra los 3 enlaces con `href="#"` apuntando a ningún sitio.

### T-00.2 · Verificar lectura de tokens CSS

- **Acción**: comprobar que `landing/css/styles.css` importa `tokens.css`, `scaffold.css`, `components.css` en ese orden.
- **Verificable**: `grep -A1 '@import url' landing/css/styles.css`.
- **Salida**: confirmadas las 3 imports.

### T-00.3 · Confirmar datos MOCK

- **Acción**: leer `client-data.json` y listar los campos que se referenciarán en las páginas legales:
  - `empresa.nombre_fiscal` = "Reformas 360 BNC S.L."
  - `empresa.nif` = "B-XXXXXXXX" → **PENDIENTE**
  - `empresa.direccion` completa → usar tal cual
  - `empresa.contacto.telefono_principal`, `email`, `email_presupuestos`
  - `empresa.horario`
- **Salida**: tabla en este plan (sección 7).

### T-00.4 · Inventario de archivos a crear / modificar

**Crear (10 archivos):**

```
landing/legal/es/aviso-legal.html
landing/legal/es/politica-privacidad.html
landing/legal/es/politica-cookies.html
landing/legal/ca/avis-legal.html
landing/legal/ca/politica-privacitat.html
landing/legal/ca/politica-cookies.html
landing/legal/en/legal-notice.html
landing/legal/en/privacy-policy.html
landing/legal/en/cookie-policy.html
```

**Modificar (5 archivos):**

```
landing/css/styles.css                          # añadir bloque .legal-prose, .legal-disclaimer, .lang-switcher al final (~80 líneas)
landing/index.html                              # 3 href="#" → href="/legal/es/..."
landing/i18n/mensajes-es.json                   # añadir bloque "legalLinks"
landing/i18n/mensajes-ca.json                   # añadir bloque "legalLinks"
landing/i18n/mensajes-en.json                   # añadir bloque "legalLinks"
landing/sitemap.xml                              # añadir 9 URLs
```

**Crear (3 reportes):**

```
DOCS/05_Proyecto/Implementacion_F5_Sprint_Legal_001/SPEC-F5-SPRINT-LEGAL-001.md          (ya creado)
DOCS/05_Proyecto/Implementacion_F5_Sprint_Legal_001/implementation-plan-F5-SPRINT-LEGAL-001.md (este archivo)
DOCS/05_Proyecto/Implementacion_F5_Sprint_Legal_001/RED_REPORT.md (T-01)
DOCS/05_Proyecto/Implementacion_F5_Sprint_Legal_001/VERIFICATION_REPORT-F5-SPRINT-LEGAL-001.md (T-08)
```

---

## 4. Phase 1 — RED (capturas + checklist)

### T-01.1 · Capturar estado RED del footer

- **Acción**: `mcp_Chrome_DevTools_MCP.take_screenshot` en `http://localhost:8000/` (asumiendo preview server activo) a 1440px.
- **Archivo**: `RED-screenshots/footer-actual-1440.png`.
- **Esperado**: footer muestra los 3 enlaces legales como `<a href="#">`.

### T-01.2 · Crear RED_REPORT con checklist

- **Acción**: crear `RED_REPORT.md` con el checklist visual de las 9 páginas esperadas (estructura, contenido, estilos).
- **Acción**: marcar cada item como ⬜ PENDIENTE.
- **Plantilla**:

```markdown
# RED_REPORT · F5 SPRINT LEGAL-001

## Resumen ejecutivo
- Baseline capturado: [fecha]
- 9 páginas por crear
- 5 archivos por modificar
- 1 archivo CSS por extender

## Checklist RED — qué debe pasar cuando esté GREEN

### Estructura HTML
- [ ] 9 archivos HTML válidos en landing/legal/{es,ca,en}/
- [ ] Cada uno con DOCTYPE, lang correcto, viewport, theme-color
- [ ] Cada uno con title + meta description + canonical + hreflang × 3 + x-default
- [ ] Cada uno con skip-link, header, main, footer
- [ ] Cada uno con banner .legal-disclaimer

### Contenido
- [ ] Aviso legal (8 secciones): datos titular, objeto, responsabilidad, IP, etc.
- [ ] Política privacidad (10 secciones): responsable, finalidades, derechos RGPD
- [ ] Política cookies (8 secciones): tipos, técnicas, cómo gestionar
- [ ] Textos en ES, CA y EN coherentes
- [ ] Datos MOCK de client-data.json con <!-- PENDIENTE -->

### Estilos
- [ ] Cero hex hardcoded (verificable con grep)
- [ ] .legal-prose, .legal-disclaimer, .lang-switcher funcionan
- [ ] Responsive 390/768/1024/1440
- [ ] prefers-reduced-motion desactiva transiciones
- [ ] WCAG AA: contraste + focus visible

### Integración con landing
- [ ] index.html líneas 995-997 con href actualizado
- [ ] 3 JSON i18n con bloque legalLinks
- [ ] sitemap.xml con 9 URLs

### Verificación
- [ ] axe DevTools 0 serious/critical en cada página
- [ ] Capturas 4 viewports × 3 páginas × 3 idiomas = 36 screenshots
- [ ] Lighthouse Performance ≥90, A11y ≥90, Best Practices ≥90, SEO ≥90
```

### T-01.3 · Verificar invariantes

- **Invariante 1**: ninguna key de `mensajes-{es,ca,en}.json` se modifica, solo se añade `legalLinks`.
- **Invariante 2**: ninguna regla CSS existente de `styles.css` se modifica, solo se añaden ~80 líneas nuevas al final.
- **Invariante 3**: los 3 hrefs del footer de `index.html` solo cambian su `href`, no su contenido `data-i18n`.

---

## 5. Phase 2 — GREEN (implementación)

### T-02.1 · Crear 3 páginas en ES

**Archivos**:

1. `landing/legal/es/aviso-legal.html`
2. `landing/legal/es/politica-privacidad.html`
3. `landing/legal/es/politica-cookies.html`

**Estructura común** (per SPEC §2.3.1):

```html
<!DOCTYPE html>
<html lang="es-ES">
<head>...</head>
<body>
  <a class="skip-link" href="#main">Saltar al contenido principal</a>
  <header class="site-header"> ... </header>
  <main id="main">
    <aside class="legal-disclaimer"> ... </aside>
    <article class="legal-prose"> ... </article>
  </main>
  <footer class="site-footer"> ... </footer>
</body>
</html>
```

**Contenido por página** (ver SPEC §2.3.3): redactar en ES siguiendo patrón LSSI-CE / RGPD / LSSI-CE cookies.

### T-02.2 · Crear 3 páginas en CA

**Archivos**:

1. `landing/legal/ca/avis-legal.html`
2. `landing/legal/ca/politica-privacitat.html`
3. `landing/legal/ca/politica-cookies.html`

**Diferencias respecto a ES**:

- `<html lang="ca-ES">`
- Textos en catalán (mismas secciones, contenido equivalente)
- Lang switcher en página: `aria-current="true"` en el link "CA"
- Hreflang cross-link a ES y EN

### T-02.3 · Crear 3 páginas en EN

**Archivos**:

1. `landing/legal/en/legal-notice.html`
2. `landing/legal/en/privacy-policy.html`
3. `landing/legal/en/cookie-policy.html`

**Diferencias respecto a ES**:

- `<html lang="en">`
- Textos en inglés (mismas secciones, contenido equivalente)
- Lang switcher en página: `aria-current="true"` en el link "EN"
- Hreflang cross-link a ES y CA

### T-02.4 · Añadir bloque CSS a `styles.css`

- **Acción**: append de las ~80 líneas del SPEC §2.3.4 al final de `landing/css/styles.css`.
- **NO** modificar ninguna regla existente.
- **Verificable**: `wc -l landing/css/styles.css` antes y después (debe aumentar ~80 líneas).

### T-02.5 · Modificar `index.html` (footer)

- **Acción**: cambiar 3 líneas (995-997):

```html
<li><a href="/legal/es/aviso-legal.html" data-i18n="footer.legal.avisoLegal">Aviso legal</a></li>
<li><a href="/legal/es/politica-privacidad.html" data-i18n="footer.legal.privacidad">Política de privacidad</a></li>
<li><a href="/legal/es/politica-cookies.html" data-i18n="footer.legal.cookies">Política de cookies</a></li>
```

### T-02.6 · Modificar 3 JSON i18n

**Para cada `mensajes-{es,ca,en}.json`**, añadir bloque al final (antes del cierre `}`):

```json
,
"legalLinks": {
  "avisoLegal": "/legal/es/aviso-legal.html",
  "privacidad": "/legal/es/politica-privacidad.html",
  "cookies": "/legal/es/politica-cookies.html"
}
```

⚠️ **Cuidado con la coma final**: añadir coma al último bloque existente y luego el nuevo bloque. Validar JSON con `node -e "JSON.parse(require('fs').readFileSync('landing/i18n/mensajes-es.json'))"`.

### T-02.7 · Modificar `sitemap.xml`

Añadir 9 entradas `<url>` después de la última existente:

```xml
<url>
  <loc>https://reformas360bcn.com/legal/es/aviso-legal.html</loc>
  <lastmod>2026-07-05</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.3</priority>
</url>
... (×9)
```

---

## 6. Phase 3 — REFACTOR (mejoras sin cambio de comportamiento)

### T-03.1 · Validar no duplicación

- **Acción**: comparar las 9 páginas entre sí; si hay bloques HTML repetidos grandes, considerar un helper JS (NO en este sprint — son documentos estáticos).
- **Decisión**: aceptar duplicación. El SPEC §2.8 lo justifica (páginas legales son documentos estáticos, no se sirven dinámicamente).

### T-03.2 · Validar contenido de los 3 idiomas

- **Acción**: revisar que las versiones CA y EN son traducciones coherentes de la versión ES (mismas secciones, mismo orden, misma profundidad).
- **Salida**: nota en `VERIFICATION_REPORT` confirmando coherencia.

---

## 7. Phase 4 — VERIFY (gate final)

### T-04.1 · Verificación R1 (cero hex hardcoded)

```bash
grep -rE '#[0-9a-fA-F]{3,6}' landing/legal/ landing/css/styles.css
```

**Esperado**: 0 resultados.

### T-04.2 · Verificación estructural

```bash
ls landing/legal/es/*.html landing/legal/ca/*.html landing/legal/en/*.html | wc -l
```

**Esperado**: 9.

### T-04.3 · Verificación sitemap

```bash
grep -c '<loc>' landing/sitemap.xml
```

**Esperado**: ≥ 9 (dependiendo de las URLs que ya existieran antes).

### T-04.4 · Verificación i18n JSON

```bash
grep 'legalLinks' landing/i18n/mensajes-es.json landing/i18n/mensajes-ca.json landing/i18n/mensajes-en.json
```

**Esperado**: 3 líneas, una por archivo.

### T-04.5 · Capturas responsive con Chrome DevTools MCP

Para cada combinación (3 páginas × 3 idiomas × 4 viewports) = **36 capturas**.

Viewport matrix:

| Viewport | Width |
|---|---|
| mobile | 390 |
| tablet | 768 |
| desktop | 1024 |
| desktop XL | 1440 |

**Acción**: para cada URL (ej: `http://localhost:8000/legal/es/aviso-legal.html`), ejecutar `mcp_Chrome_DevTools_MCP.resize_page` + `take_screenshot`.

**Archivo destino**: `DOCS/05_Proyecto/Implementacion_F5_Sprint_Legal_001/VERIFY-screenshots/{lang}-{page}-{viewport}.png`.

### T-04.6 · axe DevTools scan

**Acción**: para cada una de las 9 páginas, abrir Chrome DevTools → axe DevTools → Scan ALL.

**Esperado**: 0 issues "serious" o "critical".

**Anotar** los "moderate" o "minor" en el VERIFICATION_REPORT.

### T-04.7 · Verificación Tab order

**Acción**: en cada página, pulsar Tab repetidamente y verificar que el foco recorre:
1. Skip-link
2. Logo
3. Nav links (Inicio, Aviso legal, Privacidad, Cookies)
4. Lang switcher (ES → CA → EN)
5. CTA "Volver al inicio"
6. Footer (logo, links legales)

**Esperado**: orden lógico, focus visible en cada paso (outline `--border-focus`).

### T-04.8 · Verificación `prefers-reduced-motion`

**Acción**: Chrome DevTools → Rendering → Emulate CSS media feature `prefers-reduced-motion: reduce`.

**Esperado**: las transiciones del `lang-switcher` y de los `legal-prose a:hover` se desactivan.

### T-04.9 · Verificación Lighthouse

**Acción**: en una página representativa (ej: `legal/es/aviso-legal.html`), Lighthouse CLI o DevTools panel.

**Esperado**:

- Performance ≥ 90
- Accessibility ≥ 90
- Best Practices ≥ 90
- SEO ≥ 90

Las páginas son estáticas y ligeras, debería ser fácil llegar a 100.

### T-04.10 · Verificación HTML validator

**Acción**: copiar/pegar cada HTML en https://validator.w3.org/.

**Esperado**: 0 errores. Warnings permitidos si son cosméticos.

### T-04.11 · Verificación enlaces rotos

**Acción**: `curl -I http://localhost:8000/legal/es/aviso-legal.html` etc.

**Esperado**: HTTP 200 en todas.

---

## 8. Phase 5 — DONE (reporte final + commit)

### T-05.1 · Crear `VERIFICATION_REPORT-F5-SPRINT-LEGAL-001.md`

**Estructura** (patrón Panel Administrador):

1. Resumen ejecutivo
2. Resultados por Acceptance Criteria (AC-01 a AC-15)
3. Cumplimiento del DoD
4. Gaps y deuda técnica
5. Trazabilidad de commits
6. Aprobaciones

### T-05.2 · Entregar comando de commit (no ejecutar)

```bash
git add landing/legal/ landing/css/styles.css landing/index.html landing/i18n/mensajes-es.json landing/i18n/mensajes-ca.json landing/i18n/mensajes-en.json landing/sitemap.xml

git commit -m "$(cat <<'EOF'
feat(legal): add aviso legal, privacidad y cookies (3 idiomas)

Crea las 9 páginas legales estáticas (aviso legal, política de
privacidad y política de cookies × es/ca/en) en landing/legal/{lang}/.

Cumple LSSI-CE Art. 10 (aviso legal), RGPD Arts. 13-14 (privacidad)
y LSSI-CE Art. 22.2 (cookies).

- 9 HTML estáticos con header, main (con .legal-disclaimer + .legal-prose)
  y footer reducido
- Bloque CSS nuevo: .legal-prose, .legal-disclaimer, .lang-switcher
- index.html: 3 hrefs del footer actualizados a /legal/es/...
- 3 JSON i18n: nuevo bloque legalLinks
- sitemap.xml: 9 URLs nuevas con priority 0.3

Disclaimer visible en cada página: "BORRADOR — pendiente revisión legal".

SPEC: SPEC-F5-SPRINT-LEGAL-001
PLAN: implementation-plan-F5-SPRINT-LEGAL-001.md
EOF
)"
```

---

## 9. Rollback plan

Si la verificación falla gravemente (rotura de la landing, WCAG AA no cumplido, etc.):

```bash
git reset --hard HEAD~1
```

(Equivalente a deshacer el commit inmediatamente anterior). El sprint tiene 1 commit atómico con todos los cambios relacionados.

Si el problema está solo en algunas páginas, se puede borrar selectivamente:

```bash
rm -rf landing/legal/
# revertir manualmente el styles.css, index.html, i18n y sitemap.xml
```

---

## 10. Complexity estimate

| Métrica | Valor |
|---|---|
| Archivos a crear | 9 HTML + 3 reportes |
| Archivos a modificar | 5 (1 CSS + 1 HTML + 3 JSON + 1 sitemap) |
| Líneas de código añadidas | ~80 CSS + ~9 × ~150 HTML = ~1.430 |
| Líneas eliminadas | 0 |
| Tokens nuevos | 0 |
| Dependencias nuevas | 0 |
| Riesgo técnico | Bajo |
| Riesgo legal | Medio (contenido MOCK — debe pasar por abogado) |
| Tiempo ejecución estimado | — (no se reportan estimaciones según AGENTS) |

---

## 11. Testing strategy

| Tipo | Herramienta | Verificación |
|---|---|---|
| Estructural | `ls`, `wc -l`, `grep` | 9 HTML + 1 sitemap |
| Sin hex hardcoded | `grep -rE '#[0-9a-fA-F]{3,6}'` | 0 resultados |
| JSON válido | `node -e "JSON.parse(...)"` | 0 errores en los 3 |
| HTML válido | https://validator.w3.org/ | 0 errores por página |
| Responsive | Chrome DevTools MCP | 36 capturas 4 viewports |
| Accesibilidad | axe DevTools | 0 serious/critical |
| Lighthouse | Chrome DevTools Lighthouse | ≥90 en 4 categorías |
| Reduced motion | DevTools Rendering | Transiciones desactivadas |
| Focus visible | Manual Tab | Orden lógico + outline |
| Datos del cliente | Inspección visual | MOCK mantenido + PENDIENTE |

---

## 12. Artifacts traceability

| Tipo | ID | Path |
|---|---|---|
| SPEC | SPEC-F5-SPRINT-LEGAL-001 | [SPEC-F5-SPRINT-LEGAL-001.md](SPEC-F5-SPRINT-LEGAL-001.md) |
| PLAN | PLAN-F5-SPRINT-LEGAL-001 | (este archivo) |
| RED report | — | `RED_REPORT.md` |
| VERIFY report | — | `VERIFICATION_REPORT-F5-SPRINT-LEGAL-001.md` |
| Código | — | `landing/legal/`, `landing/css/styles.css`, `landing/index.html`, `landing/i18n/*.json`, `landing/sitemap.xml` |
| Commit | — | `feat(legal): add aviso legal, privacidad y cookies (3 idiomas)` |

---

## 13. Approval

| Rol | Nombre | Estado | Fecha |
|---|---|---|---|
| Autor | IA · Manuel | DRAFT | 2026-07-05 |
| Aprobación Manuel | — | PENDIENTE | — |

> **Regla SDD**: no se ejecuta GREEN hasta que esta tabla tenga ✅ en "Aprobación Manuel".