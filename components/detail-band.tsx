import Image from "next/image";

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
        <p className="type-h2 ml-auto max-w-xl text-right">Cada detalle importa.</p>
      </div>
      <div className="relative min-h-[50svh] w-full flex-1 bg-bone">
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
