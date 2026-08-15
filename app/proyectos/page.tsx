import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageIntro } from "@/components/page-intro";
import { ProjectsGallery } from "@/components/projects-gallery";
import { JsonLd } from "@/components/ui/json-ld";
import { projects } from "@/lib/projects";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Proyectos de herrería y carpintería en Puebla",
  description:
    "Cocinas integrales, vestidores, mobiliario a medida y trabajos de herrería fabricados por HECASA en Puebla. Una selección de trabajos realizados.",
  path: "/proyectos",
});

export default function ProyectosPage() {
  return (
    <>
      <PageIntro
        label="Proyectos"
        title="Trabajos realizados"
        lead="Una selección de trabajos realizados por HECASA."
      />

      <div className="wrap pb-24 md:pb-32">
        <ProjectsGallery projects={projects} priorityFirst />
      </div>

      <CtaBand title="¿Buscas algo parecido?" />

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Proyectos", path: "/proyectos" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Proyectos de HECASA",
            url: `${siteUrl}/proyectos`,
            hasPart: projects.map((project) => ({
              "@type": "CreativeWork",
              name: project.title,
              url: `${siteUrl}/proyectos/${project.slug}`,
              about: project.category,
            })),
          },
        ]}
      />
    </>
  );
}
