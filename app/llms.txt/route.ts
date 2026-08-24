import { faq } from "@/lib/faq";
import { services } from "@/lib/services";
import { projects } from "@/lib/projects";
import { contact, location, openingHours, site, siteUrl } from "@/lib/site";

/**
 * `/llms.txt` — resumen del sitio en texto plano para modelos de lenguaje.
 *
 * Conviene ser honesto sobre lo que esto hace y lo que no. Google ha dicho
 * expresamente que no lo usa para sus funciones de IA, y hoy no hay evidencia
 * de que mejore la posición en ningún buscador. No es un factor de
 * posicionamiento y no hay que venderlo como tal.
 *
 * Se pone igualmente porque cuesta muy poco y sirve donde sí se lee: un
 * asistente al que le pasan la dirección del sitio encuentra aquí, en un solo
 * archivo y sin ruido, quién es el taller, qué hace, dónde y cómo se le
 * contacta. Todo sale de las mismas constantes que alimentan las páginas, así
 * que no puede quedarse desactualizado por su cuenta.
 */

export const dynamic = "force-static";

function construir() {
  const lineas = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Datos del negocio",
    "",
    `- Nombre: ${site.name} (Herrería y Carpintería HECASA)`,
    `- Actividad: taller de herrería y carpintería a medida`,
    `- Dirección: ${contact.address.value}, ${site.locality}, ${site.region}, C.P. ${site.postalCode}, México`,
    `- Zona de servicio: Puebla capital y zona metropolitana, incluidas San Andrés Cholula y San Pedro Cholula`,
    `- Correo: ${contact.email.value}`,
    `- Horario: ${openingHours.texto}. Domingo cerrado.`,
    `- Sitio: ${siteUrl}`,
    `- Ficha en Google Maps: ${location.place}`,
    "",
    "## Servicios",
    "",
    ...services.map((s) => `- ${s.title}: ${s.summary}`),
    "",
    "## Preguntas frecuentes",
    "",
    ...faq.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    "## Páginas",
    "",
    `- [Inicio](${siteUrl}/): presentación del taller.`,
    `- [Servicios](${siteUrl}/servicios): los nueve tipos de trabajo, el proceso y las preguntas frecuentes.`,
    `- [Proyectos](${siteUrl}/proyectos): trabajos realizados, con fotografías.`,
    `- [Nosotros](${siteUrl}/nosotros): historia del taller y forma de trabajar.`,
    `- [Contacto](${siteUrl}/contacto): formulario de cotización y datos de contacto.`,
    "",
    "## Proyectos publicados",
    "",
    ...projects.map((p) => `- [${p.title}](${siteUrl}/proyectos/${p.slug})`),
    "",
  ];

  return lineas.join("\n");
}

export function GET() {
  return new Response(construir(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
