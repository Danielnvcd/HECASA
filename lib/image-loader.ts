/**
 * De la ruta de una fotografía a la del archivo que se descarga.
 *
 * `next/image` normalmente pide cada variante a `/_next/image`, que en
 * Cloudflare responde el Worker recortando y reencodando en el borde. Ese
 * trabajo, repetido por cada fotografía de cada visita, es lo que agotaba la
 * cuota de CPU del plan y devolvía el error 1102.
 *
 * Con un `loader` propio —declarado en `images.loaderFile` de
 * `next.config.ts`— la etiqueta `<img>` apunta directamente a un archivo que ya
 * existe en `public`, generado al compilar por `scripts/imagenes.mjs`.
 * Cloudflare lo sirve como recurso estático, sin despertar al Worker.
 *
 *     "/images/hero/taller"  →  "/images/hero/taller-828.webp"
 *
 * Por eso las fotografías se nombran sin extensión en `lib/projects.ts` y
 * `lib/services.ts`: esa cadena no es un archivo, es la fotografía. El archivo
 * depende del ancho, y son seis por cada una.
 *
 * Next llama aquí con los anchos que declara `next.config.ts`, que son los de
 * `lib/image-widths.mjs`. De la mayoría de las fotografías existen los seis,
 * pero de las que no dan para tanto —las que llegaron por WhatsApp y no pasan
 * de 1000 px— la escalera se corta antes, y eso es lo que dice
 * `image-caps.json`. Pedir por encima del tope devuelve el archivo mayor que
 * existe, que es exactamente lo que ese maestro puede dar.
 */
import topes from "./image-caps.json";

/**
 * Una ruta con extensión es un archivo de verdad y se sirve tal cual. Son los
 * dos que hay: `og/hecasa.jpg`, que los rastreadores de WhatsApp y las redes
 * sociales piden por su URL literal y no todos entienden WebP, y `logo.png`,
 * que entra por import estático y ya lo empaqueta Next con su hash.
 */
const ES_ARCHIVO = /\.[a-z0-9]+$/i;

export default function cargadorDeFotos({
  src,
  width,
}: {
  src: string;
  width: number;
  /** La calidad ya viene aplicada en el archivo; ver `lib/image-widths.mjs`. */
  quality?: number;
}): string {
  const [ruta, consulta] = src.split("?");

  if (!ruta.startsWith("/images/") || ES_ARCHIVO.test(ruta)) return src;

  const tope = (topes as Record<string, number>)[ruta.slice("/images/".length)];
  const ancho = tope !== undefined && width > tope ? tope : width;

  // La consulta es el `?v=N` que pega `foto()`. Se conserva para que sustituir
  // una fotografía y subir la versión siga invalidando el caché de un año.
  return `${ruta}-${ancho}.webp${consulta ? `?${consulta}` : ""}`;
}
