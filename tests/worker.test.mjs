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
  assert.deepEqual(await r.json(), { ok: true, material: 1, estado: 1 });
  r = await worker.fetch(await req('/privado/api/material/aprendizaje-automatico/1', { t }), e);
  assert.equal(await r.text(), '<h3>M</h3>');
  assert.equal((await worker.fetch(await req('/privado/api/material/aprendizaje-automatico/2', { t }), e)).status, 404);
  assert.equal((await worker.fetch(await req('/privado/api/material/aprendizaje-automatico/1'), e)).status, 401);
  r = await worker.fetch(await req('/privado/api/exportar', { t }), e);
  assert.deepEqual(await r.json(), datos);
});
