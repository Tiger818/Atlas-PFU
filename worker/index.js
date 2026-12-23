// Worker del atlas: sirve la web estática (dist/) y la zona privada /privado/.
//
// /privado/* está protegida por Cloudflare Access (aplicación self-hosted con esa ruta).
// Además, el Worker comprueba el token de Access (cabecera Cf-Access-Jwt-Assertion):
// firma RS256 con las claves del equipo, emisor, audiencia (AUD) y caducidad. Sin
// ACCESS_TEAM y ACCESS_AUD configurados, la zona privada responde 503 y no expone nada.
//
// Datos en KV (binding ATLAS):
//   estado              JSON { "<asignatura>/<n>": "cerrado" | "en-curso" | "sin-empezar" }
//   material:<asig>/<n> HTML del bloque «Material del máster relacionado» de ese tema
//   subrayados:<asig>/<n> JSON [{ id, texto, prefijo, sufijo, nota, seccion, creado }]
//   asignaturas         JSON [{ slug, nombre, corto, c, periodo, programa, temas: [{ n, titulo }] }], asignaturas
//                       que solo existen en la zona privada (no están en el repositorio ni en la web pública)
//   tema:<asig>/<n>     JSON { titulo, titular, entradilla, ficha, cuerpo, css, viz: [js] } de sus temas
//
// Las páginas /privado/<asig>/ y /privado/<asig>/tema-NN/ se montan aquí: el molde es una página
// construida por Astro (/privado/plantilla-…/) y las marcas %%nombre%% se rellenan con los datos de KV.

const ESTADOS = new Set(['cerrado', 'en-curso', 'sin-empezar']);
const TEMA = /^[a-z0-9-]+\/\d{1,2}$/;
const ID = /^[a-z0-9]{6,24}$/;
const MAX_SUBRAYADOS = 500;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVADOS = new Set(['api', 'plantilla-tema', 'plantilla-asignatura']);
let certsCache = { url: '', at: 0, keys: [] };

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

function b64url(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
}

async function claves(iss, fetcher) {
  const url = `${iss}/cdn-cgi/access/certs`;
  if (certsCache.url === url && Date.now() - certsCache.at < 3600e3) return certsCache.keys;
  const r = await fetcher(url);
  if (!r.ok) throw new Error('certs ' + r.status);
  const { keys } = await r.json();
  certsCache = { url, at: Date.now(), keys };
  return keys;
}

// Devuelve el payload del token si es válido; null si no.
export async function verificarAccess(request, env, fetcher = fetch) {
  const token = request.headers.get('cf-access-jwt-assertion');
  if (!token || !env.ACCESS_TEAM || !env.ACCESS_AUD) return null;
  const partes = token.split('.');
  if (partes.length !== 3) return null;
  try {
    const cab = JSON.parse(new TextDecoder().decode(b64url(partes[0])));
    const pl = JSON.parse(new TextDecoder().decode(b64url(partes[1])));
    const iss = `https://${env.ACCESS_TEAM}.cloudflareaccess.com`;
    if (cab.alg !== 'RS256' || pl.iss !== iss) return null;
    const aud = Array.isArray(pl.aud) ? pl.aud : [pl.aud];
    if (!aud.includes(env.ACCESS_AUD)) return null;
    const ahora = Date.now() / 1000;
    if (typeof pl.exp !== 'number' || pl.exp < ahora || (pl.nbf && pl.nbf > ahora + 60)) return null;
    const jwk = (await claves(iss, fetcher)).find((k) => k.kid === cab.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64url(partes[2]), new TextEncoder().encode(partes[0] + '.' + partes[1]));
    return ok ? pl : null;
  } catch {
    return null;
  }
}

async function leerEstado(env) {
  return (await env.ATLAS.get('estado', 'json')) || {};
}

// Valida y normaliza un subrayado; devuelve null si no es válido.
function subrayado(d) {
  if (!d || typeof d !== 'object' || !ID.test(d.id || '')) return null;
  const txt = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
  const texto = txt(d.texto, 4000);
  if (!texto.trim()) return null;
  return {
    id: d.id, texto, prefijo: txt(d.prefijo, 80), sufijo: txt(d.sufijo, 80),
    nota: txt(d.nota, 4000), seccion: txt(d.seccion, 200),
    creado: typeof d.creado === 'string' ? d.creado.slice(0, 40) : new Date().toISOString(),
  };
}

async function leerSubrayados(env, tema) {
  return (await env.ATLAS.get('subrayados:' + tema, 'json')) || [];
}

async function guardarSubrayados(env, tema, lista) {
  if (lista.length) await env.ATLAS.put('subrayados:' + tema, JSON.stringify(lista));
  else await env.ATLAS.delete('subrayados:' + tema);
}

async function todasLasClaves(env, prefijo) {
  const out = [];
  let cursor;
  do {
    const l = await env.ATLAS.list({ prefix: prefijo, cursor });
    out.push(...l.keys.map((k) => k.name.slice(prefijo.length)));
    cursor = l.list_complete ? null : l.cursor;
  } while (cursor);
  return out;
}

async function todos(env, prefijo) {
  const out = {};
  for (const k of await todasLasClaves(env, prefijo)) out[k] = await env.ATLAS.get(prefijo + k);
  return out;
}

const texto = (v) => typeof v === 'string' && v.trim() !== '';
const nn = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

async function leerAsignaturas(env) {
  return (await env.ATLAS.get('asignaturas', 'json')) || [];
}

// Validan lo importado; devuelven null si no sirve.
function asignatura(d) {
  if (!d || typeof d !== 'object' || !SLUG.test(d.slug || '') || RESERVADOS.has(d.slug)) return null;
  if (!texto(d.nombre) || !texto(d.corto) || !Array.isArray(d.temas) || !d.temas.length) return null;
  const temas = d.temas.map((t) => (t && Number.isInteger(t.n) && t.n > 0 && t.n < 100 && texto(t.titulo) ? { n: t.n, titulo: t.titulo } : null));
  if (temas.includes(null) || new Set(temas.map((t) => t.n)).size !== temas.length) return null;
  return {
    slug: d.slug, nombre: d.nombre, corto: d.corto, c: [1, 2, 3, 4, 5, 6].includes(d.c) ? d.c : 1,
    periodo: texto(d.periodo) ? d.periodo : '', programa: texto(d.programa) ? d.programa : '', temas: temas.sort((a, b) => a.n - b.n),
  };
}

function temaPrivado(d) {
  if (!d || typeof d !== 'object' || ![d.titulo, d.titular, d.entradilla, d.cuerpo].every(texto)) return null;
  const f = d.ficha || {};
  return {
    titulo: d.titulo, titular: d.titular, entradilla: d.entradilla, cuerpo: d.cuerpo,
    ficha: Object.fromEntries(['lectura', 'nivel', 'previo', 'edicion'].map((k) => [k, texto(f[k]) ? f[k] : '—'])),
    css: typeof d.css === 'string' ? d.css : '', viz: Array.isArray(d.viz) ? d.viz.filter(texto) : [],
  };
}

// Catálogo privado con el titular de los temas que ya tienen página.
async function catalogo(env) {
  const asigs = await leerAsignaturas(env);
  return Promise.all(asigs.map(async (a) => ({
    ...a,
    temas: await Promise.all(a.temas.map(async (t) => {
      const d = await env.ATLAS.get(`tema:${a.slug}/${t.n}`, 'json');
      return d ? { ...t, titular: d.titular } : t;
    })),
  })));
}

// Rellena las marcas %%clave%% de un molde en una sola pasada: lo que entra no se vuelve a mirar.
// Con la clave en mayúsculas (%%NOMBRE%%) el valor sale en mayúsculas.
async function rellenar(molde, datos, request, env) {
  const r = await env.ASSETS.fetch(new Request(new URL(`/privado/${molde}/`, request.url)));
  if (!r.ok) return null;
  const html = (await r.text()).replace(/%%(\w+)%%/g, (todo, k) => {
    if (k in datos) return datos[k];
    const min = Object.keys(datos).find((d) => d.toUpperCase() === k);
    return min ? esc(datos['_' + min].toUpperCase()) : todo;
  });
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
}

// Cada texto entra dos veces: escapado (clave) y tal cual (_clave), del que salen las mayúsculas.
const textos = (o) => Object.fromEntries(Object.entries(o).flatMap(([k, v]) => [[k, esc(v)], ['_' + k, String(v)]]));

// Página de una asignatura privada o de uno de sus temas; null si no existe.
async function pagina(request, env, slug, n) {
  const asig = (await leerAsignaturas(env)).find((a) => a.slug === slug);
  if (!asig) return null;
  const comunes = { slug, nombre: asig.nombre, corto: asig.corto, periodo: asig.periodo || 'Asignatura privada', programa: asig.programa || 'Zona privada', c: asig.c };
  if (n === undefined) return rellenar('plantilla-asignatura', textos(comunes), request, env);
  const d = await env.ATLAS.get(`tema:${slug}/${n}`, 'json');
  if (!d || !asig.temas.some((t) => t.n === n)) return null;
  const claves = await todasLasClaves(env, `tema:${slug}/`);
  const hermanos = asig.temas.filter((t) => claves.includes(String(t.n)));
  const i = hermanos.findIndex((t) => t.n === n), ant = hermanos[i - 1], sig = hermanos[i + 1];
  const ruta = (t) => `/privado/${slug}/tema-${nn(t.n)}/`;
  return rellenar('plantilla-tema', {
    ...textos({
      ...comunes, n, nn: nn(n), titulo: d.titulo, entradilla: d.entradilla, ...d.ficha,
      antUrl: ant ? ruta(ant) : `/privado/${slug}/`, antRotulo: ant ? `← TEMA ${nn(ant.n)}` : '← ASIGNATURA', antTexto: ant ? ant.titulo : asig.nombre,
      sigUrl: sig ? ruta(sig) : '/privado/', sigRotulo: sig ? `TEMA ${nn(sig.n)} →` : 'MI ZONA →', sigTexto: sig ? sig.titulo : 'Asignaturas privadas y subrayados',
    }),
    titular: d.titular,
    estilos: d.css ? `<style>${d.css}</style>` : '',
    cuerpo: d.cuerpo,
    visualizaciones: d.viz.map((js) => `<script>${js}</script>`).join('\n'),
  }, request, env);
}

async function api(request, env, ruta, usuario) {
  const m = request.method;
  if (ruta === 'estado' && m === 'GET') {
    return json({ usuario: usuario.email || null, estado: await leerEstado(env) });
  }
  if (ruta === 'estado' && m === 'PUT') {
    const { tema, estado } = await request.json().catch(() => ({}));
    if (!TEMA.test(tema || '') || !ESTADOS.has(estado)) return json({ error: 'datos no válidos' }, 400);
    const actual = await leerEstado(env);
    if (estado === 'sin-empezar') delete actual[tema];
    else actual[tema] = estado;
    await env.ATLAS.put('estado', JSON.stringify(actual));
    return json({ ok: true, estado: actual });
  }
  const mm = ruta.match(/^material\/([a-z0-9-]+\/\d{1,2})$/);
  if (mm && m === 'GET') {
    const html = await env.ATLAS.get('material:' + mm[1]);
    if (html === null) return new Response('', { status: 404 });
    return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
  }
  if (ruta === 'asignaturas' && m === 'GET') return json(await catalogo(env));
  if (ruta === 'subrayados' && m === 'GET') {
    const out = {};
    for (const [t, v] of Object.entries(await todos(env, 'subrayados:'))) out[t] = JSON.parse(v);
    return json(out);
  }
  const ms = ruta.match(/^subrayados\/([a-z0-9-]+\/\d{1,2})(?:\/([a-z0-9]+))?$/);
  if (ms) {
    const [, tema, id] = ms;
    if (m === 'GET' && !id) return json(await leerSubrayados(env, tema));
    if (m === 'PUT' && !id) {
      const s = subrayado(await request.json().catch(() => null));
      if (!s) return json({ error: 'subrayado no válido' }, 400);
      const lista = await leerSubrayados(env, tema);
      const i = lista.findIndex((x) => x.id === s.id);
      if (i >= 0) lista[i] = { ...s, creado: lista[i].creado };
      else if (lista.length >= MAX_SUBRAYADOS) return json({ error: 'demasiados subrayados en este tema' }, 400);
      else lista.push(s);
      await guardarSubrayados(env, tema, lista);
      return json(lista);
    }
    if (m === 'DELETE' && id) {
      const lista = (await leerSubrayados(env, tema)).filter((x) => x.id !== id);
      await guardarSubrayados(env, tema, lista);
      return json(lista);
    }
  }
  if (ruta === 'importar' && m === 'POST') {
    const datos = await request.json().catch(() => null);
    if (!datos || typeof datos !== 'object') return json({ error: 'JSON no válido' }, 400);
    // Asignaturas y temas privados: se valida todo antes de guardar nada.
    const nuevas = (datos.asignaturas || []).map(asignatura);
    if (nuevas.includes(null)) return json({ error: 'asignatura no válida' }, 400);
    const actuales = await leerAsignaturas(env);
    const asigs = [...actuales.map((a) => nuevas.find((x) => x.slug === a.slug) || a), ...nuevas.filter((x) => !actuales.some((a) => a.slug === x.slug))];
    const temas = [];
    for (const [t, d] of Object.entries(datos.temas || {})) {
      const [slug, num] = t.split('/');
      const v = temaPrivado(d);
      if (!v || !asigs.some((a) => a.slug === slug && a.temas.some((x) => String(x.n) === num))) return json({ error: `tema no válido: ${t}` }, 400);
      temas.push([t, v]);
    }
    let n = 0;
    if (datos.estado) {
      const actual = await leerEstado(env);
      for (const [t, e] of Object.entries(datos.estado)) {
        if (!TEMA.test(t) || !ESTADOS.has(e)) return json({ error: `estado no válido: ${t}` }, 400);
        if (e === 'sin-empezar') delete actual[t];
        else actual[t] = e;
      }
      await env.ATLAS.put('estado', JSON.stringify(actual));
    }
    for (const [t, html] of Object.entries(datos.material || {})) {
      if (!TEMA.test(t) || typeof html !== 'string') return json({ error: `material no válido: ${t}` }, 400);
      if (html.trim()) await env.ATLAS.put('material:' + t, html);
      else await env.ATLAS.delete('material:' + t);
      n++;
    }
    let ns = 0;
    for (const [t, lista] of Object.entries(datos.subrayados || {})) {
      if (!TEMA.test(t) || !Array.isArray(lista)) return json({ error: `subrayados no válidos: ${t}` }, 400);
      const limpia = lista.map(subrayado);
      if (limpia.includes(null) || limpia.length > MAX_SUBRAYADOS) return json({ error: `subrayados no válidos: ${t}` }, 400);
      await guardarSubrayados(env, t, limpia);
      ns += limpia.length;
    }
    // El tema va antes que el catálogo: la lista nunca enlaza una página que aún no está.
    for (const [t, v] of temas) await env.ATLAS.put('tema:' + t, JSON.stringify(v));
    if (nuevas.length) await env.ATLAS.put('asignaturas', JSON.stringify(asigs));
    return json({ ok: true, material: n, estado: Object.keys(datos.estado || {}).length, subrayados: ns, asignaturas: nuevas.length, temas: temas.length });
  }
  if (ruta === 'exportar' && m === 'GET') {
    const subrayados = {};
    for (const [t, v] of Object.entries(await todos(env, 'subrayados:'))) subrayados[t] = JSON.parse(v);
    const temas = {};
    for (const [t, v] of Object.entries(await todos(env, 'tema:'))) temas[t] = JSON.parse(v);
    return json({ estado: await leerEstado(env), material: await todos(env, 'material:'), subrayados, asignaturas: await leerAsignaturas(env), temas });
  }
  return json({ error: 'no encontrado' }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/privado' || url.pathname.startsWith('/privado/')) {
      if (!env.ACCESS_TEAM || !env.ACCESS_AUD) return new Response('Zona privada sin configurar', { status: 503 });
      const usuario = await verificarAccess(request, env);
      if (!usuario) return new Response('No autorizado', { status: 401 });
      if (url.pathname.startsWith('/privado/api/')) return api(request, env, url.pathname.slice(13), usuario);
      const p = url.pathname.match(/^\/privado\/([a-z0-9-]+)(?:\/tema-(\d{2}))?(\/?)$/);
      const propia = p && !RESERVADOS.has(p[1]) ? p : null;
      if (propia && !propia[3]) return Response.redirect(new URL(url.pathname + '/', url).href, 308);
      const r = (propia && (await pagina(request, env, propia[1], propia[2] && Number(propia[2])))) || (await env.ASSETS.fetch(request));
      const h = new Headers(r.headers);
      h.set('cache-control', 'no-store');
      return new Response(r.body, { status: r.status, headers: h });
    }
    return env.ASSETS.fetch(request);
  },
};
