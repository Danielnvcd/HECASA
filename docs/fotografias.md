# Fotografías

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

## Cómo entra una fotografía nueva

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

## Cómo se sirven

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

## Por qué los maestros están en WebP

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

## Por qué no las optimiza Cloudflare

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
