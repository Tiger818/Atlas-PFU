// Pruebas del Worker de la zona privada: node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { verificarAccess } from '../worker/index.js';

const TEAM = 'equipo-prueba', AUD = 'aud-prueba', ISS = `https://${TEAM}.cloudflareaccess.com`;
const { publicKey, privateKey } = await crypto.subtle.generateKey(
  { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const jwk = { ...(await crypto.subtle.exportKey('jwk', publicKey)), kid: 'k1' };
const b64 = (o) => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
async function token(pl = {}, cab = {}) {
  const ahora = Math.floor(Date.now() / 1000);
  const h = b64({ alg: 'RS256', kid: 'k1', ...cab }), p = b64({ iss: ISS, aud: [AUD], exp: ahora + 600, email: 'yo@ejemplo.org', ...pl });
  const firma = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, new TextEncoder().encode(h + '.' + p));
  return `${h}.${p}.${Buffer.from(firma).toString('base64url')}`;
}
globalThis.fetch = async (u) => {
  assert.equal(u, `${ISS}/cdn-cgi/access/certs`);
  return new Response(JSON.stringify({ keys: [jwk] }));
};
function kv() {
  const m = new Map();
  return { m, get: async (k, t) => (m.has(k) ? (t === 'json' ? JSON.parse(m.get(k)) : m.get(k)) : null),
    put: async (k, v) => void m.set(k, v), delete: async (k) => void m.delete(k),
    list: async ({ prefix }) => ({ keys: [...m.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }) };
}
const env = (over = {}) => ({ ACCESS_TEAM: TEAM, ACCESS_AUD: AUD, ATLAS: kv(), ASSETS: { fetch: async () => new Response('estática') }, ...over });
const req = async (ruta, { t, ...o } = {}) => new Request('https://atlas.test' + ruta, { ...o, headers: { ...(t ? { 'cf-access-jwt-assertion': t } : {}), ...(o.headers || {}) } });

test('token válido', async () => {
  const pl = await verificarAccess(await req('/privado/', { t: await token() }), env());
  assert.equal(pl.email, 'yo@ejemplo.org');
});
test('tokens no válidos se rechazan', async () => {
  const e = env();
  for (const t of [await token({ aud: ['otra'] }), await token({ iss: 'https://otro.cloudflareaccess.com' }),
    await token({ exp: 1 }), await token({}, { alg: 'none' }), await token({}, { kid: 'x' }),
    (await token()).slice(0, -4) + 'AAAA', 'basura']) {
    assert.equal(await verificarAccess(await req('/privado/', { t }), e), null, t.slice(0, 20));
  }
});
test('sin configurar: 503; sin token: 401; público: estático', async () => {
  assert.equal((await worker.fetch(await req('/privado/api/estado'), env({ ACCESS_AUD: '' }))).status, 503);
  assert.equal((await worker.fetch(await req('/privado/api/estado'), env())).status, 401);
  assert.equal((await worker.fetch(await req('/privado'), env())).status, 401);
  assert.equal(await (await worker.fetch(await req('/'), env())).text(), 'estática');
});
test('estado: leer, cambiar y validar', async () => {
  const e = env(), t = await token();
  let r = await worker.fetch(await req('/privado/api/estado', { t }), e);
  assert.deepEqual((await r.json()).estado, {});
  r = await worker.fetch(await req('/privado/api/estado', { t, method: 'PUT', body: JSON.stringify({ tema: 'sistemas-inteligentes/3', estado: 'cerrado' }) }), e);
  assert.deepEqual((await r.json()).estado, { 'sistemas-inteligentes/3': 'cerrado' });
  r = await worker.fetch(await req('/privado/api/estado', { t, method: 'PUT', body: JSON.stringify({ tema: '../x', estado: 'cerrado' }) }), e);
  assert.equal(r.status, 400);
  r = await worker.fetch(await req('/privado/api/estado', { t, method: 'PUT', body: JSON.stringify({ tema: 'sistemas-inteligentes/3', estado: 'sin-empezar' }) }), e);
  assert.deepEqual((await r.json()).estado, {});
});
test('importar, material y exportar', async () => {
  const e = env(), t = await token();
  const datos = { estado: { 'aprendizaje-automatico/1': 'en-curso' }, material: { 'aprendizaje-automatico/1': '<h3>M</h3>' } };
  let r = await worker.fetch(await req('/privado/api/importar', { t, method: 'POST', body: JSON.stringify(datos) }), e);
  assert.deepEqual(await r.json(), { ok: true, material: 1, estado: 1, subrayados: 0, asignaturas: 0, temas: 0 });
  r = await worker.fetch(await req('/privado/api/material/aprendizaje-automatico/1', { t }), e);
  assert.equal(await r.text(), '<h3>M</h3>');
  assert.equal((await worker.fetch(await req('/privado/api/material/aprendizaje-automatico/2', { t }), e)).status, 404);
  assert.equal((await worker.fetch(await req('/privado/api/material/aprendizaje-automatico/1'), e)).status, 401);
  r = await worker.fetch(await req('/privado/api/exportar', { t }), e);
  assert.deepEqual(await r.json(), { ...datos, subrayados: {}, asignaturas: [], temas: {} });
});
test('subrayados: crear, editar, borrar, validar, exportar e importar', async () => {
  const e = env(), t = await token(), T = '/privado/api/subrayados/sistemas-inteligentes/3';
  const put = (b) => worker.fetch(new Request('https://atlas.test' + T, { method: 'PUT', body: JSON.stringify(b), headers: { 'cf-access-jwt-assertion': t } }), e);
  let r = await put({ id: 'abc123', texto: 'conocimiento tácito', prefijo: 'el ', sufijo: ' es', seccion: '3.3' });
  assert.equal((await r.json()).length, 1);
  r = await put({ id: 'abc123', texto: 'conocimiento tácito', nota: 'repasar' });
  const l = await r.json();
  assert.equal(l.length, 1); assert.equal(l[0].nota, 'repasar');
  for (const b of [{ id: 'x', texto: 'a' }, { id: 'abc999', texto: '   ' }, null]) assert.equal((await put(b)).status, 400);
  assert.equal((await worker.fetch(await req(T), e)).status, 401);
  r = await worker.fetch(await req('/privado/api/subrayados', { t }), e);
  assert.deepEqual(Object.keys(await r.json()), ['sistemas-inteligentes/3']);
  const copia = await (await worker.fetch(await req('/privado/api/exportar', { t }), e)).json();
  assert.equal(copia.subrayados['sistemas-inteligentes/3'][0].nota, 'repasar');
  r = await worker.fetch(await req(T + '/abc123', { t, method: 'DELETE' }), e);
  assert.deepEqual(await r.json(), []);
  assert.equal(e.ATLAS.m.has('subrayados:sistemas-inteligentes/3'), false);
  r = await worker.fetch(await req('/privado/api/importar', { t, method: 'POST', body: JSON.stringify({ subrayados: copia.subrayados }) }), e);
  assert.equal((await r.json()).subrayados, 1);
  r = await worker.fetch(await req('/privado/api/importar', { t, method: 'POST', body: JSON.stringify({ subrayados: { 'x/../1': [] } }) }), e);
  assert.equal(r.status, 400);
});

// Asignaturas que solo existen en la zona privada. Los datos son inventados.
const ASIG = { slug: 'prueba-privada', nombre: 'Prueba & privada', corto: 'PP', c: 2, periodo: 'Prueba', programa: 'Ensayo', temas: [{ n: 1, titulo: 'Uno' }, { n: 2, titulo: 'Dos' }, { n: 3, titulo: 'Tres' }] };
const tema = (titulo, extra = {}) => ({ titulo, titular: 'Un <em>titular</em>', entradilla: 'Entrada', ficha: { nivel: 'Fácil' }, cuerpo: `<p>secreto $& %%nombre%%</p>`, css: '.x{}', viz: ['var a=1;'], ...extra });
const MOLDES = {
  '/privado/plantilla-tema/': '<h1>%%titular%%</h1>%%estilos%%%%cuerpo%%%%visualizaciones%%<a href="%%antUrl%%">%%antRotulo%%</a><a href="%%sigUrl%%">%%sigRotulo%%</a><i data-tema="%%slug%%/%%n%%">%%nombre%%|%%NOMBRE%%|%%nn%%|%%previo%%</i>',
  '/privado/plantilla-asignatura/': '<h1>%%nombre%%</h1>%%PERIODO%%',
};
const conMoldes = () => env({ ASSETS: { fetch: async (r) => { const h = MOLDES[new URL(r.url).pathname]; return new Response(h || 'no está', { status: h ? 200 : 404 }); } } });

test('asignaturas privadas: importar, listar y exportar', async () => {
  const e = conMoldes(), t = await token();
  const importar = async (d) => worker.fetch(await req('/privado/api/importar', { t, method: 'POST', body: JSON.stringify(d) }), e);
  let r = await importar({ asignaturas: [ASIG], temas: { 'prueba-privada/1': tema('Uno') } });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.asignaturas, 1); assert.equal(d.temas, 1);
  const cat = await (await worker.fetch(await req('/privado/api/asignaturas', { t }), e)).json();
  assert.equal(cat[0].temas[0].titular, 'Un <em>titular</em>');
  assert.equal(cat[0].temas[1].titular, undefined);
  // Un tema nuevo se añade sin repetir el catálogo y no borra lo anterior
  assert.equal((await importar({ temas: { 'prueba-privada/3': tema('Tres') } })).status, 200);
  const copia = await (await worker.fetch(await req('/privado/api/exportar', { t }), e)).json();
  assert.deepEqual(Object.keys(copia.temas), ['prueba-privada/1', 'prueba-privada/3']);
  // La copia se puede volver a importar en una zona vacía
  const e2 = conMoldes();
  r = await worker.fetch(await req('/privado/api/importar', { t, method: 'POST', body: JSON.stringify(copia) }), e2);
  assert.equal((await r.json()).temas, 2);
});
test('asignaturas privadas: datos no válidos no guardan nada', async () => {
  const e = conMoldes(), t = await token();
  for (const d of [{ asignaturas: [{ ...ASIG, slug: 'api' }] }, { asignaturas: [{ ...ASIG, slug: '../x' }] }, { asignaturas: [{ ...ASIG, temas: [] }] },
    { temas: { 'no-existe/1': tema('Uno') } }, { asignaturas: [ASIG], temas: { 'prueba-privada/9': tema('Nueve') } },
    { asignaturas: [ASIG], temas: { 'prueba-privada/1': tema('Uno', { cuerpo: '' }) } }]) {
    const r = await worker.fetch(await req('/privado/api/importar', { t, method: 'POST', body: JSON.stringify(d) }), e);
    assert.equal(r.status, 400);
  }
  assert.equal(e.ATLAS.m.size, 0);
});
test('asignaturas privadas: páginas solo con sesión', async () => {
  const e = conMoldes(), t = await token();
  await worker.fetch(await req('/privado/api/importar', { t, method: 'POST', body: JSON.stringify({ asignaturas: [ASIG], temas: { 'prueba-privada/1': tema('Uno'), 'prueba-privada/3': tema('Tres') } }) }), e);
  for (const ruta of ['/privado/prueba-privada/', '/privado/prueba-privada/tema-01/', '/privado/api/asignaturas', '/privado/api/exportar', '/privado/plantilla-tema/']) {
    const r = await worker.fetch(await req(ruta), e);
    assert.equal(r.status, 401);
    assert.doesNotMatch(await r.text(), /secreto|Prueba/);
  }
  assert.equal((await worker.fetch(await req('/prueba-privada/tema-01/'), e)).status, 404);
  let r = await worker.fetch(await req('/privado/prueba-privada/tema-01/', { t }), e);
  assert.equal(r.headers.get('cache-control'), 'no-store');
  let h = await r.text();
  assert.match(h, /<p>secreto \$& %%nombre%%<\/p>/);        // el cuerpo entra tal cual
  assert.match(h, /<style>\.x\{\}<\/style>/); assert.match(h, /<script>var a=1;<\/script>/);
  assert.match(h, /data-tema="prueba-privada\/1">Prueba &#38; privada\|PRUEBA &#38; PRIVADA\|01\|—</);
  assert.match(h, /href="\/privado\/prueba-privada\/">← ASIGNATURA.*href="\/privado\/prueba-privada\/tema-03\/">TEMA 03 →/);
  h = await (await worker.fetch(await req('/privado/prueba-privada/', { t }), e)).text();
  assert.equal(h, '<h1>Prueba &#38; privada</h1>PRUEBA');
  assert.equal((await worker.fetch(await req('/privado/prueba-privada/tema-02/', { t }), e)).status, 404);
  assert.equal((await worker.fetch(await req('/privado/otra/', { t }), e)).status, 404);
  r = await worker.fetch(await req('/privado/prueba-privada/tema-01', { t }), e);
  assert.equal(r.status, 308);
});
