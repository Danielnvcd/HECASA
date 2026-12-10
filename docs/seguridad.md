# Seguridad

## Formulario de contacto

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

## Secretos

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

## Cabeceras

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

## Otras comprobaciones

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
