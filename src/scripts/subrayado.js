// Subrayados de la zona privada: con la sesión iniciada, seleccionar texto de un tema muestra
// el botón RESALTAR. Cada subrayado guarda el texto y unos caracteres de contexto (prefijo y
// sufijo) para volver a encontrarlo aunque cambie el resto de la página, y una nota opcional.
// Se guardan en KV a través de la API privada; sin sesión este script no hace nada.
const BASE = (document.documentElement.dataset.base || '/').replace(/\/?$/, '/');
const API = BASE + 'privado/api/subrayados/';
const FUERA = 'script,style,svg,button,input,select,textarea,.tema-nav,.material-privado,.subr-bar,.subr-pop,.plegable-a,.plegable-n';
const CTX = 40;

const main = document.querySelector('main[data-tema]');
let lista = [];

function nodos() {
  const out = [];
  let pos = 0;
  const w = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement.closest(FUERA) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  for (let n; (n = w.nextNode()); ) {
    out.push({ n, ini: pos });
    pos += n.data.length;
  }
  return { out, texto: out.map((x) => x.n.data).join('') };
}

// Posición [ini, fin) de la selección dentro del texto del tema, o null.
function rangoGlobal(r) {
  const { out, texto } = nodos();
  let ini = null, fin = null;
  for (const { n, ini: p } of out) {
    if (!r.intersectsNode(n)) continue;
    const a = n === r.startContainer ? r.startOffset : 0;
    const b = n === r.endContainer ? r.endOffset : n.data.length;
    if (b <= a) continue;
    if (ini === null) ini = p + a;
    fin = p + b;
  }
  if (ini === null) return null;
  while (ini < fin && /\s/.test(texto[ini])) ini++;
  while (fin > ini && /\s/.test(texto[fin - 1])) fin--;
  return fin - ini >= 3 ? { ini, fin, texto } : null;
}

function localizar(s, texto) {
  let mejor = -1, puntos = -1;
  for (let i = texto.indexOf(s.texto); i >= 0; i = texto.indexOf(s.texto, i + 1)) {
    let p = 0;
    const antes = texto.slice(Math.max(0, i - CTX), i), despues = texto.slice(i + s.texto.length, i + s.texto.length + CTX);
    while (p < s.prefijo.length && antes[antes.length - 1 - p] === s.prefijo[s.prefijo.length - 1 - p]) p++;
    let q = 0;
    while (q < s.sufijo.length && despues[q] === s.sufijo[q]) q++;
    if (p + q > puntos) { puntos = p + q; mejor = i; }
  }
  return mejor;
}

function pintar(s) {
  const { out, texto } = nodos();
  const ini = localizar(s, texto);
  if (ini < 0) return false;
  const fin = ini + s.texto.length;
  for (const { n, ini: p } of out) {
    const a = Math.max(ini, p) - p, b = Math.min(fin, p + n.data.length) - p;
    if (b <= a || !n.data.slice(a, b).trim()) continue;
    let t = n;
    if (a > 0) t = t.splitText(a);
    if (b - a < t.data.length) t.splitText(b - a);
    const m = document.createElement('mark');
    m.className = 'subr' + (s.nota ? ' con-nota' : '');
    m.dataset.subr = s.id;
    if (s.nota) m.title = s.nota;
    t.replaceWith(m);
    m.appendChild(t);
  }
  const primera = main.querySelector(`mark[data-subr="${s.id}"]`);
  if (primera) primera.id = 'subr-' + s.id;
  return true;
}

function quitar(id) {
  main.querySelectorAll(`mark[data-subr="${id}"]`).forEach((m) => {
    const p = m.parentNode;
    m.replaceWith(...m.childNodes);
    p.normalize();
  });
}

async function pedir(ruta, opciones = {}) {
  try {
    const r = await fetch(API + ruta, { redirect: 'manual', credentials: 'same-origin', cache: 'no-store', ...opciones });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

const guardar = (s) => pedir(main.dataset.tema, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(s) });

function seccionDe(nodo) {
  const sec = (nodo.nodeType === 1 ? nodo : nodo.parentElement).closest('section.section-block');
  if (!sec) return '';
  const lab = sec.querySelector('.label'), tit = sec.querySelector('.section-title');
  const num = lab && lab.textContent.match(/§\s*\d+/);
  return [num ? num[0].replace(/\s/g, '') : '', tit ? tit.textContent.replace(/\s+/g, ' ').trim() : ''].filter(Boolean).join(' ');
}

// Botón flotante RESALTAR y ventana de nota
const bar = document.createElement('div');
bar.className = 'subr-bar';
bar.hidden = true;
bar.innerHTML = '<button type="button">RESALTAR</button>';
const pop = document.createElement('div');
pop.className = 'subr-pop';
pop.hidden = true;
pop.setAttribute('role', 'dialog');
pop.innerHTML = '<span class="label">— NOTA DEL SUBRAYADO</span><textarea rows="3" placeholder="Opcional"></textarea>'
  + '<div class="acc"><button type="button" data-a="guardar">GUARDAR</button><button type="button" data-a="borrar">BORRAR</button><button type="button" data-a="cerrar">CERRAR</button></div>';
let abierto = null, seleccion = null;

function situar(el, rect) {
  el.hidden = false;
  const w = el.offsetWidth, x = Math.min(Math.max(8, rect.left + rect.width / 2 - w / 2), innerWidth - w - 8);
  el.style.left = x + scrollX + 'px';
  el.style.top = rect.bottom + scrollY + 10 + 'px';
}

function revisarSeleccion() {
  const sel = getSelection();
  if (!sel.rangeCount || sel.isCollapsed) { bar.hidden = true; seleccion = null; return; }
  const r = sel.getRangeAt(0);
  if (!main.contains(r.commonAncestorContainer) || (r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement).closest(FUERA)) {
    bar.hidden = true; return;
  }
  const g = rangoGlobal(r);
  if (!g) { bar.hidden = true; return; }
  seleccion = { g, nodo: r.startContainer };
  const rects = r.getClientRects();
  situar(bar, rects[rects.length - 1] || r.getBoundingClientRect());
}

function abrir(id, rect) {
  const s = lista.find((x) => x.id === id);
  if (!s) return;
  abierto = s;
  pop.querySelector('textarea').value = s.nota || '';
  situar(pop, rect);
}

async function iniciar() {
  if (!main || iniciar.hecho) return;
  iniciar.hecho = true;
  const datos = await pedir(main.dataset.tema);
  if (!datos) return;
  lista = datos;
  document.body.append(bar, pop);
  document.documentElement.classList.add('con-subrayados');
  lista.forEach(pintar);
  const h = location.hash.match(/^#subr-([a-z0-9]+)$/);
  const destino = h && document.getElementById('subr-' + h[1]);
  if (destino) {
    for (let d = destino.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
    destino.scrollIntoView({ block: 'center' });
    main.querySelectorAll(`mark[data-subr="${h[1]}"]`).forEach((m) => m.classList.add('destello'));
  }

  let t;
  document.addEventListener('selectionchange', () => { clearTimeout(t); t = setTimeout(revisarSeleccion, 250); });
  bar.addEventListener('mousedown', (e) => e.preventDefault());
  bar.querySelector('button').addEventListener('click', async () => {
    if (!seleccion) return;
    const { g, nodo } = seleccion;
    const s = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      texto: g.texto.slice(g.ini, g.fin),
      prefijo: g.texto.slice(Math.max(0, g.ini - CTX), g.ini),
      sufijo: g.texto.slice(g.fin, g.fin + CTX),
      nota: '', seccion: seccionDe(nodo), creado: new Date().toISOString(),
    };
    bar.hidden = true;
    getSelection().removeAllRanges();
    const r = await guardar(s);
    if (!r) return;
    lista = r;
    pintar(s);
    const m = main.querySelector(`mark[data-subr="${s.id}"]`);
    if (m) abrir(s.id, m.getBoundingClientRect());
  });
  main.addEventListener('click', (e) => {
    const m = e.target.closest('mark.subr');
    if (m && getSelection().isCollapsed) abrir(m.dataset.subr, m.getBoundingClientRect());
  });
  pop.addEventListener('click', async (e) => {
    const a = e.target.closest('button')?.dataset.a;
    if (!a || !abierto) return;
    const s = abierto;
    if (a === 'guardar') {
      const nota = pop.querySelector('textarea').value.trim();
      const r = await guardar({ ...s, nota });
      if (r) {
        lista = r;
        main.querySelectorAll(`mark[data-subr="${s.id}"]`).forEach((m) => {
          m.classList.toggle('con-nota', !!nota);
          if (nota) m.title = nota; else m.removeAttribute('title');
        });
      }
    } else if (a === 'borrar') {
      const r = await pedir(`${main.dataset.tema}/${s.id}`, { method: 'DELETE' });
      if (r) { lista = r; quitar(s.id); }
    }
    pop.hidden = true;
    abierto = null;
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { pop.hidden = true; abierto = null; } });
}

if (main) {
  if (window.atlasSesion) iniciar();
  else document.addEventListener('atlas:sesion', iniciar);
}
