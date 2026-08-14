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
          <p className="type-label text-silver">
            Taller de carpintería · Puebla, México
          </p>

          <div className="mt-16 lg:mt-0">
            <h1 className="type-h1 max-w-[14ch] text-balance">
              Carpintería y mobiliario a medida en Puebla
            </h1>
            <p className="type-lead mt-8 max-w-sm text-silver">
              Fabricamos muebles y espacios personalizados con atención al detalle
              y materiales seleccionados.
            </p>
            <div className="mt-12">
              <ArrowLink href={cta.href} tone="light">
                {cta.label}
              </ArrowLink>
            </div>
          </div>
        </div>

        <div className="relative order-1 aspect-[4/5] w-full bg-bone md:aspect-[16/10] lg:order-2 lg:col-span-7 lg:aspect-auto">
          <Image
            src="/images/hero/taller.jpg"
            alt="Mueble de madera a medida fabricado en el taller de HECASA en Puebla"
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
