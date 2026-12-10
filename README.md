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

`AGENTS.md` lo escribe `next dev` (Next.js 16.4): avisa a los asistentes de IA
que esta versión de Next.js cambia APIs y convenciones, y que antes de escribir
código consulten la documentación de la versión instalada en
`node_modules/next/dist/docs/`. No se edita a mano: `next dev` lo restaura.

---

## Lo que falta para publicar

El sitio está terminado a nivel de diseño, estructura y código. Lo pendiente es
información que solo HECASA puede dar. Lo que aún no existe sigue escrito entre
corchetes en el código, pero **ya no se ve en la página**: cada lugar lo oculta
o lo deja señalado con un comentario, y el dato aparece solo en cuanto se
escribe el real.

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

| Falta                                  | Dónde va                                     | Cómo se activa |
| -------------------------------------- | -------------------------------------------- | -------------- |
| `[MATERIALES]` `[ACABADO]` `[HERRAJES]` `[TIEMPO]`… | ficha de cada proyecto en `lib/projects.ts` | sustituir el `value`; la ficha filtra con `isPlaceholder()` y la fila aparece sola |
| materiales que trabajamos              | `app/nosotros/page.tsx`, al final del texto de «Materiales» | escribirlo; un comentario marca el sitio |
| materiales y herrajes de closet        | `app/servicios/closets-y-vestidores/page.tsx`, bloque «El mueble» | añadir el párrafo donde dice el comentario |
| rango de precio y tiempo de entrega    | el mismo bloque, después del anterior        | ídem |

No se inventaron años de experiencia, número de clientes, certificaciones,
premios ni empresas clientes.

### 3. Logotipo — hecho

| Archivo                  | Qué es                                                |
| ------------------------ | ----------------------------------------------------- |
| `marca/logo.png`         | el logotipo (480 × 183, blanco sobre transparencia). **Es el que se usa.** Para cambiarlo, sustituir este archivo. Está fuera de `public/` porque entra por import estático: lo empaqueta Next con su hash, y la copia que había en `public/` se subía a Cloudflare sin que nadie la pidiera. |
| `app/icon.png`          | favicon: la "H" del logotipo, recortada del mismo archivo, blanca sobre negro |

Tamaños en pantalla (`components/logo.tsx`, constante `sizes`, lo único que hay
que tocar para ajustar su presencia):

- **Header**: 32 px de alto en móvil, 44 px en escritorio.
- **Pie de página**: 48 px en móvil, 56 px en escritorio.

Solo cambia de altura: `w-auto` conserva la proporción exacta (2.617:1) y no
lleva sombras, filtros ni cambios de color. El espacio libre alrededor lo da el
padding del contenedor.

Si se sustituye el archivo por uno con otra proporción, ajustar las alturas: al
ser `w-auto`, el ancho lo decide la proporción del archivo.

El logotipo va `unoptimized`: son 13 KB dibujados a menos de 150 px, así que no
hay nada que recortar y se sirve tal como lo empaqueta Next, con el hash de
contenido en el nombre. Si se sustituye por uno mucho más pesado, replantearlo.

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

Todas las fotografías del sitio son reales: ya no hay fotos de relleno. Donde
no hay fotografía, no se pone nada:

- **Herrería y estructuras metálicas** y **Puertas, portones y barandales** van
  sin `image` en `lib/services.ts`. En `/servicios` salen como bloque de texto
  a dos columnas, y en la lista de la portada el panel conserva la última
  fotografía mostrada.
- **La sección «Nosotros» de la portada** (`components/about-preview.tsx`) va
  solo con texto.

Cuando lleguen esas fotografías:

1. Dejar el maestro (vertical 4:5) en
   `fotos-maestras/servicios/herreria-y-estructuras.webp`,
   `fotos-maestras/servicios/puertas-portones-y-barandales.webp` o
   `fotos-maestras/taller/proceso.webp`.
2. Para un servicio, volver a declarar `image: { src, alt }` en su entrada de
   `lib/services.ts` (la ruta va sin extensión, p. ej.
   `/images/servicios/herreria-y-estructuras`). Con eso vuelve solo a la
   composición con foto en `/servicios` y en la portada.
3. Para el taller, devolver el `<Photo src="/images/taller/proceso" …>` a
   `components/about-preview.tsx`; el comentario de ese archivo dice cómo.
4. Seguir los pasos de «Cómo entra una fotografía nueva», más abajo.

Las fotografías viven en **`fotos-maestras/`**, no en `public/`. Son el maestro
del que sale todo, y no se publica ninguna: lo que descarga el visitante lo
genera `scripts/imagenes.mjs` al compilar y aparece en `public/images/`.

**Esa carpeta sí va en el repositorio**, y tiene que seguir yendo: Cloudflare
compila desde el clon en cada push, y sin las fotografías el build falla. Son
37 archivos y 10.1 MB.

Lo que no va son las de `fotos-originales/`, que son las mismas sin recortar y
pesan 61 MB.

| Carpeta                        | Contenido                        | Proporción     |
| ------------------------------ | -------------------------------- | -------------- |
| `fotos-maestras/servicios/`    | una por servicio                 | vertical 4:5   |
| `fotos-maestras/proyectos/…/`  | portada (`01`) y galería de cada proyecto | según `lib/projects.ts` |
| `fotos-maestras/taller/`       | pieza en proceso, en la portada (aún no existe) | vertical 4:5   |
| `public/images/og/`            | imagen general para redes sociales | 1200 × 630   |

No hay carpeta `hero/`: la fotografía de la portada es la misma que encabeza el
proyecto «Librero y escritorio en nogal», y estaba duplicada byte a byte. La
portada la toma de ahí (`components/hero.tsx`). Si algún día tiene que cambiar
por su cuenta, se le pone maestro propio y se cambia esa ruta.

Y las tres carpetas de fotos, que es fácil confundirlas:

| Carpeta            | Qué es                                      | ¿En git? | ¿Se publica? |
| ------------------ | ------------------------------------------- | -------- | ------------ |
| `fotos-originales/`| lo que salió de la cámara, sin recortar     | no       | no           |
| `fotos-maestras/`  | recortadas y en WebP; la fuente de todo     | sí       | no           |
| `public/images/`   | lo generado, más `og/hecasa.jpg`            | no (salvo esa) | sí |

#### Cómo entra una fotografía nueva

**Sobrescribir el archivo de `fotos-maestras/` respetando el nombre, subir
`versionFotos` en `lib/images.ts` y volver a compilar.** Son los tres pasos, y
ninguno sobra: sin el segundo la fotografía nueva puede tardar hasta un año en
verse, y sin el tercero no llega a existir el archivo que se descarga.

Ese tercer paso es el que hace el trabajo. `scripts/imagenes.mjs` va enganchado
a `npm run dev` y a `npm run build`, y es incremental: reconoce por fecha y
tamaño qué maestros cambiaron y solo rehace los suyos. Para lanzarlo a mano,
`npm run imagenes`.

Lo de subir `versionFotos` sigue haciendo lo mismo: las fotografías se cachean
un año, y se puede cachear tanto porque la ruta lleva la versión pegada
(`?v=N`). Subir ese número convierte cada fotografía en una dirección nueva, el
caché viejo deja de usarse solo y no hay que purgar nada en el panel. Vale para
todas a la vez, aunque solo se haya cambiado una.

El nombre del archivo importa, pero su extensión no: en `lib/projects.ts` y
`lib/services.ts` las fotografías se nombran **sin extensión**
(`/images/proyectos/cocina-en-tono-cobre/01`), porque esa cadena no señala un
archivo sino una fotografía, y archivos hay siete por cada una. Los maestros
están todos en WebP; el script también acepta JPEG y PNG, así que dejar caer una
fotografía recién exportada funciona sin convertirla antes.

Lo único que hay que respetar es la proporción de la tabla de arriba —o la que
declare el `shape` del proyecto en `lib/projects.ts`—, porque el contenedor no
se adapta: si la fotografía llega con otra forma, el navegador la recorta por el
centro y el encuadre lo decide él. Conviene recortarla antes, y guardarla con el
lado largo alrededor de 3000 px y calidad alta: ese archivo no es lo que
descarga el visitante, sino el maestro del que salen todas las variantes.

Recomendaciones para lo que se fotografíe de aquí en adelante: proyecto
terminado y ordenado, buena luz, sin marcas de agua ni filtros de color, y **el
archivo original**. Una fotografía que pasó por WhatsApp llega a menos de la
mitad de esa resolución y ya no se puede recuperar: de eso vienen las pocas
imágenes del sitio que se ven blandas, a las que se les oscureció la orilla para
disimularlo.

#### Cómo se sirven

De cada maestro salen hasta seis WebP, uno por cada ancho de
`lib/image-widths.mjs` (384 a 2560 px), y de las que encabezan una página, un
JPEG de 1200 × 630 para compartir.

```
fotos-maestras/proyectos/vestidor-iluminado/01.webp   ← maestro (960 px de ancho):
                                                        en git, nunca se publica
public/images/proyectos/vestidor-iluminado/01-384.webp  ← lo que descarga el visitante
public/images/proyectos/vestidor-iluminado/01-640.webp
public/images/proyectos/vestidor-iluminado/01-828.webp
public/images/proyectos/vestidor-iluminado/01-960.webp  ← el maestro no da para más
public/images/proyectos/vestidor-iluminado/01-og.jpg    ← al pegar el enlace
```

**Hasta** seis, no siempre seis: la escalera se corta donde se acaba el maestro.
Ampliar una fotografía no añade detalle, así que un maestro de 960 px no genera
un archivo de 2560 —sería el mismo de 960 con otro nombre—. Dónde se cortó cada
una queda anotado en `lib/image-caps.json`, que escribe el script y lee
`lib/image-loader.ts` para pedir siempre el mayor que existe.

Y solo llevan `-og.jpg` las fotografías que encabezan una página: la portada de
cada proyecto y las de servicios. Las de galería se ven dentro de la página,
nunca la representan, así que su URL no aparece en ningún `og:image`.

`lib/image-loader.ts` es quien hace que cada `<img>` apunte al ancho que toca, y
el navegador elige con el `srcset`. Nada de esto se versiona en git —salvo
`image-caps.json`, que es texto y hace falta para compilar—: se genera solo cada
vez que se compila.

El maestro se queda fuera de `public/` a propósito. Todo lo que hay en `public/`
acaba subido a Cloudflare, y un maestro de 3000 px no lo pide nadie: su lado
largo es mayor que cualquier contenedor —una pantalla de 2x lo necesita— y su
peso no tiene por qué costarle nada a quien visita el sitio.

El `-og.jpg` va aparte porque Open Graph no elige entre anchos: quiere una sola
imagen, y las fichas de WhatsApp y las redes se dibujan sobre 1200 × 630. Se
recorta a esa proporción por el centro, igual que el `object-cover` con que el
sitio dibuja las fotografías, y se guarda en JPEG porque un enlace lo abre
cualquier cosa y ahí la compatibilidad vale más que los cuarenta kilobytes.
Quien lo pide es `fotoParaCompartir()`, en `lib/images.ts`.

Los anchos y la calidad están en `lib/image-widths.mjs`, en un solo sitio a
propósito: los leen tanto el script que genera los archivos como
`next.config.ts`, que arma el `srcset`. Si las dos listas se separaran, Next
pediría anchos que no existen en disco.

#### Por qué los maestros están en WebP

Estaban en JPEG y pesaban 23.5 MB. En WebP de calidad 85 son 10.6 MB, y lo que
llega al visitante no cambia: el maestro no se publica, solo se reduce, y esa
reducción borra la diferencia. Medido antes de hacerlo, comparando cada variante
generada desde el JPEG contra la misma generada desde el WebP: **37 dB de PSNR
de media, 35 en el peor caso**, que es el terreno donde las dos imágenes son
indistinguibles. La curva se aplana entre 80 y 85 y se cae por debajo de 75; de
ahí el 85, que deja margen para regenerar más adelante con otros anchos o más
calidad.

El recorte no llegó a la mitad porque un JPEG ya comprimido no se deja: WebP
tiene que reproducir también los artefactos que el JPEG dejó. Sobre el archivo
original de la cámara el ahorro sería mayor, pero los recortes se hicieron sobre
los JPEG y rehacerlos exigiría volver a encuadrar las 41 fotografías a mano.

#### Por qué no las optimiza Cloudflare

Antes sí: `next/image` pedía cada variante a `/_next/image` y el Worker la
recortaba y reencodaba en el borde, con el binding `IMAGES`. Es trabajo de CPU
dentro de la petición, y con una docena de fotografías por página bastaban unas
pocas visitas para agotar la cuota del plan y devolver el **error 1102**
(«Worker exceeded resource limits»), que deja el sitio entero fuera de
servicio, no solo las imágenes.

Generarlas al compilar quita el problema de raíz: no hay nada que calcular en
la petición, Cloudflare sirve archivos estáticos y el Worker solo se despierta
para el Server Action del formulario. Como efecto secundario, el sitio ya no
depende de que estén activadas las Transformaciones de Imagen en el panel.

Lo que se sube a Cloudflare pasó de 43 MB a 15 MB, y lo que descarga un
visitante en un teléfono, de 23.5 MB de JPEG a 1.2 MB de WebP.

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

`category` tiene que coincidir con el título de un servicio de `lib/services.ts`
(«Carpintería residencial» → `carpinteria-residencial`): de ahí sale la fila
«Servicio» de la ficha, que enlaza a ese servicio. Si no coincide, la fila no
aparece. Un `value` entre corchetes en `details` no se muestra.

`shape` acepta `portrait` (4:5), `landscape` (3:2), `wide` (16:9) y `square`.
La galería alterna anchos y desfases por posición, así que la composición sigue
siendo asimétrica sin necesidad de ajustarla a mano.

El texto de muestra de los seis proyectos actuales está para definir la
estructura: hay que sustituirlo por trabajo real.

---

## Despliegue en Cloudflare

El sitio corre en **Cloudflare Workers** con el adaptador
[@opennextjs/cloudflare](https://opennext.js.org/cloudflare). Las 19 páginas
están generadas al compilar y se sirven como archivos estáticos, y las
fotografías también. El Worker solo entra para una cosa: el Server Action del
formulario.

Se publica haciendo push: Cloudflare compila desde el repositorio. Por eso
`fotos-maestras/` va versionada — de ahí salen las fotografías al compilar.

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

**Con hacer push.** Cloudflare compila desde el repositorio y publica solo:

```bash
git add -A
git commit -m "..."
git push
```

Para que eso funcione, todo lo que el build necesita tiene que estar en el
repositorio. Es la razón por la que `fotos-maestras/` **sí** se versiona: el
clon que compila Cloudflare no tiene más fotografías que esas, y de ellas sale
todo lo que se publica.

`NEXT_PUBLIC_SITE_URL` se incrusta al compilar. Al contratar el dominio hay que
ponerlo como variable de entorno del build, en **Settings → Variables and
Secrets** del panel del Worker; si se pone como secreto de ejecución no sirve de
nada y el sitio quedará con las URL canónicas mal. Mientras no esté, se usa
`https://hecasapuebla.com`, el valor por defecto de `lib/site.ts`.

#### Publicar a mano, sin push

Sigue disponible, desde una máquina que tenga las fotografías:

```bash
NEXT_PUBLIC_SITE_URL=https://hecasa.mx npm run cf:deploy
```

Compila aquí y sube el resultado ya hecho. Útil para probar algo sin dejarlo en
el historial, pero el camino normal es el push.

#### Si un build de Cloudflare falla

Lo primero que hay que mirar es si el commit se fue completo. `git mv` y
`git rm` dejan cambios preparados por su cuenta, así que un `git commit` a secas
puede llevarse solo esos y dejar fuera el código que los acompaña —el
repositorio queda con un archivo movido y el `import` viejo, y el build no
resuelve el módulo—. `git add -A` antes de commitear lo evita.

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

No hay nada que configurar en el panel. Las fotografías se compilan a WebP en
`scripts/imagenes.mjs` y Cloudflare las sirve como archivos estáticos, así que
**no** hacen falta las Transformaciones de Imagen ni el binding `IMAGES`, que es
lo que había antes y lo que devolvía el error 1102. Ver «Cómo se sirven» y «Por
qué no las optimiza Cloudflare», más arriba.

Lo único que esto exige del entorno de compilación es `sharp`, que está en las
dependencias de desarrollo y trae binarios ya compilados para Linux: si
Cloudflare construye desde el repositorio con `npm ci`, se instala solo. Si el
build fallara ahí, es lo primero que hay que mirar.

### Tamaño

Última medición: **5.41 MB de subida, 1.15 MB comprimido**. El límite del plan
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
| Límite de ráfaga | **10 envíos cada 60 segundos**, con el limitador nativo de Cloudflare (binding `CONTACTO_POR_IP`). No se guarda ninguna IP: el conteo lo lleva el borde |
| Límite mensual | **20 envíos cada 30 días**, en KV (binding `CONTACTO_MENSUAL`). Aquí sí hay algo guardado: un hash SHA-256 de la IP con sal, nunca la IP en claro, y cada entrada caduca sola a los 30 días. Solo descuenta si el correo llegó a salir, para que un campo mal puesto no gaste intento. Ver `lib/monthly-limit.ts` |
| Validación | formato y longitud máxima de cada campo (nombre 80, teléfono 25, correo 120, mensaje 2000). El tipo de proyecto se contrasta con una lista blanca |
| Limpieza | se quitan saltos de línea y caracteres de control del asunto del correo, que es el vector clásico de inyección de cabeceras |

Comprobado en el runtime de Workers: al pasarse de cualquiera de los dos
límites, la respuesta es "Recibimos varias solicitudes desde esta conexión".

Los dos números empezaron en 3 y se subieron a 10 y 20. Tres se quedaba corto
para el caso normal y no para el que preocupa: una obra en curso son varios
mensajes —medidas que cambian, una foto de referencia, una duda del acabado—, y
una oficina, un taller o un edificio salen todos a internet por la misma IP, así
que tres personas distintas podían agotar el mes entre las tres. Lo que estos
límites tienen que parar no es el cuarto mensaje de un cliente, sino una máquina
goteando envíos durante semanas, y para eso siguen sobrando. Se cambian en
`wrangler.jsonc` (el de ráfaga) y en `LIMITE`, de `lib/monthly-limit.ts` (el
mensual); el mensual se aplica en caliente, el de ráfaga necesita desplegar.

Si aun así se quedan cortos, la siguiente capa está fuera del código: una regla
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
únicos bindings del Worker son `CONTACTO_POR_IP`, `CONTACTO_MENSUAL` y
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
