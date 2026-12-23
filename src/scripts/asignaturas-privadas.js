// Dibuja las asignaturas que solo existen en la zona privada (KV), con la misma lista que las públicas
// (src/components/atlas/ListaTemas.astro). [data-asignaturas-privadas] vacío = todas; con un slug, solo esa.
const BASE = (document.documentElement.dataset.base || '/').replace(/\/?$/, '/');
const ESTADOS = [['sin-empezar', 'SIN EMPEZAR'], ['en-curso', 'EN CURSO'], ['cerrado', 'CERRADO']];
const nn = (n) => String(n).padStart(2, '0');
export const rutaPrivada = (slug, n) => `${BASE}privado/${slug}/` + (n ? `tema-${nn(n)}/` : '');

function el(tag, attrs = {}, ...hijos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined) e.setAttribute(k, v);
  e.append(...hijos);
  return e;
}

// El titular solo lleva <em> (cursiva final): se reconstruye sin interpretar otro HTML.
function titular(html) {
  const s = el('span', { class: 'titular' });
  html.split(/(<em>.*?<\/em>)/).forEach((t) => {
    const em = t.match(/^<em>(.*)<\/em>$/);
    s.append(em ? el('em', {}, em[1]) : t);
  });
  return s;
}

function fila(a, t) {
  const hay = !!t.titular, clave = `${a.slug}/${t.n}`;
  const tit = el('span', { class: 'tit' }, t.titulo);
  if (hay) tit.append(titular(t.titular));
  const enlace = el(hay ? 'a' : 'div', { class: 'fila', href: hay ? rutaPrivada(a.slug, t.n) : undefined });
  if (hay) enlace.append(el('span', { class: 'hit', 'aria-hidden': 'true' }));
  enlace.append(el('span', { class: 'num' }, 'T' + nn(t.n)), tit);
  if (hay) enlace.append(el('span', { class: 'ver' }, 'LEER →'));
  const sel = el('select', { 'data-estado-sel': clave }, ...ESTADOS.map(([v, r]) => el('option', { value: v }, r)));
  return el('li', { class: hay ? '' : 'sin', 'data-tema': clave }, enlace,
    el('span', { class: 'tags' }, el('span', { class: 'chip est', 'data-estado-de': clave, hidden: '' }),
      el('label', { class: 'est-edit', hidden: '' }, el('span', { class: 'sr' }, `Estado del tema ${t.n}`), sel)));
}

function seccion(a, suelta) {
  const hechos = a.temas.filter((t) => t.titular).length;
  const s = el('section', { class: 'asig', 'data-c': a.c });
  if (suelta) s.style.marginTop = '0';
  else {
    s.append(el('div', { class: 'asig-head' }, el('h2', {}, el('a', { href: rutaPrivada(a.slug) }, a.nombre)),
      el('span', { class: 'asig-meta' }, `${hechos} DE ${a.temas.length} TEMAS CON PÁGINA`)));
  }
  const prep = el('i', { class: 'm-prep' });
  prep.style.width = `${(100 * hechos) / a.temas.length}%`;
  s.append(el('div', { class: 'medidor', 'data-medidor': a.slug, 'data-total': a.temas.length, role: 'img', 'aria-label': `${hechos} de ${a.temas.length} temas con página` },
    el('i', { class: 'm-cerrado', style: 'width:0%' }), el('i', { class: 'm-curso', style: 'width:0%' }), prep),
  el('ol', { class: 'temas' }, ...a.temas.map((t) => fila(a, t))));
  return s;
}

export async function dibujar() {
  const caja = document.querySelector('[data-asignaturas-privadas]');
  if (!caja) return [];
  const r = await fetch(BASE + 'privado/api/asignaturas', { redirect: 'manual', credentials: 'same-origin', cache: 'no-store' }).catch(() => null);
  if (!r || !r.ok) {
    caja.replaceChildren(el('p', { class: 'asig-vacia' }, 'No se pudieron cargar las asignaturas.'));
    return [];
  }
  const todas = await r.json(), solo = caja.dataset.asignaturasPrivadas;
  const lista = todas.filter((a) => !solo || a.slug === solo);
  caja.replaceChildren(...(lista.length ? lista.map((a) => seccion(a, 'suelta' in caja.dataset))
    : [el('p', { class: 'asig-vacia' }, 'Aún no hay ninguna. Se añaden con el archivo de IMPORTAR DATOS.')]));
  document.dispatchEvent(new CustomEvent('atlas:listas'));
  return todas;
}

export const listas = dibujar();
