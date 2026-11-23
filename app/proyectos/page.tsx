import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageIntro } from "@/components/page-intro";
import { ProjectsGallery } from "@/components/projects-gallery";
import { JsonLd } from "@/components/ui/json-ld";
import { projects } from "@/lib/projects";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Proyectos de carpintería y herrería en Puebla",
  description:
    "Closets, vestidores, cocinas integrales y muebles a medida fabricados e instalados en Puebla. Mira trabajos reales y pide tu cotización sin costo.",
  path: "/proyectos",
});

export default function ProyectosPage() {
  return (
    <>
      <PageIntro
        label="Proyectos"
        title="Trabajos de carpintería y herrería en Puebla"
        lead="Closets, cocinas, muebles y piezas de metal fabricados e instalados por HECASA en Puebla y su zona metropolitana."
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
