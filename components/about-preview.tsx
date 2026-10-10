import { ArrowLink } from "@/components/ui/arrow-link";
import { Reveal } from "@/components/ui/reveal";

/**
 * Presentación breve del taller. El texto largo vive en /nosotros.
 *
 * Va sin fotografía: la que tenía —una pieza en proceso en el taller— era un
 * recuadro gris. El texto se alinea con la columna del título, como el bloque
 * «El oficio» de /nosotros. Cuando exista la foto del taller, va en
 * `fotos-maestras/taller/proceso.webp` y vuelve aquí como `<Photo
 * src="/images/taller/proceso" shape="portrait" />` en una columna de cinco,
 * con el texto en las seis de la derecha.
 */
export function AboutPreview() {
  return (
    <div className="mt-12 grid gap-x-8 md:mt-16 md:grid-cols-12">
      {/* `lg:col-span-7` reescribe `grid-column` entero, así que el inicio
          se repite en `lg`: sin él, el bloque vuelve a la primera columna. */}
      <Reveal className="md:col-span-8 md:col-start-4 lg:col-span-7 lg:col-start-4">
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
      </Reveal>
    </div>
  );
}
