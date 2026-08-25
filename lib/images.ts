/**
 * Versión de las fotografías. **Subir este número al sustituir una imagen.**
 *
 * Es lo que permite cachearlas durante un año sin quedarse con la vieja. El
 * problema de fondo es que los archivos no llevan hash en el nombre: si se
 * reemplaza una foto, la ruta sigue siendo la misma, y ni el navegador ni el
 * borde tienen forma de enterarse. Hay dos salidas malas y una buena:
 *
 * - No cachear. Entonces cada visita vuelve a pedir todas las fotografías de la
 *   página, y aunque ahora salgan de `public` sin tocar el Worker, es tráfico y
 *   espera que no hacían falta.
 * - Cachear y purgar a mano en el panel de Cloudflare cada vez. Funciona hasta
 *   el día que a alguien se le olvida.
 * - Versionar la URL, que es esto. `foto()` le pega `?v=N` a la ruta, así que
 *   subir el número convierte cada fotografía en una dirección nueva: el caché
 *   viejo deja de usarse solo, sin purgar nada, y se ve el cambio al instante.
 *
 * Vale para todas a la vez. Sustituir una sola foto y subir la versión revalida
 * las demás también, y eso es justo lo que se quiere: pasa dos veces al año y
 * cuesta una tanda de descargas, no una cuota entera.
 *
 * Ojo con el otro paso, que es aparte: el archivo que se descarga no es el
 * maestro de `fotos-maestras/`, sino uno de los WebP que `scripts/imagenes.mjs`
 * saca de él al compilar. Sustituir el maestro basta —el script detecta el
 * cambio y rehace sus variantes—, pero hay que volver a compilar para que
 * exista.
 *
 * La calidad y los anchos de esas variantes están en `lib/image-widths.mjs`.
 */
export const versionFotos = 2;

/** Ruta de una fotografía con su versión. Todo `<Image>` del sitio la usa. */
export function foto(src: string) {
  return `${src}?v=${versionFotos}`;
}

/**
 * Archivo real de una fotografía, para Open Graph y JSON-LD.
 *
 * `foto()` no vale aquí: lo que devuelve no es un archivo, es la fotografía, y
 * quien elige el archivo concreto es `lib/image-loader.ts` con el ancho que le
 * toque. Un rastreador que pega un enlace en WhatsApp no hace nada de eso —pide
 * una URL y espera una imagen—, así que se le da la de compartir: 1200 × 630 en
 * JPEG, la que genera `scripts/imagenes.mjs` junto a las demás variantes.
 *
 * Sin `?v=N` a propósito: un rastreador cachea el enlace, no la imagen, y hay
 * quien se atraganta con una consulta en la URL de una imagen.
 */
export function fotoParaCompartir(src: string) {
  return `${src}-og.jpg`;
}
