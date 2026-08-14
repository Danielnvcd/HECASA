import { ContactForm } from "@/components/contact-form";
import { ContactValue } from "@/components/contact-value";
import { SectionHeader } from "@/components/ui/section-header";
import { contact } from "@/lib/site";

const items = [contact.whatsapp, contact.phone, contact.email];

export function ContactSection({
  as = "h2",
  id = "contacto",
}: {
  as?: "h1" | "h2";
  id?: string;
}) {
  return (
    <section id={id} className="bg-ink text-paper">
      <div className="wrap flex min-h-[calc(100svh-4rem)] flex-col justify-center py-24 md:min-h-[calc(100svh-6rem)] md:py-32">
        <SectionHeader
          tone="light"
          as={as}
          label="Contacto"
          title="Hablemos de tu proyecto."
          lead="Cuéntanos qué necesitas y nos pondremos en contacto contigo."
        />

        <div className="mt-16 grid gap-x-8 gap-y-16 md:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <dl className="border-t border-rule-dark">
              {items.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-6 border-b border-rule-dark py-5"
                >
                  <dt className="type-label text-silver">{item.label}</dt>
                  <dd className="type-body text-right">
                    <ContactValue field={item} />
                  </dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-6 border-b border-rule-dark py-5">
                <dt className="type-label text-silver">Taller</dt>
                <dd className="type-body text-right">
                  <ContactValue field={contact.address} />
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-rule-dark py-5">
                <dt className="type-label text-silver">Zona</dt>
                <dd className="type-body text-right">Puebla, México</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
