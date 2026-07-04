# =================================================================
# Sprint F5 i18n-002 — Commit command (PowerShell)
# Pegar en PowerShell o guardar como .ps1 y ejecutar.
# Verifica antes de ejecutar:
#   - Estás en c:\Users\manue\Desktop\REPOS\REFORMAS 360 BCN
#   - git status está limpio (o solo con los archivos del sprint)
# =================================================================

Set-Location "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BCN"

# 1) Eliminar backups pre-trabajo (NO se commitean)
Remove-Item landing\index.html.bak-pre-i18n002 -ErrorAction SilentlyContinue
Remove-Item landing\css\styles.css.bak-pre-i18n002 -ErrorAction SilentlyContinue
Remove-Item landing\js\main.js.bak-pre-i18n002 -ErrorAction SilentlyContinue
Remove-Item landing\i18n\mensajes-es.json.bak-pre-i18n002 -ErrorAction SilentlyContinue
Remove-Item landing\i18n\mensajes-ca.json.bak-pre-i18n002 -ErrorAction SilentlyContinue
Remove-Item landing\i18n\mensajes-en.json.bak-pre-i18n002 -ErrorAction SilentlyContinue

# 2) Stage
git add landing\index.html
git add landing\css\styles.css
git add landing\css\vendor\tokens.css
git add landing\js\main.js
git add landing\i18n\mensajes-es.json
git add landing\i18n\mensajes-ca.json
git add landing\i18n\mensajes-en.json
git add DOCS\05_Proyecto\Implementacion_F5_Sprint_i18n_002\

# 3) Estado antes de commit (verificación visual)
git status --short

# 4) Commit
$message = @"
feat(f5-i18n-002): coverage 100% + WCAG AA contrast tokens

Cierra los 2 fallos materiales del Sprint i18n-001 identificados en
VERIFICATION_REPORT-F5-SPRINT-I18N-001 §10 (Chrome DevTools audit).

- landing/index.html: 70 atributos data-i18n + data-i18n-attr
  cubriendo TODO el texto traducible visible: skip link, header
  (logo + 6 nav + CTA + hamburger + drawer), 11 secciones
  (hero/segmentos/servicios/stats/proceso/portfolio/testimonios/faq
  con 8 Q&A /contacto/form con 5 labels + 7 options + submit),
  footer, back-to-top, whatsapp
- landing/css/styles.css: override .site-nav__link usa
  --color-accent-dark para WCAG AA (ratio 6.28 sobre #ffffff)
- landing/css/vendor/tokens.css: --color-accent #d35400 -> #a04500
  (4.17 -> 6.28 sobre #ffffff) y --text-tertiary #8c99a4 -> #5d6772
  (2.91 -> 5.76) para resolver los 11 elementos con contraste FAIL
  (CTA header, submit, form-help, política link, section-empty)
- landing/js/main.js: hook syncHamburgerAriaLabel sincroniza
  aria-label del hamburger entre header.hamburgerOpen/Close
  según data-drawer-open + locale activo
- landing/i18n/mensajes-{es,ca,en}.json: 2 claves nuevas
  por idioma (privacidadLabelPrefix + privacidadLabelLink)
  para partir el label de privacidad en 2 spans traducibles

Validado:
- 70/70 elementos traducen al cambiar locale (snapshot MCP)
- Lighthouse 100/100/100/100 (Accessibility, Best Practices, SEO, Agentic)
- 56/56 auditorias PASS, 0 contraste FAIL
- Console: 0 errors, 1 warning preexistente (hamburgerOpen en init)

Queda pendiente:
- Warning de consola en init por race con fetch i18n (scope separado)
"@

git commit -m $message

# 5) Verificar
git log --oneline -3
git status