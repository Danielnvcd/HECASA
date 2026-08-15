import Link from "next/link";
import { ContactValue } from "@/components/contact-value";
import { Logo } from "@/components/logo";
import { contact, location, nav, site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="wrap py-16 md:py-24">
        <div className="grid gap-y-14 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-6 lg:col-span-4">
            <Logo size="lg" />
            <p className="type-body mt-6 max-w-xs text-silver">{site.tagline}</p>
          </div>

          <nav
            aria-label="Navegación del pie de página"
            className="md:col-span-3 lg:col-span-2"
          >
            <h2 className="type-label text-silver">Navegación</h2>
            <ul className="mt-6 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="type-body border-b border-transparent transition-colors duration-300 hover:border-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="type-label text-silver">Contacto</h2>
            <ul className="mt-6 space-y-3">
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
          <div className="md:col-span-6 lg:col-span-3">
            <h2 id="ubicacion" className="type-label text-silver">
              Ubicación
            </h2>
            <div className="mt-6 h-[160px] w-full bg-ink-soft">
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
              className="type-label mt-5 inline-flex items-baseline gap-3 border-b border-paper pb-2 transition-colors duration-300 hover:border-silver hover:text-silver"
            >
              Cómo llegar
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-rule-dark pt-8 md:mt-24 md:flex-row md:items-center md:justify-between">
          <p className="type-label text-silver">
            © {year} {site.name}
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link
              href="/aviso-de-privacidad"
              className="type-label border-b border-transparent text-silver transition-colors duration-300 hover:border-silver hover:text-paper"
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
