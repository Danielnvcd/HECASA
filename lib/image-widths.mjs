/**
 * Anchos y calidad con que se generan las fotografías del sitio.
 *
 * Está en `.mjs` y no en TypeScript porque lo leen dos sitios que no comparten
 * intérprete: `next.config.ts`, que lo compila Next, y `scripts/imagenes.mjs`,
 * que lo ejecuta Node pelado antes del build. Un solo archivo evita que las dos
 * listas se separen, que es el único fallo capaz de romper esto sin avisar: si
 * Next pide un ancho que el script no generó, esa variante da 404.
 */

/**
 * Anchos del `srcset`. Next construye el suyo con `deviceSizes ∪ imageSizes`,
 * y `next.config.ts` reparte esta lista entre las dos para que coincidan
 * exactamente con lo que hay en disco.
 *
 * Cada ancho es un archivo más en el despliegue, no una invocación del Worker:
 * desde que las fotografías se generan al compilar, ampliar la lista cuesta
 * espacio y no CPU. Aun así se quedan seis, porque entre uno y otro hay menos
 * de un 60% —en una fotografía ese escalón no se ve— y de 384 a 2560 se cubre
 * del teléfono más modesto al monitor grande a 2x.
 */
export const ANCHOS = [384, 640, 828, 1200, 1920, 2560];

/**
 * Los anchos que se generan de un maestro de `anchoMaestro` píxeles.
 *
 * No todos: solo los que el maestro da de sí. Ampliar una fotografía no añade
 * detalle, así que la escalera se corta donde se acaba el original y su propio
 * ancho cierra la lista.
 *
 * Antes se generaban los seis siempre, y los que se pasaban del maestro salían
 * byte a byte idénticos entre sí: veinte archivos repetidos y 1.6 MB de más,
 * con casos como una fotografía de 624 px que ocupaba cinco copias del mismo
 * archivo. `lib/image-loader.ts` sabe dónde se corta cada una —se lo dice
 * `lib/image-caps.json`, que escribe el script— y pide la última que existe.
 */
export function anchosDe(anchoMaestro) {
  const cabe = ANCHOS.filter((ancho) => ancho < anchoMaestro);
  // Si el maestro se queda por debajo del ancho mayor, él mismo es el tope.
  return anchoMaestro <= ANCHOS[ANCHOS.length - 1]
    ? [...cabe, anchoMaestro]
    : cabe;
}

/**
 * Calidad del WebP. WebP a 82 pesa bastante menos que el JPEG a 85 que servía
 * el borde y se ve igual: en las texturas de grano fino de estas fotos —veta de
 * madera, canto de un entrepaño, lambrín de listones— es donde se notaría, y no
 * se nota. Subirla engorda deprisa sin diferencia visible.
 */
export const CALIDAD = 82;

/**
 * Cuánto se esfuerza el compresor (0–6). Solo cuesta tiempo de compilación, que
 * se paga una vez, así que va alto: aprieta un 10% más que el valor por omisión.
 */
export const ESFUERZO = 6;

/**
 * Imagen para compartir: la que se lleva Open Graph cuando alguien pega un
 * enlace en WhatsApp o en una red social.
 *
 * Va aparte del `srcset` y en JPEG a propósito. Open Graph no elige entre
 * anchos: quiere una sola imagen, y las fichas se dibujan sobre 1200 × 630, así
 * que la fotografía se recorta a esa proporción en vez de mandar un vertical
 * 4:5 y dejar que cada rastreador lo recorte a su manera. Y en JPEG porque un
 * enlace lo abre cualquier cosa —clientes de correo, aplicaciones viejas, el
 * rastreador que sea— y ahí la compatibilidad vale más que el peso, que son
 * cuarenta kilobytes.
 */
export const COMPARTIR = { ancho: 1200, alto: 630, calidad: 82 };
