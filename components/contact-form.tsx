"use client";

import Link from "next/link";
import { useActionState, useId } from "react";
import { submitContact } from "@/lib/contact-action";
import { initialContactState, projectTypes } from "@/lib/contact";

/**
 * Campos rectangulares, con fondo propio y borde visible: sobre negro, una
 * línea inferior sola no se distingue y no se ve dónde hay que escribir.
 * Al enfocar, el borde pasa a blanco; si el campo tiene un error, también,
 * porque la paleta no admite un rojo de aviso.
 */
const fieldClass = [
  "w-full border border-rule-strong bg-ink-soft px-4 py-3.5 text-paper",
  "transition-colors duration-200",
  "placeholder:text-graphite",
  "hover:border-silver",
  "focus:border-paper focus:outline-none",
  "aria-invalid:border-paper",
].join(" ");

/**
 * Indicador de envío. Va en SVG y no con un borde redondeado porque el sistema
 * elimina las utilidades de radio (`--radius-*: initial` en `globals.css`).
 * El arco claro es la pista; el oscuro, la parte que gira.
 */
function Indicador() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="11"
      height="11"
      aria-hidden="true"
      className="girando self-center"
    >
      <circle
        cx="8"
        cy="8"
        r="7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.25"
      />
      <path
        d="M8 1a7 7 0 0 1 7 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="type-label mt-3 text-paper">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialContactState,
  );
  const id = useId();

  const field = (name: string) => ({
    id: `${id}-${name}`,
    name,
    defaultValue: state.values?.[name] ?? "",
    "aria-invalid": state.errors?.[name] ? (true as const) : undefined,
    "aria-describedby": state.errors?.[name] ? `${id}-${name}-error` : undefined,
    className: fieldClass,
  });

  return (
    <form action={formAction} className="mt-12 md:mt-0">
      {/* Campo trampa contra envíos automatizados: oculto y fuera del orden de tabulación. */}
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor={`${id}-empresa`}>Empresa</label>
        <input
          id={`${id}-empresa`}
          name="empresa"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-x-8 gap-y-8 md:grid-cols-2">
        <div>
          <label
            htmlFor={`${id}-nombre`}
            className="type-label mb-3 block text-silver"
          >
            Nombre
          </label>
          <input
            {...field("nombre")}
            type="text"
            autoComplete="name"
            placeholder="Nombre y apellido"
            maxLength={80}
            required
          />
          <FieldError id={`${id}-nombre-error`} message={state.errors?.nombre} />
        </div>

        <div>
          <label
            htmlFor={`${id}-telefono`}
            className="type-label mb-3 block text-silver"
          >
            Teléfono
          </label>
          <input
            {...field("telefono")}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="10 dígitos"
            maxLength={25}
            required
          />
          <FieldError
            id={`${id}-telefono-error`}
            message={state.errors?.telefono}
          />
        </div>

        <div>
          <label
            htmlFor={`${id}-email`}
            className="type-label mb-3 block text-silver"
          >
            Correo electrónico{" "}
            <span className="normal-case tracking-normal text-graphite">
              (opcional)
            </span>
          </label>
          <input
            {...field("email")}
            type="email"
            autoComplete="email"
            placeholder="nombre@correo.com"
            maxLength={120}
          />
          <FieldError id={`${id}-email-error`} message={state.errors?.email} />
        </div>

        <div>
          <label
            htmlFor={`${id}-tipo`}
            className="type-label mb-3 block text-silver"
          >
            Tipo de proyecto
          </label>
          <div className="relative">
            <select {...field("tipo")} className={`${fieldClass} appearance-none pr-11`}>
              <option value="" className="bg-ink">
                Selecciona una opción
              </option>
              {projectTypes.map((type) => (
                <option key={type} value={type} className="bg-ink">
                  {type}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-silver"
            >
              ↓
            </span>
          </div>
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor={`${id}-mensaje`}
            className="type-label mb-3 block text-silver"
          >
            Mensaje
          </label>
          <textarea
            {...field("mensaje")}
            rows={5}
            placeholder="Qué necesitas, dónde va y con qué medidas aproximadas."
            maxLength={2000}
            className={`${fieldClass} resize-y`}
            required
          />
          <FieldError
            id={`${id}-mensaje-error`}
            message={state.errors?.mensaje}
          />
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <button
          type="submit"
          disabled={pending}
          className="type-label inline-flex items-baseline gap-3 bg-paper px-8 py-5 text-ink transition-opacity duration-300 hover:opacity-80 disabled:opacity-50"
        >
          {pending ? "Enviando" : "Enviar solicitud"}
          {pending ? <Indicador /> : <span aria-hidden="true">→</span>}
        </button>

        {/* El párrafo con `aria-live` no se desmonta nunca: si cambiara de
            identidad en cada envío, algún lector de pantalla dejaría de
            anunciarlo. Lo que se renueva —y por tanto se anima— es el span de
            dentro, gracias a la `key`. */}
        <p aria-live="polite" className="type-body max-w-sm text-silver">
          {state.status !== "idle" ? (
            <span
              key={`${state.status}:${state.message}`}
              className="entra-aviso inline-block"
            >
              {state.message}
            </span>
          ) : null}
        </p>
      </div>

      <p className="type-body mt-8 max-w-md text-silver">
        Al enviar esta solicitud aceptas nuestro{" "}
        <Link
          href="/aviso-de-privacidad"
          className="border-b border-silver text-paper transition-colors duration-300 hover:border-paper"
        >
          aviso de privacidad
        </Link>
        . Solo usamos tus datos para responderte.
      </p>
    </form>
  );
}
