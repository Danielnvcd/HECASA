# Lo que falta para publicar

El sitio está terminado a nivel de diseño, estructura y código. Lo pendiente es
información que solo HECASA puede dar. Lo que aún no existe sigue escrito entre
corchetes en el código, pero **ya no se ve en la página**: cada lugar lo oculta
o lo deja señalado con un comentario, y el dato aparece solo en cuanto se
escribe el real.

## 1. Datos de contacto — `lib/site.ts`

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

## 2. Textos pendientes

| Falta                                  | Dónde va                                     | Cómo se activa |
| -------------------------------------- | -------------------------------------------- | -------------- |
| `[MATERIALES]` `[ACABADO]` `[HERRAJES]` `[TIEMPO]`… | ficha de cada proyecto en `lib/projects.ts` | sustituir el `value`; la ficha filtra con `isPlaceholder()` y la fila aparece sola |
| materiales que trabajamos              | `app/nosotros/page.tsx`, al final del texto de «Materiales» | escribirlo; un comentario marca el sitio |
| materiales y herrajes de closet        | `app/servicios/closets-y-vestidores/page.tsx`, bloque «El mueble» | añadir el párrafo donde dice el comentario |
| rango de precio y tiempo de entrega    | el mismo bloque, después del anterior        | ídem |
| materiales, cubiertas y herrajes de cocina (de la opción sencilla a la de residencia) | `app/servicios/cocinas-integrales/page.tsx`, bloque «La cocina» | añadir el párrafo donde dice el comentario |
| rango de precio y tiempo de entrega de cocina | el mismo bloque, después del anterior | ídem |

No se inventaron años de experiencia, número de clientes, certificaciones,
premios ni empresas clientes.

## 3. Logotipo — hecho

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

## 4. Aviso de privacidad — revisar antes de publicar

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

## 5. Fotografías

Faltan las de herrería y estructuras, puertas y barandales, y la del taller.
Ver [fotografias.md](fotografias.md).

## 6. Dominio y correo — `.env.local`

Copiar `.env.example` a `.env.local` y completar:

```bash
NEXT_PUBLIC_SITE_URL=https://hecasapuebla.com   # dominio real, sin barra final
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
