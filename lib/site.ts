/**
 * Datos base del sitio.
 *
 * Todo dato de contacto real vive aquí y en ningún otro lugar.
 * Los valores entre corchetes son marcadores: mientras conserven ese formato,
 * la interfaz los muestra como texto plano (no como enlace) y el marcado
 * estructurado (JSON-LD) los omite. Sustituirlos por el dato real es lo único
 * necesario para activarlos en todo el sitio.
 */

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://hecasa.mx";

export const site = {
  name: "HECASA",
  tagline: "Carpintería y mobiliario a medida en Puebla.",
  description:
    "Taller de carpintería en Puebla. Fabricamos muebles a medida, cocinas integrales, closets y vestidores para proyectos residenciales y comerciales.",
  locality: "Puebla",
  region: "Puebla",
  country: "MX",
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
