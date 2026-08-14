"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Retraso en milisegundos para escalonar elementos de una misma fila. */
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "figure";
};

/**
 * Aparición mínima al entrar en pantalla: opacidad y 12px de desplazamiento.
 * Se observa una sola vez y se respeta `prefers-reduced-motion` desde el CSS.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || revealed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [revealed]);

  return (
    <Tag
      // @ts-expect-error — la referencia es válida para cualquiera de las etiquetas permitidas.
      ref={ref}
      className={className}
      data-reveal=""
      data-revealed={revealed ? "true" : undefined}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
