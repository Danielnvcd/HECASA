import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Todas las fotografías son locales (public/images). Si más adelante se sirven
    // desde un CDN o CMS, agregar aquí el dominio en `remotePatterns`.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
