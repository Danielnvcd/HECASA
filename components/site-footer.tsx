import Link from "next/link";
import { ContactValue } from "@/components/contact-value";
import { Logo } from "@/components/logo";
import { contact, nav, site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="wrap py-16 md:py-24">
        <div className="grid gap-y-14 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-5">
            <Logo size="lg" />
            <p className="type-body mt-6 max-w-xs text-silver">{site.tagline}</p>
          </div>

          <nav aria-label="Navegación del pie de página" className="md:col-span-3">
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

          <div className="md:col-span-4">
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
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-rule-dark pt-8 md:mt-24 md:flex-row md:items-center md:justify-between">
          <p className="type-label text-silver">
            © {year} {site.name}
          </p>
          <p className="type-label text-silver">Carpintería · Puebla, México</p>
        </div>
      </div>
    </footer>
  );
}
