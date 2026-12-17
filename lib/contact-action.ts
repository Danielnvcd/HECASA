"use server";

import type { ContactState } from "./contact";
import { projectTypes } from "./contact";
import { allowContact, clientIp } from "./rate-limit";
import { allowContactMonthly, registrarEnvio } from "./monthly-limit";

/** Tope de caracteres por campo. Lo que exceda se rechaza, no se recorta. */
const LIMITES = {
  nombre: 80,
  telefono: 25,
  email: 120,
  tipo: 60,
  mensaje: 2000,
} as const;

function clean(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Quita saltos de línea y caracteres de control. Se usa en el asunto del
 * correo: un salto de línea ahí es el vector clásico de inyección de cabeceras.
 */
function unaLinea(value: string): string {
  return (
    value
      .replace(/[\r\n]+/g, " ")
      .replace(/[\u0000-\u001f\u007f]/g, "")
      .trim()
  );
}

/**
 * Recibe la solicitud de cotización.
 *
 * Capas antes de enviar nada:
 *   1. campo trampa (honeypot) para software automatizado;
 *   2. límite de 10 envíos por IP cada 60 segundos (Cloudflare);
 *   3. límite de 20 envíos por IP cada 30 días (KV, ver `lib/monthly-limit.ts`);
 *   4. validación de formato y de longitud, con lista blanca para el tipo;
 *   5. limpieza del asunto.
 *
 * El tope mensual se comprueba antes de trabajar, pero solo se descuenta si el
 * correo llegó a salir: un campo mal puesto no gasta intento.
 *
 * El envío se hace con Resend (https://resend.com) mediante su API HTTP, sin
 * SDK. Requiere tres variables de entorno:
 *
 *   RESEND_API_KEY      clave de la cuenta
 *   CONTACT_TO_EMAIL    correo de HECASA que recibe las solicitudes
 *   CONTACT_FROM_EMAIL  remitente verificado en el dominio, p. ej. web@hecasapuebla.com
 *
 * En Cloudflare se cargan con `wrangler secret put`, nunca en el repositorio.
 * Mientras falte alguna, el formulario avisa que el envío no está disponible en
 * lugar de fingir que la solicitud llegó.
 */
export async function submitContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Campo trampa: solo lo llena el software automatizado. Se responde como si
  // todo hubiera ido bien, para no darle pistas.
  if (clean(formData.get("empresa"))) {
    return {
      status: "ok",
      message: "Gracias. Recibimos tu solicitud.",
      errors: {},
      values: {},
    };
  }

  const ip = await clientIp();

  if (!(await allowContact(ip))) {
    return {
      status: "error",
      message:
        "Recibimos varias solicitudes desde esta conexión. Espera un minuto antes de volver a enviar, o escríbenos a contacto@hecasapuebla.com.",
      errors: {},
      values: {},
    };
  }

  if (!(await allowContactMonthly(ip))) {
    return {
      status: "error",
      message:
        "Ya recibimos varias solicitudes desde esta conexión este mes. Escríbenos a contacto@hecasapuebla.com y te atendemos igual.",
      errors: {},
      values: {},
    };
  }

  const values = {
    nombre: clean(formData.get("nombre")),
    telefono: clean(formData.get("telefono")),
    email: clean(formData.get("email")),
    tipo: clean(formData.get("tipo")),
    mensaje: clean(formData.get("mensaje")),
  };

  const errors: Record<string, string> = {};

  if (values.nombre.length < 2) {
    errors.nombre = "Escribe tu nombre.";
  } else if (values.nombre.length > LIMITES.nombre) {
    errors.nombre = `Máximo ${LIMITES.nombre} caracteres.`;
  }

  if (values.telefono.replace(/[^0-9]/g, "").length < 10) {
    errors.telefono = "Escribe un teléfono a 10 dígitos.";
  } else if (values.telefono.length > LIMITES.telefono) {
    errors.telefono = "Revisa el teléfono.";
  }

  if (values.email) {
    if (values.email.length > LIMITES.email) {
      errors.email = "Revisa el correo.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
      errors.email = "Revisa el correo.";
    }
  }

  if (values.mensaje.length < 10) {
    errors.mensaje = "Cuéntanos brevemente qué necesitas.";
  } else if (values.mensaje.length > LIMITES.mensaje) {
    errors.mensaje = `Máximo ${LIMITES.mensaje} caracteres.`;
  }

  // El tipo de proyecto solo puede ser uno de los del propio formulario.
  if (values.tipo && !projectTypes.includes(values.tipo)) {
    values.tipo = "";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Revisa los campos marcados.",
      errors,
      values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[contacto] Envío de correo sin configurar. Solicitud recibida:",
        values,
      );
    }
    return {
      status: "error",
      message:
        "El envío del formulario aún no está disponible. Escríbenos a contacto@hecasapuebla.com mientras tanto.",
      errors: {},
      values,
    };
  }

  const text = [
    `Nombre: ${unaLinea(values.nombre)}`,
    `Teléfono: ${unaLinea(values.telefono)}`,
    `Correo: ${unaLinea(values.email) || "—"}`,
    `Tipo de proyecto: ${unaLinea(values.tipo) || "—"}`,
    "",
    values.mensaje,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email || undefined,
        subject: `Solicitud de cotización — ${unaLinea(values.nombre)}`,
        text,
      }),
    });

    if (!response.ok) {
      throw new Error(`Resend respondió ${response.status}`);
    }
  } catch (error) {
    // Solo al registro del servidor: al visitante no se le devuelve el detalle.
    console.error("[contacto] No se pudo enviar la solicitud:", error);
    return {
      status: "error",
      message:
        "No pudimos enviar la solicitud. Inténtalo de nuevo o escríbenos a contacto@hecasapuebla.com.",
      errors: {},
      values,
    };
  }

  // El correo salió: ahora sí se descuenta un intento del tope mensual.
  await registrarEnvio(ip);

  return {
    status: "ok",
    message: "Gracias. Recibimos tu solicitud y te contactamos pronto.",
    errors: {},
    values: {},
  };
}
