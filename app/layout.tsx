import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import { localBusinessJsonLd, ogImage } from "@/lib/seo";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "HECASA · Carpintería y mobiliario a medida en Puebla",
    template: "%s · HECASA",
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: site.name,
    title: "HECASA · Carpintería y mobiliario a medida en Puebla",
    description: site.description,
    url: siteUrl,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "HECASA · Carpintería y mobiliario a medida en Puebla",
    description: site.description,
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" className={GeistSans.variable}>
      <body className="min-h-screen antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper focus:type-label"
        >
          Saltar al contenido
        </a>

        <SiteHeader />
        <main id="contenido">{children}</main>
        <SiteFooter />

        <JsonLd
          data={[
            localBusinessJsonLd(),
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: site.name,
              url: siteUrl,
              inLanguage: "es-MX",
            },
          ]}
        />
      </body>
    </html>
  );
}
