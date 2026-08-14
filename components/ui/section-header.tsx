import type { ReactNode } from "react";

type SectionHeaderProps = {
  /** Etiqueta corta en la columna izquierda. */
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "dark" | "light";
  /** Nivel semántico del encabezado. La portada solo tiene un h1. */
  as?: "h1" | "h2";
  id?: string;
};

/**
 * Encabezado de sección: línea superior, etiqueta a la izquierda y título a la
 * derecha. Repetirlo en todas las secciones es lo que da ritmo a la página.
 */
export function SectionHeader({
  label,
  title,
  lead,
  tone = "dark",
  as: Heading = "h2",
  id,
}: SectionHeaderProps) {
  const light = tone === "light";

  return (
    <header
      className={`border-t pt-6 md:pt-8 ${light ? "border-rule-dark" : "border-rule"}`}
    >
      <div className="grid gap-y-8 md:grid-cols-12 md:gap-x-8">
        <p
          className={`type-label md:col-span-3 ${light ? "text-silver" : "text-graphite"}`}
        >
          {label}
        </p>
        <div className="md:col-span-9 lg:col-span-8">
          <Heading
            id={id}
            className={`type-h2 ${light ? "text-paper" : "text-ink"}`}
          >
            {title}
          </Heading>
          {lead ? (
            <p
              className={`type-lead mt-6 max-w-xl ${light ? "text-silver" : "text-graphite"}`}
            >
              {lead}
            </p>
          ) : null}
        </div>
      </div>
    </header>
  );
}
