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
    default: "HECASA · Herrería y carpintería a medida en Puebla",
    template: "%s · HECASA",
  },
  description: site.description,
  applicationName: site.name,
  // Sin `alternates.canonical` aquí: se heredaba a toda página que no
  // declarara el suyo (la 404, por ejemplo) y la apuntaba a la portada. Cada
  // página lo declara con `pageMetadata`, la portada incluida.
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: site.name,
    title: "HECASA · Herrería y carpintería a medida en Puebla",
    description: site.description,
    url: siteUrl,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "HECASA · Herrería y carpintería a medida en Puebla",
    description: site.description,
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false },
  /**
   * Verificación de Google Search Console.
   *
   * Es el paso cero de todo lo demás: sin la propiedad verificada no se puede
   * enviar el sitemap, ni ver por qué búsquedas aparece el sitio, ni pedir la
   * indexación de una página nueva. Se trabaja a ciegas.
   *
   * El código se saca de Search Console (método «etiqueta HTML») y se pone en
   * la variable `NEXT_PUBLIC_GOOGLE_VERIFICATION` de Cloudflare. Sin variable
   * no se imprime nada: la etiqueta solo aparece cuando hay algo que poner.
   */
  verification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION }
    : undefined,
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
