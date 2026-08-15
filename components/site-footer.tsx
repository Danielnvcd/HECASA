import Link from "next/link";
import { ContactValue } from "@/components/contact-value";
import { Logo } from "@/components/logo";
import { contact, location, nav, site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="wrap py-12 md:py-24">
        {/* En el teléfono los cuatro bloques en fila hacían un pie de tres
            pantallas. «Navegación» y «Contacto» son listas estrechas, así que
            ahí van a dos columnas; la marca y el mapa siguen a todo el ancho. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-x-8 md:gap-y-14">
          <div className="col-span-2 md:col-span-6 lg:col-span-4">
            <Logo size="lg" />
            <p className="type-body mt-6 max-w-xs text-silver">{site.tagline}</p>
          </div>

          <nav
            aria-label="Navegación del pie de página"
            className="md:col-span-3 lg:col-span-2"
          >
            <h2 className="type-label text-silver">Navegación</h2>
            {/* Los enlaces llevan relleno propio en lugar de separación entre
                elementos: así cada uno es una franja tocable de unos 40 px y no
                un renglón de 22. El ritmo visual queda casi igual porque el
                relleno sustituye al hueco que había. */}
            <ul className="mt-3 space-y-1 md:mt-4">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="type-body inline-block border-b border-transparent py-2 transition-colors duration-300 hover:border-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="type-label text-silver">Contacto</h2>
            {/* En dos columnas la caja se estrecha y un correo no cabe de una
                pieza: se le deja partir antes que desbordar. */}
            <ul className="mt-4 space-y-3 break-words md:mt-6">
              <li className="type-body">
                <ContactValue field={contact.whatsapp} />
              </li>
              <li className="type-body">
                <ContactValue field={contact.phone} />
              </li>
              <li className="type-body">
                <ContactValue field={contact.email} />
              </li>
              <li className="type-body text-silver">Puebla, México</li>
            </ul>
          </div>

          {/* Ubicación del taller. Es la única petición a un servidor externo
              del sitio, y carga en diferido. */}
          <div className="col-span-2 md:col-span-6 lg:col-span-3">
            <h2 id="ubicacion" className="type-label text-silver">
              Ubicación
            </h2>
            <div className="mt-4 h-[140px] w-full bg-ink-soft md:mt-6 md:h-[160px]">
              <iframe
                src={location.embed}
                title="Ubicación del taller de HECASA en Google Maps"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full border-0"
              />
            </div>
            <a
              href={location.directions}
              target="_blank"
              rel="noreferrer"
              className="type-label toque mt-5 inline-flex items-baseline gap-3 border-b border-paper pb-2 transition-colors duration-300 hover:border-silver hover:text-silver"
            >
              Cómo llegar
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-rule-dark pt-6 md:mt-24 md:flex-row md:items-center md:justify-between md:pt-8">
          <p className="type-label text-silver">
            © {year} {site.name}
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link
              href="/aviso-de-privacidad"
              className="type-label toque border-b border-transparent text-silver transition-colors duration-300 hover:border-silver hover:text-paper"
            >
              Aviso de privacidad
            </Link>
            <p className="type-label text-silver">
              Herrería y carpintería · Puebla, México
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
