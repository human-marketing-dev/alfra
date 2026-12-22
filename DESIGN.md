# Sistema de diseño · ALFRA Grupo Inmobiliario

Los tokens y clases están en `app/globals.css`. Ningún componente escribe tamaños de texto a mano.

## Tipografía

Dos familias, con dirección formal:

- **Cormorant Garamond** (serif, `next/font/google`, `--font-cormorant`): sólo titulares y cifras (`--font-display`: `.t-h1`–`.t-h3`, `.t-stat`, títulos legales). El menú, incluido el desplegable de unidades, va en Object Sans. Pesos 500/600 y su itálica.
- **Object Sans** (archivos locales en `app/fonts/`, `next/font/local`): todo lo demás (texto, antetítulos, etiquetas, botones, menú). Regular y Heavy: un `font-weight` de 100–650 usa Regular y de 651–900 usa Heavy. `--font-sans/serif/mono` apuntan a ella.

| Clase | Uso | Tamaño (móvil → escritorio) | Familia |
| :-- | :-- | :-- | :-- |
| `.t-h1` | Titular de página: hero del inicio, heros de unidad, contacto, legales | 40 → 72 px | Cormorant Garamond 500 |
| `.t-h2` | Titular de sección | 32 → 56 px | Cormorant Garamond 500 |
| `.t-h3` | Titular de tarjeta, bloque o elemento de lista (unidades, pilares, servicios, mapa) | 22 → 27 px | Cormorant Garamond 600 |
| `.t-lead` | Entrada directamente bajo un titular h1/h2 (heros y secciones) | 18 → 21 px | Object Sans Regular |
| `.t-body` | Texto corrido | 17 px | Object Sans Regular |
| `.t-small` | Texto de tarjeta, notas | 15 px | Object Sans Regular |
| `.t-eyebrow` | Antetítulo en versales, sin línea decorativa | 12 px, tracking 0.18em | Object Sans Regular |
| `.t-label` | Etiqueta de dato, numeración («01»), ruta | 11 px, tracking 0.14em | Object Sans Regular |
| `.t-heavy` | Modificador de peso: Object Sans Heavy. Sólo el frente de `UnidadCard` («Asesoría y comercialización») | — | Object Sans Heavy |
| `.t-stat` | Cifras grandes (sólo el bloque de datos del grupo) | 36 → 56 px | Cormorant Garamond 500, cifras de caja alta |

Regla: una sola escala. Mismo rol, misma clase en todas las páginas (por ejemplo, el hero del inicio y el de las unidades usan `t-h1` + `t-lead`). No hay `t-display` ni `t-h4`, y ningún componente cambia tamaños o tracking a mano.

El color sale del contexto: dentro de `.is-dark` todo se invierte solo (blancos).

## Espaciado (ritmo vertical)

Base de 8 px (`--space-1` … `--space-12`), pero **los componentes no usan `--space-*` sueltos para separar piezas**: todo sale de estos tokens, definidos en `app/globals.css`, y se ajustan solos por tramo.

| Token | Uso | Escritorio | ≤860 | ≤560 |
|---|---|---|---|---|
| `--section-y` | arriba y abajo de **toda** sección (`.hf-section`), incluido el cierre | 112 | 80 | 64 |
| `--gap-block` | encabezado de sección → contenido | 64 | 48 | 40 |
| `--gap-columns` | entre columnas de un layout a dos (`.hf-grid-2`) | 64 | 48 | 40 |
| `--gap-actions` | texto → botones | 40 | 40 | 40 |
| `--gap-grid` | entre tarjetas (`.hf-grid-3/4/5`, presencia) | 24 | 24 | 24 |
| `--gap-stack` | entre bloques hermanos de texto | 24 | 24 | 24 |
| `--gap-title` | titular → entrada | 24 | 24 | 24 |
| `--gap-eyebrow` | antetítulo → titular | 16 | 16 | 16 |
| `--gap-item` | dentro de una tarjeta (etiqueta, título, texto) | 12 | 12 | 12 |
| `--pad-card` | relleno de tarjetas, paneles y formulario | 32 | 32 | 24 |

Heros: `--hero-top` = alto del header + 48 px (32 en móvil); `--hero-bottom` = 64 px (40 en móvil).

- **Heros a la altura de la pantalla** (en escritorio; en ≤1080 el bloque de texto usa `--hero-texto-min` y la foto va debajo) (`.hf-hero-pantalla`, inicio y las cuatro unidades): miden el alto visible, `clamp(--hero-min, 100svh, --hero-max)`, con el header transparente encima, así que el hero completo con sus botones cabe en pantalla. Tope de 960 px. El mínimo por tramo (600 px escritorio, 620 ≤1080, 640 ≤860, 760 ≤560, 800 ≤400, 830 ≤340) cabe el texto más largo de las cuatro unidades, por eso en una misma pantalla los cuatro heros miden lo mismo. Si un titular nuevo no cabe, se ajusta el relleno o se sube `--hero-min` del tramo, nunca la tipografía. Probado en 1920×1080, 1440×900, 1440×800, 1366×768, 1280×720 y móviles.
- El header no lleva `border`: su línea inferior es `box-shadow`, porque un borde suma 1 px al alto y deja una franja blanca sobre el hero.

## Logotipo y SEO

- Logotipo vigente: `ALFRA` con la escuadra verde (el único lugar donde aparece el verde), en `public/logos/alfra/` (webp sin fondo). El sitio usa `alfra-marca-*` (sin la línea «Agencia Inmobiliaria»); `alfra-logo-*` es el archivo completo. Registro en `lib/logos.ts`.
- Favicon e iconos: `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png`. Imagen para compartir: `app/opengraph-image.png` (y `twitter-image.png`).
- Metadatos: `metadataBase`, canónicas, Open Graph y Twitter por página; datos estructurados `Organization` en el layout; `app/sitemap.ts` y `app/robots.ts`. La URL pública sale de `NEXT_PUBLIC_SITE_URL` (`lib/sitio.ts`); hay que definirla en producción.

## Componentes base

Regla: cada pieza existe una sola vez. Si dos cosas cumplen el mismo papel, usan el mismo componente o la misma clase; no se escriben colores, tamaños ni sombras a mano.

- **Botón** (`Button`, clases `.hf-btn`): un solo tamaño (48 px de alto, texto `--fs-boton` 13 px en versales) en todo el sitio, header incluido. Dos variantes: `primary` (relleno azul, la acción principal) y `secondary` (contorno; negro sobre claro y blanco dentro de `.is-dark`). Sin íconos. `fullWidth` sólo en formularios.
- **Enlace de acción** (`.hf-enlace`): etiqueta azul que se subraya en hover. «Conocer la unidad», «Ver las cuatro unidades».
- **Superficies**: `.hf-panel` (blanco + borde fino, sin sombra) para tarjetas de servicio y el formulario; `.hf-card` es el mismo panel con enlace (en hover se marca el borde y la foto se acerca); `.hf-flotante` (panel + sombra) sólo para lo que se encima: el menú desplegable. Las fotos no llevan sombra.
- **Campos** (`Input`, `Select`): 48 px de alto, borde `--border-line`, foco azul, etiqueta `.t-label`.
- **Numeración** «01, 02…»: siempre `.t-label` en azul.
- `SectionHeading`: antetítulo + titular + entrada. Es el único lugar donde se arma esa terna en secciones. `layout="split"` pone la entrada a la derecha del titular.
- **Encabezados de página**, dos tipos y nada más:
  - Páginas principales (inicio y unidades): `HeroFoto disposicion="completa"`, foto a pantalla completa bajo el header transparente, degradado negro para el texto. El inicio reparte titular y entrada en dos columnas; las unidades ponen un solo bloque de texto a la izquierda (sector, titular, entrada, botones), separado sólo por espacio, y la ruta «Unidades / nombre» discreta al pie. Video del inicio en `public/video/hero-inicio.mp4` (`HERO_INICIO`, `lib/grupo.ts`). Con video, la foto no se pinta: debajo va el primer cuadro del propio video (`<nombre>-poster.webp` junto al mp4, ver `lib/video.ts`); al cambiar un video hay que regenerar su poster.
  - Páginas de servicio (contacto, legales): `EncabezadoPagina`, bloque negro corto sin foto.
  - `HeroFoto disposicion="fondo"`: sólo la banda del último CTA, foto detrás con velo negro.
- **Formulario de contacto** (`components/contacto/Formulario.tsx`): uno solo, en contacto y en el último CTA (`Cierre`) del inicio y de cada unidad. Campos: nombre, correo y mensaje (obligatorios) y teléfono (opcional); sin selector de unidad. La prop `origen` (página o unidad) viaja en la solicitud. Dentro de `.is-dark`, `.hf-panel` recupera los colores de fondo claro.
- **Header**: transparente sobre el hero (logo y menú en blanco); al hacer scroll pasa a barra blanca. Su botón es el mismo `primary` de todo el sitio.
- **Servicios en celdas** (`.hf-servicio` dentro de `.hf-cells-4`, `serviciosEstilo: "celdas"`): celdas contiguas con icono de línea en azul (excepción pedida por el usuario a «sin iconos», 2026-12-22), titular y texto; en hover la celda se vuelve azul. **Producto** (`Producto`, `.hf-producto`): sección negra con la foto a sangre en media pantalla, texto y botón al lado, y qué incluye en `.hf-cells-4`. Por ahora solo en la vista previa de Residencial.
- `UnidadCard`: tarjeta de unidad con foto (`completa` / `compacta`).

## Forma y movimiento

- **Esquinas rectas** en todo el sitio: todos los `--radius-*` valen 0 (botones, tarjetas, fotos, paneles, campos). Sólo los marcadores del mapa son redondos.
- Sombras: dobles y difusas en negro (`--shadow-xs`…`--shadow-xl`), con borde interior casi invisible. En hover las tarjetas no se levantan: se marca el borde y la foto se acerca apenas.
- Aparición al hacer scroll: `data-reveal` en un elemento o `data-reveal-group` en una retícula (los hijos entran en cascada). Lo activa `components/site/Reveal.tsx`; sin JS o con *reduced motion* todo se ve sin animar.
- Heros: `.hf-enter` al cargar la página.

## Color

Sólo el azul ALFRA como color; el resto es blanco, gris y negro.

- **Azul de marca `#2563EB`** (`--brand-700`): fondo del pie de página (texto en blanco con opacidad), botones (también sobre fondos oscuros), enlaces, antetítulos y el destacado de los titulares sobre fondo claro. Hover `--brand-800` (`#1D4ED8`).
- **Negro y grises** (`--neutral-*`, sin tinte azul): paneles oscuros (pilares, cierre) en `--neutral-950` `#0B0B0B` / `--neutral-900` `#151515`; página `--neutral-50` `#F7F7F6`, alterno `--neutral-100` `#EFEFEE`, líneas `--neutral-200`, texto `--neutral-800`. Degradados y velos siempre en negro/gris.
- **Verde `#AFE517`**: sólo en la escuadra del logotipo. No es token del sitio.
- **Titulares a dos tiempos**: «parte fina | parte destacada» (ver `dosPesos` en `lib/tipografia.tsx` y `.t-dos-pesos`). La segunda parte va en su propia línea, en itálica de Cormorant y en `--c-destacado`: azul sobre claro, blanco sobre oscuro.

Contraste: blanco sobre `#2563EB` 5.2:1 y `#2563EB` sobre `#F7F7F6` ≈4.9:1, ambos AA. 

## Mapa de presencia

`components/empresa/MapaPresencia.tsx` usa MapLibre GL con el estilo Positron de OpenFreeMap: libre, sin API key ni costo (datos © OpenStreetMap). Se tiñe con la paleta al cargar. Las ubicaciones se editan en `lib/empresas.ts` → `presencia.ubicaciones` (nombre, zona, `[longitud, latitud]`, detalle). El worker del mapa se copia a `public/vendor/` antes de `dev` y `build`.
