# Contenido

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
  excerpt: "Una línea para la galería.",
  metaDescription:
    "Lo que sale en Google: qué es, «a medida en Puebla» y la cotización (≤ 155 caracteres).",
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
