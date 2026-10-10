import Image from "next/image";
import Link from "next/link";
import { foto } from "@/lib/images";
import type { Project, Shape } from "@/lib/projects";

const shapeClass: Record<Shape, string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[3/2]",
  wide: "aspect-[16/9]",
  square: "aspect-square",
};

type ProjectFigureProps = {
  project: Project;
  /** Permite componer la galería con proporciones distintas por posición. */
  shape?: Shape;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

export function ProjectFigure({
  project,
  shape,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  className = "",
}: ProjectFigureProps) {
  return (
    <article className={className}>
      <Link href={`/proyectos/${project.slug}`} className="group block">
        <figure>
          <div
            className={`relative w-full overflow-hidden bg-bone ${shapeClass[shape ?? project.cover.shape]}`}
          >
            <Image
              src={foto(project.cover.src)}
              alt={project.cover.alt}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
          <figcaption className="mt-5 flex items-baseline justify-between gap-6 border-t border-rule pt-4">
            <span>
              <span className="type-h3 block group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[6px]">
                {project.title}
              </span>
              {/* El tipo de trabajo dice más que la ubicación, que es casi
                  siempre la misma. La ficha del proyecto la sigue mostrando. */}
              <span className="type-label mt-3 block text-graphite">
                {project.category}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="type-label text-graphite transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            >
              →
            </span>
          </figcaption>
        </figure>
      </Link>
    </article>
  );
}
