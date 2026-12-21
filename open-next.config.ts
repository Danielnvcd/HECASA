import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Adaptación del build de Next.js a Cloudflare Workers.
 *
 * Las páginas se generan al compilar, pero eso no basta para que el Worker no
 * las vuelva a renderizar: OpenNext las lee de su caché incremental, y sin una
 * configurada (la «dummy» por defecto) cada visita —y cada 404— volvía a pasar
 * por React dentro del Worker. Con el límite de CPU del plan gratuito, una
 * ráfaga de un escáner pidiendo `/xmlrpc.php`, `/wp-cli.php`… acababa en 500 y
 * en «Worker exceeded CPU time limit».
 *
 * `staticAssetsIncrementalCache` sirve el HTML ya generado desde los Static
 * Assets del Worker (`cdn-cgi/_next_cache`, que solo el Worker puede leer). Es
 * de solo lectura: vale mientras ninguna página use `revalidate` ni
 * `revalidatePath`. Si eso cambia, pasar al caché en R2:
 * https://opennext.js.org/cloudflare/caching
 *
 * La caché se copia a los assets en `npm run cf:build` (`populateCache local`),
 * porque el despliegue por push usa `wrangler deploy`, que no lo hace.
 *
 * `enableCacheInterception` responde desde esa caché antes de cargar el
 * servidor de Next, que es lo más caro de un arranque en frío.
 */
const config = {
  ...defineCloudflareConfig({
    incrementalCache: staticAssetsIncrementalCache,
    enableCacheInterception: true,
  }),

  /**
   * Para compilar Next.js, OpenNext lanza `npm run build` por su cuenta. Y
   * `build` es `cf:build`, porque eso es lo que ejecuta Cloudflare al desplegar
   * desde el repositorio. Sin esta línea las dos cosas se llaman entre sí y el
   * build entra en bucle infinito, así que aquí se apunta al Next pelado.
   */
  buildCommand: "npm run build:next",
};

export default config;
