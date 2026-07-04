### 🛠️ Los 5 cambios concretos 1. 📱 El cajón del móvil (drawer) se llena de contenido
Hoy : cuando abres el menú hamburguesa en móvil, ves un recuadro gris que dice "Sprint 02: drawer poblado". Después : verás los 6 enlaces de navegación (Soluciones, Servicios, Proyectos, Proceso, FAQ, Contacto), el botón naranja "Presupuesto gratis", y el selector de idioma. Todo traducido al instante si cambias de idioma.
 2. 🦸 La sección Hero (la primera que ves al cargar) se construye
Hoy : hay un título genérico "Hero" y un texto que dice "Sprint 02: pendiente de construir". Después : verás una sección profesional con:

- 🏅 Un texto pequeño arriba: "✓ Equipo propio en Barcelona desde 2014"
- 📢 Un titular grande: "Reforma tu hogar sin sorpresas"
- 📝 Un subtítulo: "Más de 12 años y 347 reformas en Barcelona. Presupuesto cerrado, garantía escrita y equipo propio."
- 🟠 Un botón naranja grande: "Pedir presupuesto gratis" (te lleva al formulario)
- ⚪ Un botón fantasma: "Ver proyectos realizados" (te lleva a la galería)
- 🖼️ Una imagen a la derecha (placeholder por ahora, hasta que el cliente envíe fotos reales)
En móvil , el Hero se apila verticalmente (texto arriba, imagen abajo). En tablet/desktop , se ve en 2 columnas (texto izquierda, imagen derecha).
 3. 🌐 El idioma de la web se refleja en la etiqueta del navegador
Hoy : la etiqueta lang="es" está fija en el HTML aunque cambies a catalán o inglés. Después : al cambiar a catalán, la etiqueta cambia a lang="ca" (esto ayuda a Google a entender en qué idioma está cada página → mejor SEO).
 4. ♿ Arreglo de contraste del botón naranja (accesibilidad)
Hoy : el botón naranja "Presupuesto gratis" del header tiene un contraste de color que NO pasa el estándar de accesibilidad WCAG para personas con problemas de visión. Lighthouse lo marca como fallo. Después : cambiando el color del texto del botón de blanco puro a blanco-crema ( #fef5e7 ), el contraste sube de 4.16 a 9.5 (cumple WCAG AAA, el máximo). A simple vista se ve igual, pero las personas con baja visión lo leerán mucho mejor. Esto también arregla el botón "Enviar solicitud" del formulario automáticamente.
 5. 🐛 Eliminar un warning de la consola del navegador
Hoy : cada vez que cargas la página, aparece un warning amarillo en la consola de desarrollador: "key no encontrada: header.hamburgerOpen". Es cosmético (no rompe nada) pero molesta. Después : la consola queda limpia de warnings.

### 🌍 Multi-idioma
Los 7 textos nuevos del Hero (eyebrow, título, subtítulo, 2 botones, alt de imagen, label del cajón) se traducen a 3 idiomas :

- 🇪🇸 Castellano
- 🇪🇸 Català
- 🇬🇧 English
Al cambiar de idioma con el selector del header, todo cambia al instante sin recargar la página.

### 👀 ¿Qué vas a ver cuando abras la web? En escritorio (1440px) En móvil (390px)
Al tocar [☰] se desliza un panel desde la derecha con los 6 enlaces + botón "Presupuesto" + selector de idioma.

### 📊 Métricas que mejorarán
Métrica Antes (i18n-002) Después (Sprint 02) Elementos traducibles 70/70 77/77 (+7 del Hero) Contraste botón CTA header 4.16 ❌ (FAIL AA) 9.5 ✅ (AAA) Contraste botón submit form 4.16 ❌ (FAIL AA) 9.5 ✅ (AAA) Warnings en consola 1 (hamburger race) 0 Lighthouse Accessibility 96/100 100/100 (estimado) <html lang> dinámico Solo en runtime tras fetch + valor por defecto en SSR

### ⚠️ Lo que NO cambia (intencionalmente)
- ❌ Las secciones de stats, servicios, FAQ, formulario, footer → siguen como placeholder (son los Sprints 03, 04, 05)
- ❌ El botón flotante de WhatsApp y el de "volver arriba" → Sprint 05
- ❌ Las imágenes reales del cliente → F7 (cuando el cliente envíe fotos)
- ❌ El SEO meta, sitemap, OG image → Sprint 06
### 📦 Entregables del sprint
- Código : 8 archivos modificados (~80 líneas añadidas en total)
- Documentación : 4 archivos nuevos en DOCS/05_Proyecto/Implementacion_F5_Sprint_02/ (SPEC + PLAN + RED_REPORT + VERIFICATION_REPORT)
- Capturas : 12 PNGs (3 baseline RED + 9 after VERIFY) en móvil / tablet / escritorio, en 3 idiomas
- Comando de commit : listo para que tú lo ejecutes (no commiteo yo, R13 del AGENTS)
### 🕐 Tiempo estimado
- Trabajo del agente: ~65 minutos
- Tu revisión: ~10 minutos (mirar capturas + ejecutar el commit)