import { Reveal } from "@/components/ui/reveal";
import { faq } from "@/lib/faq";

/**
 * Mismo patrón de lista que los principios y el proceso: línea, pregunta y
 * respuesta. Sin desplegables: el texto se queda visible.
 *
 * Es una decisión, no un descuido. Un acordeón esconde la respuesta detrás de
 * un clic, y tanto quien lee en diagonal como los rastreadores que extraen
 * respuestas se quedan con el titular. Aquí lo que importa es justamente el
 * cuerpo.
 */
export function FaqList() {
  return (
    <dl className="mt-16 md:mt-20">
      {faq.map((item, index) => (
        <Reveal
          key={item.question}
          delay={Math.min(index, 4) * 70}
          className="border-t border-rule last:border-b"
        >
          <div className="grid gap-y-4 py-10 md:grid-cols-12 md:gap-x-8 md:py-12">
            <dt className="type-h3 md:col-span-5">{item.question}</dt>
            <dd className="type-body max-w-xl text-graphite md:col-span-7">
              {item.answer}
            </dd>
          </div>
        </Reveal>
      ))}
    </dl>
  );
}
