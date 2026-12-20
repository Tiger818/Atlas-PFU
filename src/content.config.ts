import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { asignaturas } from './data/asignaturas';

const slugs = asignaturas.map((a) => a.slug) as [string, ...string[]];

// Un tema = una carpeta con index.mdx. La portada sale del frontmatter;
// el cuerpo es MDX con los componentes de src/components/tema (o un cuerpo.html migrado).
const temas = defineCollection({
  loader: glob({
    pattern: '*/[0-9]*/index.mdx',
    base: './src/content/temas',
    generateId: ({ entry }) => entry.replace(/\/index\.mdx$/, ''),
  }),
  schema: z.object({
    asignatura: z.enum(slugs),
    numero: z.number().int().positive(),
    titulo: z.string(),
    titular: z.string(), // título de portada; admite <em> para el final en cursiva
    entradilla: z.string(),
    ficha: z.object({
      lectura: z.string().optional(),
      nivel: z.string().optional(),
      previo: z.string().optional(),
      edicion: z.string().optional(),
    }),
    origen: z.string().optional(), // HTML del que se migró
    formato: z.enum(['html', 'mdx']).default('mdx'),
    borrador: z.boolean().default(false),
  }).refine((d) => d.titular.replace(/<[^>]+>/g, '').trim() !== d.titulo.trim(), {
    // La portada enseña el título oficial y debajo el titular: tienen que decir cosas distintas.
    message: 'El titular repite el título oficial: escribe una frase propia (con el final en <em>).',
    path: ['titular'],
  }),
});

export const collections = { temas };
