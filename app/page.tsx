import { AboutPreview } from "@/components/about-preview";
import { ContactSection } from "@/components/contact-section";
import { Hero } from "@/components/hero";
import { ProcessSteps } from "@/components/process-steps";
import { ProjectsGallery } from "@/components/projects-gallery";
import { ServicesList } from "@/components/services-list";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { getProject, type Project } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

/**
 * Las palabras van antes que la marca: los 7 clics del sitio son búsquedas de
 * «hecasa», que encuentran la portada igual, mientras que «carpintería» y
 * «herrería en Puebla» solo la encuentran si el título lo dice primero.
 */
export const metadata = pageMetadata({
  title: "Carpintería y herrería a medida en Puebla | HECASA",
  description:
    "Carpintería y herrería a medida en Puebla: closets, cocinas, muebles y estructuras de acero. Medimos, fabricamos e instalamos. Cotización sin costo.",
  path: "/",
});

/**
 * Los cuatro proyectos de la portada, elegidos y no los primeros de la lista.
 * El librero se queda fuera porque ya es la foto principal, y entra la celosía,
 * la única pieza con metal. El orden de `lib/projects.ts` no se toca: de él
 * depende el ritmo de /proyectos. La celosía es 3:2 y cae en la tercera
 * posición de la galería, que es horizontal.
 */
const destacados = [
  "cocina-integral-en-blanco",
  "vestidor-iluminado",
  "celosia-de-varilla-y-madera",
  "muro-de-tv-y-lambrin",
]
  .map(getProject)
  .filter((project): project is Project => Boolean(project));

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section labelledBy="servicios">
        <SectionHeader
          id="servicios"
          label="01 · Qué hacemos"
          title="Servicios"
          lead="Lo mismo hacemos la cocina de una residencia que el closet de un departamento. Todo a medida y con el mismo cuidado."
        />
        <ServicesList />
        <div className="mt-16">
          <ArrowLink href="/servicios">Ver todos los servicios</ArrowLink>
        </div>
      </Section>

      <Section labelledBy="proyectos">
        <SectionHeader
          id="proyectos"
          label="02 · Trabajo"
          title="Proyectos"
          lead="Una selección de trabajos realizados por HECASA."
        />
        <div className="mt-16 md:mt-24">
          <ProjectsGallery projects={destacados} />
        </div>
        <div className="mt-20 md:mt-28">
          <ArrowLink href="/proyectos">Ver todos los proyectos</ArrowLink>
        </div>
      </Section>

      <Section labelledBy="nosotros">
        <SectionHeader id="nosotros" label="03 · El taller" title="Nosotros" />
        <AboutPreview />
      </Section>

      <Section labelledBy="proceso">
        <SectionHeader
          id="proceso"
          label="04 · Cómo trabajamos"
          title="Nuestro proceso"
        />
        <ProcessSteps />
      </Section>

      <ContactSection />
    </>
  );
}
