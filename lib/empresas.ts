/* Las unidades de negocio de ALFRA Grupo Inmobiliario.
   Fuente: Brief Maestro de Comunicación v1.0 (nov 2026), §4
   (nomenclatura) y §5 (las cuatro unidades).

   Aquí viven las unidades, no el grupo: ALFRA Grupo Inmobiliario es la
   matriz y vive en `lib/grupo.ts`. Ningún texto del sitio escribe a mano
   cuántas son: el número sale de `EMPRESAS.length` (ver `enLetras`).
   El tipo se sigue llamando `Empresa` por historia del código; en el
   copy siempre se dice «unidad de negocio».

   ─────────────────────────────────────────────────────────────
   REGLAS DEL BRIEF QUE ESTE ARCHIVO RESPETA
   · Los aliados de las unidades de desarrollo no se nombran nunca.
     Toda la capacidad se comunica como capacidad de ALFRA.
   · El ahorro residencial se explica por el modelo (un solo proveedor,
     precio de constructor) y nunca se cuantifica.
   · Lo marcado «confirmar» en el brief no se publica.

   PENDIENTES POR CONFIRMAR (brief §10)
   · Desarrollo Industrial: si la renta de maquinaria pesada se ofrece
     bajo ALFRA. Fuera de `servicios` mientras tanto.
   · Desarrollo Residencial: nombre propio del modelo (se describe sin
     nombre), plazo de financiamiento bajo ALFRA (no se publica «20
     años»). Casas construidas (+500) y trayectoria (10 años): dadas por
     el usuario el 2026-12-15. Metros construidos y empleos: sin confirmar.
   · Capital: esquemas, ticket, horizontes y el argumento de acceso a
     oportunidades antes del mercado abierto (fuera mientras tanto).
   · Asesores: si atiende el segmento corporativo e industrial; cifras de
     inventario y de desarrolladores.
   · Ninguna unidad tiene todavía logotipo con su nombre nuevo: el hero
     usa el respaldo tipográfico (icono + nombre).
   ───────────────────────────────────────────────────────────── */

import type { IconName } from "@/components/ui/Icon";
import type { MarcaLogo } from "@/lib/logos";

export interface Servicio {
  titulo: string;
  descripcion: string;
  /** Icono de la celda en `serviciosEstilo: "celdas"` (en lugar del número). */
  icono?: IconName;
}

/** Un punto del mapa de presencia. */
export interface Ubicacion {
  /** Nombre corto que se lee en la lista y en el marcador. */
  nombre: string;
  /** Zona o municipio, p. ej. "San Pedro Garza García, N.L.". */
  zona: string;
  /** [longitud, latitud] — en ese orden, al revés de como los copia Google Maps. */
  coords: [number, number];
  /** Línea opcional: qué hay ahí (oficina, obra, desarrollo…). */
  detalle?: string;
}

/** Mapa de presencia del grupo: el mismo en las cuatro unidades.
 *  APROXIMADAS — coordenadas estimadas a ojo desde el mapa de zonas de
 *  ALFRA Industrial (dic 2026); no hay direcciones. «confirmar» con las
 *  ubicaciones reales y sustituir aquí. */
export const PRESENCIA_GRUPO: { ubicaciones: Ubicacion[] } = {
  ubicaciones: [
    { nombre: "Monterrey", zona: "Sede del grupo", coords: [-100.3161, 25.6866] },
    { nombre: "Santa Catarina", zona: "Santa Catarina, N.L.", coords: [-100.4580, 25.6780] },
    { nombre: "García", zona: "García, N.L.", coords: [-100.5600, 25.7950] },
    { nombre: "Escobedo", zona: "General Escobedo, N.L.", coords: [-100.3300, 25.8000] },
    { nombre: "Salinas Victoria", zona: "Salinas Victoria, N.L.", coords: [-100.3000, 25.9300] },
    { nombre: "Santa Rosa", zona: "Apodaca, N.L.", coords: [-100.2150, 25.8200] },
    { nombre: "Aeropuerto", zona: "Apodaca, N.L.", coords: [-100.1100, 25.7750] },
    { nombre: "Juárez", zona: "Juárez, N.L.", coords: [-100.0950, 25.6300] },
  ],
};

export interface Empresa {
  slug: string;
  /** Nombre completo — primera mención (Brief Maestro §4). */
  nombre: string;
  /** Menciones subsecuentes dentro de un mismo texto. */
  nombreCorto: string;
  /** Frente del sector que atiende. */
  frente: string;
  /** Titular de la página de empresa. */
  titular: string;
  /** Qué resuelve, en la formulación del brief §5. */
  resumen: string;
  /** Texto de la tarjeta en la landing (Landing §03). */
  tarjeta: string;
  /** Modelo de referencia reconocible en el mercado (Brief Maestro §5). */
  modeloReferencia: string;
  servicios: Servicio[];
  /**
   * Encabezado propio de la sección de servicios. Sin él, «Qué resuelve»
   * y «El frente de …, en N capacidades».
   */
  serviciosEncabezado?: { antetitulo: string; titulo: string; entrada?: string };
  /** «celdas»: servicios en celdas contiguas con hover azul (`.hf-servicio`). */
  serviciosEstilo?: "celdas";
  /** Audiencia del brief §7 a la que sirve esta empresa. */
  audiencia: { quien: string; busca: string; promesa: string };
  /** Pruebas publicables. Vacío mientras no haya cifras confirmadas. */
  pruebas: string[];
  icono: IconName;
  /**
   * Clave en `lib/logos.ts`. Sin logo entregado, la página cae en el
   * tratamiento tipográfico de respaldo (icono + nombre).
   */
  logo?: MarcaLogo;
  /**
   * Argumento central de la unidad, cuando lo tiene (brief §5.3). Se
   * pinta como bloque propio entre el hero y los servicios.
   */
  argumentoCentral?: {
    /** Antetítulo; por defecto «Por qué ahorras». */
    antetitulo?: string;
    titulo: string;
    parrafos: string[];
    /** Botón opcional bajo el texto; lleva al formulario del cierre. */
    accion?: string;
  };
  /**
   * Producto con nombre propio que incluye todo (ALFRA Integral). Sección
   * negra con foto, con más peso que los servicios.
   */
  producto?: {
    antetitulo: string;
    titulo: string;
    entrada: string;
    incluye: Servicio[];
    /** Línea corta con todo lo que suma el producto, p. ej. «Terreno + Diseño + …». */
    formula?: string[];
    accion: string;
    imagen: { src: string; alt: string; posicion?: string };
  };
  /** Cifras de la unidad, en una franja bajo el hero. Sólo confirmadas. */
  cifras?: { valor: string; etiqueta: string; detalle?: string }[];
  /**
   * Producto destacado con precio: texto a la izquierda y banner vertical
   * a la derecha. Sin `oferta`, la sección no se pinta.
   */
  oferta?: {
    antetitulo: string;
    titulo: string;
    entrada: string;
    accion: string;
    banner: {
      /** Qué incluye el precio, p. ej. «Terreno + Construcción». */
      producto: string;
      precio: string;
      ubicacion: string;
      medidas: string[];
      incluye: string[];
      imagen: { src: string; alt: string; posicion?: string };
    };
  };
  /**
   * Sección negra propia: un proceso por etapas o, en Residencial, la
   * solución integral (los mismos servicios, desde la compra del terreno).
   * `inicio` es un paso previo que no es servicio y se marca aparte.
   */
  etapas?: {
    antetitulo: string;
    titulo: string;
    entrada?: string;
    /** Etiqueta de cada paso; por defecto «Etapa». Se numera 01, 02… */
    etiquetaPaso?: string;
    inicio?: Servicio & { etiqueta: string };
    pasos: Servicio[];
    /** Botón opcional bajo los pasos; lleva al formulario del cierre. */
    accion?: string;
  };
  /**
   * Fotografía de fondo del hero (ruta en `public/`). Sin ella, el hero
   * usa el fondo azul marino con retícula.
   */
  /**
   * Mapa de presencia de la unidad. Sin ubicaciones, la sección no se
   * pinta. Para editar: agregar o quitar objetos de `ubicaciones`.
   */
  presencia?: { ubicaciones: Ubicacion[] };
  heroImagen?: { src: string; alt: string; /** object-position; por defecto "60% 50%". */ posicion?: string };
  /**
   * Foto propia de la tarjeta de la unidad (inicio y «otras unidades»).
   * Sin ella, la tarjeta usa la foto del hero. Se sirve tal cual, sin
   * recomprimir, para no perder calidad.
   */
  tarjetaImagen?: { src: string; /** object-position; por defecto "50% 50%". */ posicion?: string };
  /**
   * Foto propia de la sección «A quién sirve». Sin ella, se usa la del
   * hero. Se sirve tal cual, sin recomprimir.
   */
  audienciaImagen?: { src: string; alt: string; /** object-position; por defecto "50% 50%". */ posicion?: string };
  /** Video de fondo del hero (mp4 H.264 sin audio, en public/video/). La foto queda de respaldo. */
  heroVideo?: string;
  /**
   * Segundo servicio de la unidad, cuando la unidad se divide en dos. Se
   * pinta como sección propia después de `servicios`, que pasa a ser el
   * «Servicio 01» con el nombre `primero`.
   */
  segundoServicio?: {
    /** Nombre corto del servicio que ya existe (los `servicios`). */
    primero: string;
    /** Nombre corto de este servicio, para el antetítulo. */
    nombre: string;
    titulo: string;
    entrada: string;
    servicios: Servicio[];
    /** mp4 H.264 sin audio en public/video/. Si no existe, queda la foto. */
    video?: string;
    foto: { src: string; alt: string; posicion?: string };
  };
  /**
   * La empresa tiene su propia ruta en `app/empresas/<slug>/`, con brief y
   * estructura propios, en lugar de la plantilla compartida de `[slug]`.
   */
  paginaPropia?: boolean;
}

export const EMPRESAS: Empresa[] = [
  {
    slug: "alfra-asesores-inmobiliarios",
    nombre: "ALFRA Asesores Inmobiliarios",
    nombreCorto: "ALFRA Asesores Inmobiliarios",
    frente: "Asesoría y comercialización",
    titular: "La solución ideal para tu necesidad, | con todo el mercado a la vista.",
    resumen:
      "Compra, venta y renta de inmuebles con inteligencia de mercado y un inventario amplio gracias a nuestro trabajo directo con desarrolladores.",
    tarjeta:
      "Compra, venta y renta de inmuebles con inteligencia de mercado y un inventario amplio gracias al trabajo directo con desarrolladores.",
    modeloReferencia: "Asesoría inmobiliaria con inventario de desarrolladores",
    servicios: [
      {
        titulo: "Inteligencia de mercado",
        descripcion:
          "Lectura real de qué se está moviendo, a qué precio y a qué velocidad. Decides con datos, no con intuición.",
      },
      {
        titulo: "Inventario amplio",
        descripcion:
          "Trabajamos directamente con desarrolladores, lo que nos da acceso a más opciones que una agencia tradicional.",
      },
      {
        titulo: "Asesoría a la medida",
        descripcion:
          "Partimos de tu necesidad, ya sea uso propio o inversión, y filtramos el inventario hasta la opción que te conviene.",
      },
      {
        titulo: "Respaldo de grupo",
        descripcion: "La asesoría forma parte de un grupo que también desarrolla e invierte.",
      },
    ],
    audiencia: {
      // «confirmar» si también atiende el segmento corporativo e industrial.
      quien: "Familias, profesionales e inversionistas que compran, venden o rentan propiedad.",
      busca: "Elegir con criterio, con opciones suficientes y con respaldo institucional.",
      promesa: "Te ayudamos a encontrar | la solución ideal para tu necesidad.",
    },
    // «confirmar» — tamaño de inventario, desarrolladores, operaciones cerradas.
    pruebas: [],
    icono: "key",
    presencia: PRESENCIA_GRUPO,
    heroVideo: "/video/hero-asesores.mp4",
    tarjetaImagen: { src: "/fotos/tarjeta-asesores.webp" },
    audienciaImagen: {
      src: "/fotos/audiencia-asesores.webp",
      alt: "Vista aérea de una residencia moderna en construcción",
    },
    heroImagen: {
      src: "/fotos/hero-asesores-inmobiliarios.webp",
      alt: "Edificio residencial blanco con balcones, visto desde abajo",
      posicion: "70% 50%",
    },
  },
  {
    slug: "alfra-desarrollo-industrial",
    nombre: "ALFRA Desarrollo Industrial",
    nombreCorto: "ALFRA Desarrollo Industrial",
    frente: "Desarrollo y construcción industrial",
    titular: "Tu operación industrial, | construida llave en mano.",
    resumen:
      "Ejecutamos proyectos industriales de principio a fin, de la ingeniería a la entrega lista para operar: naves, centros de distribución y complejos logísticos.",
    tarjeta:
      "Construcción industrial integral llave en mano, con más de una década de experiencia y maquinaria propia.",
    modeloReferencia: "Construcción industrial integral llave en mano",
    servicios: [
      {
        titulo: "Construcción Industrial Integral",
        descripcion:
          "Planeación e ingeniería, naves industriales y CEDIS, obra civil e infraestructura, instalaciones especializadas, y gestión y supervisión de obra.",
      },
      {
        titulo: "Cimentaciones Profundas",
        descripcion:
          "Pilotes perforados, micropilotes, pilotes colados en sitio, anclajes y contención, pruebas de carga, y estudios y diseño de cimentación.",
      },
      {
        titulo: "Terracerías y Pavimentos",
        descripcion:
          "Corte y relleno, nivelación y compactación, plataformas para naves industriales, pavimentos asfálticos y de concreto, y rehabilitación de vialidades.",
      },
      // «confirmar» — Renta de Maquinaria Pesada, si se ofrece bajo ALFRA.
    ],
    audiencia: {
      quien:
        "Empresas nacionales y extranjeras que construyen, amplían o reubican su operación industrial o logística, y desarrolladores industriales.",
      busca: "Un interlocutor que resuelva el proyecto completo, de la ingeniería a la entrega, con plazos y control.",
      promesa: "Construimos tu operación industrial llave en mano, | con control total de la obra.",
    },
    pruebas: [
      "Más de una década de experiencia en construcción industrial",
      "Equipo técnico especializado",
      "Flota propia de maquinaria pesada",
      "Control total de la obra",
    ],
    icono: "hard-hat",
    presencia: PRESENCIA_GRUPO,
    heroVideo: "/video/hero-desarrollo-industrial.mp4",
    segundoServicio: {
      primero: "Desarrollo industrial llave en mano",
      nombre: "Naves industriales",
      titulo: "Construcción, remodelación | y mantenimiento de naves.",
      entrada:
        "Construimos naves nuevas, adecuamos las existentes y les damos mantenimiento, para que tu operación siga funcionando sin interrupciones.",
      servicios: [
        {
          titulo: "Construcción de naves",
          descripcion:
            "Naves industriales y bodegas nuevas, de la cimentación y la estructura a la cubierta, los pisos y las instalaciones, listas para operar.",
        },
        {
          titulo: "Remodelación y ampliación",
          descripcion:
            "Adecuamos naves existentes a una nueva operación: ampliaciones, mezzanines y oficinas, refuerzo estructural, pisos y actualización de instalaciones.",
        },
        {
          titulo: "Mantenimiento",
          descripcion:
            "Mantenimiento preventivo y correctivo de cubiertas, estructura, pisos, pavimentos e instalaciones, programado para no detener tu operación.",
        },
      ],
      video: "/video/naves-industriales.mp4",
      // Respaldo mientras llega el video: la foto retocada (sin rotulaciones).
      foto: {
        src: "/fotos/industrial-maquinaria.webp",
        alt: "Maquinaria trabajando en el terreno de una nave industrial",
        posicion: "50% 60%",
      },
    },
    // Retocada: se borraron las rotulaciones del aliado en grúa y pilotera.
    tarjetaImagen: { src: "/fotos/industrial-maquinaria.webp" },
    audienciaImagen: {
      src: "/fotos/industrial-maquinaria.webp",
      alt: "Maquinaria de cimentación y excavación en un terreno industrial",
      posicion: "55% 50%",
    },
    heroImagen: {
      src: "/fotos/hero-desarrollo-industrial.webp",
      alt: "Obra de cimentación profunda con grúa y piloteadora en Monterrey",
    },
  },
  {
    slug: "alfra-desarrollo-residencial",
    nombre: "ALFRA Desarrollo Residencial",
    nombreCorto: "ALFRA Desarrollo Residencial",
    frente: "Desarrollo y construcción residencial",
    titular: "Tu terreno y tu casa, | de principio a fin.",
    resumen:
      "Terreno y construcción en una sola compra, con financiamiento bancario. Diseño, ingenierías, permisos y obra con un solo proveedor, y entrega llave en mano.",
    tarjeta:
      "Terreno y casa en una sola compra, con un solo proveedor de principio a fin y financiamiento bancario. Recibes tu casa equipada y lista para vivir.",
    // «confirmar» — nombre propio del modelo. Se describe sin nombre.
    modeloReferencia: "Terreno, construcción y financiamiento con un solo proveedor",
    cifras: [
      { valor: "10", etiqueta: "Años de trayectoria" },
      { valor: "+500", etiqueta: "Casas construidas" },
      { valor: "N.L.", etiqueta: "Zona de operación", detalle: "Nuevo León" },
    ],
    argumentoCentral: {
      antetitulo: "Por qué con nosotros",
      titulo: "Construir con nosotros | da tranquilidad.",
      parrafos: [
        "Tenemos la capacidad, la experiencia y la responsabilidad de ejecutar tu casa de inicio a fin: diseño, ingenierías, permisos, obra y entrega.",
        "En la compra tradicional compras un terreno, contratas a un arquitecto y después a una constructora, y cada uno suma su margen. Con ALFRA Desarrollo Residencial todo queda con un solo proveedor, que construye para ti al mismo precio que le cobraría a una inmobiliaria. Quitamos intermediarios, no calidad.",
        "Integrar todas las etapas bajo una misma visión nos permite coordinar cada proceso con precisión y mantener el control de la obra.",
      ],
      accion: "Cotizar tu casa",
    },
    oferta: {
      antetitulo: "Casa con terreno",
      titulo: "Tu casa terminada, | lista para vivir.",
      entrada:
        "Terreno y construcción en una sola compra, sobre Carretera Nacional. Eliges los acabados antes de construir y recibes tu casa equipada.",
      accion: "Solicita información",
      banner: {
        producto: "Terreno + Construcción",
        precio: "$4.9 MDP",
        ubicacion: "Carretera Nacional",
        medidas: ["160 m² de terreno", "210 m² de construcción"],
        incluye: ["Entrega equipada", "Acabados personalizados", "Todo a través de un solo proveedor"],
        imagen: {
          src: "/fotos/hero-desarrollo-residencial.webp",
          alt: "Casa residencial contemporánea de dos niveles con fachada blanca y piedra gris",
          posicion: "70% 100%",
        },
      },
    },
    servicios: [
      {
        titulo: "Casa base con precio definido",
        descripcion: "No empiezas de cero: partes de un diseño probado y sabes desde el inicio cuánto vas a pagar.",
      },
      {
        titulo: "A tu estilo, dentro del presupuesto",
        descripcion:
          "Eliges sin costo fachada, puertas, muebles de baño, accesorios eléctricos, iluminación y colores. Cualquier otro cambio se cobra solo por la diferencia.",
      },
      {
        titulo: "Se decide desde el inicio",
        descripcion:
          "En una preventa tradicional, cambiar algo después del contrato se paga completo. Aquí lo decides antes de construir y pagas solo la diferencia.",
      },
      {
        titulo: "Experiencia de constructor",
        descripcion:
          "Más de 500 casas construidas nos dan el costo real de cada casa, así que cotizamos sin sobrecostos imprevistos.",
      },
    ],
    etapas: {
      antetitulo: "Cómo trabajamos",
      titulo: "Cuatro etapas | y un solo responsable.",
      pasos: [
        {
          titulo: "Diseño arquitectónico",
          descripcion: "Partes de una casa base probada y la adaptas a tu estilo, con el precio definido desde el inicio.",
        },
        {
          titulo: "Ingenierías",
          descripcion: "Estructura e instalaciones resueltas antes de construir, con el costo real de cada material.",
        },
        {
          titulo: "Trámites y permisos",
          descripcion:
            "Gestionamos la licencia, tramitamos tu crédito con el banco que más te convenga y escrituramos a tu nombre.",
        },
        {
          titulo: "Ejecución de obra y entrega llave en mano",
          descripcion: "Construimos tu casa mientras pagas mensualidades y te la entregamos equipada, lista para vivir.",
        },
      ],
    },
    audiencia: {
      quien:
        "Familias establecidas y parejas jóvenes que quieren una casa propia para vivir, con un presupuesto definido y, por lo general, con crédito bancario.",
      busca: "Certeza de precio, un proceso sencillo y una casa a su estilo sin salirse del presupuesto.",
      promesa: "Tu terreno y tu casa en una sola compra, | con un solo proveedor y financiamiento bancario.",
    },
    // Las cifras confirmadas van en `cifras`. «confirmar» — metros
    // construidos y empleos generados.
    pruebas: [],
    icono: "home",
    presencia: PRESENCIA_GRUPO,
    heroVideo: "/video/hero-residencial.mp4",
    tarjetaImagen: { src: "/fotos/audiencia-residencial.webp", posicion: "50% 55%" },
    audienciaImagen: {
      src: "/fotos/audiencia-residencial.webp",
      alt: "Hilera de casas residenciales de dos plantas en un fraccionamiento",
      posicion: "50% 45%",
    },
    heroImagen: {
      src: "/fotos/hero-desarrollo-residencial.webp",
      alt: "Casa residencial contemporánea de dos niveles con fachada blanca y piedra gris",
      // Foto cuadrada con mucho cielo: se ancla abajo para que la casa
      // quede en cuadro.
      posicion: "70% 100%",
    },
  },
  {
    slug: "alfra-capital",
    nombre: "ALFRA Capital",
    nombreCorto: "ALFRA Capital",
    frente: "Inversión",
    titular: "Tu portafolio inmobiliario, | con todo el grupo detrás.",
    resumen:
      "Estructuramos y gestionamos portafolios inmobiliarios para family offices y patrimonios familiares, con evaluación de oportunidades y acompañamiento de cada operación.",
    tarjeta:
      "Estructura y gestiona portafolios inmobiliarios para family offices, con evaluación de oportunidades y acompañamiento de cada operación.",
    modeloReferencia: "Gestión de portafolio inmobiliario para family offices",
    servicios: [
      {
        titulo: "Visión de portafolio",
        descripcion:
          "La inversión se plantea como portafolio, no como operación aislada: selección de activos, diversificación por segmento y horizonte definido.",
      },
      {
        titulo: "Ejecución bajo el mismo techo",
        descripcion: "Lo que el portafolio decide, el grupo lo desarrolla, lo construye y lo comercializa.",
      },
      {
        titulo: "Acompañamiento de la operación",
        descripcion: "Evaluación, estructuración y seguimiento de cada activo durante todo el horizonte.",
      },
      // «confirmar» — Acceso a oportunidades antes del mercado abierto.
    ],
    audiencia: {
      quien: "Family offices y patrimonios familiares que buscan construir o diversificar un portafolio inmobiliario.",
      busca: "Rendimiento con respaldo, visibilidad de cada activo y claridad sobre el horizonte.",
      promesa:
        "Construimos y administramos tu portafolio inmobiliario | con la lectura de mercado y la capacidad de ejecución de todo el grupo.",
    },
    // «confirmar» — esquemas, ticket de entrada, horizontes de referencia.
    pruebas: [],
    icono: "trending-up",
    presencia: PRESENCIA_GRUPO,
    heroVideo: "/video/hero-capital.mp4",
    tarjetaImagen: { src: "/fotos/tarjeta-capital.webp" },
    audienciaImagen: {
      src: "/fotos/audiencia-capital.webp",
      alt: "Vista aérea de un parque industrial",
    },
    heroImagen: {
      src: "/fotos/hero-capital.webp",
      alt: "Torre residencial vista desde abajo, entre árboles",
      posicion: "65% 40%",
    },
  },
];

/** Cuántas unidades son. Todo texto que diga el número lo toma de aquí. */
export const numeroEmpresas = EMPRESAS.length;

const CARDINALES = ["cero", "una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"];

/**
 * El número escrito con letra, en femenino —«cuatro unidades»—, para que
 * el texto corrido no tenga que llevar la cuenta a mano. Fuera de la
 * tabla cae en el dígito, que siempre es legible.
 */
export function enLetras(n: number): string {
  return CARDINALES[n] ?? String(n);
}

/** Igual que `enLetras`, para cuando el número abre la frase. */
export function enLetrasCapital(n: number): string {
  const palabra = enLetras(n);
  return palabra.charAt(0).toUpperCase() + palabra.slice(1);
}

export function empresaPorSlug(slug: string): Empresa | undefined {
  return EMPRESAS.find((e) => e.slug === slug);
}

export function otrasEmpresas(slug: string): Empresa[] {
  return EMPRESAS.filter((e) => e.slug !== slug);
}

/**
 * Vista previa de la reestructura de Residencial (2026-12-18), servida en
 * /vista-previa/residencial con noindex y sin enlaces desde el sitio. Si
 * el usuario la aprueba, estos campos reemplazan a los de la unidad y la
 * ruta de vista previa se borra.
 */
export const RESIDENCIAL_PROPUESTA: Empresa = {
  ...empresaPorSlug("alfra-desarrollo-residencial")!,
  oferta: undefined,
  // 2026-12-21 (tarde), dirección del usuario: ALFRA tiene un alcance de
  // cuatro servicios («servicios», nunca «etapas», sin lenguaje de
  // «contrata») y aparte un producto con nombre propio, ALFRA Integral,
  // que incluye todo y además el terreno. Fuera: «Casa con terreno»
  // (banner), «Qué resuelve» y «A quién sirve».
  serviciosEncabezado: {
    antetitulo: "Lo que hacemos",
    titulo: "Desarrollo residencial | con control en cada fase.",
    entrada: "Cuatro servicios que cubren el proyecto completo, del diseño a la entrega de la vivienda.",
  },
  serviciosEstilo: "celdas",
  servicios: [
    {
      icono: "drafting-compass",
      titulo: "Diseño arquitectónico",
      descripcion: "Partes de una casa base probada y la adaptas a tu estilo, con el precio definido desde el inicio.",
    },
    {
      icono: "layers",
      titulo: "Ingenierías",
      descripcion: "Estructura e instalaciones resueltas antes de construir, con el costo real de cada material.",
    },
    {
      icono: "file-check",
      titulo: "Trámites y permisos",
      descripcion:
        "Gestionamos la licencia, tramitamos tu crédito con el banco que más te convenga y escrituramos a tu nombre.",
    },
    {
      icono: "hard-hat",
      titulo: "Ejecución de obra y entrega llave en mano",
      descripcion: "Construimos tu casa mientras pagas mensualidades y te la entregamos equipada, lista para vivir.",
    },
  ],
  // 2026-12-21: la tercera cifra queda solo como «N.L.», sin «Nuevo León».
  cifras: [
    { valor: "10", etiqueta: "Años de trayectoria" },
    { valor: "+500", etiqueta: "Casas construidas" },
    { valor: "N.L.", etiqueta: "Zona de operación" },
  ],
  etapas: undefined,
  producto: {
    antetitulo: "Solución integral",
    titulo: "Terreno y construcción | en un mismo proyecto.",
    entrada:
      "Reúne la adquisición del terreno, el desarrollo completo de la vivienda y el financiamiento en una sola operación, coordinada por un mismo equipo desde la compra hasta la entrega.",
    incluye: [
      {
        titulo: "Adquisición del terreno",
        descripcion: "Identificamos el terreno adecuado y gestionamos su compra como parte de la misma operación.",
      },
      {
        titulo: "Desarrollo integral de la vivienda",
        descripcion: "Diseño arquitectónico, ingenierías, trámites y permisos, y ejecución de obra con entrega llave en mano.",
      },
      {
        titulo: "Financiamiento bancario",
        descripcion:
          "Gestión del crédito hipotecario con la institución más conveniente y pago en mensualidades durante la construcción.",
      },
      {
        titulo: "Gestión centralizada",
        descripcion: "Un solo contrato y un mismo equipo como interlocutor, hasta la escrituración a tu nombre.",
      },
    ],
    formula: ["Terreno", "Diseño", "Ingenierías", "Trámites", "Obra", "Financiamiento"],
    accion: "Cotizar ALFRA Integral",
    imagen: {
      src: "/fotos/hero-desarrollo-residencial.webp",
      alt: "Casa residencial contemporánea de dos niveles con fachada blanca y piedra gris",
      posicion: "70% 100%",
    },
  },
  // «A quién sirve» fuera de Residencial (2026-12-18): vacío no se pinta.
  audiencia: { quien: "", busca: "", promesa: "" },
};
