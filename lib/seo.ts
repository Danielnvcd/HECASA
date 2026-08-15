import type { Metadata } from "next";
import { faq } from "./faq";
import {
  contact,
  isPlaceholder,
  location,
  openingHours,
  site,
  siteUrl,
} from "./site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Ruta de la imagen para Open Graph. Por defecto, la imagen general del sitio. */
  image?: string;
};

export const ogImage = {
  url: "/images/og/hecasa.jpg",
  width: 1200,
  height: 630,
  alt: "HECASA — herrería y carpintería a medida en Puebla",
};

/** Metadata coherente para cada página: canonical, Open Graph y Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: PageMetaInput): Metadata {
  const url = `${siteUrl}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_MX",
      siteName: site.name,
      title,
      description,
      url,
      images: [{ ...ogImage, url: image ?? ogImage.url }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image ?? ogImage.url],
    },
  };
}

/**
 * Ficha de negocio local. Solo se declara la información confirmada:
 * los campos que siguen siendo marcadores no se incluyen en el marcado.
 */
export function localBusinessJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${siteUrl}/#hecasa`,
    name: site.name,
    // Cómo lo escribe la gente al buscarlo. Ayuda a que Google reconozca que
    // el sitio y la ficha del taller son la misma entidad.
    alternateName: [
      "Herrería y Carpintería HECASA",
      "HECASA Puebla",
    ],
    description: site.description,
    url: siteUrl,
    image: `${siteUrl}${ogImage.url}`,
    /**
     * `sameAs` apuntando a la ficha de Google Maps. Es la señal que enlaza
     * este sitio con el perfil de negocio: sin ella, Google tiene dos cosas
     * sueltas —una web y una ficha— y le cuesta más entender que son el mismo
     * taller. La reputación de la ficha es lo que más pesa en la búsqueda
     * local, así que conviene que quede atada.
     */
    sameAs: [location.place],
    // El texto del sitio dice «la ciudad y su zona metropolitana»; aquí se
    // declara igual, porque buena parte de los encargos caen en Cholula.
    areaServed: [
      { "@type": "City", name: "Puebla" },
      { "@type": "City", name: "San Andrés Cholula" },
      { "@type": "City", name: "San Pedro Cholula" },
      {
        "@type": "AdministrativeArea",
        name: "Zona metropolitana de Puebla",
      },
    ],
    knowsAbout: [
      "Herrería",
      "Carpintería",
      "Muebles a medida",
      "Cocinas integrales",
      "Closets y vestidores",
      "Estructuras metálicas",
      "Portones y barandales",
    ],
    // Coordenadas reales del taller, tomadas de su ficha en Google Maps.
    geo: {
      "@type": "GeoCoordinates",
      latitude: location.lat,
      longitude: location.lng,
    },
    hasMap: location.place,
  };

  // Sin `telephone`: el negocio no publica número. Google no lo exige.
  if (!isPlaceholder(contact.email.value)) {
    data.email = contact.email.value;
  }

  if (!isPlaceholder(contact.address.value)) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: contact.address.value,
      addressLocality: site.locality,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: site.country,
    };
  }

  // `openingHoursSpecification` y no la cadena `openingHours`: es la forma que
  // documenta Google para negocios locales, y separa días, apertura y cierre
  // en campos propios en vez de dejarlos en un texto que hay que adivinar.
  data.openingHoursSpecification = openingHours.spec.map((tramo) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: tramo.days.map((dia) => `https://schema.org/${dia}`),
    opens: tramo.opens,
    closes: tramo.closes,
  }));

  return data;
}

/**
 * Preguntas frecuentes en formato `FAQPage`.
 *
 * Google retiró hace tiempo los resultados enriquecidos de FAQ para sitios
 * corrientes, así que esto no pinta nada distinto en la página de resultados.
 * Sigue valiendo la pena por otro motivo: es la forma legible por máquina de
 * decir «esta es la pregunta y esta es la respuesta», y de ahí es de donde los
 * asistentes y los buscadores con IA sacan lo que citan.
 */
export function faqJsonLd(
  items: readonly { question: string; answer: string }[] = faq,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
