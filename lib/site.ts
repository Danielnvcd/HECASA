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
  description:
    "Taller de herrería y carpintería en Puebla. Fabricamos muebles a medida, cocinas integrales y closets, y estructuras, portones y barandales de herrería.",
  locality: "Puebla",
  region: "Puebla",
  country: "MX",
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

export const contact = {
  whatsapp: {
    label: "WhatsApp",
    value: "[WHATSAPP]",
    href: (v: string) => `https://wa.me/${v.replace(/[^0-9]/g, "")}`,
  },
  phone: {
    label: "Teléfono",
    value: "[TELEFONO]",
    href: (v: string) => `tel:${v.replace(/[^0-9+]/g, "")}`,
  },
  email: {
    label: "Correo",
    value: "[EMAIL]",
    href: (v: string) => `mailto:${v}`,
  },
  address: {
    label: "Dirección",
    value: "[DIRECCION]",
  },
  hours: {
    label: "Horario",
    value: "[HORARIO]",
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
