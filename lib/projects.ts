/**
 * Trabajos publicados.
 *
 * Cada entrada corresponde a un trabajo real, con sus fotografías. Lo que
 * describe cada texto es lo que se ve en la fotografía; los datos que no se ven
 * —maderas, herrajes, acabados— quedan como marcadores entre corchetes hasta
 * que HECASA los confirme, igual que en el resto del sitio. El año sale de la
 * fecha de la fotografía, así que puede ser el de la entrega o el de poco
 * después: conviene revisarlo uno por uno.
 *
 * El orden importa. `ProjectsGallery` reparte proporciones por posición —ver el
 * arreglo `rhythm`—, así que la lista está ordenada para que los trabajos con
 * fotografía vertical caigan en las posiciones verticales. Al insertar uno
 * nuevo en medio, revisar que la cadena siga cuadrando.
 *
 * Para publicar un proyecto basta con agregar un objeto a este arreglo: la
 * página `/proyectos/[slug]`, el sitemap y los enlaces internos se generan
 * solos. Las fotografías van en `fotos-maestras/proyectos/<slug>/`, recortadas
 * a la proporción que declare cada `shape`, y se nombran aquí sin extensión:
 * `src` no señala un archivo, señala la fotografía, y archivos hay siete por
 * cada una. Ver `lib/image-loader.ts`.
 */

/** Proporción del contenedor de cada fotografía. */
export type Shape = "portrait" | "landscape" | "wide" | "square";

export type Photo = {
  src: string;
  alt: string;
  shape: Shape;
};

export type Project = {
  slug: string;
  title: string;
  location: string;
  category: string;
  /** Una línea para la galería y para el JSON-LD del proyecto. */
  excerpt: string;
  /**
   * Lo que Google muestra bajo el título en los resultados (≤ 155 caracteres).
   *
   * No es el `excerpt`: aquel describe la pieza para quien ya está en la
   * galería; esta tiene que convencer de hacer clic a quien aún no entra. Por
   * eso nombra la pieza como se busca («muro de TV», «mueble de baño»), dice
   * «a medida» y «Puebla», y cierra con la cotización. Con el `excerpt` como
   * descripción, el muro de TV salía en posición 6 con 96 impresiones y ningún
   * clic. Igual que el resto del texto, solo dice lo que se ve en las fotos.
   */
  metaDescription: string;
  description: string[];
  details: { label: string; value: string }[];
  cover: Photo;
  gallery: Photo[];
};

export const projects: Project[] = [
  {
    slug: "cocina-integral-en-blanco",
    title: "Cocina integral en blanco",
    location: "Puebla, México",
    category: "Cocinas integrales",
    excerpt: "Cocina en escuadra con península y cubierta de piedra continua.",
    metaDescription:
      "Cocina integral en blanco a medida en Puebla: en escuadra, con península y cubierta de piedra continua. Fabricación e instalación. Cotiza sin costo.",
    description: [
      "La cocina ocupa dos muros en escuadra y cierra con una península que separa el área de trabajo del comedor sin levantar un muro.",
      "El fregadero se colocó bajo la ventana, en el tramo con más luz, y la campana quedó empotrada en el gabinete alto para que la línea superior no se interrumpa. La cubierta de piedra oscura corre continua por los tres tramos, península incluida.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Cubierta", value: "[CUBIERTA]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Año", value: "2018" },
    ],
    cover: {
      src: "/images/proyectos/cocina-integral-en-blanco/01",
      alt: "Cocina integral blanca en escuadra con península y cubierta de piedra oscura",
      shape: "landscape",
    },
    gallery: [],
  },
  {
    slug: "vestidor-iluminado",
    title: "Vestidor con iluminación integrada",
    location: "Puebla, México",
    category: "Closets y vestidores",
    excerpt: "Vestidor abierto con módulos de piso a techo y luz en los montantes.",
    metaDescription:
      "Vestidor a medida en Puebla, abierto y de piso a techo, con iluminación integrada en los montantes. Lo fabricamos e instalamos. Cotización sin costo.",
    description: [
      "El vestidor ocupa una habitación completa y se resolvió sin puertas: módulos abiertos en los muros largos, con los entrepaños a la vista y la ropa como único frente.",
      "La luz va integrada en los montantes, en tira vertical continua, para que ilumine el interior de cada módulo y no solamente el pasillo. Al fondo, el guardado de calzado se resolvió con entrepaños seguidos de poca altura.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Iluminación", value: "[TIPO DE TIRA LED]" },
      { label: "Año", value: "2020" },
    ],
    cover: {
      src: "/images/proyectos/vestidor-iluminado/01",
      alt: "Vestidor de madera con módulos abiertos y tiras de luz en los montantes",
      shape: "portrait",
    },
    gallery: [],
  },
  {
    slug: "librero-y-escritorio",
    title: "Librero y escritorio en nogal",
    location: "Puebla, México",
    category: "Muebles a medida",
    excerpt: "Librero de muro completo con escritorio integrado al mismo cuerpo.",
    metaDescription:
      "Librero de piso a techo con escritorio integrado, en nogal, hecho a medida en Puebla para un estudio. Fabricación e instalación. Cotización sin costo.",
    description: [
      "El librero cubre el muro del estudio de un extremo a otro y de piso a plafón. Los claros entre montantes se mantuvieron cortos para que los entrepaños no flexionen con carga completa de libros.",
      "El escritorio nace del mismo cuerpo del librero y se apoya en el otro extremo sobre una base metálica, de manera que las dos piezas trabajan como una sola. El canto oscuro de los entrepaños marca la horizontal contra la madera.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Medidas", value: "[MEDIDAS]" },
      { label: "Año", value: "2021" },
    ],
    cover: {
      src: "/images/proyectos/librero-y-escritorio/01",
      alt: "Librero de nogal de muro completo con escritorio integrado y base metálica",
      shape: "landscape",
    },
    gallery: [],
  },
  {
    slug: "muro-de-tv-y-lambrin",
    title: "Muro de TV y lambrín de listones",
    location: "Puebla, México",
    category: "Carpintería residencial",
    excerpt: "Dos muros de la misma casa en lambrín de listones y volúmenes lacados.",
    metaDescription:
      "Muro de TV con lambrín de listones de madera y muebles lacados, hecho a medida en Puebla para la sala y el estudio de una casa. Cotización sin costo.",
    description: [
      "Dos espacios de la misma casa resueltos con el mismo lenguaje: lambrín de listones de madera y volúmenes lacados en gris, para que la sala y el estudio se lean como un solo trabajo.",
      "En la sala, el mueble bajo va colgado y se prolonga en un tramo abierto de madera; el tablero de piedra sube hasta la altura del lambrín y da fondo a la pantalla. En el estudio, la barra corre a lo largo del muro de listones, con cajonería en un extremo, repisas abiertas y gabinetes altos encima.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Año", value: "2022" },
    ],
    cover: {
      src: "/images/proyectos/muro-de-tv-y-lambrin/01",
      alt: "Muro de TV con lambrín de listones de madera, tablero de piedra y mueble bajo colgado",
      shape: "wide",
    },
    gallery: [
      {
        src: "/images/proyectos/muro-de-tv-y-lambrin/02",
        alt: "Barra de estudio frente a un lambrín de listones, con gabinetes altos y repisas",
        shape: "wide",
      },
    ],
  },
  {
    slug: "cocina-en-tono-cobre",
    title: "Cocina con frentes en tono cobre",
    location: "Puebla, México",
    category: "Cocinas integrales",
    excerpt: "Frentes brillantes en tono cobre e isla con tarja doble.",
    metaDescription:
      "Cocina integral en Puebla con frentes brillantes en tono cobre, sin tiradores, e isla con tarja doble y parrilla. Hecha a medida. Cotización sin costo.",
    description: [
      "Los frentes van en acabado brillante en tono cobre, sin tirador a la vista, de modo que el muro de gabinetes se lee como un plano continuo interrumpido solo por el horno.",
      "La isla concentra la zona húmeda y la de cocción —tarja doble y parrilla—, con la campana colgada encima. La cubierta de piedra oscura hace de contrapeso al brillo de los frentes.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Cubierta", value: "[CUBIERTA]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Año", value: "2019" },
    ],
    cover: {
      src: "/images/proyectos/cocina-en-tono-cobre/01",
      alt: "Cocina con frentes brillantes en tono cobre e isla con tarja doble",
      shape: "portrait",
    },
    gallery: [],
  },
  {
    slug: "closet-y-mueble-de-sala-en-nogal",
    title: "Closet y mueble de sala en nogal",
    location: "Puebla, México",
    category: "Carpintería residencial",
    excerpt: "Closet de piso a techo y mueble de muro para la sala, en la misma casa.",
    metaDescription:
      "Closet de piso a techo y mueble de TV para la sala, en nogal y a medida en Puebla. Diseñamos, fabricamos e instalamos. Cotización sin costo.",
    description: [
      "En la recámara, un closet de piso a techo con puertas abatibles y cajonería central a la altura de la mano. Los tiradores son perforaciones en la propia puerta: no hay herraje a la vista y el frente queda limpio.",
      "En la sala, un mueble de muro que combina nichos abiertos, tableros de listones y un panel central de madera para la pantalla. El conjunto llega hasta el plafón inclinado y se ajusta a su pendiente.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Año", value: "2018" },
    ],
    cover: {
      src: "/images/proyectos/closet-y-mueble-de-sala-en-nogal/01",
      alt: "Closet de piso a techo en nogal con puertas abatibles y cajonería central",
      shape: "landscape",
    },
    gallery: [
      {
        src: "/images/proyectos/closet-y-mueble-de-sala-en-nogal/02",
        alt: "Mueble de muro para la sala con nichos abiertos, listones y panel para la pantalla",
        shape: "landscape",
      },
    ],
  },
  {
    slug: "cocina-lacada-en-rojo",
    title: "Cocina lacada en rojo",
    location: "Puebla, México",
    category: "Cocinas integrales",
    excerpt: "Cocina de un muro con torre de electrodomésticos y frentes lacados.",
    metaDescription:
      "Cocina integral lacada en rojo, de un solo muro y con torre de electrodomésticos, hecha a medida en Puebla. Fabricación e instalación. Cotiza sin costo.",
    description: [
      "Cocina de un solo muro, con la torre de electrodomésticos en el extremo: horno y microondas empotrados a la altura de la vista, sin agacharse para usarlos.",
      "Los frentes van lacados en rojo brillante y abren por el canto, sin tirador. La fotografía es del montaje, antes de colocar la cubierta.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Año", value: "2017" },
    ],
    cover: {
      src: "/images/proyectos/cocina-lacada-en-rojo/01",
      alt: "Cocina integral con frentes lacados en rojo brillante y torre de horno y microondas",
      shape: "landscape",
    },
    gallery: [],
  },
  {
    slug: "recamara-juvenil",
    title: "Recámara juvenil",
    location: "Puebla, México",
    category: "Closets y vestidores",
    excerpt: "Closet, gabinetes altos, cabecera y tocador en una recámara estrecha.",
    metaDescription:
      "Recámara juvenil a medida en Puebla: closet de piso a techo, gabinetes altos, cabecera y tocador para aprovechar un cuarto estrecho. Cotización sin costo.",
    description: [
      "La recámara es estrecha, así que el guardado se repartió por todos los planos disponibles: closet de piso a techo con cajonería en el muro corto y gabinetes altos corridos sobre la cama.",
      "La cabecera tapizada, el tocador con espejo iluminado y el banco se fabricaron junto con el resto para que el cuarto quede resuelto como un conjunto y no como muebles sueltos.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Tapicería", value: "[TAPICERÍA]" },
      { label: "Año", value: "2022" },
    ],
    cover: {
      src: "/images/proyectos/recamara-juvenil/01",
      alt: "Recámara juvenil con closet blanco de piso a techo, gabinetes altos y tocador con espejo iluminado",
      shape: "portrait",
    },
    gallery: [],
  },
  {
    slug: "recepcion-con-barra",
    title: "Recepción con barra de piedra",
    location: "Puebla, México",
    category: "Carpintería comercial",
    excerpt: "Lambrín de listones iluminado y barra de atención en piedra veteada.",
    metaDescription:
      "Recepción para negocio en Puebla: lambrín de listones de madera iluminado y barra de atención en piedra veteada, hechos a medida. Cotización sin costo.",
    description: [
      "La recepción se resolvió con un lambrín de listones de madera en todo el muro de fondo. La luz baja rasante desde el plafón y subraya la vertical de los listones, que es lo que se ve al entrar.",
      "La barra de atención se armó en dos cuerpos —el frente al público y el plano de trabajo del otro lado— y se recubrió con piedra veteada, apoyada sobre una base retirada del piso para que el volumen parezca flotar.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Recubrimiento", value: "[PIEDRA]" },
      { label: "Iluminación", value: "[ILUMINACIÓN]" },
      { label: "Año", value: "2019" },
    ],
    cover: {
      src: "/images/proyectos/recepcion-con-barra/01",
      alt: "Recepción con barra de piedra veteada y lambrín de listones de madera iluminado",
      shape: "landscape",
    },
    gallery: [],
  },
  {
    slug: "cocina-y-sala-en-departamento",
    title: "Cocina y sala en departamento",
    location: "Puebla, México",
    category: "Cocinas integrales",
    excerpt: "Guardado en un frente continuo de piso a techo, y el muro de la sala.",
    metaDescription:
      "Cocina con isla y mueble de TV para departamento en Puebla: guardado de piso a techo en un frente continuo, hecho a medida. Cotización sin costo.",
    description: [
      "En un departamento el metro cuadrado se paga caro, así que el programa completo de la cocina se concentró en un solo volumen de piso a techo: alacena, torre de horno y despensa en un frente continuo de madera clara, sin más interrupciones que la puerta del horno.",
      "Frente a él, la isla resuelve la zona de trabajo con tarja y parrilla, y la campana cuelga del plafón para no cerrar la vista hacia el ventanal. En la sala, el mueble de la pantalla repite la operación en horizontal: un volumen bajo y colgado que corre a lo largo del muro, con un tablero de listones de piso a plafón que remata el extremo.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Cubierta", value: "[CUBIERTA]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Año", value: "2023" },
    ],
    cover: {
      src: "/images/proyectos/cocina-y-sala-en-departamento/01",
      alt: "Cocina de departamento con frente continuo de madera clara de piso a techo e isla",
      shape: "wide",
    },
    gallery: [
      {
        src: "/images/proyectos/cocina-y-sala-en-departamento/02",
        alt: "Mueble bajo colgado en la sala, con tablero de listones de madera hasta el plafón",
        shape: "wide",
      },
    ],
  },
  {
    slug: "muebles-de-lavabo",
    title: "Muebles de lavabo",
    location: "Puebla, México",
    category: "Carpintería residencial",
    excerpt: "Tres muebles de baño colgados, con cubierta de madera y cajonería lacada.",
    metaDescription:
      "Muebles de baño a medida en Puebla: lavabos colgados con cubierta de madera y cajonería lacada, pensados para la humedad. Cotización sin costo.",
    description: [
      "Tres muebles de lavabo resueltos con el mismo criterio: volumen colgado del muro, cajonería sin tirador y cubierta que sobresale del cuerpo, de modo que el mueble no toca el piso y se puede limpiar por debajo.",
      "Uno lleva marco de madera alrededor de un cuerpo lacado; los otros dos invierten la relación —cubierta de madera sobre cajones lacados— y suman un entrepaño abierto para las toallas. En baño la madera trabaja con humedad constante, y de ahí que el canto y el sellado sean lo que decide cuánto dura la pieza.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Año", value: "2019–2020" },
    ],
    cover: {
      src: "/images/proyectos/muebles-de-lavabo/01",
      alt: "Mueble de lavabo colgado con marco de madera y cajonería lacada en gris",
      shape: "portrait",
    },
    gallery: [
      {
        src: "/images/proyectos/muebles-de-lavabo/02",
        alt: "Mueble de lavabo doble con cubierta de madera y entrepaño abierto",
        shape: "landscape",
      },
      {
        src: "/images/proyectos/muebles-de-lavabo/03",
        alt: "Mueble de lavabo sencillo con cubierta de madera sobre cajones lacados",
        shape: "landscape",
      },
    ],
  },
  {
    slug: "celosia-de-varilla-y-madera",
    title: "Celosía de varilla y entrepaños de madera",
    location: "Puebla, México",
    category: "Proyectos especiales",
    excerpt: "Muro de doble altura resuelto con varilla de acero y repisas de madera.",
    metaDescription:
      "Celosía de varilla de acero con repisas de madera para un muro de doble altura en Puebla: herrería y carpintería del mismo taller. Cotización sin costo.",
    description: [
      "El muro es de doble altura y pedía algo que lo ocupara completo sin cerrarle el paso a la luz de los ventanales. Se resolvió con una retícula de varilla de acero tendida de piso a plafón y entrepaños de madera colgados a distintas alturas.",
      "Es el tipo de pieza que justifica tener los dos oficios en el mismo taller: la estructura se fabricó y se aplomó primero, y los entrepaños se montaron después, ya con la retícula en su sitio, para que ninguno quedara forzado.",
    ],
    details: [
      { label: "Estructura", value: "[MEDIDA DE VARILLA]" },
      { label: "Entrepaños", value: "[MADERA]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Año", value: "2020" },
    ],
    cover: {
      src: "/images/proyectos/celosia-de-varilla-y-madera/01",
      alt: "Celosía de varilla de acero de doble altura con entrepaños de madera",
      shape: "landscape",
    },
    gallery: [],
  },
  {
    slug: "mueble-de-tv-en-departamento",
    title: "Mueble de TV en negro y madera",
    location: "Puebla, México",
    category: "Carpintería residencial",
    excerpt: "Base corrida de madera y volúmenes lacados en negro hasta el plafón.",
    metaDescription:
      "Mueble de TV a medida en Puebla: base de madera con cajonería y volúmenes lacados en negro hasta el plafón, para un departamento. Cotización sin costo.",
    description: [
      "El mueble se armó con dos materiales y dos alturas: una base corrida de madera, apoyada en el piso y con cajonería a todo lo largo, y sobre ella los volúmenes lacados en negro.",
      "El cuerpo vertical de nichos sube hasta el plafón y separa la zona de la pantalla del ventanal; los gabinetes altos van colgados del muro, con aire por debajo, para que el conjunto no se sienta macizo en una sala de departamento.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Año", value: "2021" },
    ],
    cover: {
      src: "/images/proyectos/mueble-de-tv-en-departamento/01",
      alt: "Mueble de TV con base de madera y módulos lacados en negro hasta el plafón",
      shape: "landscape",
    },
    gallery: [],
  },
  {
    slug: "platos-y-charolas-de-madera",
    title: "Platos y charolas de madera",
    location: "Piezas de taller",
    category: "Objetos de madera",
    excerpt: "Piezas de mesa labradas una por una, cada una de un solo bloque de madera.",
    metaDescription:
      "Platos, charolas y tablas de servicio de madera maciza, labrados uno por uno en nuestro taller de Puebla. Cada pieza es única por su veta.",
    description: [
      "Además del mobiliario, en el taller se trabajan piezas de mesa: charolas, platos, tablas de servicio, bowls y objetos sueltos como un candelero o un florero de tubo de ensayo. Cada una sale de un solo bloque de madera maciza, vaciado y labrado hasta la forma final.",
      "El dibujo de la veta es distinto en cada pieza, así que no hay dos iguales aunque compartan la forma. Unas se dejan con el acabado natural de la madera y otras llevan el interior en negro brillante, con la nervadura de la hoja dibujada a la vista.",
    ],
    details: [
      { label: "Maderas", value: "[MADERAS]" },
      { label: "Acabado", value: "[ACABADO, APTO PARA ALIMENTOS]" },
      { label: "Medidas", value: "[MEDIDAS]" },
      { label: "Año", value: "2021" },
    ],
    cover: {
      src: "/images/proyectos/platos-y-charolas-de-madera/01",
      alt: "Charola alargada de madera maciza labrada en una sola pieza",
      shape: "portrait",
    },
    gallery: [
      {
        src: "/images/proyectos/platos-y-charolas-de-madera/02",
        alt: "Charola con forma de hoja en madera clara",
        shape: "wide",
      },
      {
        src: "/images/proyectos/platos-y-charolas-de-madera/03",
        alt: "Plato ovalado de madera visto desde arriba",
        shape: "square",
      },
      {
        src: "/images/proyectos/platos-y-charolas-de-madera/04",
        alt: "Plato de madera con la veta marcada, visto desde arriba",
        shape: "square",
      },
      {
        src: "/images/proyectos/platos-y-charolas-de-madera/05",
        alt: "Tabla de servicio de madera oscura con asa calada",
        shape: "wide",
      },
      {
        src: "/images/proyectos/platos-y-charolas-de-madera/06",
        alt: "Bowl hexagonal de madera con las caras facetadas",
        shape: "square",
      },
      {
        src: "/images/proyectos/platos-y-charolas-de-madera/07",
        alt: "Plato hondo cuadrado de madera clara",
        shape: "square",
      },
      {
        src: "/images/proyectos/platos-y-charolas-de-madera/08",
        alt: "Charola con forma de hoja con el interior en negro y la nervadura a la vista",
        shape: "wide",
      },
      {
        src: "/images/proyectos/platos-y-charolas-de-madera/09",
        alt: "Florero de madera con tubo de ensayo",
        shape: "square",
      },
      {
        src: "/images/proyectos/platos-y-charolas-de-madera/10",
        alt: "Candelero de madera labrado en una sola pieza",
        shape: "square",
      },
      {
        src: "/images/proyectos/platos-y-charolas-de-madera/11",
        alt: "Charola ovalada de madera con el interior en negro brillante",
        shape: "wide",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
