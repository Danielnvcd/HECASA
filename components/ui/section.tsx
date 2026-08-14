import type { ReactNode } from "react";

/**
 * Sección de la portada.
 *
 * Ocupa como mínimo una pantalla completa —descontando el header, que es
 * sticky— y centra su contenido verticalmente. Las secciones con más contenido
 * que la pantalla (servicios, proyectos) crecen con normalidad: la altura es un
 * mínimo, no un tope, así que nunca se recorta nada.
 */
export function Section({
  children,
  labelledBy,
  className = "",
}: {
  children: ReactNode;
  /** Id del encabezado que da nombre a la sección. */
  labelledBy?: string;
  className?: string;
}) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={`wrap flex min-h-[calc(100svh-4rem)] flex-col justify-center py-24 md:min-h-[calc(100svh-6rem)] md:py-32 ${className}`}
    >
      {children}
    </section>
  );
}
