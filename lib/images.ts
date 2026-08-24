/**
 * Calidad con la que el borde vuelve a comprimir cada fotografía.
 *
 * `next/image` no sirve el archivo de `public/images`: lo reduce al ancho que
 * pide el contenedor y lo reencoda en AVIF o WebP. Ese reencode tiene su propia
 * calidad, y por omisión es 75 —un número pensado para no penalizar a sitios
 * llenos de imágenes de relleno—. Aquí la fotografía es el contenido, y en
 * texturas de grano fino, que es de lo que están hechas estas fotos —veta de
 * madera, canto de un entrepaño, lambrín de listones—, 75 emborrona justo el
 * detalle que sostiene la imagen.
 *
 * 85 recupera ese detalle a cambio de un archivo algo mayor. Más arriba, el
 * peso sube deprisa y la diferencia ya no se ve.
 *
 * Va aquí, y no repetido en cada `<Image>`, porque tiene que coincidir con la
 * lista `images.qualities` de `next.config.ts`: cualquier calidad que no esté
 * declarada ahí, el optimizador la rechaza.
 */
export const imageQuality = 85;
