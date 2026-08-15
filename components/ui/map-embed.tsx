"use client";

import { useState } from "react";

/**
 * Mapa del taller, cargado solo cuando se pide.
 *
 * El `<iframe>` de Google es el único contenido externo del sitio y estaba en
 * el pie de todas las páginas: aunque va en diferido, basta con llegar abajo
 * para que arranque el visor de Maps entero —su propio JavaScript, sus fuentes
 * y una petición por cada tesela—. Son decenas de peticiones a otro dominio
 * para algo que casi nadie mira, y en el teléfono se pagan con datos.
 *
 * Así que primero va un panel propio, del mismo tamaño y color, y el mapa de
 * verdad solo se monta al pulsarlo. Quien no lo pulsa no le pide nada a Google.
 * El enlace «Cómo llegar» de al lado sigue funcionando sin cargar nada.
 */
export function MapEmbed({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  const [cargado, setCargado] = useState(false);

  return (
    <div className={`bg-ink-soft ${className}`}>
      {cargado ? (
        <iframe
          src={src}
          title="Ubicación del taller de HECASA en Google Maps"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setCargado(true)}
          className="type-label flex h-full w-full flex-col items-center justify-center gap-3 text-silver transition-colors duration-300 hover:text-paper"
        >
          {/* Trazo mínimo: un alfiler dibujado con la misma línea de 1 px que
              usa el resto del sistema. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="h-6 w-6"
          >
            <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          Ver el mapa
        </button>
      )}
    </div>
  );
}
