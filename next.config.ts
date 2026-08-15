import type { NextConfig } from "next";

/**
 * Cabeceras de seguridad.
 *
 * Sobre la CSP: `script-src` lleva `'unsafe-inline'` porque Next.js inserta
 * scripts en línea para arrancar la hidratación. La alternativa correcta es un
 * nonce por respuesta, pero eso exige middleware y convertiría todas las
 * páginas en dinámicas, perdiendo la generación estática que sostiene este
 * sitio. Como no hay contenido de terceros ni entrada de usuario que se
 * imprima en la página, la superficie de XSS es prácticamente nula y la CSP
 * sigue sirviendo para lo importante: bloquear scripts de otros dominios,
 * impedir que el sitio se meta en un iframe ajeno y limitar a dónde puede
 * enviarse un formulario.
 *
 * `frame-src` permite el mapa de Google del pie de página, que es el único
 * contenido externo del sitio.
 */
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "img-src 'self' data: blob:",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://www.google.com",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Todas las fotografías son locales (public/images). En Cloudflare las
    // optimiza el binding IMAGES declarado en wrangler.jsonc.
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
