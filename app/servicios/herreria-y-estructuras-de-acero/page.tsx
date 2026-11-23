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
import { getProject } from "@/lib/projects";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

/**
 * Página dedicada a herrería y estructura metálica.
 *
 * `/servicios` agrupa nueve oficios y en Search Console estaba en la posición
 * 49 para búsquedas de acero y herrería: una página que habla de todo no gana
 * ninguna. Esta persigue «herrería en Puebla», «estructuras de acero en
 * Puebla» y «servicios de construcción en acero».
 *
 * Todo lo que dice sale de lo ya confirmado en el sitio (lib/services.ts, la
 * página de Nosotros y las preguntas frecuentes). Faltan, y no se inventan:
 * fotografías de estructura y portones, perfiles y acabados concretos con los
 * que trabaja el taller, y plazos. Cuando existan, van en «Qué fabricamos».
 */

const path = "/servicios/herreria-y-estructuras-de-acero";

export const metadata: Metadata = pageMetadata({
  title: "Herrería y estructuras de acero en Puebla",
  description:
    "Escaleras metálicas, entrepisos, marquesinas, portones y barandales a medida en Puebla. Fabricamos en taller e instalamos en sitio. Cotización sin costo.",
  path,
});

const trabajos = [
  {
    title: "Escaleras metálicas",
    body: "Escaleras de estructura de acero, rectas o con descanso, con huella metálica o de madera. Como los dos oficios están en el mismo taller, la estructura y la huella se resuelven juntas y ajustan al milímetro.",
  },
  {
    title: "Entrepisos y mezanines",
    body: "Estructura para ganar un nivel dentro de un local, una bodega o una casa con doble altura, dimensionada para la carga real que va a soportar: personas, mercancía o mobiliario.",
  },
  {
    title: "Marquesinas y cubiertas",
    body: "Estructura para cubrir accesos, cocheras y terrazas, con el acabado elegido según si la pieza queda bajo techo o a la intemperie.",
  },
  {
    title: "Estructura metálica a medida",
    body: "Piezas de estructura que no salen de catálogo: refuerzos, bastidores, soportes y bases metálicas para mobiliario. Se fabrican y sueldan en taller y llegan a obra listas para montar.",
  },
];

const preguntas = [
  {
    question: "¿Sueldan en obra o en el taller?",
    answer:
      "En el taller. La pieza se corta, se arma y se suelda allí, y se lleva al sitio para montarla. Así se trabaja con mejores condiciones de medida y acabado, y la obra se ensucia y se interrumpe lo menos posible.",
  },
  {
    question: "¿Hacen escaleras con estructura de metal y huella de madera?",
    answer:
      "Sí. Es uno de los trabajos que mejor resuelve un taller de herrería y carpintería: la estructura y la madera se fabrican bajo el mismo techo, sin coordinar dos proveedores ni discutir de quién es un ajuste.",
  },
  {
    question: "¿También hacen portones, rejas y barandales?",
    answer:
      "Sí. Portones abatibles y corredizos, puertas, rejas, barandales y protecciones. El diseño parte del claro a cubrir, del peso de la hoja y del acabado que va a resistir la intemperie.",
  },
  {
    question: "¿Qué necesitan para cotizar un trabajo de herrería?",
    answer:
      "Qué pieza es, dónde va y con qué medidas aproximadas; si hay fotos del lugar o planos, mejor. Con eso se hace un primer estimado, y las medidas exactas se toman después en el sitio.",
  },
  {
    question: "¿En qué zona trabajan?",
    answer:
      "Puebla capital y su zona metropolitana, incluidas San Andrés Cholula y San Pedro Cholula. El taller está en San Bernardino Tlaxcalancingo.",
  },
];

export default function HerreriaPage() {
  // La única pieza publicada con metal. Cuando haya proyectos de estructura o
  // de portones, se añaden aquí por su slug.
  const ejemplos = ["celosia-de-varilla-y-madera"]
    .map(getProject)
    .filter((p) => p !== undefined);

  return (
    <>
      <PageIntro
        label="Servicios · Herrería"
        title="Herrería y estructuras de acero en Puebla"
        lead="Escaleras, entrepisos, marquesinas, portones y barandales fabricados a medida. Soldamos en nuestro taller y montamos en sitio, en Puebla y su zona metropolitana."
      />

      <section aria-labelledby="que-fabricamos" className="wrap pb-24 md:pb-32">
        <SectionHeader
          id="que-fabricamos"
          label="Qué fabricamos"
          title="Herrería estructural a medida"
          lead="Cada pieza se dimensiona para la carga que va a soportar y para el lugar donde va, no para salir del paso."
        />
        <ul className="mt-16 md:mt-20">
          {trabajos.map((item, index) => (
            <Reveal
              as="li"
              key={item.title}
              delay={Math.min(index, 4) * 70}
              className="border-t border-rule last:border-b"
            >
              <div className="grid gap-y-4 py-10 md:grid-cols-12 md:gap-x-8 md:py-12">
                <h3 className="type-h3 md:col-span-5">{item.title}</h3>
                <p className="type-body max-w-xl text-graphite md:col-span-7">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="acceso" className="wrap pb-24 md:pb-32">
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="type-label text-graphite">Acceso y protección</p>
            <h2 id="acceso" className="type-h2 mt-6">
              Portones, puertas y barandales
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 md:pt-12">
            <p className="type-body text-graphite">
              Portones abatibles y corredizos, puertas, rejas, barandales y
              protecciones. El diseño parte del claro a cubrir y del peso de la
              hoja, porque de eso dependen las bisagras, los rieles y el
              herraje; y el acabado se elige para resistir la intemperie.
            </p>
            <p className="type-body mt-6 text-graphite">
              Un portón con tablero de madera o un barandal con pasamanos de
              madera se resuelven completos aquí: herrería y carpintería en el
              mismo taller.
            </p>
            <div className="mt-8">
              <ArrowLink href="/servicios#puertas-portones-y-barandales">
                Ver portones y barandales
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="taller" className="wrap pb-24 md:pb-32">
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="type-label text-graphite">Cómo se hace</p>
            <h2 id="taller" className="type-h2 mt-6">
              Taller primero, obra después
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 md:pt-12">
            <h3 className="type-h3">Medida en sitio</h3>
            <p className="type-body mt-4 text-graphite">
              El trabajo empieza con el levantamiento de medidas en el lugar.
              Una estructura que llega a obra con la medida del plano y no con
              la del muro es una estructura que se corrige con soldadura en
              sitio.
            </p>
            <h3 className="type-h3 mt-10">Fabricación y soldadura en taller</h3>
            <p className="type-body mt-4 text-graphite">
              Se corta, se arma y se suelda en nuestro taller, con control de
              medidas antes de salir. En obra solo queda montar.
            </p>
            <h3 className="type-h3 mt-10">Metal y madera juntos</h3>
            <p className="type-body mt-4 text-graphite">
              HECASA viene de HErrería y CArpintería. Escaleras con huella de
              madera, muebles con base de acero o celosías de varilla con
              entrepaños: piezas mixtas resueltas sin coordinar dos talleres.
            </p>
          </div>
        </div>
      </section>

      {ejemplos.length > 0 ? (
        <section aria-labelledby="ejemplos" className="wrap pb-24 md:pb-32">
          <SectionHeader id="ejemplos" label="Trabajos" title="Metal en nuestros proyectos" />
          <div className="mt-16 grid gap-x-8 gap-y-12 md:mt-20 md:grid-cols-2">
            {ejemplos.map((project) => (
              <Reveal key={project.slug} as="figure">
                <Link href={`/proyectos/${project.slug}`} className="group block">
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
          title="Sobre herrería y estructuras"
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
        title="¿Qué hay que fabricar? Cuéntanos la medida."
        text="Escríbenos con la pieza, el lugar y las medidas aproximadas. La cotización no tiene costo."
      />

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Servicios", path: "/servicios" },
            { name: "Herrería y estructuras de acero", path },
          ]),
          faqJsonLd(preguntas),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Herrería y estructuras de acero",
            serviceType: "Herrería y fabricación de estructuras metálicas",
            description:
              "Fabricación e instalación a medida de escaleras metálicas, entrepisos, marquesinas, estructura de acero, portones y barandales en Puebla.",
            provider: { "@id": `${siteUrl}/#hecasa` },
            areaServed: [
              { "@type": "City", name: "Puebla" },
              { "@type": "City", name: "San Andrés Cholula" },
              { "@type": "City", name: "San Pedro Cholula" },
            ],
            url: `${siteUrl}${path}`,
          },
        ]}
      />
    </>
  );
}
