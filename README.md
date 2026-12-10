# HECASA

Sitio web de HECASA, herrería y carpintería a medida en Puebla, México.

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4, desplegado en Cloudflare
Workers. Sin librerías de UI ni dependencias que no aporten algo al resultado.

## Arranque

```bash
npm install
cp .env.example .env.local   # completar; ver docs/pendientes.md
npm run dev                  # http://localhost:3000
```

| Comando              | Qué hace                                          |
| -------------------- | ------------------------------------------------- |
| `npm run build`      | compilación de producción                         |
| `npm start`          | servir la compilación                             |
| `npm run typecheck`  | TypeScript                                        |
| `npm run lint`       | ESLint                                            |
| `npm run imagenes`   | regenerar las fotografías (ya corre en dev/build) |
| `npm run cf:preview` | vista previa en el runtime de Workers (:8787)     |
| `npm run cf:deploy`  | compilar y publicar a mano en Cloudflare          |

Se publica haciendo push: Cloudflare compila desde el repositorio.

## Lo esencial

- **Falta información de HECASA**: contacto, textos y algunas fotografías. Lo
  que falta sigue entre corchetes en el código y no se ve en la página.
- **Datos del negocio** en `lib/site.ts`; servicios en `lib/services.ts`;
  proyectos en `lib/projects.ts` (cada objeto genera su página).
- **Fotografías**: los maestros van en `fotos-maestras/` (en git, nunca se
  publican); `scripts/imagenes.mjs` genera los WebP en `public/images/` al
  compilar. Al cambiar una, subir `versionFotos` en `lib/images.ts`.
- **Secretos** del formulario con `npx wrangler secret put`, nunca en `.env` al
  desplegar: se hornean en el bundle.
- `AGENTS.md` lo escribe `next dev`: indica a los asistentes de IA que consulten
  la documentación de Next.js en `node_modules/next/dist/docs/`. No se edita a
  mano.

## Documentación

| Documento                                    | Contenido                                               |
| -------------------------------------------- | ------------------------------------------------------- |
| [Pendientes](docs/pendientes.md)             | lo que falta para publicar: contacto, textos, logotipo, aviso de privacidad, dominio y correo |
| [Fotografías](docs/fotografias.md)           | dónde viven, cómo entra una nueva, cómo se sirven y por qué |
| [Contenido](docs/contenido.md)               | equilibrio herrería/carpintería y cómo agregar un proyecto |
| [Despliegue](docs/despliegue.md)             | Cloudflare Workers: publicar, secretos, dominio, tamaño |
| [Seguridad](docs/seguridad.md)               | formulario, secretos, cabeceras y CSP                   |
| [Arquitectura](docs/arquitectura.md)         | estructura de carpetas, sistema visual, SEO y accesibilidad |
