"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/lib/services";

/**
 * Listado editorial de servicios. En pantallas grandes, señalar una fila cambia
 * la fotografía del panel derecho; el cambio es un fundido, sin movimiento.
 * En móvil la lista funciona sola, sin fotografía.
 */
export function ServicesList() {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-16 grid gap-x-8 md:mt-24 lg:grid-cols-12">
      <ul className="lg:col-span-7">
        {services.map((service, index) => (
          <Reveal
            as="li"
            key={service.slug}
            delay={Math.min(index, 4) * 70}
            className="border-t border-rule last:border-b"
          >
            <Link
              href={`/servicios#${service.slug}`}
              className="group grid grid-cols-[3rem_1fr] items-baseline gap-x-4 py-8 md:grid-cols-[5rem_1fr] md:py-10"
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span className="type-label text-graphite">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="type-h3 block transition-transform duration-500 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                  {service.title}
                </span>
                <span className="type-body mt-3 block max-w-md text-graphite">
                  {service.summary}
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="hidden lg:col-span-5 lg:col-start-8 lg:block"
      >
        <div className="sticky top-32 aspect-[4/5] w-full overflow-hidden bg-bone">
          {services.map((service, index) => (
            <Image
              key={service.slug}
              src={service.image.src}
              alt=""
              fill
              sizes="40vw"
              className={`object-cover transition-opacity duration-500 ease-out ${
                index === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
