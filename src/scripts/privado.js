// Zona privada: si hay sesión de Cloudflare Access, muestra y permite cambiar el estado de cada
// tema y carga el material privado de UNIR. Sin sesión, la petición se redirige al inicio de
// sesión de Access (redirect: 'manual' la deja en «opaqueredirect») y la página no cambia.
// Solo se pregunta si este navegador ya entró alguna vez en /privado/ (marca «atlas-sesion»),
// para que los visitantes no hagan peticiones a la zona privada.
const BASE = (document.documentElement.dataset.base || '/').replace(/\/?$/, '/');
const API = BASE + 'privado/api/';
const ROTULO = { cerrado: 'CERRADO', 'en-curso': 'EN CURSO', 'sin-empezar': '' };

async function pedir(ruta, opciones = {}) {
  try {
    const r = await fetch(API + ruta, { redirect: 'manual', credentials: 'same-origin', cache: 'no-store', ...opciones });
    return r.ok ? r : null;
  } catch {
    return null;
  }
}

function pintar(estado) {
  document.querySelectorAll('[data-estado-de]').forEach((el) => {
    const e = estado[el.dataset.estadoDe] || 'sin-empezar';
    el.className = `chip est est-${e}`;
    el.textContent = ROTULO[e];
    el.hidden = !ROTULO[e];
  });
  document.querySelectorAll('[data-estado-sel]').forEach((sel) => {
    sel.value = estado[sel.dataset.estadoSel] || 'sin-empezar';
    sel.dataset.v = sel.value;
    sel.closest('.est-edit').hidden = false;
  });
  document.querySelectorAll('[data-medidor]').forEach((m) => {
    const slug = m.dataset.medidor, total = +m.dataset.total;
    const de = (e) => Object.entries(estado).filter(([t, v]) => t.startsWith(slug + '/') && v === e).length;
    const pub = document.querySelectorAll(`li[data-tema^="${slug}/"]:not(.sin)`);
    const prep = [...pub].filter((li) => !estado[li.dataset.tema]).length;
    const [c, k, p] = m.children;
    c.style.width = `${(100 * de('cerrado')) / total}%`;
    k.style.width = `${(100 * de('en-curso')) / total}%`;
    p.style.width = `${(100 * prep) / total}%`;
  });
}

const marca = {
  hay: () => { try { return localStorage.getItem('atlas-sesion') === '1'; } catch { return false; } },
  quitar: () => { try { localStorage.removeItem('atlas-sesion'); } catch {} },
};

async function iniciar() {
  if (!marca.hay()) return;
  const r = await pedir('estado');
  if (!r || !(r.headers.get('content-type') || '').includes('json')) return marca.quitar();
  const datos = await r.json();
  let estado = datos.estado || {};
  document.documentElement.classList.add('con-sesion');
  document.querySelectorAll('[data-entrar]').forEach((a) => (a.textContent = 'MI ZONA'));
  pintar(estado);

  document.addEventListener('change', async (ev) => {
    const sel = ev.target.closest('[data-estado-sel]');
    if (!sel) return;
    sel.disabled = true;
    const resp = await pedir('estado', {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ tema: sel.dataset.estadoSel, estado: sel.value }),
    });
    if (resp) estado = (await resp.json()).estado;
    pintar(estado);
    sel.disabled = false;
  });
  // Las asignaturas privadas se dibujan después (src/scripts/asignaturas-privadas.js)
  document.addEventListener('atlas:listas', () => pintar(estado));

  document.querySelectorAll('[data-material]').forEach(async (el) => {
    const m = await pedir('material/' + el.dataset.material);
    if (!m) return;
    el.innerHTML = await m.text();
    el.hidden = false;
  });
  window.atlasSesion = datos;
  document.dispatchEvent(new CustomEvent('atlas:sesion', { detail: datos }));
}

iniciar();
