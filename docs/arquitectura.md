# Arquitectura

## Estructura

```
app/
  layout.tsx            header, footer, tipografía, metadata global, JSON-LD de negocio
  page.tsx              portada
  servicios/            /servicios
  proyectos/            /proyectos y /proyectos/[slug]
  nosotros/             /nosotros
  contacto/             /contacto
  aviso-de-privacidad/  /aviso-de-privacidad
  sitemap.ts robots.ts  SEO técnico
  not-found.tsx         404
  globals.css           sistema visual completo
components/
  site-header · site-footer · hero · services-list · projects-gallery
  project-figure · about-preview · process-steps
  contact-section · contact-form · cta-band · page-intro · logo · contact-value
  ui/  section-header · photo · arrow-link · reveal · json-ld
lib/
  site.ts        datos del negocio, navegación, contacto
  services.ts    servicios y pasos del proceso
  projects.ts    proyectos
  contact.ts     tipos y opciones del formulario
  contact-action.ts  server action del formulario
  rate-limit.ts · monthly-limit.ts  frenos del formulario
  seo.ts         metadata por página y JSON-LD
  images.ts      versión de las fotografías y ruta de la de compartir
  image-widths.mjs   anchos y calidad de lo que se genera
  image-loader.ts    de la fotografía al archivo que se descarga
  image-caps.json    generado: hasta qué ancho llega cada fotografía
scripts/
  imagenes.mjs   genera los WebP al compilar; se lanza solo desde `dev` y `build`
fotos-maestras/  las fotografías: en git, nunca publicadas
marca/logo.png   el logotipo; lo empaqueta Next por import estático
public/images/   lo generado a partir de ellas, más `og/`
public/_headers  caché de lo que Cloudflare sirve sin pasar por el Worker
wrangler.jsonc   configuración del Worker de Cloudflare
open-next.config.ts  adaptación del build de Next.js a Workers
```

Casi todo son Server Components. Solo hay cuatro islas de cliente: el menú móvil
(`site-header`), el cambio de fotografía en servicios (`services-list`), el
formulario (`contact-form`) y la aparición al hacer scroll (`ui/reveal`).

---

## Sistema visual

Todo el sistema está en `app/globals.css`, en un solo lugar:

- **Color**: negro `#0b0b0b`, blanco, y tres grises neutros (`graphite`,
  `silver`, `rule`). No hay un solo color de acento en el proyecto.
- **Tipografía**: Geist, servida localmente por el paquete `geist` (sin llamadas
  a Google Fonts). Una sola familia; el contraste lo dan el tamaño y el peso.
  Escalas: `type-display`, `type-h1`, `type-h2`, `type-h3`, `type-lead`,
  `type-body`, `type-label`, `type-index`.
- **Composición**: `wrap` define el ancho máximo y los márgenes laterales;
  rejilla de 12 columnas; separación entre bloques con líneas de 1px.
- **Sin esquinas redondeadas**: las utilidades de radio están desactivadas en el
  tema (`--radius-*: initial`), así que un `rounded-*` accidental no compila.
- **Movimiento**: tres gestos y ninguno más, todos con la misma curva
  (`cubic-bezier(.22,1,.36,1)`) y duraciones largas.
  1. `.entra` / `.entra-suave` — al cargar: la portada y los h1 suben 14px
     mientras aparecen, escalonados con `.retraso-1…4`. Es CSS puro, funciona
     sin JavaScript.
  2. `[data-reveal]` — al hacer scroll: opacidad y 12px, una sola vez por
     elemento (`components/ui/reveal.tsx`). Las listas se escalonan por índice.
  3. `[data-linea]` — la línea superior de cada sección se traza de izquierda a
     derecha (`<Rule />`).

  Más los cambios de color al pasar el cursor y el fundido de la fotografía en
  la lista de servicios. Nada se repite, nada se mueve solo, no hay parallax.
  Todo se anula con `prefers-reduced-motion`, y el contenido nunca queda oculto
  si no hay JavaScript (`@media (scripting: enabled)`).

---

## SEO

Implementado:

- `title`, `meta description` y canonical por página;
- Open Graph y Twitter Card con imagen propia;
- `sitemap.xml` y `robots.txt` generados desde el código;
- JSON-LD: `LocalBusiness` + `HomeAndConstructionBusiness` en todo el sitio,
  `BreadcrumbList` en las páginas interiores, `ItemList` de servicios,
  `CreativeWork` por proyecto y `ContactPage`;
- un solo `h1` por página, jerarquía `h2`/`h3` coherente, enlaces internos entre
  servicios, proyectos y contacto, y `alt` descriptivo en todas las imágenes;
- páginas estáticas (prerenderizadas) y formatos AVIF/WebP automáticos.

Pendiente, y fuera del código:

1. Publicar con el dominio definitivo y actualizar `NEXT_PUBLIC_SITE_URL`.
2. Dar de alta el perfil de Google Business (es lo que más pesa en las búsquedas
   locales de "carpintería en Puebla").
3. Verificar el sitio en Google Search Console y enviar el sitemap.
4. Cuando existan dirección, teléfono y horario reales, cargarlos en
   `lib/site.ts`: el JSON-LD de negocio local los declara solo.

---

## Accesibilidad

HTML semántico, enlace para saltar al contenido, navegación completa por teclado
con foco visible, `aria-current` en la página activa, menú móvil que responde a
Escape, etiquetas reales en todos los campos del formulario, errores asociados
con `aria-describedby`, mensajes de estado en una región `aria-live` y contraste
por encima de 4.5:1 en texto (negro sobre blanco, blanco y `silver` sobre negro).
