import { Reveal } from "@/components/ui/reveal";
import { process } from "@/lib/services";

/** Cuatro pasos separados por líneas, que entran escalonados. Sin tarjetas. */
export function ProcessSteps() {
  return (
    <ol className="mt-16 md:mt-24">
      {process.map((step, index) => (
        <Reveal
          as="li"
          key={step.step}
          delay={index * 80}
          className="border-t border-rule last:border-b"
        >
          <div className="grid gap-y-4 py-10 md:grid-cols-12 md:gap-x-8 md:py-14">
            <p className="type-index text-graphite md:col-span-2">{step.step}</p>
            <h3 className="type-h3 md:col-span-4">{step.title}</h3>
            <p className="type-body max-w-md text-graphite md:col-span-6">
              {step.body}
            </p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
