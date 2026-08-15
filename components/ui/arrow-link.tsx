import Link from "next/link";
import type { ComponentProps } from "react";

type Tone = "dark" | "light";

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  /** `dark`: texto negro sobre fondo claro. `light`: texto blanco sobre negro. */
  tone?: Tone;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

const tones: Record<Tone, string> = {
  dark: "text-ink border-ink hover:border-graphite hover:text-graphite",
  light: "text-paper border-paper hover:border-silver hover:text-silver",
};

/**
 * Enlace con línea inferior. La marca no usa botones con esquinas redondeadas:
 * este es el llamado a la acción en todo el sitio.
 */
export function ArrowLink({
  href,
  children,
  tone = "dark",
  className = "",
  ...props
}: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={`group toque inline-flex items-baseline gap-3 border-b pb-2 type-label transition-colors duration-300 ${tones[tone]} ${className}`}
      {...props}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="translate-x-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
      >
        →
      </span>
    </Link>
  );
}
