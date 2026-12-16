# Atlas PFU · Inteligencia Artificial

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
| Asignaturas, temas oficiales, prioridad, etiqueta y estado de estudio | `src/data/asignaturas.ts` |
| Contenido de cada tema | `src/content/temas/<asignatura>/<NN-slug>/index.mdx` |
| Plantilla de un tema (portada, índice, test, navegación) | `src/layouts/Tema.astro` |
| Carcasa común (fuentes, barra, Papel ↔ Tinta, pie) | `src/layouts/Base.astro` |
| Componentes para escribir temas en MDX | `src/components/tema/` |
| CSS Quiet Press común / piezas del atlas | `src/styles/quiet-press.css`, `src/styles/atlas.css` |
| Scripts comunes (revelado, test, índice) | `src/scripts/` |

Un cambio en el CSS, el índice o el test se aplica a todos los temas a la vez.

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

## Despliegue

`.github/workflows/desplegar.yml` construye y publica en GitHub Pages en cada push a `main`
(Settings → Pages → Source: GitHub Actions). La ruta base (`/atlas-pfu/`) la pone el propio workflow.
También funciona tal cual en Cloudflare Pages, Netlify o AWS Amplify: comando `npm run build`, carpeta `dist`.
