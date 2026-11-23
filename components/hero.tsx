import Image from "next/image";
import { ArrowLink } from "@/components/ui/arrow-link";
import { cta } from "@/lib/site";
import { foto } from "@/lib/images";

/**
 * Portada. El panel negro continúa el header y la fotografía ocupa el resto
 * del ancho. Sin superposiciones de texto sobre la imagen ni degradados.
 *
 * En el teléfono la fotografía va debajo del panel, a todo lo ancho y en 4:3.
 * Antes estaba oculta y el panel ocupaba la pantalla entera, así que la
 * primera imagen de la portada aparecía a unos 3,150 px: casi cuatro pantallas
 * de texto antes de ver un solo mueble, en un taller que vende lo que fabrica.
 * Ahora el panel mide lo que su contenido y la foto empieza dentro de la
 * primera pantalla.
 *
 * Dentro del panel: el antetítulo arriba, la llamada abajo y el mensaje —titular
 * y descripción— centrado en el hueco que queda entre ambos.
 *
 * En `md` la fotografía pasa a 16:10 bajo el panel, y en `lg` a la columna
 * derecha junto a él, con el alto de la pantalla (`svh`, no `vh`: en móvil la
 * barra del navegador aparece y desaparece y con `vh` mediría de más).
 */
export function Hero() {
  return (
    <section className="border-b border-rule">
      <div className="grid lg:min-h-[calc(100svh-6rem)] lg:grid-cols-12">
        <div className="flex flex-col bg-ink px-6 py-14 text-paper md:min-h-0 md:px-10 lg:col-span-5 lg:px-12 lg:py-14 xl:px-16">
          {/* Tres zonas: el antetítulo situa arriba, la llamada cierra abajo y
              el mensaje se centra en lo que queda en medio. El `flex-1` del
              bloque central es lo que empuja a los otros dos a sus extremos. */}
          <p className="entra-suave type-label text-silver">
            Taller de herrería y carpintería · Puebla, México
          </p>

          <div className="flex flex-1 flex-col justify-center py-12">
            <h1 className="entra retraso-1 type-h1 max-w-[14ch] text-balance">
              Herrería y carpintería a medida en Puebla
            </h1>
            <p className="entra retraso-2 type-lead mt-8 max-w-sm text-silver">
              Muebles, cocinas, portones y barandales a medida. Medimos en
              sitio, fabricamos en nuestro taller e instalamos.
            </p>
          </div>

          <div className="entra retraso-3">
            <ArrowLink href={cta.href} tone="light">
              {cta.label}
            </ArrowLink>
          </div>
        </div>

        {/* En escritorio esta fotografía es el elemento más grande de la
            primera pantalla: es la que decide el LCP. Iba en diferido y sin
            precargar, así que el navegador no empezaba a pedirla hasta haber
            leído el HTML entero y comprobado que estaba en pantalla —tarde—.
            Con `preload` (antes `priority`, obsoleto en Next 16) se precarga desde la cabecera.

            En el teléfono también se ve, así que `sizes` declara su ancho
            real en todos los tramos: el 5vw que antes abarataba la precarga
            de una foto oculta ya no tiene razón de ser. */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-bone md:aspect-[16/10] lg:col-span-7 lg:aspect-auto">
          <Image
            /* La misma fotografía que encabeza el proyecto «Librero y
               escritorio en nogal»: es esa pieza, y el `alt` lo dice. Estaba
               duplicada en `fotos-maestras/hero/`, byte a byte, y de ahí salían
               siete archivos más que no aportaban nada. Si algún día la portada
               tiene que cambiar por su cuenta, se le pone maestro propio y se
               cambia esta ruta. */
            src={foto("/images/proyectos/librero-y-escritorio/01")}
            alt="Librero de nogal con escritorio integrado, fabricado por HECASA en Puebla"
            fill
            preload
            sizes="(min-width: 1024px) 58vw, (min-width: 768px) 100vw, 100vw"
            className="entra-imagen object-cover"
          />
        </div>
      </div>
    </section>
  );
}
