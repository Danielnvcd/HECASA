"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { Logo } from "@/components/logo";
import { contact, cta, isPlaceholder, nav } from "@/lib/site";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Un clic normal: sin modificadores y con el botón principal. */
function esClicSimple(event: MouseEvent) {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Con el menú abierto se bloquea el scroll y se atiende la tecla Escape.
  useEffect(() => {
    if (!open) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  /**
   * Cuando el enlace apunta a la ruta en la que ya estás, el router no navega
   * y la página se queda donde estaba: el logo y el «Inicio» de la portada
   * parecían no responder. Se sube a mano en ese caso.
   */
  const alNavegar = useCallback(
    (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      setOpen(false);
      if (pathname !== href || !esClicSimple(event)) return;
      event.preventDefault();
      window.scrollTo({ top: 0 });
    },
    [pathname],
  );

  return (
    <header className="sticky top-0 z-50 bg-ink text-paper">
      {/* En el teléfono son dos cosas en los extremos y basta con `justify-between`.
          En escritorio hay tres, y ahí `justify-between` repartía el sobrante
          entre ellas: la navegación quedaba donde la dejaran los anchos del
          logotipo y de la llamada, nunca en el centro. Con tres columnas
          —`1fr auto 1fr`— la del medio queda centrada en el header pase lo que
          pase, y las de los lados se reparten el resto por igual. */}
      <div className="wrap flex h-16 items-center justify-between md:grid md:h-24 md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label="HECASA, inicio"
          onClick={alNavegar("/")}
          // `justify-self-start` para que el enlace no se estire a lo ancho de
          // su columna: el área pulsable se queda en el logotipo.
          className="shrink-0 py-2 text-paper md:justify-self-start"
        >
          {/* El enlace ya se anuncia con `aria-label`: la imagen no repite el nombre. */}
          <Logo size="sm" alt="" priority />
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex md:items-center md:gap-10"
        >
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={alNavegar(item.href)}
                className={`type-label border-b pb-1 transition-colors duration-300 ${
                  active
                    ? "border-paper text-paper"
                    : "border-transparent text-silver hover:text-paper"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href={cta.href}
          onClick={alNavegar(cta.href)}
          className="hidden type-label items-baseline gap-3 border-b border-paper pb-1 text-paper transition-colors duration-300 hover:border-silver hover:text-silver md:inline-flex md:justify-self-end"
        >
          {cta.label}
          <span aria-hidden="true">→</span>
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="menu-movil"
          className="type-label -mr-3 px-3 py-4 text-paper md:hidden"
        >
          {open ? "Cerrar" : "Menú"}
        </button>
      </div>

      {open ? (
        <div
          id="menu-movil"
          className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col justify-between overflow-y-auto bg-ink md:hidden"
        >
          <nav aria-label="Navegación principal" className="wrap pt-4">
            <ul>
              {nav.map((item) => (
                <li key={item.href} className="border-t border-rule-dark">
                  <Link
                    href={item.href}
                    onClick={alNavegar(item.href)}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={`type-h3 block py-6 ${
                      isActive(pathname, item.href) ? "text-paper" : "text-silver"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="wrap border-t border-rule-dark py-8">
            <Link
              href={cta.href}
              onClick={alNavegar(cta.href)}
              className="type-label inline-flex items-baseline gap-3 border-b border-paper pb-2 text-paper"
            >
              {cta.label}
              <span aria-hidden="true">→</span>
            </Link>
            {!isPlaceholder(contact.email.value) ? (
              <p className="type-body mt-8 break-words text-silver">
                <a href={contact.email.href(contact.email.value)}>
                  {contact.email.value}
                </a>
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </header>
  );
}
