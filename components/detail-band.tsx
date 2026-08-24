import { Reveal } from "@/components/ui/reveal";

/**
 * Pausa entre el proceso y el contacto: una sola frase, con aire suficiente
 * alrededor para que se lea como un respiro y no como un párrafo suelto.
 *
 * Llevaba debajo una fotografía de detalle a pantalla completa —de ahí el alto
 * de `100svh` que tenía la sección—. Sin ella, esa altura sería una pantalla
 * casi vacía, así que la banda se queda en lo que es: tipografía y espacio. Si
 * más adelante vuelve la fotografía, vuelve también el alto completo.
 */
export function DetailBand() {
  return (
    <section aria-label="Detalle de fabricación" className="bg-paper">
      <div className="wrap py-28 md:py-40">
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
    </section>
  );
}
