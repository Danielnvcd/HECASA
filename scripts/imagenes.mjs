#!/usr/bin/env node
/**
 * Genera las fotografías que descarga el visitante.
 *
 * Antes no existía este paso: `next/image` pedía cada variante a `/_next/image`
 * y era el Worker quien la recortaba y reencodaba en el borde. Eso es trabajo
 * de CPU dentro de la petición, y con una docena de fotografías por página
 * bastaban unas pocas visitas para agotar la cuota del plan y devolver el
 * error 1102 de Cloudflare («Worker exceeded resource limits»).
 *
 * Ahora las variantes se producen aquí, al compilar, y quedan en `public` como
 * archivos estáticos. Cloudflare los sirve sin despertar al Worker: el error
 * 1102 no puede volver por esta vía porque ya no hay nada que calcular. El
 * Worker queda solo para el Server Action del formulario.
 *
 * De dónde a dónde:
 *
 *     fotos-maestras/hero/taller.webp     el maestro, que no se publica nunca
 *                                         ni se versiona (ver `.gitignore`)
 *     public/images/hero/taller-384.webp  lo que se descarga, uno por cada
 *     public/images/hero/taller-828.webp  ancho de `lib/image-widths.mjs`
 *     …
 *
 * Los maestros viven fuera de `public` a propósito: todo lo que hay en `public`
 * acaba subido a Cloudflare, y un maestro de 3000 px no lo pide nadie. Quien
 * traduce la ruta de la fotografía a la del archivo que toca es
 * `lib/image-loader.ts`.
 *
 * Nunca se amplía una imagen: la escalera de anchos se corta donde se acaba el
 * maestro (`anchosDe`, en `lib/image-widths.mjs`). Dónde se cortó cada una
 * queda anotado en `lib/image-caps.json`, que es lo que le permite a
 * `lib/image-loader.ts` pedir siempre un archivo que existe.
 *
 * Se ejecuta solo, antes de `next build` y de `next dev`. Es incremental: solo
 * vuelve a comprimir lo que cambió.
 */
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import {
  ANCHOS,
  anchosDe,
  CALIDAD,
  COMPARTIR,
  ESFUERZO,
} from "../lib/image-widths.mjs";

/**
 * Los maestros. Ni se publican ni se versionan: `.gitignore` los deja fuera,
 * así que solo están en la máquina de quien tiene las fotografías. Un clon del
 * repositorio no puede compilar el sitio, y `exigirMaestros` lo dice claro en
 * vez de dejar un build a medias con las imágenes rotas.
 */
const ORIGEN = path.join(process.cwd(), "fotos-maestras");

/** Las variantes. Generadas, ignoradas por git, servidas por Cloudflare. */
const DESTINO = path.join(process.cwd(), "public", "images");

/**
 * Formatos que se aceptan como maestro. Hoy están todos en WebP, que es la
 * mitad de peso que el JPEG del que salieron sin diferencia medible en la
 * variante final. Se siguen aceptando JPEG y PNG para que dejar caer una
 * fotografía recién exportada funcione sin convertirla antes.
 */
const MAESTROS = /\.(webp|jpe?g|png)$/i;

/**
 * Qué se generó y a partir de qué. Sin esto, cada compilación reharía las 250
 * variantes; con esto, solo las de las fotografías que cambiaron.
 *
 * Vive en la raíz del proyecto, fuera de `public`, porque todo lo que hay en
 * `public` acaba publicado y esto no es asunto de nadie más.
 */
const REGISTRO = path.join(process.cwd(), ".variantes-de-imagen.json");

/**
 * Hasta qué ancho llega cada fotografía, para las que no llegan al mayor de
 * `ANCHOS`. Lo lee `lib/image-loader.ts`, así que va en `lib` y sí se versiona
 * en git: sin él, `npm run typecheck` en un clon recién hecho no compilaría.
 */
const TOPES = path.join(process.cwd(), "lib", "image-caps.json");

/** Cuántas variantes se comprimen a la vez. */
const EN_PARALELO = 4;

/** Todos los archivos bajo `dir`, en rutas relativas y con barras normales. */
async function recorrer(dir, base = dir) {
  const entradas = await readdir(dir, { withFileTypes: true });
  const salida = [];
  for (const entrada of entradas) {
    const completa = path.join(dir, entrada.name);
    if (entrada.isDirectory()) salida.push(...(await recorrer(completa, base)));
    else salida.push(path.relative(base, completa).split(path.sep).join("/"));
  }
  return salida;
}

/** Huella de un maestro: si cambia, hay que rehacer sus variantes. */
async function huella(rel) {
  const { mtimeMs, size } = await stat(path.join(ORIGEN, rel));
  return `${Math.round(mtimeMs)}:${size}`;
}

/** Ancho en píxeles de un maestro. */
async function anchoDelMaestro(rel) {
  const { width } = await sharp(path.join(ORIGEN, rel)).metadata();
  return width;
}

/** ¿Está ya en disco esta variante? */
async function existe(rel) {
  try {
    await stat(path.join(DESTINO, rel));
    return true;
  } catch {
    return false;
  }
}

/** Registro anterior, o uno vacío si no hay o no sirve. */
async function registroPrevio(firma) {
  try {
    const previo = JSON.parse(await readFile(REGISTRO, "utf8"));
    // Cambiar los anchos o la calidad invalida todo lo generado antes.
    return previo.firma === firma ? previo.maestros : {};
  } catch {
    return {};
  }
}

/** Nombre de la variante de `rel` a `ancho`. */
function variante(rel, ancho) {
  return `${rel.replace(MAESTROS, "")}-${ancho}.webp`;
}

/** Nombre de la imagen para compartir de `rel`. Ver `COMPARTIR`. */
function paraCompartir(rel) {
  return `${rel.replace(MAESTROS, "")}-og.jpg`;
}

/**
 * Qué fotografías llevan imagen para compartir.
 *
 * No todas: solo las que encabezan una página, que son las únicas cuya URL
 * llega a aparecer en un `og:image`. Son la portada de cada proyecto —el `01`
 * de su carpeta, como dice el README— y las de servicios, que es de donde salen
 * las páginas propias de cada servicio. Las demás son fotografías de galería:
 * se ven dentro de la página, nunca la representan.
 *
 * Generarlas todas costaba 25 archivos y 1.1 MB que nadie pedía nunca.
 *
 * Si alguna vez la portada de un proyecto deja de ser `01`, hay que ajustar
 * esto: el síntoma sería una ficha de WhatsApp sin imagen.
 */
const ENCABEZAN_PAGINA = /^(proyectos\/[^/]+\/01|servicios\/[^/]+)\./;

/**
 * La lista de maestros, o un error legible si no están.
 *
 * Sin fotografías no hay sitio: se detiene aquí en vez de compilar unas páginas
 * en las que todas las imágenes darían 404.
 */
async function exigirMaestros() {
  let encontrados = [];
  try {
    encontrados = (await recorrer(ORIGEN)).filter((rel) => MAESTROS.test(rel));
  } catch {
    // La carpeta no existe.
  }

  if (encontrados.length > 0) return encontrados.sort();

  console.error(
    [
      "",
      "[imágenes] No hay fotografías en `fotos-maestras/`.",
      "",
      "Esa carpeta no va en git —está en `.gitignore`— porque son 10 MB de",
      "fotografías que no tienen por qué viajar en el repositorio. De ella sale",
      "todo lo que se publica, así que sin ella no se puede compilar el sitio.",
      "",
      "Hay que copiarla de la máquina donde estén las fotografías. Los JPEG de",
      "los que salieron siguen en el historial de git, en los commits anteriores",
      "a la conversión a WebP.",
      "",
    ].join("\n"),
  );
  process.exit(1);
}

async function main() {
  const firma = JSON.stringify({ ANCHOS, CALIDAD, ESFUERZO });
  const maestros = await exigirMaestros();

  const previos = await registroPrevio(firma);
  const actuales = {};
  const trabajo = [];
  const esperadas = new Set();

  const topes = {};

  for (const rel of maestros) {
    actuales[rel] = await huella(rel);
    // Si el maestro no cambió, sus variantes valen tal cual. Salvo que alguna
    // falte en disco: un borrado a mano o un clon nuevo del repositorio.
    const alDia = previos[rel] === actuales[rel];

    const anchoMaestro = await anchoDelMaestro(rel);
    const suyos = anchosDe(anchoMaestro);
    const mayor = suyos[suyos.length - 1];
    // Solo se anotan las que se quedan cortas; las demás llegan al final de la
    // escalera y el cargador no tiene nada que recortar.
    if (mayor < ANCHOS[ANCHOS.length - 1]) {
      topes[rel.replace(MAESTROS, "")] = mayor;
    }

    for (const ancho of suyos) {
      const destino = variante(rel, ancho);
      esperadas.add(destino);
      if (!alDia || !(await existe(destino))) trabajo.push({ rel, ancho, destino });
    }

    if (ENCABEZAN_PAGINA.test(rel)) {
      const compartir = paraCompartir(rel);
      esperadas.add(compartir);
      if (!alDia || !(await existe(compartir))) {
        trabajo.push({ rel, destino: compartir, compartir: true });
      }
    }
  }

  // Ordenado para que dos compilaciones seguidas escriban el mismo archivo y
  // no aparezca un cambio en git donde no cambió nada.
  const ordenados = Object.fromEntries(Object.entries(topes).sort());
  await writeFile(TOPES, `${JSON.stringify(ordenados, null, 2)}\n`);

  // Variantes de fotografías que se borraron o se renombraron. Se van con su
  // maestro para que `public` no acumule archivos que ya no sirve nadie. Solo
  // se tocan los archivos generados —`.webp` y `-og.jpg`—: la imagen general
  // de redes sociales (`og/hecasa.jpg`) es lo único de `public/images` que no
  // sale de aquí.
  const sobrantes = (await recorrer(DESTINO)).filter(
    (rel) => (rel.endsWith(".webp") || rel.endsWith("-og.jpg")) && !esperadas.has(rel),
  );
  for (const rel of sobrantes) await rm(path.join(DESTINO, rel));

  if (trabajo.length === 0) {
    console.log(
      `[imágenes] ${maestros.length} fotografías al día, nada que generar.`,
    );
    await writeFile(REGISTRO, JSON.stringify({ firma, maestros: actuales }));
    return;
  }

  let hechas = 0;
  const cola = trabajo[Symbol.iterator]();
  await Promise.all(
    Array.from({ length: EN_PARALELO }, async () => {
      for (const { rel, ancho, destino, compartir } of cola) {
        const salida = path.join(DESTINO, destino);
        await mkdir(path.dirname(salida), { recursive: true });
        const imagen = sharp(path.join(ORIGEN, rel));

        if (compartir) {
          // Recorte por el centro, como el `object-cover` con que el sitio
          // dibuja las fotografías: el encuadre que se comparte es el mismo
          // que se ve en la página.
          await imagen
            .resize({ width: COMPARTIR.ancho, height: COMPARTIR.alto, fit: "cover" })
            .jpeg({ quality: COMPARTIR.calidad, mozjpeg: true })
            .toFile(salida);
        } else {
          await imagen
            .resize({ width: ancho, withoutEnlargement: true })
            .webp({ quality: CALIDAD, effort: ESFUERZO })
            .toFile(salida);
        }

        hechas += 1;
      }
    }),
  );

  await writeFile(REGISTRO, JSON.stringify({ firma, maestros: actuales }));

  const borradas = sobrantes.length ? `, ${sobrantes.length} sobrantes borradas` : "";
  console.log(
    `[imágenes] ${hechas} variantes WebP generadas de ${maestros.length} fotografías${borradas}.`,
  );
}

main().catch((error) => {
  console.error("[imágenes] No se pudieron generar las variantes.");
  console.error(error);
  process.exit(1);
});
