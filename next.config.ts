import type { NextConfig } from "next";
import { imageQuality, versionFotos } from "./lib/images";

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
    /**
     * Rutas locales que el optimizador acepta, y con qué consulta.
     *
     * Hay que declararlo porque las fotografías llevan `?v=N` y, por omisión,
     * Next solo admite rutas sin consulta. Y conviene que sea exactamente la
     * versión vigente y no un comodín: si se aceptara cualquier `?v=`,
     * cualquiera podría pedir mil versiones inventadas de la misma fotografía y
     * obligar al Worker a generarlas todas. Sale de la misma constante que las
     * escribe, así que subir la versión ajusta las dos cosas a la vez.
     */
    localPatterns: [
      { pathname: "/images/**", search: `?v=${versionFotos}` },
      // El logotipo entra por import estático y va sin consulta, con el hash
      // de contenido ya en el nombre del archivo.
      { pathname: "/**", search: "" },
    ],
    /**
     * Anchos que el optimizador puede generar.
     *
     * Cada ancho distinto es una variante más que hay que producir y guardar, y
     * producir una variante es una invocación del Worker. Next trae ocho anchos
     * de pantalla y ocho de elemento, dieciséis por fotografía: dos pantallas
     * parecidas piden variantes distintas, ninguna aprovecha el caché de la
     * otra, y con una docena de fotos por página eso es lo que agota la cuota
     * de CPU del plan (el error 1102).
     *
     * Con estos cinco anchos se cubre de un teléfono a un monitor grande sin
     * escalones visibles —entre uno y otro hay menos de un 60%, que en una
     * fotografía no se nota—, y cada variante la reaprovechan muchos más
     * visitantes.
     */
    deviceSizes: [640, 828, 1200, 1920, 2560],
    // Para las fotografías que nunca ocupan el ancho de la pantalla: en este
    // sitio, ninguna baja de ahí.
    imageSizes: [384],
    /**
     * Cuánto vale una versión ya optimizada antes de volver a generarla.
     *
     * Un año. Puede ser tan largo porque las rutas van versionadas: `foto()`,
     * en `lib/images.ts`, le pega `?v=N` a cada una, así que sustituir una
     * fotografía y subir ese número basta para que todo el mundo pida una
     * dirección nueva. Lo que se cachea es una dirección que ya no cambia de
     * contenido, y no hay forma de quedarse con la imagen vieja.
     */
    minimumCacheTTL: 31536000,
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
