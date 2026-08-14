"use client";

import { useActionState, useId } from "react";
import { submitContact } from "@/lib/contact-action";
import { initialContactState, projectTypes } from "@/lib/contact";

const fieldClass =
  "w-full border-b border-rule-dark bg-transparent pb-3 pt-2 text-paper transition-colors duration-300 placeholder:text-graphite focus:border-paper focus:outline-none";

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
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${id}-empresa`}>Empresa</label>
        <input id={`${id}-empresa`} name="empresa" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
        <div>
          <label htmlFor={`${id}-nombre`} className="type-label block text-silver">
            Nombre
          </label>
          <input {...field("nombre")} type="text" autoComplete="name" required />
          <FieldError id={`${id}-nombre-error`} message={state.errors?.nombre} />
        </div>

        <div>
          <label htmlFor={`${id}-telefono`} className="type-label block text-silver">
            Teléfono
          </label>
          <input {...field("telefono")} type="tel" autoComplete="tel" required />
          <FieldError id={`${id}-telefono-error`} message={state.errors?.telefono} />
        </div>

        <div>
          <label htmlFor={`${id}-email`} className="type-label block text-silver">
            Correo electrónico <span className="normal-case tracking-normal">(opcional)</span>
          </label>
          <input {...field("email")} type="email" autoComplete="email" />
          <FieldError id={`${id}-email-error`} message={state.errors?.email} />
        </div>

        <div>
          <label htmlFor={`${id}-tipo`} className="type-label block text-silver">
            Tipo de proyecto
          </label>
          <div className="relative">
            <select {...field("tipo")} className={`${fieldClass} appearance-none pr-8`}>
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
              className="pointer-events-none absolute bottom-3 right-0 text-silver"
            >
              ↓
            </span>
          </div>
        </div>

        <div className="md:col-span-2">
          <label htmlFor={`${id}-mensaje`} className="type-label block text-silver">
            Mensaje
          </label>
          <textarea {...field("mensaje")} rows={4} required />
          <FieldError id={`${id}-mensaje-error`} message={state.errors?.mensaje} />
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
        <button
          type="submit"
          disabled={pending}
          className="type-label inline-flex items-baseline gap-3 bg-paper px-8 py-5 text-ink transition-opacity duration-300 hover:opacity-80 disabled:opacity-50"
        >
          {pending ? "Enviando" : "Enviar solicitud"}
          <span aria-hidden="true">→</span>
        </button>

        <p aria-live="polite" className="type-body max-w-sm text-silver">
          {state.status !== "idle" ? state.message : null}
        </p>
      </div>
    </form>
  );
}
