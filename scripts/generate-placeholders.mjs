/**
 * Genera las fotografías provisionales del sitio.
 *
 *   npm run placeholders
 *
 * Cada archivo se crea con la ruta y la proporción exactas que espera el código,
 * de modo que sustituir una fotografía es únicamente sobrescribir el archivo con
 * la foto real, respetando el nombre. El script nunca sobrescribe una imagen ya
 * existente: para regenerar una, hay que borrarla antes.
 *
 * Usa sharp, que ya viene con Next.js. No agrega dependencias al proyecto.
 */

import { mkdir, writeFile, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const RATIOS = {
  portrait: [1600, 2000],
  landscape: [2400, 1600],
  wide: [2400, 1350],
  square: [1800, 1800],
  og: [1200, 630],
};

/** Grises neutros: sin color, para no competir con el diseño. */
const TONES = ["#1f1f1f", "#272727", "#303030", "#3a3a3a", "#454545", "#4f4f4f"];

/**
 * Inventario de fotografías. Debe reflejar lo que piden `lib/*.ts` y los
 * componentes. Al agregar un proyecto nuevo, agregar aquí sus imágenes.
 */
const manifest = [
  ["public/images/hero/taller.jpg", "landscape"],

  ["public/images/servicios/muebles-a-medida.jpg", "portrait"],
  ["public/images/servicios/cocinas-integrales.jpg", "portrait"],
  ["public/images/servicios/closets-y-vestidores.jpg", "portrait"],
  ["public/images/servicios/mobiliario-residencial.jpg", "portrait"],
  ["public/images/servicios/mobiliario-comercial.jpg", "portrait"],
  ["public/images/servicios/herreria-y-estructuras.jpg", "portrait"],
  ["public/images/servicios/puertas-portones-y-barandales.jpg", "portrait"],
  ["public/images/servicios/proyectos-especiales.jpg", "portrait"],

  ["public/images/proyectos/cocina-residencial/01.jpg", "landscape"],
  ["public/images/proyectos/cocina-residencial/02.jpg", "wide"],
  ["public/images/proyectos/cocina-residencial/03.jpg", "portrait"],
  ["public/images/proyectos/cocina-residencial/04.jpg", "portrait"],
  ["public/images/proyectos/cocina-residencial/05.jpg", "wide"],

  ["public/images/proyectos/vestidor-a-medida/01.jpg", "portrait"],
  ["public/images/proyectos/vestidor-a-medida/02.jpg", "wide"],
  ["public/images/proyectos/vestidor-a-medida/03.jpg", "portrait"],
  ["public/images/proyectos/vestidor-a-medida/04.jpg", "portrait"],

  ["public/images/proyectos/closet-de-piso-a-techo/01.jpg", "landscape"],
  ["public/images/proyectos/closet-de-piso-a-techo/02.jpg", "portrait"],
  ["public/images/proyectos/closet-de-piso-a-techo/03.jpg", "portrait"],
  ["public/images/proyectos/closet-de-piso-a-techo/04.jpg", "wide"],

  ["public/images/proyectos/mueble-de-tv-en-madera/01.jpg", "wide"],
  ["public/images/proyectos/mueble-de-tv-en-madera/02.jpg", "portrait"],
  ["public/images/proyectos/mueble-de-tv-en-madera/03.jpg", "portrait"],

  ["public/images/proyectos/barra-para-cafeteria/01.jpg", "landscape"],
  ["public/images/proyectos/barra-para-cafeteria/02.jpg", "wide"],
  ["public/images/proyectos/barra-para-cafeteria/03.jpg", "portrait"],
  ["public/images/proyectos/barra-para-cafeteria/04.jpg", "portrait"],

  ["public/images/proyectos/escalera-metal-y-madera/01.jpg", "portrait"],
  ["public/images/proyectos/escalera-metal-y-madera/02.jpg", "portrait"],
  ["public/images/proyectos/escalera-metal-y-madera/03.jpg", "portrait"],
  ["public/images/proyectos/escalera-metal-y-madera/04.jpg", "wide"],

  ["public/images/proyectos/porton-y-barandal/01.jpg", "landscape"],
  ["public/images/proyectos/porton-y-barandal/02.jpg", "wide"],
  ["public/images/proyectos/porton-y-barandal/03.jpg", "portrait"],
  ["public/images/proyectos/porton-y-barandal/04.jpg", "portrait"],

  ["public/images/proyectos/librero-a-medida/01.jpg", "portrait"],
  ["public/images/proyectos/librero-a-medida/02.jpg", "portrait"],
  ["public/images/proyectos/librero-a-medida/03.jpg", "wide"],

  ["public/images/taller/interior.jpg", "wide"],
  ["public/images/taller/proceso.jpg", "portrait"],
  ["public/images/taller/herramienta.jpg", "portrait"],

  ["public/images/detalle/union.jpg", "wide"],
];

function escape(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function placeholderSvg({ width, height, tone, label, note }) {
  const unit = Math.min(width, height);
  const size = Math.round(unit * 0.022);
  const gap = Math.round(unit * 0.05);
  const inset = Math.round(unit * 0.06);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <rect width="${width}" height="${height}" fill="${tone}"/>
  <rect x="${inset}" y="${inset}" width="${width - inset * 2}" height="${height - inset * 2}"
        fill="none" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1"/>
  <g font-family="Helvetica, Arial, sans-serif" text-anchor="middle" fill="#ffffff">
    <text x="${width / 2}" y="${height / 2 - gap}" font-size="${size}" letter-spacing="${size * 0.34}"
          fill-opacity="0.85">${escape(label)}</text>
    <text x="${width / 2}" y="${height / 2 + gap}" font-size="${Math.round(size * 0.72)}"
          letter-spacing="${size * 0.16}" fill-opacity="0.42">${escape(note)}</text>
  </g>
</svg>`;
}

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function write(relativePath, svg, format = "jpeg") {
  const target = join(root, relativePath);

  if (await exists(target)) {
    return false;
  }

  await mkdir(dirname(target), { recursive: true });

  const image = sharp(Buffer.from(svg));
  const buffer =
    format === "png"
      ? await image.png().toBuffer()
      : await image.jpeg({ quality: 82, chromaSubsampling: "4:4:4" }).toBuffer();

  await writeFile(target, buffer);
  return true;
}

async function main() {
  let created = 0;
  let skipped = 0;

  for (const [relativePath, ratio] of manifest) {
    const [width, height] = RATIOS[ratio];
    const tone = TONES[created % TONES.length];
    const note = relativePath.replace("public/images/", "");

    const done = await write(
      relativePath,
      placeholderSvg({
        width,
        height,
        tone,
        label: "FOTOGRAFÍA PENDIENTE",
        note: `${note} · ${width}×${height}`,
      }),
    );

    if (done) created++;
    else skipped++;
  }

  // Imagen para redes sociales (Open Graph).
  const [ogWidth, ogHeight] = RATIOS.og;
  const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${ogWidth}" height="${ogHeight}">
  <rect width="${ogWidth}" height="${ogHeight}" fill="#0b0b0b"/>
  <g font-family="Helvetica, Arial, sans-serif" fill="#ffffff">
    <text x="80" y="330" font-size="86" letter-spacing="26" font-weight="500">HECASA</text>
    <text x="84" y="392" font-size="26" letter-spacing="2" fill-opacity="0.62">Herrería y carpintería a medida en Puebla</text>
  </g>
</svg>`;
  if (await write("public/images/og/hecasa.jpg", ogSvg)) created++;
  else skipped++;

  // Favicon: la "H" del logotipo, recortada del archivo original.
  if (await exists(join(root, "app/icon.png"))) {
    skipped++;
  } else {
    const glyph = await sharp(join(root, "public/images/logo.png"))
      .extract({ left: 56, top: 62, width: 248, height: 334 })
      .trim({ threshold: 10 })
      .resize(300, 300, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .toBuffer();

    const icon = await sharp({
      create: { width: 512, height: 512, channels: 3, background: "#0b0b0b" },
    })
      .composite([{ input: glyph, gravity: "center" }])
      .png()
      .toBuffer();

    await writeFile(join(root, "app/icon.png"), icon);
    created++;
  }

  console.log(
    `Placeholders: ${created} creados, ${skipped} conservados (ya existían).`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
