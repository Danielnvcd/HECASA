import Image from "next/image";
import logo from "@/marca/logo.png";

/**
 * Marca HECASA — `marca/logo.png` (480 × 183, blanco sobre transparencia).
 * Para cambiar el logotipo basta con sustituir ese archivo.
 *
 * Vive fuera de `public/` porque entra por import estático: Next lo empaqueta
 * con el hash de contenido en el nombre, y la copia de `public/` no la pedía
 * nadie —se subía a Cloudflare y ahí se quedaba—.
 *
 * Solo cambia de altura: `w-auto` conserva la proporción exacta (2.617:1) y no
 * lleva sombras, filtros ni cambios de color. Está pensado para fondo negro,
 * que es donde el sitio lo usa siempre. El espacio libre alrededor lo da el
 * padding del header y del pie de página.
 */

type LogoSize = "sm" | "md" | "lg";

/** Alturas. Es lo único que hay que tocar para ajustar su tamaño. */
const sizes: Record<LogoSize, string> = {
  sm: "h-8 md:h-11", // header: 32 px en móvil, 44 px en escritorio
  md: "h-11",
  lg: "h-12 md:h-14", // pie de página: 48 px y 56 px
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
      priority={priority}
      // 13 KB con transparencia, dibujado a menos de 150 px: no hay nada que
      // recortar. `unoptimized` lo deja fuera del `loader` —y del `srcset` de
      // seis anchos que produciría— y lo sirve tal como lo empaquetó Next, con
      // el hash de contenido ya en el nombre del archivo.
      //
      // Por eso tampoco lleva `sizes`: sin `srcset` no hay nada que elegir, y
      // el atributo se quedaba de adorno en el HTML.
      unoptimized
      className={`w-auto ${sizes[size]} ${className}`}
    />
  );
}
