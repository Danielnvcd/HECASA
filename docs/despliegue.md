# Despliegue en Cloudflare

El sitio corre en **Cloudflare Workers** con el adaptador
[@opennextjs/cloudflare](https://opennext.js.org/cloudflare). Las fotografías
y los JS/CSS se sirven como archivos estáticos. Las 19 páginas (y la 404) se
generan al compilar; el Worker las entrega leyendo ese HTML de su caché en los
Static Assets, sin volver a renderizarlas. Lo único que ejecuta código de
verdad es el Server Action del formulario.

Esa caché la llena `npm run cf:build` (paso `populateCache local`). Si se
compila con otro comando, las páginas siguen funcionando pero se renderizan en
cada visita, y con el límite de CPU del plan gratuito una ráfaga de peticiones
—un escáner probando `/wp-login.php` y similares— termina en errores 500 y
«Worker exceeded CPU time limit». Ver `open-next.config.ts`.

Se publica haciendo push: Cloudflare compila desde el repositorio. Por eso
`fotos-maestras/` va versionada — de ahí salen las fotografías al compilar.

## Primera vez

```bash
npx wrangler login
```

## Probar en local, en el runtime de Workers

```bash
cp .dev.vars.example .dev.vars   # solo la primera vez
npm run cf:preview               # http://localhost:8787
```

No es lo mismo que `npm run dev`: esto corre el código ya adaptado, sobre el
mismo motor que usa Cloudflare. Es donde conviene comprobar el formulario antes
de publicar.

## Publicar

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

### Publicar a mano, sin push

Sigue disponible, desde una máquina que tenga las fotografías:

```bash
NEXT_PUBLIC_SITE_URL=https://hecasapuebla.com npm run cf:deploy
```

Compila aquí y sube el resultado ya hecho. Útil para probar algo sin dejarlo en
el historial, pero el camino normal es el push.

### Si un build de Cloudflare falla

Lo primero que hay que mirar es si el commit se fue completo. `git mv` y
`git rm` dejan cambios preparados por su cuenta, así que un `git commit` a secas
puede llevarse solo esos y dejar fuera el código que los acompaña —el
repositorio queda con un archivo movido y el `import` viejo, y el build no
resuelve el módulo—. `git add -A` antes de commitear lo evita.

## Secretos del formulario

Se cargan una vez y quedan guardados en Cloudflare, fuera del repositorio:

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put CONTACT_TO_EMAIL
npx wrangler secret put CONTACT_FROM_EMAIL
```

Mientras falte alguno, el formulario avisa al visitante de que el envío no está
disponible; no finge haber recibido la solicitud.

## Dominio propio

Al contratarlo, descomentar `routes` en `wrangler.jsonc` (el dominio tiene que
estar en la misma cuenta de Cloudflare) o asignarlo desde el panel del Worker.
Después, volver a desplegar con el `NEXT_PUBLIC_SITE_URL` correcto.

## Imágenes

No hay nada que configurar en el panel. Las fotografías se compilan a WebP en
`scripts/imagenes.mjs` y Cloudflare las sirve como archivos estáticos, así que
**no** hacen falta las Transformaciones de Imagen ni el binding `IMAGES`, que es
lo que había antes y lo que devolvía el error 1102. Ver «Cómo se sirven» y «Por
qué no las optimiza Cloudflare» en [fotografias.md](fotografias.md).

Lo único que esto exige del entorno de compilación es `sharp`, que está en las
dependencias de desarrollo y trae binarios ya compilados para Linux: si
Cloudflare construye desde el repositorio con `npm ci`, se instala solo. Si el
build fallara ahí, es lo primero que hay que mirar.

## Tamaño

Última medición: **5.41 MB de subida, 1.15 MB comprimido**. El límite del plan
gratuito son 3 MB comprimidos, así que hay margen de sobra.

Para medirlo sin publicar nada:

```bash
npx wrangler deploy --dry-run
```
