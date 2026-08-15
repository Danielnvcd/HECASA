import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

/**
 * Pausa visual: una frase y una fotografía. Ocupa una pantalla completa —la
 * frase arriba, la imagen llenando el resto del alto— para que la secuencia de
 * la portada no se corte a media pantalla.
 */
export function DetailBand() {
  return (
    <section
      aria-label="Detalle de fabricación"
      className="flex min-h-[calc(100svh-4rem)] flex-col bg-paper md:min-h-[calc(100svh-6rem)]"
    >
      <div className="wrap py-16 md:py-24">
        <Reveal>
          {/* Alinear a la derecha es un gesto que necesita ancho para leerse
              como tal. En un teléfono no hay hueco: la frase queda pegada al
              borde y desalineada respecto al resto de la página, que va toda a
              la izquierda. Por eso solo se desplaza a partir de `md`. */}
          <p className="type-h2 max-w-xl text-left md:ml-auto md:text-right">
            Cada detalle importa.
          </p>
        </Reveal>
      </div>
      <div className="relative min-h-[50svh] w-full flex-1 overflow-hidden bg-bone">
        <Image
          src="/images/detalle/union.jpg"
          alt="Detalle macro de una unión de madera y su acabado"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
