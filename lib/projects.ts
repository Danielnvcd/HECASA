/**
 * CONTENIDO DE MUESTRA.
 *
 * Estos seis proyectos existen para definir la estructura y la composición de la
 * galería. Sustituir cada entrada por trabajo real de HECASA: título, ubicación,
 * descripción y fotografías. Los campos de la ficha técnica están como
 * marcadores porque dependen de cada proyecto.
 *
 * Para publicar un proyecto nuevo basta con agregar un objeto a este arreglo:
 * la página `/proyectos/[slug]`, el sitemap y los enlaces internos se generan solos.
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
  /** Una línea para la galería y para la meta description. */
  excerpt: string;
  description: string[];
  details: { label: string; value: string }[];
  cover: Photo;
  gallery: Photo[];
};

export const projects: Project[] = [
  {
    slug: "cocina-residencial",
    title: "Cocina residencial",
    location: "Puebla, México",
    category: "Cocinas integrales",
    excerpt: "Cocina integral con alacena de piso a techo y cubierta continua.",
    description: [
      "La cocina se resolvió como un solo volumen continuo: alacena de piso a techo en el muro largo y una isla de trabajo alineada al eje de la ventana.",
      "El orden interior se definió antes que el frente. Cajonería profunda para ollas, entrepaños graduables para despensa y ventilación resuelta dentro del gabinete para no interrumpir la línea de las puertas.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Tiempo de fabricación", value: "[TIEMPO]" },
    ],
    cover: {
      src: "/images/proyectos/cocina-residencial/01.jpg",
      alt: "Cocina integral de madera con alacena de piso a techo",
      shape: "landscape",
    },
    gallery: [
      {
        src: "/images/proyectos/cocina-residencial/02.jpg",
        alt: "Vista general de la cocina con isla central de trabajo",
        shape: "wide",
      },
      {
        src: "/images/proyectos/cocina-residencial/03.jpg",
        alt: "Detalle de la cajonería inferior y los tiradores embutidos",
        shape: "portrait",
      },
      {
        src: "/images/proyectos/cocina-residencial/04.jpg",
        alt: "Encuentro entre la cubierta y el frente de los gabinetes",
        shape: "portrait",
      },
      {
        src: "/images/proyectos/cocina-residencial/05.jpg",
        alt: "Alacena abierta mostrando la distribución interior",
        shape: "wide",
      },
    ],
  },
  {
    slug: "vestidor-a-medida",
    title: "Vestidor a medida",
    location: "Puebla, México",
    category: "Closets y vestidores",
    excerpt: "Vestidor abierto con módulos de colgado, cajonería y zapatera.",
    description: [
      "El vestidor ocupa una habitación completa. Se trazó a partir del inventario de prendas: colgado largo en el muro corto, doble colgado en el largo y cajonería central a la altura de la mano.",
      "Los módulos se fabricaron en taller y se montaron en sitio sobre una base nivelada, de manera que el conjunto lee como carpintería fija y no como muebles sueltos.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Tiempo de fabricación", value: "[TIEMPO]" },
    ],
    cover: {
      src: "/images/proyectos/vestidor-a-medida/01.jpg",
      alt: "Vestidor a medida con módulos de colgado y cajonería central",
      shape: "portrait",
    },
    gallery: [
      {
        src: "/images/proyectos/vestidor-a-medida/02.jpg",
        alt: "Módulo de colgado doble con entrepaños superiores",
        shape: "wide",
      },
      {
        src: "/images/proyectos/vestidor-a-medida/03.jpg",
        alt: "Cajonería central con divisiones interiores",
        shape: "portrait",
      },
      {
        src: "/images/proyectos/vestidor-a-medida/04.jpg",
        alt: "Detalle del canto y el herraje de los cajones",
        shape: "portrait",
      },
    ],
  },
  {
    slug: "closet-de-piso-a-techo",
    title: "Closet de piso a techo",
    location: "Puebla, México",
    category: "Closets y vestidores",
    excerpt: "Closet con puertas corredizas y aprovechamiento total de altura.",
    description: [
      "Una recámara con altura libre generosa permitió llevar el closet hasta la losa y ganar un nivel completo de guardado estacional.",
      "Las puertas corredizas evitan invadir la circulación de la recámara. El riel superior queda oculto tras un remate de madera alineado con el plafón.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Tiempo de fabricación", value: "[TIEMPO]" },
    ],
    cover: {
      src: "/images/proyectos/closet-de-piso-a-techo/01.jpg",
      alt: "Closet de piso a techo con puertas corredizas de madera",
      shape: "landscape",
    },
    gallery: [
      {
        src: "/images/proyectos/closet-de-piso-a-techo/02.jpg",
        alt: "Interior del closet con entrepaños y colgado",
        shape: "portrait",
      },
      {
        src: "/images/proyectos/closet-de-piso-a-techo/03.jpg",
        alt: "Detalle del riel superior oculto tras el remate de madera",
        shape: "portrait",
      },
      {
        src: "/images/proyectos/closet-de-piso-a-techo/04.jpg",
        alt: "Vista del closet cerrado dentro de la recámara",
        shape: "wide",
      },
    ],
  },
  {
    slug: "mueble-de-tv-en-madera",
    title: "Mueble de TV en madera",
    location: "Puebla, México",
    category: "Mobiliario residencial",
    excerpt: "Mueble bajo y panel de muro resueltos como una sola pieza.",
    description: [
      "El mueble se colgó del muro para dejar el piso libre y aligerar la sala. El panel superior oculta la instalación eléctrica y de datos.",
      "Las puertas abren por presión, sin tiradores, para mantener un frente continuo interrumpido únicamente por la línea de la ranura de ventilación.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Tiempo de fabricación", value: "[TIEMPO]" },
    ],
    cover: {
      src: "/images/proyectos/mueble-de-tv-en-madera/01.jpg",
      alt: "Mueble de TV colgado con panel de muro de madera",
      shape: "wide",
    },
    gallery: [
      {
        src: "/images/proyectos/mueble-de-tv-en-madera/02.jpg",
        alt: "Detalle de la ranura de ventilación del mueble",
        shape: "portrait",
      },
      {
        src: "/images/proyectos/mueble-de-tv-en-madera/03.jpg",
        alt: "Encuentro entre el panel de muro y el mueble bajo",
        shape: "portrait",
      },
    ],
  },
  {
    slug: "barra-para-cafeteria",
    title: "Barra para cafetería",
    location: "Puebla, México",
    category: "Mobiliario comercial",
    excerpt: "Barra de atención, trasbarra y repisas para uso intensivo.",
    description: [
      "La barra se diseñó desde el lado del operador: alturas de trabajo, paso libre entre barra y trasbarra, y registros para mantenimiento sin desmontar el frente.",
      "Los materiales se eligieron por resistencia a la humedad y a la limpieza constante, con cantos reforzados en las esquinas de mayor contacto.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Tiempo de fabricación", value: "[TIEMPO]" },
    ],
    cover: {
      src: "/images/proyectos/barra-para-cafeteria/01.jpg",
      alt: "Barra de atención de madera en una cafetería",
      shape: "landscape",
    },
    gallery: [
      {
        src: "/images/proyectos/barra-para-cafeteria/02.jpg",
        alt: "Trasbarra con repisas y espacio de trabajo",
        shape: "wide",
      },
      {
        src: "/images/proyectos/barra-para-cafeteria/03.jpg",
        alt: "Detalle del canto reforzado de la barra",
        shape: "portrait",
      },
      {
        src: "/images/proyectos/barra-para-cafeteria/04.jpg",
        alt: "Vista lateral de la barra y el paso de servicio",
        shape: "portrait",
      },
    ],
  },
  {
    slug: "escalera-metal-y-madera",
    title: "Escalera de metal y madera",
    location: "Puebla, México",
    category: "Herrería y estructuras metálicas",
    excerpt: "Estructura de acero con huella de madera y barandal a medida.",
    description: [
      "La escalera se resolvió con los dos oficios del taller: estructura y barandal en acero, huella y pasamanos en madera.",
      "La estructura se fabricó por tramos para poder meterla por el vano existente, y se soldó en sitio. Las huellas se montaron después, ya con la estructura aplomada, para que ninguna quedara forzada.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Tiempo de fabricación", value: "[TIEMPO]" },
    ],
    cover: {
      src: "/images/proyectos/escalera-metal-y-madera/01.jpg",
      alt: "Escalera con estructura de acero y huellas de madera",
      shape: "portrait",
    },
    gallery: [
      {
        src: "/images/proyectos/escalera-metal-y-madera/02.jpg",
        alt: "Detalle del encuentro entre la huella de madera y la estructura metálica",
        shape: "portrait",
      },
      {
        src: "/images/proyectos/escalera-metal-y-madera/03.jpg",
        alt: "Barandal de acero visto desde el descanso",
        shape: "portrait",
      },
      {
        src: "/images/proyectos/escalera-metal-y-madera/04.jpg",
        alt: "Vista completa de la escalera dentro del espacio",
        shape: "wide",
      },
    ],
  },
  {
    slug: "porton-y-barandal",
    title: "Portón y barandal",
    location: "Puebla, México",
    category: "Puertas, portones y barandales",
    excerpt: "Portón corredizo y barandal de fachada, resueltos como un conjunto.",
    description: [
      "El portón y el barandal se diseñaron con el mismo ritmo de perfiles, para que la fachada se lea como una sola pieza y no como dos trabajos distintos.",
      "El peso de la hoja definió el herraje: riel inferior, guías superiores y refuerzo en el bastidor. El acabado se eligió pensando en la intemperie y en poder repararlo sin desmontar nada.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Tiempo de fabricación", value: "[TIEMPO]" },
    ],
    cover: {
      src: "/images/proyectos/porton-y-barandal/01.jpg",
      alt: "Portón corredizo de herrería en la fachada de una casa",
      shape: "landscape",
    },
    gallery: [
      {
        src: "/images/proyectos/porton-y-barandal/02.jpg",
        alt: "Barandal de fachada con el mismo ritmo de perfiles del portón",
        shape: "wide",
      },
      {
        src: "/images/proyectos/porton-y-barandal/03.jpg",
        alt: "Detalle de la soldadura y el acabado del bastidor",
        shape: "portrait",
      },
      {
        src: "/images/proyectos/porton-y-barandal/04.jpg",
        alt: "Guía superior y riel del portón corredizo",
        shape: "portrait",
      },
    ],
  },
  {
    slug: "librero-a-medida",
    title: "Librero a medida",
    location: "Puebla, México",
    category: "Muebles a medida",
    excerpt: "Librero de muro completo con entrepaños de claro corto.",
    description: [
      "El librero cubre el muro de un extremo a otro. Los claros entre montantes se calcularon para que los entrepaños no flexionen con carga completa de libros.",
      "El módulo inferior es cerrado y sirve de base visual; a partir de ahí la estructura queda abierta.",
    ],
    details: [
      { label: "Materiales", value: "[MATERIALES]" },
      { label: "Acabado", value: "[ACABADO]" },
      { label: "Herrajes", value: "[HERRAJES]" },
      { label: "Tiempo de fabricación", value: "[TIEMPO]" },
    ],
    cover: {
      src: "/images/proyectos/librero-a-medida/01.jpg",
      alt: "Librero de madera a medida que cubre un muro completo",
      shape: "portrait",
    },
    gallery: [
      {
        src: "/images/proyectos/librero-a-medida/02.jpg",
        alt: "Detalle del encuentro entre montante y entrepaño",
        shape: "portrait",
      },
      {
        src: "/images/proyectos/librero-a-medida/03.jpg",
        alt: "Módulo inferior cerrado del librero",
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
