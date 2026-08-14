import { isPlaceholder, type ContactField } from "@/lib/site";

/**
 * Muestra un dato de contacto. Mientras el valor siga siendo un marcador se
 * imprime como texto: nunca se genera un enlace hacia un teléfono o correo
 * que no existe.
 */
export function ContactValue({
  field,
  className = "",
}: {
  field: ContactField;
  className?: string;
}) {
  const pending = isPlaceholder(field.value);

  if (pending || !field.href) {
    return (
      <span className={className} data-pendiente={pending ? "" : undefined}>
        {field.value}
      </span>
    );
  }

  return (
    <a
      href={field.href(field.value)}
      className={`border-b border-transparent transition-colors duration-300 hover:border-current ${className}`}
      {...(field.href(field.value).startsWith("http")
        ? { target: "_blank", rel: "noreferrer" }
        : {})}
    >
      {field.value}
    </a>
  );
}
