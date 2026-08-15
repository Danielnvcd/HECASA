import { headers } from "next/headers";

/**
 * Límite de envíos por IP para el formulario de contacto.
 *
 * Usa el limitador nativo de Cloudflare Workers, declarado como binding
 * `CONTACTO_POR_IP` en `wrangler.jsonc`. No guarda nada: el conteo lo lleva
 * Cloudflare en el borde, no hay base de datos ni IP almacenada.
 *
 * Fuera de Workers —`next dev`, `next start`— el binding no existe. En ese caso
 * no se limita y se avisa por consola, en vez de bloquear el formulario en
 * desarrollo. La protección real de producción no depende de esto solo: ver la
 * sección de seguridad del README.
 */

type Limitador = {
  limit: (options: { key: string }) => Promise<{ success: boolean }>;
};

/** IP real del visitante. Cloudflare la pone en `CF-Connecting-IP`. */
export async function clientIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("cf-connecting-ip") ??
    h.get("x-real-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "desconocida"
  );
}

/**
 * Devuelve `true` si el envío se permite y `false` si excede el límite.
 * Ante cualquier fallo del limitador se deja pasar: es preferible atender una
 * solicitud de más a perder la de un cliente por un error de infraestructura.
 */
export async function allowContact(ip: string): Promise<boolean> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = getCloudflareContext();
    const limitador = (env as Record<string, unknown>).CONTACTO_POR_IP as
      | Limitador
      | undefined;

    if (!limitador) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(
          "[contacto] Sin binding CONTACTO_POR_IP: no se aplica límite por IP.",
        );
      }
      return true;
    }

    const { success } = await limitador.limit({ key: `contacto:${ip}` });
    return success;
  } catch {
    return true;
  }
}
