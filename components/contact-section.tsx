import { ContactForm } from "@/components/contact-form";
import { ContactValue } from "@/components/contact-value";
import { SectionHeader } from "@/components/ui/section-header";
import { contact } from "@/lib/site";

const items = [contact.email];

export function ContactSection({
  as = "h2",
  id = "contacto",
}: {
  as?: "h1" | "h2";
  id?: string;
}) {
  /**
   * El mismo bloque sirve para dos cosas, y el aire de arriba no puede ser el
   * mismo en ambas: en la portada es una sección más y ese respiro la separa de
   * la anterior, pero en `/contacto` es lo primero tras el header y sobra.
   *
   * `as="h1"` ya distingue los dos usos —solo la página de contacto abre con el
   * encabezado de nivel 1—, así que se reutiliza en vez de añadir otra opción.
   * Al abrir página, el relleno iguala al de `page-intro`, que es lo que usan
   * las demás, y se renuncia al alto mínimo de pantalla: centrar el contenido
   * en un bloque más alto que él solo añadía un hueco bajo el header.
   *
   * Se cae también la línea divisoria del encabezado. Aquí la sección comparte
   * el negro del header, así que no hay dos bloques que separar: la raya se
   * quedaba flotando bajo la navegación sin nada encima.
   */
  const abrePagina = as === "h1";

  return (
    <section id={id} className="bg-ink text-paper">
      <div
        className={`wrap flex flex-col ${
          abrePagina
            ? "pt-10 pb-24 md:pt-14 md:pb-32"
            : "min-h-[calc(100svh-4rem)] justify-center pt-24 pb-24 md:min-h-[calc(100svh-6rem)] md:pt-32 md:pb-32"
        }`}
      >
        <SectionHeader
          tone="light"
          as={as}
          rule={!abrePagina}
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
                <dt className="type-label text-silver">Horario</dt>
                <dd className="type-body text-right">
                  <ContactValue field={contact.hours} />
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-rule-dark py-5">
                <dt className="type-label text-silver">Zona</dt>
                <dd className="type-body text-right">
                  Puebla y zona metropolitana
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
