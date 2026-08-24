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
      alt: "Librero de muro con nichos abiertos y tableros de listones en una sala",
    },
  },
  {
    slug: "cocinas-integrales",
    title: "Cocinas integrales",
    summary: "Gabinetes, cubiertas y herrajes resueltos como un solo conjunto.",
    body: "Diseñamos la cocina alrededor del uso real: alturas de trabajo, orden interior, ventilación de electrodomésticos y herrajes que soporten el uso diario. Fabricación e instalación completas.",
    image: {
      src: "/images/servicios/cocinas-integrales.jpg",
      alt: "Torre de gabinetes de cocina en madera clara con horno empotrado",
    },
  },
  {
    slug: "closets-y-vestidores",
    title: "Closets y vestidores",
    summary: "Organización interior planeada prenda por prenda.",
    body: "Distribución interior según lo que se guarda: colgado largo y corto, cajonería, entrepaños, zapateras y accesorios. Puertas corredizas, abatibles o vestidor abierto.",
    image: {
      src: "/images/servicios/closets-y-vestidores.jpg",
      alt: "Closet de piso a techo en nogal con puertas abatibles y cajonería central",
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
      alt: "Barra de estudio frente a un lambrín de listones, con gabinetes altos y repisas",
    },
  },
  {
    slug: "carpinteria-comercial",
    title: "Carpintería comercial",
    summary: "Barras, mostradores y exhibidores para operación diaria.",
    body: "Mobiliario para locales, oficinas y cafeterías, con materiales y herrajes elegidos por resistencia al uso intensivo y por facilidad de mantenimiento.",
    image: {
      src: "/images/servicios/mobiliario-comercial.jpg",
      alt: "Recepción con barra de piedra veteada y lambrín de listones de madera iluminado",
    },
  },
  {
    slug: "herreria-y-estructuras",
    title: "Herrería y estructuras metálicas",
    summary: "Estructura, escaleras y entrepisos calculados para carga real.",
    body: "Escaleras, entrepisos, marquesinas y estructura metálica a medida. Fabricamos y soldamos en taller, y llevamos la pieza al sitio para montarla con el menor trabajo posible en obra.",
    // FOTOGRAFÍA PENDIENTE: no hay ninguna de estructura metálica todavía, así
    // que esta sigue siendo un marcador gris.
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
    // FOTOGRAFÍA PENDIENTE: tampoco hay ninguna de portones ni barandales.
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
      alt: "Celosía de varilla de acero con entrepaños de madera en un muro de doble altura",
    },
  },
  {
    // El único servicio que no se fabrica para un espacio, sino para una mesa.
    // Va al final porque es el de menor volumen, pero tiene búsqueda propia
    // —«platos de madera», «tablas de servicio»— que ninguna de las otras
    // entradas recoge.
    slug: "objetos-de-madera",
    title: "Platos, charolas y tablas de madera",
    summary: "Piezas de mesa labradas en madera maciza, una por una.",
    body: "Charolas, platos, tablas de servicio, bowls y piezas sueltas trabajadas a partir de un solo bloque de madera. Se hacen por encargo, en la madera y la medida que se pidan, y salen del mismo taller y de las mismas manos que el mobiliario.",
    image: {
      src: "/images/servicios/objetos-de-madera.jpg",
      alt: "Candelero de madera maciza labrado en una sola pieza",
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
