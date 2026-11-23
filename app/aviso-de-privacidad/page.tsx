import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ContactValue } from "@/components/contact-value";
import { JsonLd } from "@/components/ui/json-ld";
import { Reveal } from "@/components/ui/reveal";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { contact, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Aviso de privacidad",
  description:
    "Aviso de privacidad de HECASA: qué datos personales recabamos a través del sitio, para qué los usamos y cómo ejercer los derechos ARCO.",
  path: "/aviso-de-privacidad",
  // Aparecía en Search Console para búsquedas de marca, compitiendo con la
  // portada. Sigue enlazada desde el formulario y el pie, pero fuera del índice.
  noindex: true,
});

/**
 * Aviso de privacidad conforme a la Ley Federal de Protección de Datos
 * Personales en Posesión de los Particulares (LFPDPPP) y su Reglamento.
 *
 * Es un texto base, redactado a partir de lo que el sitio realmente hace: el
 * formulario de contacto recaba nombre, teléfono, correo y la descripción del
 * proyecto, y nada más. No hay analítica, ni publicidad, ni venta de datos.
 *
 * Antes de publicar conviene que lo revise quien lleve lo legal de HECASA, y
 * hay que completar los datos entre corchetes: sin un correo real no se puede
 * ejercer el derecho ARCO, que es justo lo que la ley exige garantizar.
 */
const actualizado = "14 de agosto de 2026";

const secciones = [
  {
    titulo: "Responsable de los datos",
    parrafos: [
      `${site.name}, con domicilio en ${contact.address.value}, ${site.locality}, ${site.region}, C.P. ${site.postalCode}, México, es responsable del tratamiento de los datos personales que nos proporcionas a través de este sitio.`,
    ],
  },
  {
    titulo: "Qué datos recabamos",
    parrafos: [
      "Únicamente los que escribes en el formulario de contacto: nombre, teléfono, correo electrónico (opcional), tipo de proyecto y el mensaje con la descripción de lo que necesitas.",
      "No recabamos datos personales sensibles, ni datos financieros o patrimoniales. Tampoco pedimos identificación oficial ni información de terceros.",
    ],
  },
  {
    titulo: "Para qué los usamos",
    parrafos: [
      "Los datos se usan para una sola cosa: atender tu solicitud. En concreto, para responderte, elaborar la cotización que pides, resolver dudas sobre medidas o materiales y dar seguimiento al proyecto si decides contratarlo.",
      "No usamos tus datos para publicidad, no los incorporamos a listas de difusión y no elaboramos perfiles con ellos.",
    ],
  },
  {
    titulo: "Transferencias",
    parrafos: [
      "No vendemos, cedemos ni transferimos tus datos personales a terceros.",
      "El correo que genera el formulario se entrega mediante un proveedor de envío de correo electrónico, que actúa únicamente como encargado del tratamiento y no puede usar los datos para fines propios. El sitio también incrusta un mapa de Google Maps en el pie de página; al cargarlo, Google puede recabar información de tu navegador conforme a sus propias políticas.",
      "Solo compartiríamos datos sin tu consentimiento en los supuestos del artículo 37 de la Ley, por ejemplo, un requerimiento de autoridad competente.",
    ],
  },
  {
    titulo: "Conservación",
    parrafos: [
      "Conservamos la información el tiempo necesario para atender tu solicitud y, en su caso, durante la vigencia de la relación comercial y el plazo que exijan las obligaciones fiscales y contables aplicables. Después se elimina.",
    ],
  },
  {
    titulo: "Tus derechos (ARCO)",
    parrafos: [
      "Tienes derecho a conocer qué datos tuyos tenemos y para qué los usamos (Acceso); a pedir que se corrijan si son inexactos (Rectificación); a solicitar que los eliminemos cuando consideres que no se requieren (Cancelación); y a oponerte a que se usen para un fin específico (Oposición).",
      "También puedes revocar en cualquier momento el consentimiento que nos diste para tratarlos.",
    ],
  },
  {
    titulo: "Cómo ejercerlos",
    parrafos: [
      "Escríbenos al correo indicado abajo, con tu nombre, un medio para contactarte, la descripción clara de lo que solicitas y los documentos que acrediten tu identidad o la representación legal, si aplica. Te responderemos en un plazo máximo de 20 días hábiles y, de resultar procedente, la solicitud se hará efectiva dentro de los 15 días hábiles siguientes.",
      "El trámite es gratuito. Si no estás conforme con la respuesta, puedes acudir al Instituto Nacional de Transparencia, Acceso a la Información y Protección de Datos Personales (INAI).",
    ],
  },
  {
    titulo: "Cookies y rastreo",
    parrafos: [
      "Este sitio no usa cookies propias, ni analítica, ni píxeles de seguimiento publicitario. El único contenido externo es el mapa del pie de página, que carga desde los servidores de Google.",
    ],
  },
  {
    titulo: "Cambios a este aviso",
    parrafos: [
      "Cualquier modificación se publicará en esta misma página, con la fecha de actualización al pie. Te sugerimos revisarla si vuelves a enviarnos una solicitud tiempo después.",
    ],
  },
];

export default function AvisoDePrivacidadPage() {
  return (
    <>
      <PageIntro
        label="Legal"
        title="Aviso de privacidad"
        lead="Qué datos nos das al escribirnos, para qué los usamos y cómo pedir que los corrijamos o los eliminemos."
      />

      <div className="wrap pb-24 md:pb-32">
        <div className="grid md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-8 lg:col-span-7">
            {secciones.map((seccion, index) => (
              <Reveal
                as="section"
                key={seccion.titulo}
                delay={Math.min(index, 4) * 60}
                className="border-t border-rule py-10 md:py-12"
              >
                <h2 className="type-h3">{seccion.titulo}</h2>
                {seccion.parrafos.map((parrafo, i) => (
                  <p key={i} className="type-body mt-5 text-graphite">
                    {parrafo}
                  </p>
                ))}
              </Reveal>
            ))}

            <div className="border-t border-rule py-10 md:py-12">
              <h2 className="type-h3">Contacto para temas de datos</h2>
              <dl className="mt-6">
                <div className="flex items-baseline justify-between gap-6 border-b border-rule py-4">
                  <dt className="type-label text-graphite">Correo</dt>
                  <dd className="type-body text-right">
                    <ContactValue field={contact.email} />
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 border-b border-rule py-4">
                  <dt className="type-label text-graphite">Domicilio</dt>
                  <dd className="type-body text-right">
                    <ContactValue field={contact.address} />
                  </dd>
                </div>
              </dl>
              <p className="type-label mt-8 text-graphite">
                Última actualización: {actualizado}
              </p>
            </div>
          </div>
        </div>
      </div>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Aviso de privacidad", path: "/aviso-de-privacidad" },
        ])}
      />
    </>
  );
}
