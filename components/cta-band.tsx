import { ArrowLink } from "@/components/ui/arrow-link";
import { Reveal } from "@/components/ui/reveal";
import { cta } from "@/lib/site";

/** Cierre de las páginas interiores. Una línea, un enlace. */
export function CtaBand({
  title = "¿Tienes un proyecto en mente?",
  text = "Escríbenos con las medidas, el uso y el espacio. Te respondemos con una propuesta.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-ink text-paper">
      <div className="wrap grid gap-x-8 gap-y-10 py-20 md:grid-cols-12 md:py-28">
        <Reveal className="md:col-span-7">
          <h2 className="type-h2">{title}</h2>
          <p className="type-body mt-6 max-w-md text-silver">{text}</p>
        </Reveal>
        <Reveal delay={120} className="md:col-span-4 md:col-start-9 md:self-end">
          <ArrowLink href={cta.href} tone="light">
            {cta.label}
          </ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}
