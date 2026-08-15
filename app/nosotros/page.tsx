import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { PageIntro } from "@/components/page-intro";
import { JsonLd } from "@/components/ui/json-ld";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Nosotros · Taller de herrería y carpintería en Puebla",
  description:
    "HECASA es un taller de herrería y carpintería en Puebla. Fabricamos por encargo, del levantamiento en sitio a la instalación.",
  path: "/nosotros",
});

/**
 * Los datos que HECASA aún no ha confirmado quedan como marcadores entre
 * corchetes. No se inventan años de experiencia, clientes ni reconocimientos.
 */
const principios = [
  {
    step: "01",
    title: "Materiales",
    body: "Elegimos la madera, el tablero, el perfil y el herraje según el uso que va a tener la pieza y las condiciones del lugar: humedad si va dentro, intemperie si va fuera. [MATERIALES QUE TRABAJAMOS]",
  },
  {
    step: "02",
    title: "Fabricación",
    body: "Se corta, se arma y se suelda en nuestro taller. Trabajar con medidas propias, y no con módulos de catálogo, es lo que permite que la pieza cierre contra el muro sin remates improvisados.",
  },
  {
    step: "03",
    title: "Instalación",
    body: "Instalamos lo que fabricamos. Quien montó la pieza en taller es quien la ajusta en sitio, y eso acorta la lista de detalles pendientes al final de la obra.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      <PageIntro
        label="Nosotros"
        title="Un taller de herrería y carpintería en Puebla"
        lead="Fabricamos por encargo. Cada proyecto se mide, se dibuja y se construye para un espacio concreto."
      />

      <div className="relative aspect-[4/5] w-full bg-bone md:aspect-[16/9]">
        <Image
          src="/images/taller/interior.jpg"
          alt="Interior del taller de herrería y carpintería de HECASA en Puebla"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <section className="wrap py-24 md:py-32">
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-12">
          <p className="type-label text-graphite md:col-span-3">El oficio</p>
          <div className="md:col-span-8 lg:col-span-7">
            <p className="type-lead">
              HECASA es un taller de herrería y carpintería en Puebla. El nombre
              viene del oficio: HErrería y CArpintería. Trabajamos por encargo,
              proyecto por proyecto, sin catálogo fijo: lo que se fabrica depende
              de las medidas del espacio, del uso y del presupuesto de cada
              cliente.
            </p>
            <p className="type-body mt-8 text-graphite">
              El taller viene del oficio de su fundador, Quirino Rivera
              Córdoba, con más de treinta años en el ramo: vivienda en La Vista
              y en Lomas de Angelópolis, y la remodelación del Hotel Royalty,
              en el centro de Puebla. De ahí sale la forma de trabajar de hoy
              —medir en sitio, sostener un plazo, entregar instalado—, y se
              aplica igual a un clóset que a un portón.
            </p>
            <p className="type-body mt-6 text-graphite">
              Trabajamos la madera y el metal para proyectos residenciales y
              comerciales en la ciudad y su zona metropolitana.
            </p>
            <p className="type-body mt-6 text-graphite">
              Tener los dos oficios bajo el mismo techo cambia el resultado. Una
              escalera con estructura metálica y huella de madera, un mueble con
              base de acero o un portón con tablero de madera se resuelven
              completos aquí, sin coordinar dos talleres ni repartir culpas por un
              ajuste de milímetros.
            </p>
            <p className="type-body mt-6 text-graphite">
              El trabajo empieza en el sitio, con el levantamiento de medidas, y
              termina en el mismo lugar, con la instalación. Entre una cosa y otra
              hay dibujo, corte, armado, soldadura, ajuste de herrajes y acabado;
              ningún paso se resuelve por teléfono.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="como-trabajamos" className="wrap pb-24 md:pb-32">
        <SectionHeader
          id="como-trabajamos"
          label="Criterio"
          title="Cómo trabajamos"
        />
        <ol className="mt-16 md:mt-20">
          {principios.map((item, index) => (
            <Reveal
              as="li"
              key={item.step}
              delay={index * 80}
              className="border-t border-rule last:border-b"
            >
              <div className="grid gap-y-4 py-10 md:grid-cols-12 md:gap-x-8 md:py-14">
                <p className="type-index text-graphite md:col-span-2">{item.step}</p>
                <h3 className="type-h3 md:col-span-4">{item.title}</h3>
                <p className="type-body max-w-md text-graphite md:col-span-6">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="wrap pb-24 md:pb-32">
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-12">
          <Reveal as="figure" className="md:col-span-7">
            <Photo
              src="/images/taller/proceso.jpg"
              alt="Carpintero de HECASA ajustando una pieza de madera en el taller"
              shape="landscape"
              sizes="(min-width: 768px) 58vw, 100vw"
            />
          </Reveal>
          <Reveal as="figure" className="md:col-span-4 md:col-start-9 md:mt-24">
            <Photo
              src="/images/taller/herramienta.jpg"
              alt="Herramienta de taller sobre el banco de trabajo"
              shape="portrait"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
          </Reveal>
        </div>
      </section>

      <CtaBand title="Cuéntanos qué necesitas." />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Nosotros", path: "/nosotros" },
        ])}
      />
    </>
  );
}
