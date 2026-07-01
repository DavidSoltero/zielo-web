---
name: Zielo Specialty Coffee & Bakery
description: Web marketing para una cafetería de especialidad en Azuqueca de Henares — premium, artesanal, editorial.
colors:
  blue: "#3578B3"
  blue-mid: "#2566A0"
  blue-deep: "#1A4A7A"
  sky-pale: "#F5FAFF"
  sky: "#EAF3FD"
  sky-mid: "#C5DFFA"
  ink: "#0D1F33"
  slate: "#4A6A86"
  sand: "#EDE7DD"
  coffee: "#8B6349"
typography:
  display:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: "clamp(4rem, 10vw, 6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "normal"
  headline:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: "clamp(2rem, 5vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "normal"
  title:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.1em"
rounded:
  none: "0px"
  sm: "12px"
  md: "16px"
  full: "9999px"
spacing:
  section-sm: "56px"
  section-md: "80px"
  section-lg: "96px"
  card-sm: "20px"
  card-md: "28px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "#ffffff"
    rounded: "{rounded.none}"
    padding: "16px 32px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.blue-mid}"
    textColor: "#ffffff"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    rounded: "{rounded.none}"
    padding: "16px 32px"
    typography: "{typography.label}"
  button-ghost-hover:
    backgroundColor: "rgba(53,120,179,0.05)"
    textColor: "{colors.blue}"
  button-pill:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
    typography: "{typography.label}"
  button-pill-hover:
    backgroundColor: "{colors.blue}"
    textColor: "#ffffff"
  button-dark-outline:
    backgroundColor: "transparent"
    textColor: "{colors.sky-mid}"
    rounded: "{rounded.none}"
    padding: "16px 32px"
    typography: "{typography.label}"
  button-dark-outline-hover:
    backgroundColor: "{colors.sky-mid}"
    textColor: "{colors.blue-deep}"
  card:
    backgroundColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "{spacing.card-sm}"
---

# Design System: Zielo Specialty Coffee & Bakery

## 1. Overview: El Santuario del Cielo

**Creative North Star: "El Santuario del Cielo"**

Zielo es un espacio físico real donde el tiempo se detiene: un café de especialidad en una ciudad media española que compite —y gana— contra referencias internacionales de la cultura del specialty coffee. El sistema visual toma esa quietud como principio. Cada decisión de diseño pregunta si añade o quita calma. El nombre Zielo ya habla del cielo; la paleta, la tipografía y el espacio en blanco deben responder a esa promesa.

El sistema combina un serif de autoridad (Playfair Display) con un sans funcional e invisible (Inter) sobre fondos de azul cielo muy pálido. El azul no es decorativo: es la marca, el aire, la profundidad. Las secciones oscuras (Instagram, cabecera de carta) usan azul-deep como contraste total, no como acento. La fotografía hace el trabajo emocional; el sistema se aparta y la deja hablar.

Este sistema rechaza explícitamente: plantillas genéricas de restaurante, estética de coctelería o nightlife, gradientes de acento, SaaS landing pages con métricas heroes, fast food agresivo, y cualquier animación que compita con el contenido. La simplicidad aquí no es pobreza; es editorial.

**Key Characteristics:**
- Fondos sky-pale (`#F5FAFF`) como superficie dominante: no blanco puro, no crema, sino el primer instante de un cielo despejado
- Azul Zielo (`#3578B3`) como único color de acción: botones, enlaces activos, etiquetas de sección
- Tipografía con dos registros claros: serif que impone (Playfair), sans que sirve (Inter)
- Botones sin radio (square): serios, directos, sin ornamento
- Elevación mínima: sombras sutiles y estructurales en tarjetas e imagen hero; el resto plano
- Secciones que alternan entre `sky-pale` y `white`; una sola sección oscura (`blue-deep`) al final

## 2. Colors: La Paleta del Cielo

El sistema descansa sobre una columna azul fría con tres pasos de profundidad, fondos aéreos de muy baja croma, y texto oscuro casi negro. No hay acentos cálidos activos — los tokens `sand` y `coffee` existen reservados para uso futuro puntual.

### Primary
- **Azul Zielo** (`#3578B3`): El color de acción único. Botones primarios, etiquetas de sección ("Nuestra oferta", "Encuéntranos"), enlaces activos, iconos. Aparece como acción, nunca como decoración de fondo.
- **Azul Medio** (`#2566A0`): Estado hover de todo lo que es `blue`. No aparece en reposo; solo responde al cursor.
- **Azul Profundo** (`#1A4A7A`): Reservado para las dos secciones oscuras de la web (Instagram, cabecera de la página /carta) y el footer. No se usa en interiores de secciones claras.

### Secondary
- **Cielo Medio** (`#C5DFFA`): Texto e iconos sobre fondo `blue-deep`. También divisores sutiles entre secciones. Nunca en fondos claros (bajo contraste).

### Neutral
- **Blanco Aéreo** (`#F5FAFF`): El fondo dominante. No es blanco puro ni crema; tiene 0.012 de croma azul que lo mantiene frío y editorial.
- **Cielo Claro** (`#EAF3FD`): Dividers, bordes de tarjetas de carta, separadores de líneas. Nunca como fondo de sección (demasiado visible; rompe el ritmo alternado).
- **Tinta Noche** (`#0D1F33`): Color de texto principal. Headings, texto primario, footer background. Es un azul-negro, no un negro neutro; conserva la familia cromática incluso en los extremos oscuros.
- **Pizarra Suave** (`#4A6A86`): Texto secundario, descripciones, precios en la carta, subtítulos del hero. Azul gris medio. ⚠ Verificar contraste AA en fondos `white` (#FFF): el ratio calculado es ~4.5:1, en el límite — preferible oscurecer a `#3D5870` en body text si se detecta fallo.

### Warm Accents (Reserved — No Active Use)
- **Arena** (`#EDE7DD`): Definido, no usado. Reservado para posible sección bakery o acento puntual.
- **Café** (`#8B6349`): Definido, no usado. Reservado para énfasis en precio especial o etiqueta de repostería.

**The Sky-or-Nothing Rule.** Los fondos de sección son `sky-pale` o `white` en alternancia regular, con `blue-deep` como único oscuro al final. No se introducen fondos de otros colores (crema, gris, sand, coffee) sin rediseñar el ritmo completo de la página. Un fondo nuevo es una decisión de sistema, no de componente.

**The One Action Color Rule.** `blue` es el único color de acción. No hay acento secundario en rojo, verde o naranja. Las variantes del botón (primary, ghost, pill, dark-outline) usan todas `blue` o `sky-mid` sobre `blue-deep`. Cualquier nuevo CTA hereda esta restricción.

## 3. Typography: Dos Registros

**Display Font:** Playfair Display (Google Fonts, pesos 400/500/600/700, latín)
**Body Font:** Inter (Google Fonts, variable, latín)

**Character:** Playfair impone con las H's de serif alto contraste y los swash del eje óptico editorial. Inter desaparece detrás del contenido — no compite, sirve. La combinación evita el ruido de tres familias y el aburrimiento de una sola. El serif habla; el sans obedece.

### Hierarchy
- **Display** (400, `clamp(4rem, 10vw, 6rem)`, lh 1.0): Solo para el logotipo/marca hero ("Zielo" en la sección principal). Una aparición por página como máximo.
- **Headline** (400, `clamp(2rem, 5vw, 3rem)`, lh 1.15): Títulos de sección (H2). Aparecen centrados, texto `ink`. Nunca en bold; el peso visual viene del tamaño y el serif, no del grosor.
- **Title** (400, `1.25rem`, lh 1.3): H3 de tarjetas (Experience cards, sección de Básicos/Especiales en carta). Serif, mismo peso.
- **Body** (400, `0.875–1rem`, lh 1.65): Descripciones de sección, texto de About, párrafos de carta. Máximo ~60ch de longitud. Color `slate`.
- **Label** (500, `0.75rem`, ls `0.1em`, UPPERCASE): Navegación, CTA buttons, etiquetas de categoría en carta, eyebrows de sección. El único uso de mayúsculas bloqueadas en el sistema.

**The Serif-Only Rule.** Playfair Display se usa exclusivamente para roles de display, headline y title. No se usa para body, labels ni navegación. Mezclar serif en roles de cuerpo rompe la distinción de registros.

**The Tracking Rule.** El letter-spacing ancho (`0.1em` o `tracking-widest` en Tailwind) pertenece exclusivamente a los labels: botones, nav, eyebrows. No se aplica a headings ni a body text. Headings en Playfair no necesitan tracking; a tamaños grandes el tracking positivo separa las letras de forma antinatural.

## 4. Elevation: Plano con Toque

El sistema usa elevación mínima y funcional. Los fondos crean la mayoría de la profundidad a través de capas de color alternadas (sky-pale → white → sky-pale → blue-deep), no a través de sombras. Las sombras aparecen solo como respuesta estructural a la presencia de un objeto, nunca como decoración.

### Shadow Vocabulary
- **Ambient Card** (`box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05)`): Tarjetas de Experience, tarjeta de carta, imágenes de galería. Apenas perceptible; confirma el borde sin anunciarlo.
- **Hero Lift** (`box-shadow: 0 20px 60px -10px rgba(0, 0, 0, 0.15)` — Tailwind `shadow-xl`): Solo para la imagen editorial del Hero. La única sombra que tiene peso real; refleja la importancia de esa imagen como elemento de marca.
- **Header Scroll** (`box-shadow: 0 1px 2px 0 rgba(0,0,0,0.04)` + `border-bottom: 1px solid #EAF3FD`): Aparece en el header fijo al hacer scroll. Estructural y transitorio.

**The Flat-By-Default Rule.** Las superficies están en reposo plano. Las sombras responden a la presencia de un objeto (tarjeta con contenido) o a un evento de estado (scroll del header, hover de tarjeta con scale). Prohibido usar sombras para "añadir profundidad" decorativa en elementos de texto o secciones de fondo.

## 5. Components

### Buttons

Los botones de Zielo no piden permiso. Sin radio, uppercase con tracking ancho, padding generoso. Serios y directos — instrucciones, no invitaciones decoradas.

**Shape:** Sin radio (0px). Borde cuadrado en todos los casos salvo la variante Pill.

**Primary** — `bg-blue text-white px-8 py-4` (32px/16px). Fondo sólido `#3578B3`, texto blanco, transición a `#2566A0` en hover (`transition-colors duration-300`). Usado para la acción principal de la página (CTA Hero principal, "Ver carta completa" en la home).

**Ghost** — `border border-blue text-blue px-8 py-4`. Borde 1px `#3578B3`, mismo tamaño que primary, fondo `rgba(53,120,179,0.05)` en hover. Siempre secundario al primary cuando aparecen juntos (Hero: "Cómo llegar" primary + "Ver carta" ghost).

**Pill** — `border border-blue/40 text-blue rounded-full px-5 py-2.5`. Variante de acción contextual (botón Google Maps en Location). Más pequeño, completamente redondeado. En hover se rellena de `#3578B3` y el texto pasa a blanco.

**Dark Outline** — `border border-sky-mid text-sky-mid` sobre fondo `blue-deep`. Para CTAs en la sección oscura (Instagram). En hover: `bg-sky-mid text-blue-deep`.

**Focus:** `outline: 2px solid #3578B3; outline-offset: 2px` en todos los botones. Cumple WCAG AA en fondos claros.

### Cards / Containers

**Experience Cards** — `bg-white rounded-2xl overflow-hidden shadow-sm`. Imagen superior (`h-52 md:h-64`, `object-cover`, hover `scale-1.05` en 700ms). Body inferior con padding `p-5 md:p-7`: tag label en `blue`, h3 en serif `ink`, descripción en sans `slate`. La imagen y el texto no compiten: tamaño de imagen fijo, cuerpo flexible.

**Menu Card** — `bg-white rounded-2xl shadow-sm px-6 py-8 md:px-12 md:py-12`. Contenedor principal de la carta completa. Interior en dos columnas en desktop (Básicos + Especiales | Bebidas frías), una sola en móvil. Separadores entre secciones en `sky/60`.

**Summary Category Cards** — `bg-sky-pale rounded-xl p-4 md:p-5`. Tarjetas de resumen de categoría en la home. Fondo sky-pale sobre fondo white de la sección — inversión del patrón habitual. Más pequeñas que las Experience Cards; `rounded-xl` (12px) en lugar de `rounded-2xl` (16px).

**Prohibition:** Cards anidadas. Si el contenido de una tarjeta necesita una sub-tarjeta, revisar la arquitectura de información — el problema es estructural, no visual.

### Menu Item Row (Signature Component)

El elemento más identitario de la carta. Nombre a la izquierda, precio a la derecha, líder punteado de relleno entre ellos.

- `flex items-baseline gap-2 py-2 border-b border-sky/60 last:border-0`
- Nombre: `font-sans text-sm text-ink`
- Líder: `flex-1 border-b border-dotted border-slate/20 min-w-4 mb-0.5`
- Precio: `font-sans text-sm text-slate font-medium tabular-nums`

El `tabular-nums` alinea las cifras decimales en la columna de precios aunque varíen en dígitos.

### Navigation

**Desktop:** Fila horizontal, `gap-8`. Links: `font-sans text-xs tracking-widest uppercase text-slate hover:text-blue`. Transición `duration-200`. Logo: `font-serif text-2xl text-ink` — el único serif en la navegación.

**Mobile:** Overlay full-screen que arranca en `top-16` (justo debajo del header fijo), `bg-sky-pale` completamente opaco, `z-40`. Links apilados verticalmente, `py-5 border-b border-sky`. Texto `text-sm tracking-widest uppercase text-ink hover:text-blue`. El menú bloquea el scroll del body mientras está abierto (`overflow: hidden` en `document.body`). El botón hamburguesa (animado: tres barras → X) tiene `z-50` para sobresalir del overlay.

**Header states:** En reposo: `bg-sky-pale/95 backdrop-blur-md` (la transparencia del 5% es solo perceptible en el top bar, no en el overlay móvil). Al scroll (>12px): añade `shadow-sm border-b border-sky`.

### Section Header Pattern

Patrón omnipresente en todas las secciones: eyebrow label + headline serif centrado.

- Eyebrow: `font-sans text-xs tracking-[0.35em] uppercase text-blue mb-4`
- Headline: `font-serif text-4xl md:text-5xl text-ink`

⚠ **Nota de sistema:** Este patrón aparece en todas las secciones sin excepción. Funciona visualmente pero crea cadencia uniforme. En futuras iteraciones, considerar alternarlo con secciones donde el headline aparezca sin eyebrow o con un tratamiento diferente (número, línea, vacío). Documentado como está; mejora pendiente.

### Dark Section (Instagram / Carta Header)

Sección sobre fondo `blue-deep`. Reglas específicas:
- Eyebrow: `text-sky-mid` (no `text-blue`)
- Headline: `text-white` (serif)
- Body text: `text-white/55` ⚠ Riesgo WCAG: blanco al 55% sobre `#1A4A7A` puede no alcanzar 4.5:1. Revisar; si falla, subir a `text-white/70`.
- CTA: variante `button-dark-outline`

### Footer

`bg-ink border-t border-blue-deep/40 py-10`. Tres columnas en desktop (logo + tagline | Instagram | copyright), columna centrada en móvil. Texto decorativo (`text-white/20`, `text-white/35`) con intención de retroceder visualmente — no son elementos de información primaria. El copyright al 20% de opacidad está por debajo del umbral WCAG para texto funcional; si se trata como decorativo, es aceptable.

## 6. Do's and Don'ts

### Do:
- **Do** usar `#F5FAFF` (sky-pale) como fondo de sección por defecto. Nunca blanco puro ni crema cálida como superficie dominante.
- **Do** reservar Playfair Display exclusivamente para roles de display, headline y title. Inter sirve todo lo demás.
- **Do** mantener los botones primarios y ghost sin radio (0px). El borde cuadrado es la firma visual de los CTAs de Zielo.
- **Do** usar `#3578B3` como único color de acción. Todo CTA nuevo hereda este color o su variante oscura.
- **Do** dejar que las fotografías sean grandes y decisivas. Una imagen que ocupa el 50% de la pantalla vale más que tres thumbnails en grid.
- **Do** mantener los headings de sección en Playfair 400 sin bold. El peso del serif a ese tamaño es suficiente; el bold rompe la elegancia.
- **Do** usar `tabular-nums` en todos los precios y números alineados en columna.
- **Do** verificar contraste WCAG AA antes de usar `slate` (`#4A6A86`) como color de body text sobre fondos blancos. El ratio está en el límite (≈4.5:1); si la prueba falla, oscurecer a `#3D5870`.
- **Do** añadir `@media (prefers-reduced-motion: reduce)` a toda animación nueva. El sistema actual no lo tiene; cualquier movimiento añadido debe incluirlo.
- **Do** usar `scroll-margin-top: 4rem` (ya en globals.css) en toda sección nueva con `id`. El header fijo ocupa 64px y las anclas deben compensarlo.

### Don't:
- **Don't** usar plantillas genéricas de restaurante (foto de producto + horario en gris con acordeones). Este sistema es editorial, no funcional-utilitario.
- **Don't** introducir estética de coctelería o nightlife: fondos muy oscuros con acentos de neón, glassmorphism, gradientes de acento, fuentes display ultra-condensadas.
- **Don't** replicar estética de fast food: colores de alerta (rojo, naranja agresivo), tipografía de impacto, CTAs con urgencia forzada ("¡Solo hoy!").
- **Don't** imitar SaaS landing pages: métricas hero (número grande + etiqueta pequeña), gradientes de fondo, patrones de pricing con columna destacada, testimonials en grid de avatares.
- **Don't** añadir un tercer tipo de letra. Playfair + Inter es el sistema completo. Una fuente de display, una script o una monospace adicional rompe la coherencia.
- **Don't** usar sombras decorativas para "añadir profundidad". Las sombras existen en tarjetas de Experience, en la imagen Hero, y en el header en scroll. En cualquier otro caso, usar contraste de color.
- **Don't** animar propiedades de layout (width, height, top, left, margin). Solo `transform` y `opacity`. Las animaciones existentes (`reveal`) usan `translateY` + `opacity` — mantener ese patrón.
- **Don't** usar `border-left` mayor de 1px como acento de color en tarjetas o listas. Prohibido sin excepción.
- **Don't** usar `background-clip: text` con gradiente. Si un texto necesita énfasis, usar tamaño, peso o color sólido.
- **Don't** aplicar glassmorphism (`backdrop-filter: blur`) fuera del header fijo donde ya existe y tiene función estructural.
- **Don't** poner cards anidadas. Si el contenido necesita sub-tarjetas, el problema es de arquitectura de información.
- **Don't** usar los colores `sand` (`#EDE7DD`) o `coffee` (`#8B6349`) como fondos de sección o como acentos decorativos sin una decisión de sistema consciente. Existen reservados; están en el token pero no en uso activo.
