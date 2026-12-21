import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageIntro } from "@/components/page-intro";
import { ProcessSteps } from "@/components/process-steps";
import { ArrowLink } from "@/components/ui/arrow-link";
import { JsonLd } from "@/components/ui/json-ld";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { fotoParaCompartir } from "@/lib/images";
import { projects } from "@/lib/projects";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

/**
 * Primera página dedicada a un servicio.
 *
 * Existe porque `/servicios` no puede posicionar para nueve búsquedas a la vez:
 * cada consulta necesita una página con su título, su URL y su contenido. Esta
 * persigue «closets a medida en Puebla» y sus variantes.
 *
 * Los datos que HECASA aún no ha confirmado —materiales concretos, rango de
 * precio y plazo— no se inventan ni se muestran como marcador: su lugar está
 * señalado en el texto de «El mueble». Hasta que no estén, la página no
 * compite de verdad: es justo lo que la gente pregunta antes de decidir.
 */

export const metadata: Metadata = pageMetadata({
  title: "Closets y vestidores a medida en Puebla",
  // 150 caracteres: la anterior pasaba de 180 y Google la cortaba antes de
  // llegar a la instalación, que es lo que separa a un taller de una tienda.
  description:
    "Closets y vestidores a medida en Puebla, de piso a techo y sin módulos de catálogo. Medimos en sitio, fabricamos e instalamos. Cotización sin costo.",
  path: "/servicios/closets-y-vestidores",
  image: fotoParaCompartir("/images/servicios/closets-y-vestidores-ancha"),
});

/** Preguntas propias de este servicio. Solo las que se pueden responder. */
const preguntas = [
  {
    question: "¿También hacen closets sencillos?",
    answer:
      "Sí. Igual hacemos un vestidor para una residencia que un closet sencillo para un departamento. Medimos, fabricamos e instalamos de la misma forma; lo que cambia son los materiales y los acabados que elijas.",
  },
  {
    question: "¿Qué diferencia hay entre un closet a medida y uno modular?",
    answer:
      "El modular parte de módulos de un catálogo y se acomoda en el hueco, así que casi siempre sobra o falta espacio y hay que rellenar con remates. El de medida se construye para ese hueco: aprovecha la altura completa hasta el techo y cierra contra el muro sin centímetros muertos.",
  },
  {
    question: "¿Ustedes toman las medidas?",
    answer:
      "Sí. Visitamos el espacio o revisamos tus planos antes de la propuesta, y las medidas exactas se confirman en sitio antes de cortar la primera pieza.",
  },
  {
    question: "¿Instalan el closet o solo lo fabrican?",
    answer:
      "Lo instalamos. Quien montó la pieza en el taller es quien la ajusta en sitio, ajusta los herrajes y entrega limpio.",
  },
  {
    question: "¿Puedo elegir entre puertas corredizas, abatibles o sin puertas?",
    answer:
      "Sí. Corredizas cuando no hay espacio libre para abatir, abatibles cuando sí lo hay, y vestidor abierto sin puertas cuando el cuarto lo permite. La decisión depende del espacio que quede frente al mueble.",
  },
  {
    question: "¿En qué zona instalan?",
    answer:
      "Puebla y su zona metropolitana. El taller está en San Bernardino Tlaxcalancingo, en San Andrés Cholula.",
  },
];

const relacionados = ["vestidor-iluminado", "closet-y-mueble-de-sala-en-nogal"];

export default function ClosetsPage() {
  const ejemplos = projects.filter((p) => relacionados.includes(p.slug));

  return (
    <>
      <PageIntro
        label="Servicios"
        title="Closets y vestidores a medida en Puebla"
        lead="Diseñamos, fabricamos e instalamos tu closet o vestidor para las medidas exactas de tu espacio, en Puebla y su zona metropolitana. Sin módulos de catálogo."
      />

      <div className="wrap pb-24 md:pb-32">
        {/* Recorte horizontal de la misma fotografía del servicio: a todo lo
            ancho, la vertical se quedaría en una franja de su parte media. */}
        <Photo
          src="/images/servicios/closets-y-vestidores-ancha"
          alt="Closet de piso a techo en nogal con puertas abatibles y cajonería central"
          shape="wide"
          sizes="100vw"
        />
      </div>

      {/* Antes este bloque era texto corrido bajo una etiqueta `<p>`: la
          página tenía H1 y luego saltaba a «Closets que hemos hecho». Ahora
          cada tema —qué es, interior, puertas— es un encabezado propio, que es
          como Google y los asistentes entienden de qué trata cada parte. */}
      <section aria-labelledby="el-mueble" className="wrap pb-24 md:pb-32">
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-12">
          <p className="type-label text-graphite md:col-span-3">El mueble</p>
          <div className="md:col-span-8 lg:col-span-7">
            <h2 id="el-mueble" className="type-h2">
              Closets a medida, no modulares
            </h2>
            <p className="type-lead mt-8">
              Un closet a medida no es un mueble que se acomoda en un hueco: es
              un mueble que se construye para ese hueco.
            </p>
            <p className="type-body mt-8 text-graphite">
              Hacemos desde vestidores completos para residencias hasta el
              closet sencillo de una recámara. El trabajo y el cuidado son los
              mismos.
            </p>
            <p className="type-body mt-8 text-graphite">
              Aprovecha la altura completa hasta el techo, cierra contra el muro
              sin remates improvisados y no deja los centímetros muertos que
              quedan al ajustar módulos de catálogo a una pared que nunca mide
              lo que el catálogo supone.
            </p>
            <h3 className="type-h3 mt-12">Interior planeado según lo que guardas</h3>
            <p className="type-body mt-4 text-graphite">
              La distribución interior se planea según lo que se va a guardar:
              colgado largo para vestidos y abrigos, colgado corto para camisas
              y pantalones, cajonería para lo que no cuelga, entrepaños,
              zapateras y accesorios. La proporción entre unos y otros cambia en
              cada proyecto, y es la diferencia entre un closet que se usa bien
              y uno que se llena mal desde el primer mes.
            </p>
            <h3 className="type-h3 mt-12">
              Puertas corredizas, abatibles o vestidor abierto
            </h3>
            <p className="type-body mt-4 text-graphite">
              Las puertas se resuelven según el espacio libre que quede
              enfrente: corredizas cuando no hay sitio para abatir, abatibles
              cuando sí, o vestidor abierto sin puertas cuando el cuarto lo
              permite.
            </p>
            <h3 className="type-h3 mt-12">Medida, fabricación e instalación</h3>
            <p className="type-body mt-4 text-graphite">
              Tomamos las medidas en tu casa, fabricamos en nuestro taller de
              San Andrés Cholula e instalamos nosotros mismos: quien armó el
              closet es quien lo ajusta en sitio. Atendemos Puebla capital,
              Cholula y la zona metropolitana.
            </p>
            {/* Faltan dos párrafos, que van aquí, en este orden, cuando
                HECASA los confirme: los materiales y herrajes de closet con
                los que trabaja, y el rango de precio y el tiempo de entrega.
                Es lo que la gente pregunta antes de decidir. */}
          </div>
        </div>
      </section>

      {ejemplos.length > 0 ? (
        <section aria-labelledby="ejemplos" className="wrap pb-24 md:pb-32">
          <SectionHeader
            id="ejemplos"
            label="Trabajos"
            title="Closets que hemos hecho"
          />
          <div className="mt-16 grid gap-x-8 gap-y-12 md:mt-20 md:grid-cols-2">
            {ejemplos.map((project, index) => (
              <Reveal key={project.slug} as="figure" delay={index * 80}>
                <Link href={`/proyectos/${project.slug}`} className="group block">
                  {/* Cada portada en su propia proporción: uno de los dos
                      trabajos es vertical y el otro horizontal, y forzarlos a
                      la misma altura recortaba al vertical por el medio. */}
                  <Photo
                    src={project.cover.src}
                    alt={project.cover.alt}
                    shape={project.cover.shape}
                    sizes="(min-width: 768px) 46vw, 100vw"
                  />
                  <figcaption className="mt-6">
                    <h3 className="type-h3 transition-transform duration-500 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                      {project.title}
                    </h3>
                    <p className="type-body mt-3 max-w-md text-graphite">
                      {project.excerpt}
                    </p>
                  </figcaption>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="proceso" className="wrap pb-24 md:pb-32">
        <SectionHeader
          id="proceso"
          label="Cómo trabajamos"
          title="De la medida a la instalación"
          lead="El mismo camino en todos los proyectos, del primer contacto a la entrega."
        />
        <ProcessSteps />
      </section>

      <section aria-labelledby="preguntas" className="wrap pb-24 md:pb-32">
        <SectionHeader
          id="preguntas"
          label="Preguntas frecuentes"
          title="Sobre closets y vestidores"
        />
        <dl className="mt-16 md:mt-20">
          {preguntas.map((item, index) => (
            <Reveal
              key={item.question}
              delay={Math.min(index, 4) * 70}
              className="border-t border-rule last:border-b"
            >
              <div className="grid gap-y-4 py-10 md:grid-cols-12 md:gap-x-8 md:py-12">
                <dt className="type-h3 md:col-span-5">{item.question}</dt>
                <dd className="type-body max-w-xl text-graphite md:col-span-7">
                  {item.answer}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>

        <div className="mt-12">
          <ArrowLink href="/servicios">Ver todos los servicios</ArrowLink>
        </div>
      </section>

      <CtaBand
        title="¿Tienes el espacio? Cuéntanos las medidas."
        text="Escríbenos con las medidas aproximadas y lo que quieres guardar. La cotización no tiene costo."
      />

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Servicios", path: "/servicios" },
            {
              name: "Closets y vestidores",
              path: "/servicios/closets-y-vestidores",
            },
          ]),
          faqJsonLd(preguntas),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Closets y vestidores a medida",
            serviceType: "Fabricación de closets y vestidores a medida",
            description:
              "Diseño, fabricación e instalación de closets y vestidores a medida en Puebla: colgado, cajonería, entrepaños y zapateras, con puertas corredizas, abatibles o vestidor abierto.",
            provider: { "@id": `${siteUrl}/#hecasa` },
            areaServed: [
              { "@type": "City", name: "Puebla" },
              { "@type": "City", name: "San Andrés Cholula" },
            ],
            url: `${siteUrl}/servicios/closets-y-vestidores`,
          },
        ]}
      />
    </>
  );
}
