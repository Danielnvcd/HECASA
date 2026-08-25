/**
 * Límite de fondo del formulario: 20 envíos por IP cada 30 días.
 *
 * El limitador nativo de Cloudflare (`CONTACTO_POR_IP`) solo admite ventanas de
 * 10 o 60 segundos, así que sirve para frenar ráfagas pero no para un mes. Un
 * mes exige recordar algo entre peticiones, y eso vive en KV.
 *
 * Qué se guarda: un hash SHA-256 de la IP, nunca la IP en claro, y ni siquiera
 * eso de forma indefinida —cada entrada caduca sola a los 30 días—. El hash
 * lleva sal para que no se pueda recorrer el espacio de direcciones IPv4 y
 * reconstruir quién escribió; si existe el secreto `IP_HASH_SALT` se usa ese,
 * y si no, la constante de abajo.
 *
 * Solo cuentan los envíos que llegaron a salir por correo: un mensaje con un
 * campo mal puesto no gasta intento. Quien se equivoca al escribir su teléfono
 * no se queda un mes fuera por ello.
 *
 * Ante cualquier fallo se deja pasar, igual que en `lib/rate-limit.ts`: es
 * preferible atender una solicitud de más que perder la de un cliente por una
 * caída de KV.
 */

/**
 * Envíos permitidos por IP dentro de la ventana.
 *
 * Veinte al mes, no tres. Tres se quedaba corto para el caso normal y no para
 * el que preocupa: una obra en curso son varios mensajes —medidas que cambian,
 * una foto de referencia, una duda del acabado—, y una oficina, un taller o un
 * edificio salen todos a internet por la misma IP, así que tres personas
 * distintas podían agotarlo entre las tres. Un solicitante legítimo se quedaba
 * un mes fuera; el que envía correo basura no llega por aquí, lo para antes el
 * freno de ráfaga de `lib/rate-limit.ts` y las comprobaciones del formulario.
 *
 * Lo que este límite tiene que evitar no es el envío número cuatro, sino que
 * alguien deje una máquina goteando mensajes durante semanas. Veinte sigue
 * haciéndolo.
 */
const LIMITE = 20;

/** Duración de la ventana. 30 días, en segundos y en milisegundos. */
const VENTANA_S = 30 * 24 * 60 * 60;
const VENTANA_MS = VENTANA_S * 1000;

/** KV no acepta caducidades por debajo de un minuto. */
const TTL_MINIMO_S = 60;

/**
 * Sal por defecto del hash. Solo se usa si no está el secreto `IP_HASH_SALT`.
 * Al estar en el repositorio no aporta secreto real; su papel es que las claves
 * no sean un SHA-256 pelado de la IP, reconocible entre bases de datos.
 */
const SAL_POR_DEFECTO = "hecasa:contacto:v1";

/** Lo que se guarda en KV bajo la clave de cada IP. */
type Registro = {
  /** Envíos contabilizados en la ventana en curso. */
  n: number;
  /** Momento en que la ventana se cierra, en epoch ms. */
  hasta: number;
};

type KV = {
  get: (key: string, type: "text") => Promise<string | null>;
  put: (
    key: string,
    value: string,
    options?: { expirationTtl?: number },
  ) => Promise<void>;
};

/** Devuelve el binding de KV, o `undefined` fuera del runtime de Workers. */
async function almacen(): Promise<KV | undefined> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = getCloudflareContext();
    return (env as Record<string, unknown>).CONTACTO_MENSUAL as KV | undefined;
  } catch {
    return undefined;
  }
}

/** Sal del hash: el secreto si está puesto, la constante si no. */
async function sal(): Promise<string> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = getCloudflareContext();
    const propia = (env as Record<string, unknown>).IP_HASH_SALT;
    if (typeof propia === "string" && propia) return propia;
  } catch {
    // Sin contexto de Cloudflare se usa la constante.
  }
  return process.env.IP_HASH_SALT || SAL_POR_DEFECTO;
}

/** Clave de KV para una IP: hash con sal, en hexadecimal. */
async function clave(ip: string): Promise<string> {
  const datos = new TextEncoder().encode(`${await sal()}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", datos);
  const hex = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `contacto:${hex}`;
}

/** Lee el registro de una IP, o `null` si no hay o está ilegible. */
async function leer(kv: KV, key: string): Promise<Registro | null> {
  const crudo = await kv.get(key, "text");
  if (!crudo) return null;
  try {
    const dato = JSON.parse(crudo) as Registro;
    if (typeof dato?.n !== "number" || typeof dato?.hasta !== "number") {
      return null;
    }
    return dato;
  } catch {
    return null;
  }
}

/**
 * ¿Le quedan envíos a esta IP este mes?
 *
 * Solo consulta: no gasta intento. El intento se descuenta en
 * `registrarEnvio`, y únicamente cuando el correo salió de verdad.
 */
export async function allowContactMonthly(ip: string): Promise<boolean> {
  try {
    const kv = await almacen();

    if (!kv) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(
          "[contacto] Sin binding CONTACTO_MENSUAL: no se aplica límite mensual.",
        );
      }
      return true;
    }

    const registro = await leer(kv, await clave(ip));
    if (!registro) return true;

    // Ventana vencida: cuenta como si empezara de cero. KV suele haber
    // caducado ya la entrada, pero la comprobación no depende de ello.
    if (Date.now() >= registro.hasta) return true;

    return registro.n < LIMITE;
  } catch {
    return true;
  }
}

/**
 * Anota un envío que sí salió. Abre la ventana si no había, y si ya existe
 * mantiene su fecha de cierre: los 30 días corren desde el primer envío, no
 * desde el último, para que nadie quede atrapado en una ventana que se
 * renueva sola.
 */
export async function registrarEnvio(ip: string): Promise<void> {
  try {
    const kv = await almacen();
    if (!kv) return;

    const key = await clave(ip);
    const ahora = Date.now();
    const registro = await leer(kv, key);

    const vigente = registro && ahora < registro.hasta ? registro : null;
    const siguiente: Registro = vigente
      ? { n: vigente.n + 1, hasta: vigente.hasta }
      : { n: 1, hasta: ahora + VENTANA_MS };

    const restante = Math.ceil((siguiente.hasta - ahora) / 1000);

    await kv.put(key, JSON.stringify(siguiente), {
      expirationTtl: Math.max(TTL_MINIMO_S, restante),
    });
  } catch {
    // Que no se pueda anotar no debe tumbar una solicitud ya enviada.
  }
}
