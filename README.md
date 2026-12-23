# Atlas PFU · Inteligencia Artificial

Web publicada en https://atlas-pfu.koala019281.workers.dev

Web de estudio con los temas de la PFU en IA (UNIR), hecha con [Astro](https://astro.build) en estética Quiet Press.
La carcasa (fuentes, CSS, índice desplegable, Papel ↔ Tinta, test interactivo, pie y navegación) está **una sola vez**
en las plantillas; cada tema aporta solo su contenido.

## Uso

```bash
npm install
npm run dev       # http://localhost:4321  (recarga al guardar)
npm run build     # genera dist/ (web estática)
npm run preview   # sirve dist/
```

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Asignaturas, temas oficiales, prioridad y etiqueta | `src/data/asignaturas.ts` |
| Contenido de cada tema | `src/content/temas/<asignatura>/<NN-slug>/index.mdx` |
| Plantilla de un tema (portada, índice, test, navegación) | `src/layouts/Tema.astro` |
| Carcasa común (fuentes, barra, Papel ↔ Tinta, pie) | `src/layouts/Base.astro` |
| Componentes para escribir temas en MDX | `src/components/tema/` |
| CSS Quiet Press común / piezas del atlas | `src/styles/quiet-press.css`, `src/styles/atlas.css` |
| Scripts comunes (revelado, test, índice, apartados plegables) | `src/scripts/` |

Un cambio en el CSS, el índice o el test se aplica a todos los temas a la vez.

Los apartados se pliegan solos (`src/scripts/plegar.js`): el contenido se escribe entero, sin marcar nada, y al cargar
quedan a la vista el título y la entradilla de cada uno. Por eso conviene que todo apartado tenga su `lede`.

## Añadir un tema

**Tema nuevo en MDX (recomendado):** copia `plantillas/tema.mdx` a
`src/content/temas/<asignatura>/<NN-slug>/index.mdx`. La portada sale del frontmatter; el cuerpo se escribe en
Markdown con los componentes `Seccion`, `Card`, `Comprueba` + `P`, `Nota`, `Cap`, `Codigo`, `Referencias`,
`Recurso`, `Entrenamiento` y `Test` (lee un `preguntas.json` con el formato de los generadores). Con `borrador: true`
no se publica.

**Tema que ya existe como HTML autocontenido:**

```bash
python3 scripts/migrar_html.py "Tema 5 - Lenguajes.html" sistemas-inteligentes src/content/temas/sistemas-inteligentes/05-lenguajes
```

Separa la portada (frontmatter), el cuerpo (`cuerpo.html`), el CSS propio (`tema.css`) y las visualizaciones
(`viz/*.js`), y descarta lo que ya pone la plantilla.

## Zona privada (/privado/)

- Protegida por **Cloudflare Access** (aplicación self-hosted con la ruta `/privado`) y, además, por el Worker
  (`worker/index.js`), que comprueba el token de Access (firma, emisor `ACCESS_TEAM`, audiencia `ACCESS_AUD`, caducidad).
- Guarda en KV (`ATLAS`) el **estado de cada tema** (cerrado, en curso) y el **material del máster de UNIR** de cada tema.
  Nada de eso está en el repositorio ni en las páginas públicas: `npm run comprobar` falla si aparece material privado.
- Con sesión iniciada, la portada muestra un selector de estado por tema y cada tema carga su material en el hueco
  `data-material`. En `/privado/` se importa un JSON (`{ estado, material, subrayados, asignaturas, temas }`) y se descarga una copia.
- **Subrayados**: con sesión, al seleccionar texto en un tema aparece RESALTAR (`src/scripts/subrayado.js`). Cada
  subrayado se guarda en KV (`subrayados:<asignatura>/<n>`) con su texto, un poco de contexto para volver a encontrarlo,
  una nota opcional y el apartado. `/privado/` los lista por tema con enlace (`#subr-<id>`); entran en la copia e importación.
- **Asignaturas privadas**: las que no deben verse en la web pública no están en `asignaturas.ts` ni en `src/content`. Su
  catálogo y sus temas viven en KV (`asignaturas`, `tema:<asignatura>/<n>`) y el Worker monta las páginas
  `/privado/<asignatura>/` y `/privado/<asignatura>/tema-NN/` a partir de los moldes `src/pages/privado/plantilla-*.astro`.
  `scripts/empaquetar_privado.py` convierte un tema HTML en el JSON que se importa. Ese JSON, el nombre de la asignatura
  y sus títulos no se suben al repositorio.
- `scripts/migrar_html.py` saca el bloque «Material del máster relacionado» a ese JSON (`--privado` o `ATLAS_PRIVADO`).
- Pruebas del Worker: `npm test`.

## CI y despliegue

- **CI (GitHub Actions)**: `.github/workflows/ci.yml` construye la web y ejecuta `npm run comprobar`
  (cada tema con índice, test de 25 preguntas, al menos 8 apartados y sin marcadores `{{…}}`) en cada push y pull request.
- **Despliegue (Cloudflare Workers Builds)**: el Worker `atlas-pfu` está conectado al repositorio; cada push a `main`
  ejecuta `npm run build` y `npx wrangler deploy` (configuración en `wrangler.jsonc`).
- A mano: `npm run desplegar` (necesita `npx wrangler login`).
