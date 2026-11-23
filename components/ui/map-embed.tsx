/**
 * Mapa del taller, incrustado desde Google Maps.
 *
 * Va con `loading="lazy"`, así que el navegador no lo pide hasta que el pie
 * de página se acerca a la pantalla.
 */
export function MapEmbed({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  return (
    <div className={`bg-ink-soft ${className}`}>
      <iframe
        src={src}
        title="Ubicación del taller de HECASA en Google Maps"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        className="h-full w-full border-0"
      />
    </div>
  );
}
