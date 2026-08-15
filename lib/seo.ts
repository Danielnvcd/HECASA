import type { Metadata } from "next";
import { contact, isPlaceholder, location, site, siteUrl } from "./site";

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
    description: site.description,
    url: siteUrl,
    image: `${siteUrl}${ogImage.url}`,
    areaServed: {
      "@type": "City",
      name: "Puebla",
      address: {
        "@type": "PostalAddress",
        addressLocality: site.locality,
        addressRegion: site.region,
        addressCountry: site.country,
      },
    },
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

  if (!isPlaceholder(contact.phone.value)) {
    data.telephone = contact.phone.value;
  }

  if (!isPlaceholder(contact.email.value)) {
    data.email = contact.email.value;
  }

  if (!isPlaceholder(contact.address.value)) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: contact.address.value,
      addressLocality: site.locality,
      addressRegion: site.region,
      addressCountry: site.country,
    };
  }

  if (!isPlaceholder(contact.hours.value)) {
    data.openingHours = contact.hours.value;
  }

  return data;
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
