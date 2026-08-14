# HECASA

Sitio web de HECASA, carpintería y mobiliario a medida en Puebla, México.

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4. Sin librerías de UI, sin
animación externa, sin dependencias que no aporten algo al resultado.

---

## Arranque

```bash
npm install
npm run dev        # http://localhost:3000
```

Otros comandos:

```bash
npm run build         # compilación de producción
npm start             # servir la compilación
npm run typecheck     # TypeScript
npm run lint          # ESLint
npm run placeholders  # crea las fotografías provisionales que falten
```

---

## Lo que falta para publicar

El sitio está terminado a nivel de diseño, estructura y código. Lo pendiente es
información que solo HECASA puede dar. Todo lo que aún no existe está escrito
entre corchetes y se ve a simple vista en la página.

### 1. Datos de contacto — `lib/site.ts`

```ts
export const contact = {
  whatsapp: { value: "[WHATSAPP]", … },
  phone:    { value: "[TELEFONO]", … },
  email:    { value: "[EMAIL]", … },
  address:  { value: "[DIRECCION]", … },
  hours:    { value: "[HORARIO]", … },
};
```

Basta sustituir cada `value`. Al hacerlo, y sin tocar nada más:

- el dato deja de mostrarse como texto y se convierte en enlace (`wa.me`, `tel:`,
  `mailto:`) en el pie de página y en la sección de contacto;
- el teléfono aparece también en el menú móvil;
- el dato entra en los datos estructurados de negocio local (JSON-LD).

Mientras siga entre corchetes no se genera ningún enlace ni se declara el dato en
el marcado: el sitio nunca publica un teléfono o una dirección que no existan.

### 2. Textos pendientes

| Marcador                   | Dónde                                        |
| -------------------------- | -------------------------------------------- |
| `[HISTORIA DE HECASA]`     | `components/about-preview.tsx`, `app/nosotros/page.tsx` |
| `[AÑOS DE EXPERIENCIA]`    | `app/nosotros/page.tsx`                      |
| `[MATERIALES QUE TRABAJAMOS]` | `app/nosotros/page.tsx`                   |
| `[MATERIALES]` `[ACABADO]` `[HERRAJES]` `[TIEMPO]` | ficha de cada proyecto en `lib/projects.ts` |

No se inventaron años de experiencia, número de clientes, certificaciones,
premios ni empresas clientes.

### 3. Logotipo — hecho

| Archivo                  | Qué es                                                |
| ------------------------ | ----------------------------------------------------- |
| `public/images/logo.png` | el logotipo (1442 × 551, blanco sobre transparencia). **Es el que se usa.** Para cambiarlo, sustituir este archivo. |
| `app/icon.png`          | favicon: la "H" del logotipo, recortada del mismo archivo, blanca sobre negro |

Tamaños en pantalla (`components/logo.tsx`, constante `sizes`, lo único que hay
que tocar para ajustar su presencia):

- **Header**: 28 px de alto en móvil, 36 px en escritorio.
- **Pie de página**: 48 px en móvil, 56 px en escritorio.

Solo cambia de altura: `w-auto` conserva la proporción exacta (2.617:1) y no
lleva sombras, filtros ni cambios de color. El espacio libre alrededor lo da el
padding del contenedor.

Si se sustituye el archivo por uno con otra proporción, ajustar también la
constante `widths` del mismo componente: es el `sizes` de `next/image`, y sin
él el navegador descarga la imagen completa para dibujarla a 94 px.

Si algún día hay una versión en SVG del logotipo, conviene usarla: se mantiene
nítida a cualquier tamaño y pesa menos. Solo habría que cambiar el `import`.

Está pensado para fondo negro, que es donde el sitio lo usa siempre. Si en algún
momento hace falta sobre fondo claro, conviene pedir la versión en negro del
logotipo en lugar de invertir esta.

> **Nota de contenido**: el logotipo dice *"Herrería y carpintería"*, pero todo
> el texto y el SEO del sitio hablan solo de carpintería, según el brief. Ver
> "Herrería" más abajo.

### 4. Fotografías

Todas las imágenes de `public/images/` son provisionales —gris neutro con la
ruta y el tamaño impresos encima— salvo `logo.png`, que es el archivo real.
**Para sustituir una fotografía basta con sobrescribir el archivo respetando el
nombre.** No hay que tocar el código.

| Carpeta                       | Contenido                        | Proporción     |
| ----------------------------- | -------------------------------- | -------------- |
| `public/images/hero/`         | portada                          | horizontal 3:2 |
| `public/images/servicios/`    | una por servicio                 | vertical 4:5   |
| `public/images/proyectos/…/`  | portada (`01`) y galería de cada proyecto | según `lib/projects.ts` |
| `public/images/taller/`       | taller, proceso, herramienta     | 16:9 y 4:5     |
| `public/images/detalle/`      | detalle macro de madera          | 16:9           |
| `public/images/og/`           | imagen para redes sociales       | 1200 × 630     |

Recomendaciones: fotografía real del trabajo (proyectos terminados, taller,
uniones, acabados), lado largo de 2400 px, sin marcas de agua y sin filtros de
color. El diseño está pensado para que la fotografía mande.

Si se agregan proyectos y hacen falta más archivos provisionales, agregar las
rutas al manifiesto de `scripts/generate-placeholders.mjs` y correr
`npm run placeholders`. El script nunca sobrescribe una imagen existente.

### 5. Dominio y correo — `.env.local`

Copiar `.env.example` a `.env.local` y completar:

```bash
NEXT_PUBLIC_SITE_URL=https://hecasa.mx   # dominio real, sin barra final
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
```

`NEXT_PUBLIC_SITE_URL` alimenta canonical, Open Graph, `sitemap.xml` y
`robots.txt`. **Es lo primero que hay que cambiar al contratar el dominio.**

El formulario envía por [Resend](https://resend.com) mediante su API HTTP (sin
SDK). Mientras falte cualquiera de las tres variables, el formulario le avisa al
visitante que el envío no está disponible y lo remite a WhatsApp o teléfono, en
lugar de dar por recibida una solicitud que nadie leyó. Si se prefiere otro
proveedor, el único lugar a cambiar es `lib/contact-action.ts`.

---

## Herrería

El logotipo de HECASA dice **"Herrería y carpintería"**. El sitio, en cambio,
está escrito y optimizado solo para carpintería: los textos, los seis servicios,
los proyectos y las palabras clave locales (*carpintería en Puebla*, *muebles a
medida*, *cocinas integrales*, *closets*) no mencionan el trabajo en metal.

Es una decisión pendiente, no un olvido. Si HECASA quiere que la herrería
aparezca, lo que habría que tocar:

| Dónde                    | Qué                                                        |
| ------------------------ | ---------------------------------------------------------- |
| `lib/site.ts`            | `tagline` y `description` del negocio                       |
| `lib/services.ts`        | uno o dos servicios de herrería (estructuras, barandales, herrería fina) |
| `lib/projects.ts`        | proyectos de metal, o piezas que combinen madera y metal    |
| `app/page.tsx`, `app/nosotros/page.tsx` | h1, textos de portada y del taller           |
| `lib/seo.ts`             | `knowsAbout` del JSON-LD                                    |
| metadata de cada página  | title y description                                         |

Vale la pena decidirlo antes de publicar: es la clase de cambio que conviene
hacer una vez, y no después de que Google haya indexado el sitio.

---

## Agregar un proyecto

Los proyectos viven en `lib/projects.ts`. Agregar un objeto al arreglo genera
sola la página `/proyectos/<slug>`, su entrada en la galería, sus datos
estructurados y su línea en el sitemap.

```ts
{
  slug: "cocina-en-angelopolis",
  title: "Cocina en Angelópolis",
  location: "Puebla, México",
  category: "Cocinas integrales",
  excerpt: "Una línea que también sirve de meta description.",
  description: ["Primer párrafo.", "Segundo párrafo."],
  details: [{ label: "Materiales", value: "Encino" }],
  cover: { src: "/images/proyectos/cocina-en-angelopolis/01.jpg", alt: "…", shape: "landscape" },
  gallery: [{ src: "…/02.jpg", alt: "…", shape: "portrait" }],
}
```

`shape` acepta `portrait` (4:5), `landscape` (3:2), `wide` (16:9) y `square`.
La galería alterna anchos y desfases por posición, así que la composición sigue
siendo asimétrica sin necesidad de ajustarla a mano.

El texto de muestra de los seis proyectos actuales está para definir la
estructura: hay que sustituirlo por trabajo real.

---

## Estructura

```
app/
  layout.tsx            header, footer, tipografía, metadata global, JSON-LD de negocio
  page.tsx              portada
  servicios/            /servicios
  proyectos/            /proyectos y /proyectos/[slug]
  nosotros/             /nosotros
  contacto/             /contacto
  sitemap.ts robots.ts  SEO técnico
  not-found.tsx         404
  globals.css           sistema visual completo
components/
  site-header · site-footer · hero · services-list · projects-gallery
  project-figure · about-preview · process-steps · detail-band
  contact-section · contact-form · cta-band · page-intro · logo · contact-value
  ui/  section-header · photo · arrow-link · reveal · json-ld
lib/
  site.ts        datos del negocio, navegación, contacto
  services.ts    servicios y pasos del proceso
  projects.ts    proyectos
  contact.ts     tipos y opciones del formulario
  contact-action.ts  server action del formulario
  seo.ts         metadata por página y JSON-LD
public/images/   fotografías
scripts/         generador de imágenes provisionales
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
- **Movimiento**: solo opacidad y 12px de desplazamiento al entrar en pantalla,
  más cambios de color al pasar el cursor. Se anula por completo con
  `prefers-reduced-motion`, y el contenido nunca queda oculto si no hay
  JavaScript (`@media (scripting: enabled)`).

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
