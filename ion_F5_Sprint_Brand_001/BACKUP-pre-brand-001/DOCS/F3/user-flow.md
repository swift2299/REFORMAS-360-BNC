# 3.3 User Flow / Flujo de Conversión

> **Source of truth:** `DOCS/F3/user-flow.md`
> **Proyecto:** Reformas 360 BNC
> **Fecha:** 2026-07-01
> **Estado:** ✅ Completo

---

## Resumen ejecutivo

La landing tiene **3 segmentos de usuario** con journeys diferenciados:

| Segmento | Driver principal | Canal entrada típico | CTA primario |
|----------|-----------------|---------------------|-------------|
| **Particular** | Urgencia / proyecto concreto | Google Search, Instagram | Formulario presupuesto |
| **Comunidad de vecinos** | Problema estructural, PLC/ascensor | Google Search, bouche-à-oreille | Llamada + visita gratuita |
| **Empresa / Local** | Apertura/reforma de local | Google Maps, Linkedin | Formulario + llamada |

**Fricción crítica por segmento:**
- Particular: desconfianza hacia reformas (múltiples presupuestos, miedo a sobrecostes)
- Comunidad: lentitud en tomar decisiones colectivas, rol del presidente
- Empresa: mínimo disruption de actividad, plazos cerrados

---

## Journey 1 — USUARIO PARTICULAR

### Perfil
- Propietario de piso en Barcelona (35-60 años)
- Tiene un proyecto concreto: cocina, baño, reforma integral
- Busca en Google: "reforma cocina barcelona", "reforma integral barcelona"
- Ya ha pedido 2-3 presupuestos a otras empresas
- Miedo principal: sobrecostes, plazos que se alargan, trabajadores que no son de la empresa

### Canales de entrada
1. **Google Search** (65%): keyword informativa ("reforma baño barcelona presupuesto", "empresa reformas barcelona opiniones")
2. **Google Maps** (15%): busca "reformas barcelona" directo en maps
3. **Instagram** (10%): ve contenido de reforma, hace screenshot y busca en web
4. **Bouche-à-oreille** (10%): le recomienda un vecino o conocido

### Journey detallado

```
[CANAL ENTRADA]
     │
     ▼
┌─────────────────────────────────────────────────────────┐
│ FASE 1 — DESCUBRIMIENTO (0-30 segundos)                │
│                                                          │
│ Llega a landing desde Google                            │
│ ○ Ve el hero: claim + propuesta de valor                │
│ ○ Lee "Equipo propio en Barcelona"                       │
│ ○ Ve foto de trabajo real                               │
│ ○ SCAN RÁPIDO: ¿parece serio? ¿diferente a otros?     │
│                                                          │
│ MICRO-CONVERSIÓN: scroll hacia servicios                 │
│ ○ Si el hero no conecta → 70% se va (bounce)           │
│ ○ Si conecta → sigue scrollando                        │
│                                                          │
│ DECISIÓN: ¿merece la pena seguir leyendo?               │
└─────────────────────────────────────────────────────────┘
     │
     ▼ Sí (40% siguen scrollando)
┌─────────────────────────────────────────────────────────┐
│ FASE 2 — EVALUACIÓN (30 segundos - 3 minutos)           │
│                                                          │
│ Evalúa si confiar:                                       │
│ ○ Sección segmentos → "¿hablan de mi caso?"            │
│ ○ Servicios -> "¿hacen lo que necesito?"                │
│ ○ Stats -> "¿tienen experiencia?"                      │
│ ○ Photos Portfolio -> "¿son de calidad?"                │
│ ○ Testimonios -> "¿a alguien como yo le fue bien?"     │
│                                                          │
│ MICRO-CONVERSIÓN:                                          │
│ ○ WhatsApp click (low commitment)                      │
│ ○ Telefono visible click                                │
│ ○ Scroll a formulario                                   │
│                                                          │
│ DECISIÓN: ¿pido presupuesto o sigo buscando?           │
└─────────────────────────────────────────────────────────┘
     │
     ▼ Sí (15% llegan al formulario)
┌─────────────────────────────────────────────────────────┐
│ FASE 3 — DECISIÓN (formulario, 2-5 minutos)            │
│                                                          │
│ Rellena formulario:                                      │
│ ○ Nombre + teléfono (obligatorio)                       │
│ ○ Tipo de reforma (dropdown)                           │
│ ○ Zona/barrio                                          │
│ ○ Mensaje opcional                                      │
│                                                          │
│ FRICCIÓN: "¿me van a llamar 15 veces?"                 │
│ ○ Añadir "Solo te contactamos para la visita"          │
│ ○ Mostrar tiempo respuesta esperado (48h)              │
│                                                          │
│ MICRO-CONVERSIÓN: WhatsApp como alternativa             │
│ ○ "Prefieres WhatsApp? → click"                        │
│ ○ Menor fricción que formulario                        │
└─────────────────────────────────────────────────────────┘
     │
     ▼ Envía formulario
┌─────────────────────────────────────────────────────────┐
│ FASE 4 — POST-ENVÍO (fuera de la web)                  │
│                                                          │
│ ○ Email confirmación automático (tranquiliza)          │
│ ○ Visita gratuita en 24-48h                             │
│ ○ Presupuesto cerrado en 72h                            │
│ ○ Firma contrato                                        │
│ ○ Obra                                                 │
└─────────────────────────────────────────────────────────┘
```

### Mapa de micro-conversiones Particular

| Micro-conversión | Ubicación | Tipo | Importancia |
|-----------------|-----------|------|-------------|
| WhatsApp click | Header + Hero + sticky mobile | Click-to-chat | ⭐⭐⭐ Alta |
| Teléfono click | Header + Hero + CTA sections | Click-to-call | ⭐⭐⭐ Alta |
| Scroll a servicios | Hero | Scroll depth | ⭐⭐ Media |
| Ver portfolio | Sección servicios | Click en card | ⭐⭐ Media |
| Leer FAQ | Después de servicios | Scroll | ⭐ Baja |
| Formulario enviado | Final de page | Submit | ⭐⭐⭐ Crítica |

### Puntos de fricción Particular

| Fricción | Cómo resolverlo en landing |
|----------|---------------------------|
| "No sé si serán caros" | No poner pricing. Mostrar "presupuesto cerrado por contrato" |
| "Me han timado antes" | Testimonios reales + "equipo propio" + garantía escrita |
| "No sé cómo será el proceso" | Sección Proceso clara (4-5 pasos) |
| "No sé si vienen a medir" | "Visita gratuita de medición" prominente en CTA |
| "Tengo prisa por decidir" | Urgencia: "plazos cerrados en contrato" |

### Copy clave para Particular

- **Hero tagline:** "Reforma tu hogar sin sorpresas"
- **Subclaim:** "Equipo propio · Presupuesto cerrado · Garantía escrita"
- **CTA principal:** "Pide tu presupuesto gratis"
- **Reassurance:** "Solo te contactamos para la visita gratuita"

---

## Journey 2 — USUARIO COMUNIDAD DE VECINOS

### Perfiles involucrados
1. **Presidente de comunidad** (decisor principal): busca legitimidad, quiere tomar buena decisión
2. **Vecino implicados** (influenciador): opinan, pueden bloquear
3. **Administrador de fincas** (referrer): busca empresa fiable para recomendar

### Canales de entrada
1. **Google Search** (50%): "reforma fachada comunidad barcelona", "empresa acabados edificio barcelona", "ascensor comunidad barcelona"
2. **Administrador de fincas** (30%): recomendación directa del administrador
3. **Bouche-à-oreille** (15%): le mencionan en reunión de propietarios
4. **Google Maps** (5%): busca empresas reformas cerca

### Journey detallado

```
[CANAL ENTRADA]
     │
     ▼
┌─────────────────────────────────────────────────────────┐
│ FASE 1 — LEGITIMIDAD (0-60 segundos)                   │
│                                                          │
│ Llega desde búsqueda específica o recomendación         │
│ ○ Buscaempresa que haya hecho reformas de comunidades   │
│ ○ Necesita ver: experiencia real + seriedad            │
│                                                          │
│ EVALÚA:                                                  │
│ ○ ¿Hay casos de comunidades en el portfolio?           │
│ ○ ¿Hablan de procesos con comunidades?                  │
│ ○ ¿Tienen referencias de administradores?               │
│ ○ ¿Fotos de portales/fachadas reales?                  │
│                                                          │
│ DECISIÓN: ¿parece una empresa de confianza?             │
└─────────────────────────────────────────────────────────┘
     │
     ▼ Sí (50% siguen — vienen con intención seria)
┌─────────────────────────────────────────────────────────┐
│ FASE 2 — EVALUACIÓN PROFUNDA (2-5 minutos)             │
│                                                          │
│ Búsqueda de validación:                                  │
│ ○ Scroll por portfolio buscando casos comunidades       │
│ ○ Lee FAQ específica de comunidades                     │
│ ○ Busca reviews/opiniones                               │
│ ○ Ve qué incluye el servicio comunidades               │
│                                                          │
│ MICRO-CONVERSIÓN:                                         │
│ ○ Llamada directa (quiere hablar con alguien)           │
│ ○ WhatsApp (menos formal)                              │
│ ○ Seguir leyendo (scroll profundo)                     │
│                                                          │
│ DECISIÓN: ¿les llamo o sigo buscando?                  │
└─────────────────────────────────────────────────────────┘
     │
     ▼ Contacta (30%)
┌─────────────────────────────────────────────────────────┐
│ FASE 3 — PRIMER CONTACTO (llamada/WhatsApp)            │
│                                                          │
│ FRICCIÓN: tiene que vender la idea al resto de vecinos │
│ ○ Necesita información para presentar en junta         │
│ ○ Quiere brochure o propuesta escrita                  │
│                                                          │
│ RESOLUCIÓN:                                             │
│ ○ Dar info clara para junta (ppt, presupuesto)         │
│ ○ Ofrecer visita de inspección gratuita                │
│ ○ Proponer reunión con presidente                      │
│                                                          │
│ MICRO-CONVERSIÓN: agendar visita                        │
└─────────────────────────────────────────────────────────┘
     │
     ▼ Visita
┌─────────────────────────────────────────────────────────┐
│ FASE 4 — PROCESO POST-VISITA                           │
│                                                          │
│ ○ Presupuesto cerrado en 72h                            │
│ ○ Presidente presenta en junta                         │
│ ○ Votación / aprobación                                │
│ ○ Firma de contrato                                    │
│ ○ Obra con coordinación de vecinos                     │
└─────────────────────────────────────────────────────────┘
```

### Mapa de micro-conversiones Comunidad

| Micro-conversión | Ubicación | Tipo | Importancia |
|-----------------|-----------|------|-------------|
| Teléfono click | Header + sección comunidades | Click-to-call | ⭐⭐⭐ Crítica |
| WhatsApp click | Header + sección comunidades | Click-to-chat | ⭐⭐ Alta |
| Portfolio → filtrar comunidades | Sección portfolio | Click filtro | ⭐⭐⭐ Alta |
| FAQ comunidades | FAQ section | Scroll/click | ⭐⭐ Media |
| Email/walkthrough solicitud | Post-lectura | CTA secundario | ⭐⭐ Alta |

### Puntos de fricción Comunidad

| Fricción | Cómo resolverlo |
|----------|-----------------|
| "Tengo que convencer a 20 vecinos" | Sección FAQ comunidades + "gestión de licencias incluida" |
| "No sé qué pasa con los plazos" | "Plazos cerrados en contrato + coordinación con presidente" |
| "Nadie quiere obras en su edificio" | Portfolio con fotos de antes/después comunidades |
| "¿Quién gestiona los permisos?" | "Nosotros gestionamos licencias y comunicación con el presidente" |

### Copy clave para Comunidad

- **Hero (si entra por keyword comunidades):** "Reformas para Comunidades de Vecinos en Barcelona"
- **Sección dedicada:** "Especialistas en Comunidades de Vecinos"
- **Servicios incluidos:** Obra civil, fachada, portales, ascensores, zonas comunes
- **Diferenciador:** "Gestionamos licencias, licencias de obra y comunicación con el presidente"
- **CTA:** "Pide presupuesto para tu comunidad"

---

## Journey 3 — USUARIO EMPRESA / LOCAL

### Perfil
- Gerente o propietario de negocio (40-55 años)
- Necesita reformar un local comercial, oficina o espacio comercial
- Driver: apertura de negocio, rediseño, adaptación a normativa
- Preocupación: tiempo = dinero (cuanto más cerrado, menos facturación)

### Canales de entrada
1. **Google Search** (40%): "reforma local comercial barcelona", "reforma oficina barcelona"
2. **Google Maps** (35%): busca cerca de su zona
3. **LinkedIn** (10%): ve contenido de empresa en LinkedIn
4. **Inmobiliarias** (15%): recomendación de inmobiliaria o administrador

### Journey detallado

```
[CANAL ENTRADA]
     │
     ▼
┌─────────────────────────────────────────────────────────┐
│ FASE 1 — NECESIDAD URGENTE (0-30 segundos)             │
│                                                          │
│ Llega con necesidad concreta                            │
│ ○ "Necesito abrir en 8 semanas"                         │
│ ○ Quiere saber si es viable                             │
│                                                          │
│ EVALÚA EN 30 SEGUNDOS:                                  │
│ ○ ¿Hacéis locales comerciales?                         │
│ ○ ¿Plazos cerrados?                                     │
│ ○ ¿Contacto directo?                                    │
│                                                          │
│ DECISIÓN: ¿continúo o me voy?                          │
└─────────────────────────────────────────────────────────┘
     │
     ▼ Sí (50% siguen — urgencia alta)
┌─────────────────────────────────────────────────────────┐
│ FASE 2 — EVALUACIÓN RÁPIDA (1-3 minutos)                │
│                                                          │
│ Búsqueda de validación:                                  │
│ ○ ¿Han hecho locales? (portfolio)                      │
│ ○ ¿Plazos cumplidos? (testimonios empresas)            │
│ ○ ¿Flexible con horarios? (FAQ o copy)                 │
│                                                          │
│ MICRO-CONVERSIÓN:                                         │
│ ○ Llamada directa (modo decisión rápida)                │
│ ○ WhatsApp (mismo efecto, menor fricción)               │
│ ○ Formulario (si no hay prisa)                          │
│                                                          │
│ DECISIÓN: ¿les contacto ahora?                         │
└─────────────────────────────────────────────────────────┘
     │
     ▼ Contacta (40%)
┌─────────────────────────────────────────────────────────┐
│ FASE 3 — CONTACTO DIRECTO                               │
│                                                          │
│ FRICCIÓN: quiere respuesta YA                          │
│ ○ Llamada: respuesta inmediata                         │
│ ○ WhatsApp: respuesta en < 2h                         │
│ ○ Email: no es canal para empresa                      │
│                                                          │
│ RESOLUCIÓN:                                             │
│ ○ Teléfono y WhatsApp prominentes                      │
│ ○ "Respuesta en menos de 2h"                          │
│ ○ Horario flexible (posible horario nocturno)          │
└─────────────────────────────────────────────────────────┘
```

### Mapa de micro-conversiones Empresa

| Micro-conversión | Ubicación | Tipo | Importancia |
|-----------------|-----------|------|-------------|
| Teléfono click | Header + sección empresas | Click-to-call | ⭐⭐⭐ Crítica |
| WhatsApp click | Header + sección empresas | Click-to-chat | ⭐⭐⭐ Alta |
| Portfolio → filtrar empresas | Sección portfolio | Click filtro | ⭐⭐ Alta |
| Horario flexible mention | Sección empresas | Scroll | ⭐ Media |
| Formulario | Sección contacto | Submit | ⭐⭐ Media |

### Puntos de fricción Empresa

| Fricción | Cómo resolverlo |
|----------|-----------------|
| "Necesito abrir en fecha" | "Plazos cerrados en contrato" + proceso claro |
| "No puedo cerrar el local" | "Trabajamos en horario flexible / nocturno" |
| "No sé qué permisos necesito" | "Gestionamos licencias y normativa" |
| "¿Quién coordina?" | "Un interlocutor único durante toda la obra" |

### Copy clave para Empresa

- **Sección Empresas:** "Reformas para Empresas y Locales"
- **Reassurance:** "Trabajamos en horario flexible para no interrumpir tu actividad"
- **CTA:** "Llámanos — respondemos en menos de 2h"

---

## Mapa de CTAs por segmento

| Ubicación | Particular | Comunidad | Empresa |
|-----------|-----------|-----------|---------|
| **Header** | Presupuesto gratis | Presupuesto comunidad | Llámanos |
| **Hero** | Pide tu presupuesto | Pide presupuesto para tu comunidad | Llámanos ahora |
| **Servicios** | Pide presupuesto | Ver caso comunidad | Llámanos |
| **Sticky mobile** | WhatsApp | Llamada directa | WhatsApp |
| **FAQ** | Formulario | Llamada + email | WhatsApp |
| **Footer** | Formulario | Llamada directa | Formulario |

---

## User Flow — Call-to-Action mapping

```
GOOGLE SEARCH
    │
    ├── Keyword particular → Landing → Hero CTA → Formulario
    │                              └── O → WhatsApp → Visita gratuita
    │
    ├── Keyword comunidades → Landing → Hero CTA → Formulario comunidad
    │                              └── O → WhatsApp → Visita inspección
    │
    └── Keyword empresa → Landing → Hero CTA → Teléfono
                              └── O → WhatsApp → Contacto directo
```

---

## Sitemap de conversión

```
[PÁGINA: Landing Reformas 360 BNC]

├── Header
│   ├── Logo → Home
│   ├── Nav: Servicios / Portfolio / Proceso / FAQ / Contacto
│   └── CTA Header: "Presupuesto gratis" (botón accent)
│
├── Hero
│   ├── H1: "Reforma tu hogar sin sorpresas"
│   ├── Subclaim: "Equipo propio · Presupuesto cerrado · Garantía escrita"
│   ├── CTA principal: "Pide tu presupuesto gratis" (accent)
│   └── CTA secundario: "O llámanos al..." (teléfono)
│
├── Segmentos (3 columnas)
│   ├── Particulares → "¿Tienes un proyecto de reforma?"
│   ├── Comunidades → "¿Eres presidente de comunidad?"
│   └── Empresas → "¿Tienes un local o negocio?"
│
├── Servicios (6 cards)
│   ├── Reforma Integral
│   ├── Reforma Cocinas
│   ├── Reforma Baños
│   ├── Pintura y Acabados
│   ├── Comunidades de Vecinos ★ (destacado)
│   └── Empresas y Locales
│
├── Stats numéricas
│   ├── X años experiencia
│   ├── X reformas completadas
│   ├── X clientes satisfechos
│   └── X profesionales en plantilla
│
├── Proceso (4 pasos)
│   ├── 1. Contacta
│   ├── 2. Visita gratuita
│   ├── 3. Presupuesto cerrado
│   └── 4. Obra
│
├── Portfolio
│   ├── Filtros: Todos / Integral / Cocinas / Baños / Comunidades / Empresas
│   └── Cards de proyectos
│
├── Testimonios
│   └── 5 testimonios con foto, nombre, servicio, quote
│
├── FAQ
│   └── 8 preguntas frecuentes (acordeón)
│
├── Sección Comunidades ★ (destacada)
│   ├── H2: "Especialistas en Comunidades de Vecinos"
│   ├── Servicios para comunidades
│   └── CTA: "Pide presupuesto para tu comunidad"
│
├── Footer
│   ├── Datos de contacto
│   ├── Horario
│   ├── Enlaces rápidos
│   └── Redes sociales (cuando faciliten URLs)
│
└── Botón flotante WhatsApp (sticky)
```

---

## Notas sobre implementación

1. **Tracking de micro-conversiones:** implementar eventos en Google Analytics / Tag Manager para:
   - `cta_whatsapp_click`
   - `cta_phone_click`
   - `form_submit`
   - `scroll_depth_50`
   - `scroll_depth_75`
   - `portfolio_filter`

2. **Hotjar o similar:** grabar sesiones para validar:
   - ¿La gente encuentra la sección comunidades?
   - ¿El FAQ responde las dudas?
   - ¿Dónde se van (bounce)?

3. **A/B test futuros:** considerar probar:
   - Hero con foto de reforma real vs hero con ilustración
   - CTA "Presupuesto gratis" vs "Pide tu presupuesto"
   - Formulario largo (más datos) vs corto (menos fricción)
