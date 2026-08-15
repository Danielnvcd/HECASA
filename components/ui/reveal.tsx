"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

/**
 * Un solo observador para toda la página.
 *
 * Antes cada `Reveal` y cada `Rule` creaba el suyo, y hay una docena larga por
 * página: doce objetos con sus umbrales haciendo exactamente el mismo cálculo.
 * Compartirlo cuesta un mapa de avisos y ahorra ese trabajo repetido. Cada
 * nodo se da de baja en cuanto aparece, así que la lista se vacía sola y nada
 * queda escuchando el scroll.
 */
const avisos = new WeakMap<Element, () => void>();
let observador: IntersectionObserver | null = null;

function obtenerObservador() {
  observador ??= new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        const aviso = avisos.get(entrada.target);
        avisos.delete(entrada.target);
        observador?.unobserve(entrada.target);
        aviso?.();
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
  );
  return observador;
}

/** Avisa la primera vez que el elemento entra en pantalla. */
function useEnPantalla<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return;

    const observer = obtenerObservador();
    avisos.set(node, () => setVisible(true));
    observer.observe(node);

    return () => {
      avisos.delete(node);
      observer.unobserve(node);
    };
  }, [visible]);

  return { ref, visible };
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Retraso en milisegundos, para escalonar elementos de una misma lista. */
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "figure";
};

/**
 * Aparición mínima al entrar en pantalla: opacidad y 12 px de desplazamiento.
 * El estilo vive en `globals.css`, y se anula con `prefers-reduced-motion`.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: RevealProps) {
  const { ref, visible } = useEnPantalla<HTMLElement>();

  return (
    <Tag
      // @ts-expect-error — la referencia es válida para cualquiera de las etiquetas permitidas.
      ref={ref}
      className={className}
      data-reveal=""
      data-revealed={visible ? "true" : undefined}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/**
 * Línea de 1 px que se traza de izquierda a derecha al entrar en pantalla.
 * Es el divisor de las secciones: el mismo gesto de trazar que hay en el taller.
 */
export function Rule({
  tone = "dark",
  className = "",
  delay = 0,
}: {
  /** `dark`: línea sobre fondo claro. `light`: línea sobre negro. */
  tone?: "dark" | "light";
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useEnPantalla<HTMLDivElement>();

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-linea=""
      data-revealed={visible ? "true" : undefined}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`h-px w-full ${tone === "light" ? "bg-rule-dark" : "bg-rule"} ${className}`}
    />
  );
}
