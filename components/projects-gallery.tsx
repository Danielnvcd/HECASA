import { ProjectFigure } from "@/components/project-figure";
import { Reveal } from "@/components/ui/reveal";
import type { Project, Shape } from "@/lib/projects";

/**
 * Ritmo de la galería: cada posición tiene ancho, proporción y desfase propios.
 * El patrón se repite cada seis proyectos, así que la composición sigue
 * funcionando al agregar trabajo nuevo.
 *
 * Dos de cada seis posiciones son verticales, que es la proporción en la que
 * llegan las fotografías del taller: casi todas son horizontales, y forzar una
 * horizontal dentro de un contenedor vertical recorta el mueble por los
 * costados justo donde termina. `lib/projects.ts` está ordenado para que los
 * trabajos con fotografía vertical caigan en estas dos posiciones.
 */
const rhythm: { className: string; shape: Shape; sizes: string }[] = [
  {
    className: "lg:col-span-7",
    shape: "landscape",
    sizes: "(min-width: 1024px) 58vw, 100vw",
  },
  {
    className: "lg:col-span-4 lg:col-start-9 lg:mt-40",
    shape: "portrait",
    sizes: "(min-width: 1024px) 33vw, 100vw",
  },
  {
    className: "lg:col-span-5 lg:col-start-2",
    shape: "landscape",
    sizes: "(min-width: 1024px) 42vw, 100vw",
  },
  {
    className: "lg:col-span-6 lg:col-start-7 lg:mt-32",
    shape: "wide",
    sizes: "(min-width: 1024px) 50vw, 100vw",
  },
  {
    className: "lg:col-span-4",
    shape: "portrait",
    sizes: "(min-width: 1024px) 33vw, 100vw",
  },
  {
    className: "lg:col-span-6 lg:col-start-7 lg:mt-24",
    shape: "landscape",
    sizes: "(min-width: 1024px) 50vw, 100vw",
  },
];

export function ProjectsGallery({
  projects,
  priorityFirst = false,
}: {
  projects: Project[];
  /** Solo cuando la galería aparece al inicio de la página (índice de proyectos). */
  priorityFirst?: boolean;
}) {
  return (
    <div className="grid items-start gap-x-8 gap-y-20 md:gap-y-28 lg:grid-cols-12">
      {projects.map((project, index) => {
        const position = rhythm[index % rhythm.length];
        return (
          <Reveal
            key={project.slug}
            as="div"
            className={position.className}
            delay={index % 2 === 1 ? 80 : 0}
          >
            <ProjectFigure
              project={project}
              shape={position.shape}
              sizes={position.sizes}
              priority={priorityFirst && index === 0}
            />
          </Reveal>
        );
      })}
    </div>
  );
}
