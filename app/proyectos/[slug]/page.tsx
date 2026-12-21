import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/ui/json-ld";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { fotoParaCompartir } from "@/lib/images";
import { getAdjacentProject, getProject, projects } from "@/lib/projects";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { serviceHref, services } from "@/lib/services";
import { isPlaceholder, siteUrl } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

/** «Carpintería residencial» → «carpinteria-residencial», el slug del servicio. */
function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  return pageMetadata({
    title: `${project.title} · ${project.location}`,
    description: project.metaDescription,
    path: `/proyectos/${project.slug}`,
    image: fotoParaCompartir(project.cover.src),
  });
}

export default async function ProyectoPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const next = getAdjacentProject(project.slug);
  const service = services.find((s) => s.slug === slugify(project.category));
  // Los datos que siguen entre corchetes no se muestran; aparecen solos en
  // cuanto se sustituyen por el real en `lib/projects.ts`.
  const details = project.details.filter(
    (detail) => !isPlaceholder(detail.value),
  );
  const vertical =
    project.cover.shape === "portrait" || project.cover.shape === "square";

  return (
    <>
      <article>
        <header className="wrap pb-12 pt-16 md:pb-16 md:pt-24">
          <p className="type-label text-graphite">{project.category}</p>
          <h1 className="type-h1 mt-8 max-w-[16ch]">{project.title}</h1>
          <p className="type-lead mt-6 text-graphite">{project.location}</p>
        </header>

        {/* La portada va contenida y en la proporción de la propia fotografía,
            no recortada a la del contenedor: así se ve completa, sin franjas
            de la parte media ni costados cortados.

            El ancho sale de la retícula de doce columnas, como en la galería:
            siete para una horizontal, cuatro para una vertical. Las dos caen
            entonces en una altura parecida —una horizontal ancha y una
            vertical estrecha ocupan pantalla similar—, y ninguna se come la
            primera vista de la página. A todo lo ancho, esta fotografía era lo
            único que se veía al entrar. */}
        <div className="wrap">
          <Photo
            src={project.cover.src}
            alt={project.cover.alt}
            shape={project.cover.shape}
            priority
            sizes={
              vertical
                ? "(min-width: 1536px) 27rem, (min-width: 768px) 33vw, 100vw"
                : "(min-width: 1536px) 48rem, (min-width: 768px) 58vw, 100vw"
            }
            className={vertical ? "md:w-4/12" : "md:w-7/12"}
            imageClassName="entra-imagen"
          />
        </div>

        <div className="wrap grid gap-x-8 gap-y-12 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-6">
            {project.description.map((paragraph, index) => (
              <p
                key={index}
                className={`type-body max-w-md text-graphite ${index > 0 ? "mt-6" : ""}`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="border-t border-rule md:col-span-4 md:col-start-9">
            {/* Enlace al servicio del proyecto: une la ficha con la página
                que compite por esa búsqueda. */}
            {service ? (
              <div className="flex items-baseline justify-between gap-6 border-b border-rule py-4">
                <dt className="type-label text-graphite">Servicio</dt>
                <dd className="type-body text-right">
                  <Link
                    href={serviceHref(service)}
                    className="underline decoration-rule-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-ink"
                  >
                    {service.title}
                  </Link>
                </dd>
              </div>
            ) : null}
            {details.map((detail) => (
              <div
                key={detail.label}
                className="flex items-baseline justify-between gap-6 border-b border-rule py-4"
              >
                <dt className="type-label text-graphite">{detail.label}</dt>
                <dd className="type-body text-right">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="wrap grid gap-x-8 gap-y-16 pb-24 md:grid-cols-12 md:pb-32">
          {/* Los mismos anchos que la portada. Las horizontales iban a las doce
              columnas, y con la portada ya contenida quedaban más grandes que
              ella: la primera fotografía de la página no puede ser la más
              chica. Las verticales van a cinco y se emparejan de dos en dos. */}
          {project.gallery.map((photo) => {
            const alto = photo.shape === "portrait" || photo.shape === "square";
            return (
              <Reveal
                as="figure"
                key={photo.src}
                className={alto ? "md:col-span-5" : "md:col-span-7"}
              >
                <Photo
                  src={photo.src}
                  alt={photo.alt}
                  shape={photo.shape}
                  sizes={
                    alto
                      ? "(min-width: 1536px) 34rem, (min-width: 768px) 42vw, 100vw"
                      : "(min-width: 1536px) 48rem, (min-width: 768px) 58vw, 100vw"
                  }
                />
              </Reveal>
            );
          })}
        </div>
      </article>

      <nav aria-label="Siguiente proyecto" className="wrap pb-24 md:pb-32">
        <div className="border-t border-rule pt-8">
          <p className="type-label text-graphite">Siguiente proyecto</p>
          <Link href={`/proyectos/${next.slug}`} className="group mt-6 block">
            <span className="type-h2 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[8px]">
              {next.title}
            </span>
            <span className="type-label mt-4 block text-graphite">
              {next.location}
            </span>
          </Link>
        </div>
      </nav>

      <CtaBand />

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Proyectos", path: "/proyectos" },
            { name: project.title, path: `/proyectos/${project.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.title,
            description: project.excerpt,
            url: `${siteUrl}/proyectos/${project.slug}`,
            image: `${siteUrl}${fotoParaCompartir(project.cover.src)}`,
            about: project.category,
            creator: { "@id": `${siteUrl}/#hecasa` },
            locationCreated: { "@type": "Place", name: project.location },
          },
        ]}
      />
    </>
  );
}
