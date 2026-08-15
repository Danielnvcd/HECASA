import { ArrowLink } from "@/components/ui/arrow-link";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";

/**
 * Presentación breve del taller. El texto largo vive en /nosotros.
 * Los datos que aún no existen quedan como marcadores visibles a propósito.
 */
export function AboutPreview() {
  return (
    <div className="mt-16 grid gap-x-8 gap-y-12 md:mt-24 lg:grid-cols-12">
      <Reveal as="figure" className="lg:col-span-5">
        <Photo
          src="/images/taller/proceso.jpg"
          alt="Trabajo de taller en HECASA: pieza en proceso de fabricación"
          shape="portrait"
          sizes="(min-width: 1024px) 42vw, 100vw"
        />
      </Reveal>

      <div className="lg:col-span-6 lg:col-start-7 lg:pt-8">
        <p className="type-lead max-w-xl">
          HECASA es un taller de herrería y carpintería en Puebla. Trabajamos por
          encargo: medimos el espacio, definimos el material y fabricamos la
          pieza que corresponde a ese lugar y a ese uso.
        </p>
        <p className="type-body mt-8 max-w-xl text-graphite">
          Madera y metal en el mismo taller. Cada proyecto pasa por las mismas manos
          de principio a fin, del trazo al montaje, y es la forma de sostener el
          nivel de acabado que entregamos.
        </p>
        {/* Versión corta: en la portada basta con el origen y el respaldo.
            El párrafo completo, con los proyectos, está en /nosotros. */}
        <p className="type-body mt-8 max-w-xl text-graphite">
          Lo fundó Quirino Rivera Córdoba, con más de treinta años en el ramo y
          obra en desarrollos de La Vista y Lomas de Angelópolis y en el centro
          histórico de Puebla.
        </p>

        <div className="mt-12">
          <ArrowLink href="/nosotros">Conocer el taller</ArrowLink>
        </div>
      </div>
    </div>
  );
}
