import { AboutPreview } from "@/components/about-preview";
import { ContactSection } from "@/components/contact-section";
import { DetailBand } from "@/components/detail-band";
import { Hero } from "@/components/hero";
import { ProcessSteps } from "@/components/process-steps";
import { ProjectsGallery } from "@/components/projects-gallery";
import { ServicesList } from "@/components/services-list";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { projects } from "@/lib/projects";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section labelledBy="servicios">
        <SectionHeader
          id="servicios"
          label="01 · Qué hacemos"
          title="Servicios"
          lead="Soluciones de herrería, carpintería y mobiliario diseñadas para cada espacio."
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
          <ProjectsGallery projects={projects.slice(0, 4)} />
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

      <DetailBand />

      <ContactSection />
    </>
  );
}
