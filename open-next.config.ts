import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * Adaptación del build de Next.js a Cloudflare Workers.
 *
 * Sin caché incremental: las 19 páginas del sitio se generan al compilar y se
 * sirven como archivos estáticos. El Worker solo atiende el Server Action del
 * formulario de contacto y la optimización de imágenes.
 *
 * Si más adelante alguna página usa `revalidate` o `revalidatePath`, hay que
 * añadir aquí el caché incremental en R2 y sus bindings en `wrangler.jsonc`:
 * https://opennext.js.org/cloudflare/caching
 */
export default defineCloudflareConfig();
