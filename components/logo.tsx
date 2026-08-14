import Image from "next/image";
import logo from "@/public/images/logo.png";

/**
 * Marca HECASA — `public/images/logo.png` (1442 × 551, blanco sobre
 * transparencia). Para cambiar el logotipo basta con sustituir ese archivo.
 *
 * Solo cambia de altura: `w-auto` conserva la proporción exacta (2.617:1) y no
 * lleva sombras, filtros ni cambios de color. Está pensado para fondo negro,
 * que es donde el sitio lo usa siempre. El espacio libre alrededor lo da el
 * padding del header y del pie de página.
 */

type LogoSize = "sm" | "md" | "lg";

/** Alturas. Es lo único que hay que tocar para ajustar su tamaño. */
const sizes: Record<LogoSize, string> = {
  sm: "h-7 md:h-9", // header: 28 px en móvil, 36 px en escritorio
  md: "h-11",
  lg: "h-12 md:h-14", // pie de página: 48 px y 56 px
};

/**
 * Ancho al que se dibuja en cada tamaño (alto × 2.617). Sin esto, next/image
 * asume ancho completo y descarga la imagen de 1442 px para mostrarla a 94.
 * Si se cambia una altura, actualizar también el ancho.
 */
const widths: Record<LogoSize, string> = {
  sm: "(min-width: 768px) 94px, 73px",
  md: "115px",
  lg: "(min-width: 768px) 147px, 126px",
};

export function Logo({
  size = "sm",
  className = "",
  /** Vacío cuando el enlace que lo contiene ya tiene nombre accesible. */
  alt = "HECASA · Herrería y carpintería",
  /** Solo el logotipo del header entra en la primera pantalla. */
  priority = false,
}: {
  size?: LogoSize;
  className?: string;
  alt?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={logo}
      alt={alt}
      sizes={widths[size]}
      priority={priority}
      className={`w-auto ${sizes[size]} ${className}`}
    />
  );
}
