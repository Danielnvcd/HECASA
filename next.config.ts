import type { NextConfig } from "next";
import { ANCHOS } from "./lib/image-widths.mjs";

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
    /**
     * Las fotografías no se optimizan en el borde: ya vienen optimizadas.
     *
     * `scripts/imagenes.mjs` genera, al compilar, un WebP por cada ancho de
     * `lib/image-widths.mjs`, y `lib/image-loader.ts` hace que cada `<img>`
     * apunte a esos archivos. Cloudflare los sirve como recursos estáticos,
     * sin pasar por el Worker.
     *
     * Antes lo hacía `/_next/image`, es decir el Worker, recortando y
     * reencodando dentro de la petición. Con una docena de fotografías por
     * página eso agotaba la cuota de CPU del plan y devolvía el error 1102 de
     * Cloudflare. Ese camino ya no existe, así que tampoco puede volver el
     * error; y de paso el sitio deja de depender de que estén activadas las
     * Transformaciones de Imagen en el panel.
     *
     * Con `loader: "custom"` sobran los ajustes del optimizador que había aquí
     * —`formats`, `qualities`, `localPatterns`, `minimumCacheTTL`—: ninguno se
     * aplica a un archivo estático. El formato y la calidad los decide el
     * script; la caché, `public/_headers`.
     */
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",

    /**
     * Anchos del `srcset`. Next los saca de `deviceSizes ∪ imageSizes`, así
     * que se reparte `ANCHOS` entre las dos listas y el conjunto queda
     * exactamente igual al que el script escribió en disco. Si aquí apareciera
     * un ancho que el script no genera, esa variante daría 404.
     */
    deviceSizes: ANCHOS.filter((ancho) => ancho >= 640),
    imageSizes: ANCHOS.filter((ancho) => ancho < 640),
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
