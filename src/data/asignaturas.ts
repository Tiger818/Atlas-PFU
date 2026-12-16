// Catálogo del atlas: las tres asignaturas de la PFU con todos sus temas oficiales.
// Aquí se cambia la prioridad, la etiqueta o el estado de estudio de un tema; la web se rehace sola.
// El contenido de cada tema está en src/content/temas/<asignatura>/<NN-slug>/index.mdx.

export type Prioridad = 'alta' | 'media' | 'baja';
export type Etiqueta = 'Teórico' | 'Práctico' | 'Mixto' | 'Memorístico';
export type Estado = 'cerrado' | 'en-curso' | 'sin-empezar';

export interface TemaCatalogo {
  n: number;
  titulo: string;
  prioridad?: Prioridad;
  etiqueta?: Etiqueta;
  estado?: Estado;
  cruce?: string; // tema equivalente en otra asignatura («↔»)
}

export interface Asignatura {
  slug: string;
  nombre: string;
  corto: string;
  c: number; // acento Quiet Press (1 a 6)
  periodo: string;
  temas: TemaCatalogo[];
}

export const asignaturas: Asignatura[] = [
  {
    slug: 'sistemas-inteligentes',
    nombre: 'Sistemas Inteligentes',
    corto: 'SI',
    c: 3,
    periodo: 'Cuatrimestre 1 · octubre a febrero',
    temas: [
      { n: 1, titulo: 'Teoría de agentes', etiqueta: 'Teórico', estado: 'cerrado' },
      { n: 2, titulo: 'Arquitecturas de agentes', etiqueta: 'Mixto', estado: 'cerrado' },
      { n: 3, titulo: 'Datos, información y conocimiento', prioridad: 'alta', etiqueta: 'Teórico', estado: 'en-curso' },
      { n: 4, titulo: 'Ontologías', prioridad: 'alta', etiqueta: 'Mixto' },
      { n: 5, titulo: 'Lenguajes para ontologías', prioridad: 'alta', etiqueta: 'Práctico' },
      { n: 6, titulo: 'Software para la creación de ontologías', prioridad: 'media', etiqueta: 'Práctico' },
      { n: 7, titulo: 'La web semántica', prioridad: 'baja', etiqueta: 'Teórico', cruce: 'IA-IC T11' },
      { n: 8, titulo: 'Otros modelos de representación del conocimiento', prioridad: 'media', etiqueta: 'Mixto' },
      { n: 9, titulo: 'Introducción al aprendizaje automático', prioridad: 'baja', etiqueta: 'Teórico', cruce: 'AA T1-T2' },
      { n: 10, titulo: 'Sistemas basados en conocimiento y sistemas expertos', prioridad: 'media', etiqueta: 'Mixto', cruce: 'IA-IC T12' },
    ],
  },
  {
    slug: 'ia-ingenieria-conocimiento',
    nombre: 'Inteligencia Artificial e Ingeniería del Conocimiento',
    corto: 'IA-IC',
    c: 1,
    periodo: 'Cuatrimestre 2 · marzo a junio',
    temas: [
      { n: 1, titulo: 'Introducción a la Inteligencia Artificial y a la Ingeniería del Conocimiento', prioridad: 'baja', etiqueta: 'Teórico' },
      { n: 2, titulo: 'Búsqueda', prioridad: 'alta', etiqueta: 'Práctico' },
      { n: 3, titulo: 'Satisfacibilidad booleana y de restricciones', prioridad: 'media', etiqueta: 'Práctico' },
      { n: 4, titulo: 'Planificación automática', prioridad: 'media', etiqueta: 'Práctico' },
      { n: 5, titulo: 'La Inteligencia Artificial en juegos', prioridad: 'media', etiqueta: 'Práctico' },
      { n: 6, titulo: 'Aprendizaje supervisado', prioridad: 'alta', etiqueta: 'Mixto', cruce: 'AA' },
      { n: 7, titulo: 'Aprendizaje no supervisado', prioridad: 'media', etiqueta: 'Mixto', cruce: 'AA T10' },
      { n: 8, titulo: 'Redes de neuronas', prioridad: 'alta', etiqueta: 'Mixto', cruce: 'AA T7' },
      { n: 9, titulo: 'Algoritmos genéticos', prioridad: 'media', etiqueta: 'Práctico' },
      { n: 10, titulo: 'Tesauros, vocabularios, taxonomías', prioridad: 'baja', etiqueta: 'Memorístico' },
      { n: 11, titulo: 'Representación del conocimiento: web semántica', prioridad: 'baja', etiqueta: 'Teórico', cruce: 'SI T7' },
      { n: 12, titulo: 'Sistemas expertos y DSS', prioridad: 'baja', etiqueta: 'Teórico', cruce: 'SI T10' },
    ],
  },
  {
    slug: 'aprendizaje-automatico',
    nombre: 'Aprendizaje Automático y Minería de Datos',
    corto: 'AA',
    c: 6,
    periodo: 'Cuatrimestre 2 · marzo a junio',
    temas: [
      { n: 1, titulo: 'Introducción a los procesos de descubrimiento del conocimiento', prioridad: 'baja', etiqueta: 'Teórico' },
      { n: 2, titulo: 'Conceptos básicos de aprendizaje automático', prioridad: 'media', etiqueta: 'Teórico' },
      { n: 3, titulo: 'Exploración y preprocesamiento de datos', prioridad: 'alta', etiqueta: 'Práctico' },
      { n: 4, titulo: 'Árboles de decisión', prioridad: 'alta', etiqueta: 'Práctico' },
      { n: 5, titulo: 'Evaluación de clasificadores', prioridad: 'alta', etiqueta: 'Práctico' },
      { n: 6, titulo: 'Reglas de clasificación', prioridad: 'baja', etiqueta: 'Mixto' },
      { n: 7, titulo: 'Redes neuronales', prioridad: 'alta', etiqueta: 'Mixto' },
      { n: 8, titulo: 'Métodos bayesianos', prioridad: 'media', etiqueta: 'Mixto' },
      { n: 9, titulo: 'Modelos de regresión y de respuesta continua', prioridad: 'media', etiqueta: 'Práctico' },
      { n: 10, titulo: 'Clustering', prioridad: 'media', etiqueta: 'Práctico' },
      { n: 11, titulo: 'Minería de textos y procesamiento de lenguaje natural (NLP)', prioridad: 'media', etiqueta: 'Mixto' },
    ],
  },
];

export const porSlug = (slug: string) => asignaturas.find((a) => a.slug === slug)!;
export const nn = (n: number) => String(n).padStart(2, '0');
export const rutaTema = (asignatura: string, n: number) => `${asignatura}/tema-${nn(n)}/`;
