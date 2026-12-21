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
 * Página de servicio: cocinas integrales.
 *
 * Persigue «cocinas integrales en Puebla» y sus variantes. Es el servicio con
 * más trabajos publicados —cuatro— y hasta ahora solo era un ancla dentro de
 * `/servicios`, que no puede posicionar para todo a la vez.
 *
 * Dice expresamente que el taller hace cocinas para residencias y también
 * cocinas sencillas, porque así trabaja HECASA: quien busca «cocina integral»
 * para un departamento no debe salir pensando que el taller solo atiende
 * casas de lujo.
 *
 * Igual que en closets, lo que HECASA aún no ha confirmado —materiales y
 * herrajes concretos, rango de precio y plazo— no se inventa: su lugar está
 * señalado en «La cocina».
 */

export const metadata: Metadata = pageMetadata({
  title: "Cocinas integrales a medida en Puebla",
  description:
    "Hacemos cocinas integrales a medida en Puebla, para departamento, casa o residencia. Medimos en tu casa, fabricamos e instalamos. Cotización sin costo.",
  path: "/servicios/cocinas-integrales",
  image: fotoParaCompartir("/images/proyectos/cocina-integral-en-blanco/01"),
});

/** Preguntas propias de este servicio. Solo las que se pueden responder. */
const preguntas = [
  {
    question: "¿También hacen cocinas sencillas?",
    answer:
      "Sí. Lo mismo hacemos la cocina de una residencia que una cocina sencilla para departamento o casa. Medimos, fabricamos e instalamos de la misma forma; lo que cambia son los materiales y los acabados que elijas.",
  },
  {
    question: "¿Qué diferencia hay con una cocina de tienda?",
    answer:
      "La de tienda se arma con gabinetes de medidas fijas y lo que no cuadra se tapa con remates. La nuestra se hace para tu espacio: cada gabinete llega justo hasta donde debe y la distribución se piensa en cómo cocinas tú.",
  },
  {
    question: "¿Ustedes toman las medidas?",
    answer:
      "Sí. Vamos a tu casa o revisamos tus planos antes de darte la propuesta, y confirmamos las medidas en sitio antes de cortar la primera pieza.",
  },
  {
    question: "¿La instalan ustedes?",
    answer:
      "Sí. Las mismas personas que arman la cocina en el taller son las que la instalan y te la entregan terminada.",
  },
  {
    question: "¿Puede llevar isla o península?",
    answer:
      "Sí, si el espacio da para eso. Lo vemos con las medidas de tu cocina y te proponemos lo que mejor funcione.",
  },
  {
    question: "¿En qué zonas trabajan?",
    answer:
      "En Puebla y toda la zona metropolitana. Nuestro taller está en San Bernardino Tlaxcalancingo, San Andrés Cholula.",
  },
];

const relacionados = [
  "cocina-integral-en-blanco",
  "cocina-en-tono-cobre",
  "cocina-y-sala-en-departamento",
  "cocina-lacada-en-rojo",
];

export default function CocinasPage() {
  const ejemplos = relacionados
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p) => p !== undefined);

  return (
    <>
      <PageIntro
        label="Servicios"
        title="Cocinas integrales a medida en Puebla"
        lead="Hacemos tu cocina a la medida de tu espacio, ya sea para un departamento, una casa o una residencia. Medimos, la fabricamos en nuestro taller y la instalamos."
      />

      <div className="wrap pb-24 md:pb-32">
        <Photo
          src="/images/proyectos/cocina-integral-en-blanco/01"
          alt="Cocina integral blanca en escuadra con península y cubierta de piedra oscura"
          shape="landscape"
          sizes="100vw"
        />
      </div>

      <section aria-labelledby="la-cocina" className="wrap pb-24 md:pb-32">
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-12">
          <p className="type-label text-graphite md:col-span-3">La cocina</p>
          <div className="md:col-span-8 lg:col-span-7">
            <h2 id="la-cocina" className="type-h2">
              Una cocina hecha para tu espacio
            </h2>
            <p className="type-lead mt-8">
              Trabajamos cocinas para residencias y también cocinas sencillas
              para el día a día. El cuidado es el mismo en todas.
            </p>
            <p className="type-body mt-8 text-graphite">
              A diferencia de una cocina de tienda, aquí no se acomodan
              gabinetes de medidas fijas ni se tapan huecos con remates: cada
              gabinete se hace para tu cocina y aprovecha todo el espacio,
              hasta el techo si hace falta.
            </p>
            <h3 className="type-h3 mt-12">Pensada para cómo cocinas</h3>
            <p className="type-body mt-4 text-graphite">
              Antes de fabricar vemos contigo a qué altura trabajas, qué
              quieres tener a la mano, dónde van el refrigerador, la estufa y
              el horno, y qué herrajes van a aguantar el uso de todos los días.
            </p>
            <h3 className="type-h3 mt-12">
              De un muro, en escuadra, con isla o península
            </h3>
            <p className="type-body mt-4 text-graphite">
              Depende del espacio. Hemos hecho cocinas de un solo muro con
              torre para horno y microondas, en escuadra con una península que
              las separa del comedor, y con isla para la tarja y la parrilla.
            </p>
            <h3 className="type-h3 mt-12">
              Nosotros medimos, fabricamos e instalamos
            </h3>
            <p className="type-body mt-4 text-graphite">
              Vamos a tu casa a tomar medidas, fabricamos en nuestro taller en
              San Andrés Cholula y la instalamos nosotros mismos. Trabajamos en
              Puebla, Cholula y toda la zona metropolitana.
            </p>
            {/* Faltan dos párrafos, que van aquí, en este orden, cuando
                HECASA los confirme: los materiales, cubiertas y herrajes con
                los que trabaja (de la opción sencilla a la de residencia), y
                el rango de precio y el tiempo de entrega. Es lo que la gente
                pregunta antes de decidir. */}
          </div>
        </div>
      </section>

      {ejemplos.length > 0 ? (
        <section aria-labelledby="ejemplos" className="wrap pb-24 md:pb-32">
          <SectionHeader
            id="ejemplos"
            label="Trabajos"
            title="Cocinas que hemos hecho"
          />
          <div className="mt-16 grid gap-x-8 gap-y-12 md:mt-20 md:grid-cols-2">
            {ejemplos.map((project, index) => (
              <Reveal key={project.slug} as="figure" delay={index * 80}>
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
          title="Sobre cocinas integrales"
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
        title="¿Vas a hacer tu cocina? Platícanos."
        text="Mándanos las medidas aproximadas y cuéntanos qué necesitas. La cotización es sin costo."
      />

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Servicios", path: "/servicios" },
            { name: "Cocinas integrales", path: "/servicios/cocinas-integrales" },
          ]),
          faqJsonLd(preguntas),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Cocinas integrales a medida",
            serviceType: "Fabricación e instalación de cocinas integrales",
            description:
              "Diseño, fabricación e instalación de cocinas integrales a medida en Puebla, de un muro, en escuadra, con isla o península, para departamentos, casas y residencias.",
            provider: { "@id": `${siteUrl}/#hecasa` },
            areaServed: [
              { "@type": "City", name: "Puebla" },
              { "@type": "City", name: "San Andrés Cholula" },
            ],
            url: `${siteUrl}/servicios/cocinas-integrales`,
          },
        ]}
      />
    </>
  );
}
