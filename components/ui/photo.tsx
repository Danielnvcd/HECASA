import Image from "next/image";
import { foto, imageQuality } from "@/lib/images";
import type { Shape } from "@/lib/projects";

const shapeClass: Record<Shape, string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[3/2]",
  wide: "aspect-[16/9]",
  square: "aspect-square",
};

type PhotoProps = {
  src: string;
  alt: string;
  shape?: Shape;
  /** Atributo `sizes` de next/image. Ajustar al ancho real del contenedor. */
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Clases para la imagen, no para su contenedor: la animación de entrada
      escala un 3.5% y tiene que recortarla el contenedor, no aplicarse a él. */
  imageClassName?: string;
};

/**
 * Contenedor de fotografía con proporción fija. El fondo neutro sostiene la
 * composición mientras la imagen carga, y evita saltos de layout.
 */
export function Photo({
  src,
  alt,
  shape = "landscape",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  className = "",
  imageClassName = "",
}: PhotoProps) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-bone ${shapeClass[shape]} ${className}`}
    >
      <Image
        src={foto(src)}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={imageQuality}
        className={`object-cover ${imageClassName}`}
      />
    </div>
  );
}
