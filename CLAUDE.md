# augustobosco.com: instrucciones para Claude

Es la web de Augusto Bosco, compositor argentino: su portfolio y la página de venta de Artemis Voice
(https://augustobosco.com/artemis-voice/). El plugin está en el repo `augustobosco/artemis`, que tiene su propio
CLAUDE.md con las reglas generales: valen acá también.

## Cómo trabajar

- Hablale a Augusto en español rioplatense con voseo. En la web, el español va neutro con tú.
- Tenés su permiso permanente para hacer commit y push directo a `main`, sin ramas ni pull requests salvo que él los
  pida. Avisale cada push.
- No rompas nada de lo que ya anda. No borres ni cambies los videos que ya están: el de Howl's Moving Castle (en
  `src/lib/assets/media/` y en la página de media) y el reel de la portada.
- Mantené los finales de línea de cada archivo. Hoy todos son LF; mirá con `git ls-files --eol` antes de editar.

## Cómo está hecha

- Usa SvelteKit con `adapter-static`: todo se prerenderiza. Los estilos son Tailwind 4.
- Las páginas en inglés están en `src/routes/`, y las de español en `src/routes/es/`.
- La página de Artemis Voice es `src/routes/artemis-voice/+page.svelte`:
  - Tiene los textos en inglés (`en`) y en español (`es`) en el mismo archivo. `src/routes/es/artemis-voice/` solo
    la importa.
  - Arriba están las constantes: `CHECKOUT_URL` (Gumroad), `DEMO_URL` (el zip de la demo), `DEMO_YOUTUBE_ID` y
    `SUPPORT_EMAIL`. `PRICE_USD` está más abajo, junto al JSON-LD.
  - La versión que muestra sale de `static/artemis-voice/latest.json`.
- `static/artemis-voice/` tiene las capturas, los videos de instalación (`setup/`) y la demo
  (`download/Artemis-Voice-Windows-VST3.zip`).
- `static/artemis-voice/latest.json` es la versión publicada. Artemis lo lee para avisar que hay una versión nueva
  (`"url"` lleva a la biblioteca de Gumroad).
- `static/sitemap.xml` lista las páginas: si sumás una, agregala ahí.

## Antes del push

- Corré `npm ci`, o `npm install` si el lock no coincide, y después `npm run build`, que tiene que terminar sin
  errores.
- Si tocaste código TypeScript o Svelte, corré también `npm run check`.

## Publicar

- Cada push a `main` dispara el workflow "Compilar y Publicar Web" (`.github/workflows/deploy.yml`): hace
  `npm install`, `npm run build` y publica la carpeta `build/` en la rama `gh-pages`.
- `gh-pages` es la rama por defecto del repo, pero es solo la salida del build: nunca la edites a mano.
- Queda en vivo en 2 o 3 minutos, y GitHub Pages cachea 10 minutos.
- Para verificar, mirá que el workflow termine bien (`gh run list -R augustobosco/augustobosco.github.io -L 3`) y
  después la página en vivo.

## Versión nueva de Artemis Voice

Hacelo solo cuando Gumroad ya tenga la versión. Los pasos del lado del plugin están en el CLAUDE.md de `artemis`.

1. Copiá el zip publicado a `static/artemis-voice/download/Artemis-Voice-Windows-VST3.zip`.
2. Poné la versión en `static/artemis-voice/latest.json` (`{"version": "x.y.z", "url": "https://app.gumroad.com/library"}`).
3. Commit, push, y verificá en vivo `latest.json`, el tamaño del zip y el `softwareVersion` del JSON-LD.
