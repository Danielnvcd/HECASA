import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { ArrowLink } from "@/components/ui/arrow-link";
import { FaqList } from "@/components/faq-list";
import { PageIntro } from "@/components/page-intro";
import { ProcessSteps } from "@/components/process-steps";
import { JsonLd } from "@/components/ui/json-ld";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { serviceHref, services } from "@/lib/services";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Servicios de herrería y carpintería en Puebla",
  description:
    "Carpinteros y herreros en Puebla: muebles a medida, cocinas integrales y closets; estructuras metálicas, portones y barandales. Fabricación e instalación.",
  path: "/servicios",
});

export default function ServiciosPage() {
  return (
    <>
      <PageIntro
        label="Servicios"
        title="Herrería y carpintería para cada espacio"
        lead="Soluciones de herrería, carpintería y mobiliario diseñadas para cada espacio. Fabricamos e instalamos en Puebla y su zona metropolitana."
      />

      <div className="wrap pb-24 md:pb-32">
        {services.map((service, index) => {
          const number = String(index + 1).padStart(2, "0");
          // Los servicios sin fotografía real —herrería y portones, por ahora—
          // van como bloque de texto a dos columnas, sin hueco donde iría la
          // imagen. En cuanto `image` se declare en `lib/services.ts`, el
          // servicio vuelve solo a la composición con foto.
          if (!service.image) {
            return (
              <Reveal
                as="article"
                key={service.slug}
                className="border-t border-rule py-12 md:py-20"
              >
                <div
                  id={service.slug}
                  className="grid scroll-mt-28 gap-x-8 gap-y-6 md:grid-cols-12"
                >
                  <div className="md:col-span-6">
                    <p className="type-label text-graphite">{number}</p>
                    <h2 className="type-h2 mt-6">{service.title}</h2>
                  </div>
                  <div className="md:col-span-5 md:col-start-8 md:pt-12">
                    <p className="type-body max-w-md text-graphite">
                      {service.body}
                    </p>
                    {service.page ? (
                      <div className="mt-8">
                        <ArrowLink href={serviceHref(service)}>
                          Ver {service.title.toLowerCase()}
                        </ArrowLink>
                      </div>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            );
          }

          const imageLeft = index % 2 === 1;
          return (
            <Reveal
              as="article"
              key={service.slug}
              className="border-t border-rule py-12 md:py-20"
            >
              <div
                id={service.slug}
                className="grid scroll-mt-28 gap-x-8 gap-y-10 md:grid-cols-12"
              >
                <div
                  className={`md:row-start-1 ${
                    imageLeft
                      ? "md:col-span-6 md:col-start-7"
                      : "md:col-span-6 md:col-start-1"
                  }`}
                >
                  <p className="type-label text-graphite">{number}</p>
                  <h2 className="type-h2 mt-6">{service.title}</h2>
                  <p className="type-body mt-6 max-w-md text-graphite">
                    {service.body}
                  </p>
                  {/* Enlace a la página del servicio, si ya la tiene. Es la
                      ruta que Google sigue para encontrarla y la que reparte
                      autoridad desde esta página hacia ella. */}
                  {service.page ? (
                    <div className="mt-8">
                      <ArrowLink href={serviceHref(service)}>
                        Ver {service.title.toLowerCase()}
                      </ArrowLink>
                    </div>
                  ) : null}
                </div>

                {/* Todas las fotografías de servicio son verticales, así que
                    el contenedor también lo es en las dos orillas. Alternar
                    horizontal y vertical según el lado obligaba a la mitad de
                    ellas a caber en un 3:2, y de un mueble vertical recortado
                    a 3:2 se ve una franja de la parte media. Lo que alterna es
                    el lado, no la proporción. */}
                <figure
                  className={`md:row-start-1 ${
                    imageLeft
                      ? "md:col-span-5 md:col-start-1"
                      : "md:col-span-5 md:col-start-8"
                  }`}
                >
                  <Photo
                    src={service.image.src}
                    alt={service.image.alt}
                    shape="portrait"
                    sizes="(min-width: 768px) 42vw, 100vw"
                  />
                </figure>
              </div>
            </Reveal>
          );
        })}
      </div>

      <section aria-labelledby="proceso" className="wrap pb-24 md:pb-32">
        <SectionHeader
          id="proceso"
          label="Cómo trabajamos"
          title="Nuestro proceso"
          lead="El mismo camino en todos los proyectos, del primer contacto a la instalación."
        />
        <ProcessSteps />
      </section>

      <section aria-labelledby="preguntas" className="wrap pb-24 md:pb-32">
        <SectionHeader
          id="preguntas"
          label="Preguntas frecuentes"
          title="Lo que suelen preguntarnos"
        />
        <FaqList />
      </section>

      <CtaBand />

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Servicios", path: "/servicios" },
          ]),
          faqJsonLd(),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Servicios de HECASA",
            itemListElement: services.map((service, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "Service",
                name: service.title,
                description: service.summary,
                serviceType: service.title,
                provider: { "@id": `${siteUrl}/#hecasa` },
                areaServed: { "@type": "City", name: "Puebla" },
                ...(service.page
                  ? { url: `${siteUrl}${serviceHref(service)}` }
                  : {}),
              },
            })),
          },
        ]}
      />
    </>
  );
}
