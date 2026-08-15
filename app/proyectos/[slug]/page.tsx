import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/ui/json-ld";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { getAdjacentProject, getProject, projects } from "@/lib/projects";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  return pageMetadata({
    title: `${project.title} · ${project.location}`,
    description: project.excerpt,
    path: `/proyectos/${project.slug}`,
    image: project.cover.src,
  });
}

export default async function ProyectoPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const next = getAdjacentProject(project.slug);

  return (
    <>
      <article>
        <header className="wrap pb-12 pt-16 md:pb-16 md:pt-24">
          <p className="type-label text-graphite">{project.category}</p>
          <h1 className="type-h1 mt-8 max-w-[16ch]">{project.title}</h1>
          <p className="type-lead mt-6 text-graphite">{project.location}</p>
        </header>

        <div className="relative aspect-[4/5] w-full overflow-hidden bg-bone md:aspect-[16/9]">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            priority
            sizes="100vw"
            className="entra-imagen object-cover"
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
            {project.details.map((detail) => (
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
          {project.gallery.map((photo) => (
            <Reveal
              as="figure"
              key={photo.src}
              className={
                photo.shape === "portrait" || photo.shape === "square"
                  ? "md:col-span-6"
                  : "md:col-span-12"
              }
            >
              <Photo
                src={photo.src}
                alt={photo.alt}
                shape={photo.shape}
                sizes={
                  photo.shape === "portrait" || photo.shape === "square"
                    ? "(min-width: 768px) 46vw, 100vw"
                    : "100vw"
                }
              />
            </Reveal>
          ))}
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
            image: `${siteUrl}${project.cover.src}`,
            about: project.category,
            creator: { "@id": `${siteUrl}/#hecasa` },
            locationCreated: { "@type": "Place", name: project.location },
          },
        ]}
      />
    </>
  );
}
