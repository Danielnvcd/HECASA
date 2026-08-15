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
const config = {
  ...defineCloudflareConfig(),

  /**
   * Para compilar Next.js, OpenNext lanza `npm run build` por su cuenta. Y
   * `build` es `cf:build`, porque eso es lo que ejecuta Cloudflare al desplegar
   * desde el repositorio. Sin esta línea las dos cosas se llaman entre sí y el
   * build entra en bucle infinito, así que aquí se apunta al Next pelado.
   */
  buildCommand: "npm run build:next",
};

export default config;
