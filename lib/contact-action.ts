"use server";

import type { ContactState } from "./contact";

function clean(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Recibe la solicitud de cotización.
 *
 * El envío se hace con Resend (https://resend.com) mediante su API HTTP, sin
 * SDK. Requiere tres variables de entorno:
 *
 *   RESEND_API_KEY      clave de la cuenta
 *   CONTACT_TO_EMAIL    correo de HECASA que recibe las solicitudes
 *   CONTACT_FROM_EMAIL  remitente verificado en el dominio, p. ej. web@hecasa.mx
 *
 * Mientras falte alguna, el formulario avisa que el envío no está disponible en
 * lugar de fingir que la solicitud llegó.
 */
export async function submitContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Campo trampa: solo lo llena el software automatizado.
  if (clean(formData.get("empresa"))) {
    return {
      status: "ok",
      message: "Gracias. Recibimos tu solicitud.",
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
  }

  if (values.telefono.replace(/[^0-9]/g, "").length < 10) {
    errors.telefono = "Escribe un teléfono a 10 dígitos.";
  }

  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
    errors.email = "Revisa el correo.";
  }

  if (values.mensaje.length < 10) {
    errors.mensaje = "Cuéntanos brevemente qué necesitas.";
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
        "El envío del formulario aún no está disponible. Escríbenos por WhatsApp o por teléfono mientras tanto.",
      errors: {},
      values,
    };
  }

  const text = [
    `Nombre: ${values.nombre}`,
    `Teléfono: ${values.telefono}`,
    `Correo: ${values.email || "—"}`,
    `Tipo de proyecto: ${values.tipo || "—"}`,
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
        subject: `Solicitud de cotización — ${values.nombre}`,
        text,
      }),
    });

    if (!response.ok) {
      throw new Error(`Resend respondió ${response.status}`);
    }
  } catch (error) {
    console.error("[contacto] No se pudo enviar la solicitud:", error);
    return {
      status: "error",
      message:
        "No pudimos enviar la solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.",
      errors: {},
      values,
    };
  }

  return {
    status: "ok",
    message: "Gracias. Recibimos tu solicitud y te contactamos pronto.",
    errors: {},
    values: {},
  };
}
