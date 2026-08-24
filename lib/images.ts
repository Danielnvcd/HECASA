/**
 * Calidad con la que el borde vuelve a comprimir cada fotografía.
 *
 * `next/image` no sirve el archivo de `public/images`: lo reduce al ancho que
 * pide el contenedor y lo reencoda. Ese reencode tiene su propia calidad, y por
 * omisión es 75 —un número pensado para no penalizar a sitios llenos de
 * imágenes de relleno—. Aquí la fotografía es el contenido, y en texturas de
 * grano fino, que es de lo que están hechas estas fotos —veta de madera, canto
 * de un entrepaño, lambrín de listones—, 75 emborrona justo el detalle que
 * sostiene la imagen.
 *
 * 85 recupera ese detalle a cambio de un archivo algo mayor. Más arriba, el
 * peso sube deprisa y la diferencia ya no se ve.
 *
 * Va aquí, y no repetido en cada `<Image>`, porque tiene que coincidir con la
 * lista `images.qualities` de `next.config.ts`: cualquier calidad que no esté
 * declarada ahí, el optimizador la rechaza.
 */
export const imageQuality = 85;

/**
 * Versión de las fotografías. **Subir este número al sustituir una imagen.**
 *
 * Es lo que permite cachearlas durante un año sin quedarse con la vieja. El
 * problema de fondo es que los archivos no llevan hash en el nombre: si se
 * reemplaza una foto, la ruta sigue siendo la misma, y ni el navegador ni el
 * borde tienen forma de enterarse. Hay dos salidas malas y una buena:
 *
 * - No cachear. Entonces cada visita vuelve a invocar al Worker para reoptimizar
 *   cada fotografía de la página, y con una docena por vista se agota la cuota
 *   de CPU del plan —el error 1102 de Cloudflare— en muy pocas recargas.
 * - Cachear y purgar a mano en el panel de Cloudflare cada vez. Funciona hasta
 *   el día que a alguien se le olvida.
 * - Versionar la URL, que es esto. `foto()` le pega `?v=N` a la ruta, así que
 *   subir el número convierte cada fotografía en una dirección nueva: el caché
 *   viejo deja de usarse solo, sin purgar nada, y se ve el cambio al instante.
 *
 * Vale para todas a la vez. Sustituir una sola foto y subir la versión revalida
 * las demás también, y eso es justo lo que se quiere: pasa dos veces al año y
 * cuesta una tanda de reoptimizaciones, no una cuota entera.
 */
export const versionFotos = 1;

/** Ruta de una fotografía con su versión. Todo `<Image>` del sitio la usa. */
export function foto(src: string) {
  return `${src}?v=${versionFotos}`;
}
