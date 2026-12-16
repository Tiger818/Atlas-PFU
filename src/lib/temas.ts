import { getCollection } from 'astro:content';

// Temas publicados (sin borradores), ordenados por número.
export async function temasPublicados(asignatura?: string) {
  const todos = await getCollection('temas', (t) => !t.data.borrador && (!asignatura || t.data.asignatura === asignatura));
  return todos.sort((a, b) => a.data.numero - b.data.numero);
}
