# HECASA

Sitio web de HECASA, herrería y carpintería a medida en Puebla, México.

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
npm run cf:preview    # vista previa en el runtime de Cloudflare Workers
npm run cf:deploy     # compila y publica en Cloudflare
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

### 4. Aviso de privacidad — revisar antes de publicar

Está en `/aviso-de-privacidad`, enlazado desde el pie de página y desde el
formulario. Se redactó conforme a la LFPDPPP y a partir de lo que el sitio hace
de verdad: el formulario recaba nombre, teléfono, correo y la descripción del
proyecto, y no hay analítica ni cookies propias.

Dos cosas antes de darlo por bueno:

1. **Completar `[EMAIL]` y `[DIRECCION]`** en `lib/site.ts`. Sin un correo real
   no se pueden ejercer los derechos ARCO, que es justo lo que la ley obliga a
   garantizar.
2. **Que lo revise quien lleve lo legal de HECASA.** El texto es una base
   honesta y ajustada al sitio, no un dictamen jurídico.

La fecha de última actualización es la constante `actualizado` en
`app/aviso-de-privacidad/page.tsx`; hay que cambiarla al editar el texto.

### 5. Fotografías

Casi todas las fotografías del sitio son reales. Siguen siendo provisionales
—gris neutro con la ruta impresa encima— las dos de herrería
(`servicios/herreria-y-estructuras.jpg` y
`servicios/puertas-portones-y-barandales.jpg`) y `taller/proceso.jpg`, porque de
eso todavía no hay ninguna fotografía.

| Carpeta                       | Contenido                        | Proporción     |
| ----------------------------- | -------------------------------- | -------------- |
| `public/images/hero/`         | portada                          | horizontal 3:2 |
| `public/images/servicios/`    | una por servicio                 | vertical 4:5   |
| `public/images/proyectos/…/`  | portada (`01`) y galería de cada proyecto | según `lib/projects.ts` |
| `public/images/taller/`       | pieza en proceso, en la portada  | vertical 4:5   |
| `public/images/og/`           | imagen para redes sociales       | 1200 × 630     |

#### Cómo entra una fotografía nueva

**Sobrescribir el archivo de `public/images/` respetando el nombre, y subir
`versionFotos` en `lib/images.ts`.** Son los dos pasos, y el segundo no es
opcional: sin él la fotografía nueva puede tardar hasta un año en verse.

Las fotografías se cachean durante un año, y eso es lo que evita que cada visita
obligue al Worker a reoptimizarlas —lo que agota la cuota de CPU del plan y
devuelve el error 1102 de Cloudflare—. Se puede cachear tanto porque la ruta
lleva la versión pegada (`?v=N`): subir ese número convierte cada fotografía en
una dirección nueva, el caché viejo deja de usarse solo y no hay que purgar nada
en el panel. Vale para todas a la vez, aunque solo se haya cambiado una.

Lo único que hay que respetar es la proporción de la tabla de arriba —o la que
declare el `shape` del proyecto en `lib/projects.ts`—, porque el contenedor no
se adapta: si la fotografía llega con otra forma, el navegador la recorta por el
centro y el encuadre lo decide él. Conviene recortarla antes, y guardarla con el
lado largo alrededor de 3000 px y calidad alta: esos archivos no son lo que
descarga el visitante, sino el maestro del que `next/image` saca cada variante.

Recomendaciones para lo que se fotografíe de aquí en adelante: proyecto
terminado y ordenado, buena luz, sin marcas de agua ni filtros de color, y **el
archivo original**. Una fotografía que pasó por WhatsApp llega a menos de la
mitad de esa resolución y ya no se puede recuperar: de eso vienen las pocas
imágenes del sitio que se ven blandas, a las que se les oscureció la orilla para
disimularlo.

#### Calidad

Los archivos de `public/images/` son el maestro, no lo que descarga el
visitante: `next/image` saca de ellos cada variante en el borde. Por eso el lado
largo es mayor que cualquier contenedor —una pantalla de 2x lo necesita— y por
eso su peso no le cuesta nada a quien visita el sitio.

La calidad del reencode está en `lib/images.ts`, y tiene que seguir declarada en
`images.qualities` de `next.config.ts`: el optimizador rechaza cualquier calidad
que no esté en esa lista.

### 6. Dominio y correo — `.env.local`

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

## Los dos oficios

El nombre lo dice: **HE**rrería y **CA**rpintería. Los dos trabajos pesan igual
en el sitio y aparecen en ese orden, como en el logotipo.

Dónde queda reflejado, por si hay que ajustar el equilibrio entre uno y otro:

| Dónde | Qué |
| --- | --- |
| `lib/site.ts` | `tagline` y `description` del negocio |
| `lib/services.ts` | los ocho servicios: cinco de carpintería, dos de herrería y uno mixto |
| `lib/projects.ts` | ocho proyectos de muestra, dos de ellos de metal |
| `components/hero.tsx` | h1 de la portada y su bajada |
| `app/nosotros/page.tsx` | el origen del nombre y el texto del taller |
| `lib/seo.ts` | `knowsAbout` del JSON-LD |
| metadata de cada página | title y description |

Las palabras clave locales cubren ahora los dos oficios: *herrería en Puebla*,
*carpintería en Puebla*, *muebles a medida*, *cocinas integrales*, *closets*,
*portones*, *barandales* y *estructuras metálicas*.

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

## Despliegue en Cloudflare

El sitio corre en **Cloudflare Workers** con el adaptador
[@opennextjs/cloudflare](https://opennext.js.org/cloudflare). Las 19 páginas
están generadas al compilar y se sirven como archivos estáticos; el Worker solo
entra para dos cosas: el Server Action del formulario y la optimización de
imágenes de `next/image`.

### Primera vez

```bash
npx wrangler login
```

### Probar en local, en el runtime de Workers

```bash
cp .dev.vars.example .dev.vars   # solo la primera vez
npm run cf:preview               # http://localhost:8787
```

No es lo mismo que `npm run dev`: esto corre el código ya adaptado, sobre el
mismo motor que usa Cloudflare. Es donde conviene comprobar el formulario antes
de publicar.

### Publicar

```bash
NEXT_PUBLIC_SITE_URL=https://hecasa.mx npm run cf:deploy
```

`NEXT_PUBLIC_SITE_URL` se incrusta al compilar: si se pone después como secreto
no sirve de nada, y el sitio quedará con las URL canónicas mal.

### Secretos del formulario

Se cargan una vez y quedan guardados en Cloudflare, fuera del repositorio:

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put CONTACT_TO_EMAIL
npx wrangler secret put CONTACT_FROM_EMAIL
```

Mientras falte alguno, el formulario avisa al visitante de que el envío no está
disponible; no finge haber recibido la solicitud.

### Dominio propio

Al contratarlo, descomentar `routes` en `wrangler.jsonc` (el dominio tiene que
estar en la misma cuenta de Cloudflare) o asignarlo desde el panel del Worker.
Después, volver a desplegar con el `NEXT_PUBLIC_SITE_URL` correcto.

### Imágenes

`wrangler.jsonc` declara el binding `IMAGES`, que es lo que permite que
`next/image` optimice en el borde. Requiere tener activadas las
**Transformaciones de Imagen** en el panel de Cloudflare (Images → Transformations).

Si no se activan, las imágenes darían error. La salida es cambiar a servirlas sin
optimizar, en `next.config.ts`:

```ts
images: { unoptimized: true }
```

Funciona, pero descarga el archivo maestro completo, que ronda los 3000 px de
lado largo y hasta un mega y medio por fotografía. Con este material conviene
activar las transformaciones; si no se van a activar, hay que volver a guardar
las fotografías de `public/images` a un lado más corto y con menos calidad.

### Tamaño

Última medición: **5.29 MB de subida, 1.09 MB comprimido**. El límite del plan
gratuito son 3 MB comprimidos, así que hay margen de sobra.

Para medirlo sin publicar nada:

```bash
npx wrangler deploy --dry-run
```

---

## Seguridad

### Formulario de contacto

Es lo único del sitio que acepta datos de fuera, así que lleva cuatro capas
antes de enviar nada:

| Capa | Qué hace |
| --- | --- |
| Campo trampa | un campo oculto que solo rellenan los bots; si viene lleno, se responde "gracias" y no se envía nada |
| Límite de ráfaga | **3 envíos cada 60 segundos**, con el limitador nativo de Cloudflare (binding `CONTACTO_POR_IP`). No se guarda ninguna IP: el conteo lo lleva el borde |
| Límite mensual | **3 envíos cada 30 días**, en KV (binding `CONTACTO_MENSUAL`). Aquí sí hay algo guardado: un hash SHA-256 de la IP con sal, nunca la IP en claro, y cada entrada caduca sola a los 30 días. Solo descuenta si el correo llegó a salir, para que un campo mal puesto no gaste intento. Ver `lib/monthly-limit.ts` |
| Validación | formato y longitud máxima de cada campo (nombre 80, teléfono 25, correo 120, mensaje 2000). El tipo de proyecto se contrasta con una lista blanca |
| Limpieza | se quitan saltos de línea y caracteres de control del asunto del correo, que es el vector clásico de inyección de cabeceras |

Comprobado en el runtime de Workers: los tres primeros envíos pasan y el cuarto
responde "Recibimos varias solicitudes desde esta conexión".

Si el límite se queda corto, la siguiente capa está fuera del código: una regla
de **Rate Limiting del WAF** en el panel de Cloudflare, que permite ventanas más
largas (por hora o por día) y actúa antes de que la petición llegue al Worker.

### Secretos

```bash
npx wrangler secret put RESEND_API_KEY
```

**No pongas la clave real en `.env` si vas a desplegar.** Se comprobó que el
adaptador hornea las variables de entorno del momento de compilar dentro de
`worker.js`, que es el archivo que se sube: una clave puesta en `.env` acabaría
incrustada en el bundle desplegado.

Hay dos vías por las que se filtraba: las variables horneadas en `worker.js` y una copia del propio archivo `.env` dentro de `.open-next/server-functions/`. Por eso `npm run cf:build` vacía las tres variables antes de compilar y borra esa copia al terminar. En
tiempo de ejecución mandan los secretos de Cloudflare, que se aplican por encima
de lo horneado, así que el formulario funciona igual y no queda ninguna clave en
el paquete. El `.env` sigue sirviendo para `npm run dev`.

Verificado también que `wrangler deploy` no sube el contenido de `.env`: los
únicos bindings del Worker son `IMAGES`, `CONTACTO_POR_IP`, `CONTACTO_MENSUAL` y
`ASSETS`.

### Cabeceras

Se declaran dos veces, y tienen que decir lo mismo: en `next.config.ts` para lo
que responde el Worker, y en `public/_headers` para los archivos que Cloudflare
sirve directamente sin pasar por él.

`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`,
`Referrer-Policy`, `Permissions-Policy` y `Strict-Transport-Security`.

Sobre la CSP: `script-src` lleva `'unsafe-inline'` porque Next.js inserta
scripts en línea para hidratar. Lo correcto sería un nonce por respuesta, pero
eso exige middleware y volvería dinámicas todas las páginas, que es justo lo que
hace barato y rápido a este sitio. Como no hay contenido de terceros ni entrada
de usuario que se imprima en pantalla, la superficie de XSS es casi nula, y la
CSP sigue haciendo lo importante: bloquear scripts de otros dominios, impedir
que el sitio se cargue dentro de un iframe ajeno y limitar a dónde puede
enviarse un formulario. El único externo permitido es el mapa
(`frame-src https://www.google.com`).

### Otras comprobaciones

- `npm audit`: **0 vulnerabilidades**.
- Los Server Actions de Next.js ya validan origen contra host, así que el CSRF
  está cubierto de fábrica.
- Los errores del envío se registran solo en el servidor; al visitante se le
  devuelve un mensaje genérico.
- El sitio no usa cookies propias, ni analítica, ni rastreo.
- `.env` está en `.gitignore`; `.env.example` y `.dev.vars.example` van sin
  valores.
- El binding `global_fetch_strictly_public` hace que las peticiones salientes
  del Worker no puedan alcanzar servicios internos de Cloudflare.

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
  aviso-de-privacidad/  /aviso-de-privacidad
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
