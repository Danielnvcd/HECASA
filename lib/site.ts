/**
 * Datos base del sitio.
 *
 * Todo dato de contacto real vive aquí y en ningún otro lugar.
 * Los valores entre corchetes son marcadores: mientras conserven ese formato,
 * la interfaz los muestra como texto plano (no como enlace) y el marcado
 * estructurado (JSON-LD) los omite. Sustituirlos por el dato real es lo único
 * necesario para activarlos en todo el sitio.
 */

/**
 * Dominio del sitio. Alimenta canonical, Open Graph, sitemap y robots.
 *
 * El valor por defecto es el dominio real, para que una compilación sin
 * variables de entorno —como la que hace Cloudflare desde el repositorio, donde
 * no existe el `.env`— salga correcta. `NEXT_PUBLIC_SITE_URL` sigue teniendo
 * prioridad si se define, y se lee al compilar, no en ejecución.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://hecasapuebla.com";

/**
 * El nombre viene del oficio: HErrería y CArpintería. Los dos trabajos pesan
 * igual en el sitio, y en ese orden, como en el logotipo.
 */
export const site = {
  name: "HECASA",
  tagline: "Herrería y carpintería a medida en Puebla.",
  /**
   * Alimenta la meta descripción de la portada, Open Graph y el JSON-LD.
   *
   * Dice «herreros y carpinteros», en plural y en persona, además de los
   * oficios en abstracto: quien busca a alguien que le haga un clóset escribe
   * «carpintero en Puebla», no «carpintería». El sitio nombraba siempre el
   * oficio y nunca a quien lo ejerce, así que no aparecía para esa búsqueda.
   */
  description:
    "Herreros y carpinteros en Puebla. Muebles a medida, cocinas integrales, closets, portones y barandales; del levantamiento en sitio a la instalación.",
  /**
   * Municipio del taller, no la ciudad que aparece en los textos.
   *
   * El sitio se dirige a Puebla y por eso lo dice en todos los titulares, pero
   * el taller está en San Bernardino Tlaxcalancingo, que pertenece a San
   * Andrés Cholula. `locality` va al `PostalAddress` de los datos
   * estructurados, y ahí tiene que decir dónde está de verdad: si el sitio y
   * la ficha de Google no coinciden, la búsqueda local lo penaliza.
   */
  locality: "San Andrés Cholula",
  region: "Puebla",
  postalCode: "72824",
  country: "MX",
} as const;

/**
 * Horario del taller.
 *
 * Dos formas del mismo dato porque tienen dos destinos: `texto` es lo que se
 * lee en la página, y `spec` es lo que entiende schema.org. Escribir el texto
 * humano en el marcado no sirve de nada —Google no lo interpreta—, y escribir
 * el formato de schema en la página sería ilegible.
 */
export const openingHours = {
  texto: "Lunes a viernes de 8:00 a 18:00 · Sábado de 8:00 a 15:00",
  spec: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    { days: ["Saturday"], opens: "08:00", closes: "15:00" },
  ],
} as const;

/**
 * Ubicación del taller, tomada de la ficha de HECASA en Google Maps.
 * Las coordenadas son reales y se declaran en los datos estructurados.
 * Falta la dirección escrita (calle y número), que sigue como marcador.
 */
export const location = {
  /**
   * Coordenadas del marcador de HECASA, no del centro del mapa incrustado:
   * el `pb` del iframe lleva el centro del encuadre, que está unos 270 m al
   * oeste del taller. Si se usaran esas, "Cómo llegar" mandaría al lugar
   * equivocado.
   */
  lat: 19.0371808,
  lng: -98.2574322,
  /** Identificador de la ficha en Google Maps (CID). */
  cid: "5778859522184710335",
  /** Mapa incrustado. Sale de "Compartir → Insertar un mapa" en Google Maps. */
  embed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.6034968597687!2d-98.26000712398536!3d19.03718585318826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cfc70f0d403ff5%3A0x5032a21e22b408bf!2sHECASA!5e0!3m2!1ses-419!2smx!4v1786751659308!5m2!1ses-419!2smx",
  /** Ficha del negocio en Google Maps. */
  place: "https://www.google.com/maps?cid=5778859522184710335",
  /** Indicaciones hasta el taller, desde donde esté quien lo abra. */
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=19.0371808%2C-98.2574322",
} as const;

export type ContactField = {
  label: string;
  /** Valor real o marcador entre corchetes. */
  value: string;
  /** Prefijo para construir el enlace cuando el valor ya es real. */
  href?: (value: string) => string;
};

/**
 * El único canal de contacto publicado es el correo. No hay WhatsApp ni
 * teléfono a la vista: quien quiera llamar deja su número en el formulario y
 * se le devuelve la llamada.
 */
export const contact = {
  email: {
    label: "Correo",
    value: "contacto@hecasapuebla.com",
    href: (v: string) => `mailto:${v}`,
  },
  /**
   * Solo la parte de calle: el municipio, el estado y el código postal viven
   * en `site`, y el JSON-LD los junta en un `PostalAddress` con cada dato en
   * su campo. La ficha de Google no tiene calle ni número —el taller se
   * localiza por colonia—, así que esto es todo lo que hay.
   */
  address: {
    label: "Dirección",
    value: "Col. Emiliano Zapata, San Bernardino Tlaxcalancingo",
  },
  hours: {
    label: "Horario",
    value: openingHours.texto,
  },
} satisfies Record<string, ContactField>;

/** Un valor sigue siendo marcador mientras esté entre corchetes. */
export function isPlaceholder(value: string): boolean {
  return /^\[.*\]$/.test(value.trim());
}

export const nav = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const cta = {
  label: "Solicitar cotización",
  href: "/contacto",
} as const;
