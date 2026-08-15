import type { ReactNode } from "react";
import { Reveal, Rule } from "@/components/ui/reveal";

type SectionHeaderProps = {
  /** Etiqueta corta en la columna izquierda. */
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "dark" | "light";
  /** Nivel semántico del encabezado. La portada solo tiene un h1. */
  as?: "h1" | "h2";
  id?: string;
  /**
   * La línea es un divisor: separa esta sección de la anterior. Cuando el
   * encabezado abre una página no hay nada que separar, y queda una raya
   * suelta bajo el header.
   */
  rule?: boolean;
};

/**
 * Encabezado de sección: la línea se traza, y la etiqueta y el título suben
 * detrás, escalonados. Repetirlo en todas las secciones es lo que da ritmo.
 */
export function SectionHeader({
  label,
  title,
  lead,
  tone = "dark",
  as: Heading = "h2",
  id,
  rule = true,
}: SectionHeaderProps) {
  const light = tone === "light";

  return (
    <header>
      {rule ? <Rule tone={tone} /> : null}
      <div
        className={`grid gap-y-8 md:grid-cols-12 md:gap-x-8 ${
          rule ? "pt-6 md:pt-8" : ""
        }`}
      >
        <Reveal className="md:col-span-3" delay={120}>
          <p className={`type-label ${light ? "text-silver" : "text-graphite"}`}>
            {label}
          </p>
        </Reveal>
        <Reveal className="md:col-span-9 lg:col-span-8" delay={200}>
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
        </Reveal>
      </div>
    </header>
  );
}
