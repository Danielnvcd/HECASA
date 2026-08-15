import Image from "next/image";
import { ArrowLink } from "@/components/ui/arrow-link";
import { cta } from "@/lib/site";

/**
 * Portada. El panel negro continúa el header y la fotografía ocupa el resto
 * del ancho. Sin superposiciones de texto sobre la imagen ni degradados.
 */
export function Hero() {
  return (
    <section className="border-b border-rule">
      <div className="grid lg:min-h-[calc(100svh-6rem)] lg:grid-cols-12">
        <div className="order-2 flex flex-col justify-between bg-ink px-6 py-14 text-paper md:px-10 lg:order-1 lg:col-span-5 lg:px-12 lg:py-14 xl:px-16">
          <p className="entra-suave type-label text-silver">
            Taller de herrería y carpintería · Puebla, México
          </p>

          <div className="mt-16 lg:mt-0">
            <h1 className="entra retraso-1 type-h1 max-w-[14ch] text-balance">
              Herrería y carpintería a medida en Puebla
            </h1>
            <p className="entra retraso-2 type-lead mt-8 max-w-sm text-silver">
              Fabricamos muebles, cocinas y herrería a medida, con atención al
              detalle y materiales seleccionados.
            </p>
            <div className="entra retraso-3 mt-12">
              <ArrowLink href={cta.href} tone="light">
                {cta.label}
              </ArrowLink>
            </div>
          </div>
        </div>

        <div className="relative order-1 aspect-[4/5] w-full overflow-hidden bg-bone md:aspect-[16/10] lg:order-2 lg:col-span-7 lg:aspect-auto">
          <Image
            src="/images/hero/taller.jpg"
            alt="Mueble de madera a medida fabricado en el taller de HECASA en Puebla"
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="entra-imagen object-cover"
          />
        </div>
      </div>
    </section>
  );
}
