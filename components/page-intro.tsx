import type { ReactNode } from "react";

/** Encabezado de las páginas interiores: etiqueta, h1 y una línea de contexto. */
export function PageIntro({
  label,
  title,
  lead,
}: {
  label: string;
  title: string;
  lead?: ReactNode;
}) {
  return (
    <div className="wrap pb-16 pt-16 md:pb-24 md:pt-24">
      <p className="entra-suave type-label text-graphite">{label}</p>
      <h1 className="entra retraso-1 type-h1 mt-8 max-w-[16ch]">{title}</h1>
      {lead ? (
        <p className="entra retraso-2 type-lead mt-8 max-w-xl text-graphite">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
