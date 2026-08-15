export type Service = {
  slug: string;
  title: string;
  /** Una línea. Describe el trabajo, no lo adjetiva. */
  summary: string;
  /** Párrafo para la página /servicios. */
  body: string;
  image: {
    src: string;
    alt: string;
  };
  /**
   * Marca los servicios que ya tienen página propia en `/servicios/<slug>`.
   *
   * Google posiciona páginas, no sitios: una sola página no puede competir a
   * la vez por «closets», «cocinas integrales» y «portones», porque pierde
   * contra quien dedica una entera a cada cosa. Los que aún no la tienen
   * siguen siendo un ancla dentro de `/servicios`, y el enlace se ajusta solo.
   */
  page?: true;
};

/** Adónde apunta un servicio: a su página, o al ancla de la lista. */
export function serviceHref(service: Service) {
  return service.page
    ? `/servicios/${service.slug}`
    : `/servicios#${service.slug}`;
}

export const services: Service[] = [
  {
    slug: "muebles-a-medida",
    title: "Muebles a medida",
    summary: "Piezas diseñadas para un espacio y unas medidas concretas.",
    body: "Mesas, libreros, escritorios, cabeceras y muebles de apoyo fabricados a partir del levantamiento del espacio. Definimos proporción, materiales y acabado antes de cortar la primera pieza.",
    image: {
      src: "/images/servicios/muebles-a-medida.jpg",
      alt: "Mesa de madera maciza fabricada a medida en el taller de HECASA",
    },
  },
  {
    slug: "cocinas-integrales",
    title: "Cocinas integrales",
    summary: "Gabinetes, cubiertas y herrajes resueltos como un solo conjunto.",
    body: "Diseñamos la cocina alrededor del uso real: alturas de trabajo, orden interior, ventilación de electrodomésticos y herrajes que soporten el uso diario. Fabricación e instalación completas.",
    image: {
      src: "/images/servicios/cocinas-integrales.jpg",
      alt: "Cocina integral de madera con gabinetes a piso y alacena superior",
    },
  },
  {
    slug: "closets-y-vestidores",
    title: "Closets y vestidores",
    summary: "Organización interior planeada prenda por prenda.",
    body: "Distribución interior según lo que se guarda: colgado largo y corto, cajonería, entrepaños, zapateras y accesorios. Puertas corredizas, abatibles o vestidor abierto.",
    image: {
      src: "/images/servicios/closets-y-vestidores.jpg",
      alt: "Vestidor a medida con entrepaños, cajonería y colgado en madera",
    },
    page: true,
  },
  {
    // «Mobiliario residencial» es como lo llama el gremio; «carpintería
    // residencial» es como lo escribe quien lo busca. El título tiene que ser
    // lo segundo: nadie teclea la palabra del oficio para encontrar el oficio.
    slug: "carpinteria-residencial",
    title: "Carpintería residencial",
    summary: "Carpintería fija para casa: muros, paneles y muebles de baño.",
    body: "Muebles de TV, paneles de muro, lambrines, muebles de lavabo, bancas y todo el trabajo de carpintería que se integra a la obra sin verse añadido.",
    image: {
      src: "/images/servicios/mobiliario-residencial.jpg",
      alt: "Panel de muro y mueble bajo de madera en una sala",
    },
  },
  {
    slug: "carpinteria-comercial",
    title: "Carpintería comercial",
    summary: "Barras, mostradores y exhibidores para operación diaria.",
    body: "Mobiliario para locales, oficinas y cafeterías, con materiales y herrajes elegidos por resistencia al uso intensivo y por facilidad de mantenimiento.",
    image: {
      src: "/images/servicios/mobiliario-comercial.jpg",
      alt: "Barra de madera y mostrador fabricados para un local comercial",
    },
  },
  {
    slug: "herreria-y-estructuras",
    title: "Herrería y estructuras metálicas",
    summary: "Estructura, escaleras y entrepisos calculados para carga real.",
    body: "Escaleras, entrepisos, marquesinas y estructura metálica a medida. Fabricamos y soldamos en taller, y llevamos la pieza al sitio para montarla con el menor trabajo posible en obra.",
    image: {
      src: "/images/servicios/herreria-y-estructuras.jpg",
      alt: "Estructura metálica fabricada y soldada en el taller de HECASA",
    },
  },
  {
    slug: "puertas-portones-y-barandales",
    title: "Puertas, portones y barandales",
    summary: "Herrería de acceso y protección, con el herraje resuelto.",
    body: "Portones abatibles y corredizos, puertas, rejas, barandales y protecciones. El diseño parte del claro a cubrir, del peso de la hoja y del acabado que va a resistir la intemperie.",
    image: {
      src: "/images/servicios/puertas-portones-y-barandales.jpg",
      alt: "Portón de herrería con barandal fabricado a medida",
    },
  },
  {
    slug: "proyectos-especiales",
    title: "Proyectos especiales",
    summary: "Piezas fuera de estándar, en madera, metal o las dos juntas.",
    body: "Escaleras con estructura de metal y huella de madera, celosías, muebles con base metálica, remates y piezas que no existen en catálogo. Trabajar los dos oficios en el mismo taller evita el problema de siempre: que el carpintero y el herrero se echen la culpa del ajuste.",
    image: {
      src: "/images/servicios/proyectos-especiales.jpg",
      alt: "Pieza que combina madera y metal en proceso de fabricación",
    },
  },
];

export const process = [
  {
    step: "01",
    title: "Consulta",
    body: "Cuéntanos qué necesitas. Visitamos el espacio o revisamos tus planos y medidas.",
  },
  {
    step: "02",
    title: "Propuesta",
    body: "Definimos materiales, medidas, herrajes y acabado, con costo y tiempo por escrito.",
  },
  {
    step: "03",
    title: "Fabricación",
    body: "Construimos el proyecto en taller, con control de medidas antes de salir.",
  },
  {
    step: "04",
    title: "Instalación",
    body: "Llevamos e instalamos el mobiliario, ajustamos herrajes y entregamos limpio.",
  },
] as const;
