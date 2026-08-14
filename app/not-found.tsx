import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/arrow-link";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60svh] flex-col justify-center py-24">
      <p className="type-label text-graphite">Error 404</p>
      <h1 className="type-h1 mt-8 max-w-[16ch]">
        Esta página no existe o cambió de dirección
      </h1>
      <div className="mt-12 flex flex-wrap gap-x-12 gap-y-6">
        <ArrowLink href="/">Volver al inicio</ArrowLink>
        <ArrowLink href="/proyectos">Ver proyectos</ArrowLink>
      </div>
    </section>
  );
}
