import type { Metadata } from "next";
import { ContactSection } from "@/components/contact-section";
import { ProcessSteps } from "@/components/process-steps";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHeader } from "@/components/ui/section-header";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Cotización sin costo de carpintería y herrería",
  description:
    "Pide tu cotización sin costo en Puebla: closets, cocinas, muebles a medida, portones y estructuras de acero. Cuéntanos qué necesitas y te respondemos.",
  path: "/contacto",
});

export default function ContactoPage() {
  return (
    <>
      <ContactSection as="h1" id="solicitud" />

      <section aria-labelledby="que-sigue" className="wrap py-24 md:py-32">
        <SectionHeader
          id="que-sigue"
          label="Después de escribir"
          title="Qué sigue"
          lead="Para cotizar necesitamos saber qué mueble es, dónde va y con qué medidas aproximadas."
        />
        <ProcessSteps />
      </section>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Contacto", path: "/contacto" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contacto HECASA",
            url: `${siteUrl}/contacto`,
            mainEntity: { "@id": `${siteUrl}/#hecasa` },
          },
        ]}
      />
    </>
  );
}
