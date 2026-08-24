import type { NextConfig } from "next";
import { imageQuality } from "./lib/images";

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
/**
 * Turbopack evalúa cadenas para recargar los módulos en caliente, y la CSP se
 * lo bloquea: la consola de `npm run dev` se llena de avisos de `eval` desde
 * `react-server-dom-turbopack-*.development.js`. Solo pasa en desarrollo —el
 * paquete que se despliega no lleva ningún bundle `.development.js`—, así que
 * el permiso se concede ahí y nunca en lo que se publica.
 */
const enDesarrollo = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "img-src 'self' data: blob:",
  `script-src 'self' 'unsafe-inline'${enDesarrollo ? " 'unsafe-eval'" : ""}`,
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
    // Calidades que el optimizador acepta servir. Cualquier petición con una
    // calidad fuera de esta lista se rechaza, así que aquí están las dos que
    // usa el sitio: la de `lib/images.ts`, que es la que piden todas las
    // fotografías, y 75, la que Next pide por omisión si alguna se queda sin
    // declararla.
    qualities: [75, imageQuality],
    // Cuánto vale una versión ya optimizada antes de volver a generarla.
    //
    // En cero mientras las fotografías estén en revisión. Los archivos no
    // llevan hash en el nombre, así que al sustituir una foto la versión
    // optimizada anterior seguiría sirviéndose hasta caducar, y en el borde no
    // hay forma de distinguirlas. Se paga con una invocación del Worker por
    // petición: es el precio de ver el cambio al momento, y es temporal.
    //
    // Con las fotografías definitivas, volver a una semana —`minimumCacheTTL:
    // 604800`—, en línea con lo que declare el `_headers` de los originales.
    minimumCacheTTL: 0,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
