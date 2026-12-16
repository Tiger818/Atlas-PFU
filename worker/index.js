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

const ESTADOS = new Set(['cerrado', 'en-curso', 'sin-empezar']);
const TEMA = /^[a-z0-9-]+\/\d{1,2}$/;
const ID = /^[a-z0-9]{6,24}$/;
const MAX_SUBRAYADOS = 500;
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

async function todos(env, prefijo) {
  const out = {};
  let cursor;
  do {
    const l = await env.ATLAS.list({ prefix: prefijo, cursor });
    for (const k of l.keys) out[k.name.slice(prefijo.length)] = await env.ATLAS.get(k.name);
    cursor = l.list_complete ? null : l.cursor;
  } while (cursor);
  return out;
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
    return json({ ok: true, material: n, estado: Object.keys(datos.estado || {}).length, subrayados: ns });
  }
  if (ruta === 'exportar' && m === 'GET') {
    const subrayados = {};
    for (const [t, v] of Object.entries(await todos(env, 'subrayados:'))) subrayados[t] = JSON.parse(v);
    return json({ estado: await leerEstado(env), material: await todos(env, 'material:'), subrayados });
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
      const r = await env.ASSETS.fetch(request);
      const h = new Headers(r.headers);
      h.set('cache-control', 'no-store');
      return new Response(r.body, { status: r.status, headers: h });
    }
    return env.ASSETS.fetch(request);
  },
};
