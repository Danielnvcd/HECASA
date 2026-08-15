import Image from "next/image";
import { ArrowLink } from "@/components/ui/arrow-link";
import { cta } from "@/lib/site";

/**
 * Portada. El panel negro continúa el header y la fotografía ocupa el resto
 * del ancho. Sin superposiciones de texto sobre la imagen ni degradados.
 *
 * En el teléfono no hay fotografía: el panel ocupa la pantalla justa —el alto
 * del viewport menos el header—. Así lo primero que se ve es a qué se dedica el
 * taller, sin desplazar y sin una imagen que se comiera media pantalla.
 *
 * Dentro del panel: el antetítulo arriba, la llamada abajo y el mensaje —titular
 * y descripción— centrado en el hueco que queda entre ambos.
 *
 * La fotografía vuelve a partir de `md`, donde ya hay sitio para las dos cosas,
 * y en `lg` pasa a la columna derecha junto al panel.
 *
 * Se usa `svh` y no `vh` porque en móvil la barra del navegador aparece y
 * desaparece: con `vh` el panel mediría de más y asomaría la sección siguiente.
 */
export function Hero() {
  return (
    <section className="border-b border-rule">
      <div className="grid lg:min-h-[calc(100svh-6rem)] lg:grid-cols-12">
        <div className="flex min-h-[calc(100svh-4rem)] flex-col bg-ink px-6 py-14 text-paper md:min-h-0 md:px-10 lg:col-span-5 lg:px-12 lg:py-14 xl:px-16">
          {/* Tres zonas: el antetítulo situa arriba, la llamada cierra abajo y
              el mensaje se centra en lo que queda en medio. El `flex-1` del
              bloque central es lo que empuja a los otros dos a sus extremos. */}
          <p className="entra-suave type-label text-silver">
            Taller de herrería y carpintería · Puebla, México
          </p>

          <div className="flex flex-1 flex-col justify-center py-12">
            <h1 className="entra retraso-1 type-h1 max-w-[14ch] text-balance">
              Herrería y carpintería a medida en Puebla
            </h1>
            <p className="entra retraso-2 type-lead mt-8 max-w-sm text-silver">
              Fabricamos muebles, cocinas y herrería a medida, con atención al
              detalle y materiales seleccionados.
            </p>
          </div>

          <div className="entra retraso-3">
            <ArrowLink href={cta.href} tone="light">
              {cta.label}
            </ArrowLink>
          </div>
        </div>

        {/* Sin `priority`: al estar oculta en el teléfono, precargarla sería
            gastar datos móviles en una imagen que nadie va a ver. Next la carga
            en diferido, y en escritorio entra igualmente de inmediato porque
            nace dentro del viewport. */}
        <div className="relative hidden w-full overflow-hidden bg-bone md:block md:aspect-[16/10] lg:col-span-7 lg:aspect-auto">
          <Image
            src="/images/hero/taller.jpg"
            alt="Mueble de madera a medida fabricado en el taller de HECASA en Puebla"
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="entra-imagen object-cover"
          />
        </div>
      </div>
    </section>
  );
}
