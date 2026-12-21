// Pliega los apartados de un tema para que la página no abrume: de cada uno quedan a la vista el
// título y la entradilla, y el resto se abre con un desplegable. Dentro, «Comprueba lo que has
// entendido» va en su propio desplegable. Se aplica al cargar, así que sin JavaScript la página se
// lee entera. Lo que se deja abierto se recuerda hasta cerrar la pestaña.
const main = document.querySelector('main[data-tema]');
const CLAVE = 'atlas-abiertos:' + (main ? main.dataset.tema : '');
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

function crear(clase, resumen) {
  const d = document.createElement('details');
  d.className = 'plegable ' + clase;
  const s = document.createElement('summary');
  s.append(...resumen);
  d.append(s);
  return d;
}

function span(clase, texto) {
  const e = document.createElement('span');
  e.className = clase;
  e.textContent = texto;
  return e;
}

// h3 «Comprueba lo que has entendido» + indicación + preguntas → un desplegable
function plegarPreguntas(sec) {
  sec.querySelectorAll(':scope > h3.sub').forEach((h) => {
    if (!/^Comprueba lo que has entendido/i.test(h.textContent.trim())) return;
    const grupo = [];
    let n = 0;
    for (let e = h.nextElementSibling; e && (e.matches('details') || (!n && e.matches('p'))); e = e.nextElementSibling) {
      grupo.push(e);
      if (e.matches('details')) n++;
    }
    if (!n) return;
    const d = crear('plegable-preguntas', []);
    h.before(d);
    d.firstChild.append(h, span('plegable-n', plural(n, 'PREGUNTA', 'PREGUNTAS')));
    d.append(...grupo);
  });
}

// Qué hay dentro del apartado: [acción, detalle, figuras (se ocultan en el móvil)]
function resumir(sec, resto) {
  if (sec.hasAttribute('data-quiz')) return ['HACER EL TEST', plural(sec.querySelectorAll('.ans').length, 'PREGUNTA', 'PREGUNTAS')];
  const nombre = sec.querySelector('.label')?.textContent || '';
  const cuenta = (sel) => resto.reduce((a, e) => a + (e.matches(sel) ? 1 : 0) + e.querySelectorAll(sel).length, 0);
  if (/ENTRENAMIENTOS/i.test(nombre)) return ['VER LOS EJERCICIOS', ''];
  if (/A FONDO/i.test(nombre)) return ['VER LOS RECURSOS', plural(cuenta('.card'), 'RECURSO', 'RECURSOS')];
  if (/REFERENCIAS/i.test(nombre)) return ['VER LAS REFERENCIAS', ''];
  const subs = resto.filter((e) => e.matches('h3.sub')).length, viz = cuenta('.mv');
  return ['LEER EL APARTADO', subs ? plural(subs, 'PUNTO', 'PUNTOS') : '', viz ? `${subs ? ' · ' : ''}${plural(viz, 'FIGURA', 'FIGURAS')}` : ''];
}

function plegarApartado(sec) {
  const cabecera = sec.querySelector(':scope > .lede') || sec.querySelector(':scope > .section-title');
  if (!cabecera) return null;
  const resto = [];
  for (let e = cabecera.nextElementSibling; e; e = e.nextElementSibling) resto.push(e);
  const visibles = resto.filter((e) => !e.hidden);
  // Las referencias ya vienen en su propio desplegable
  if (!visibles.length || (visibles.length === 1 && visibles[0].matches('details'))) return null;
  const [accion, detalle, figuras = ''] = resumir(sec, resto);
  const n = span('plegable-n', detalle);
  n.append(span('plegable-f', figuras));
  const d = crear('plegable-apartado', [span('plegable-a', accion), n]);
  d.dataset.apartado = sec.id;
  cabecera.after(d);
  d.append(...resto);
  if (!sec.hasAttribute('data-quiz')) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'plegable-fin';
    b.textContent = '↑ PLEGAR EL APARTADO';
    b.addEventListener('click', () => {
      d.open = false;
      sec.scrollIntoView({ block: 'start', behavior: 'instant' });
      d.firstChild.focus({ preventScroll: true });
    });
    d.append(b);
  }
  return d;
}

function iniciar() {
  const secs = [...main.querySelectorAll('section.section-block[id]')];
  secs.forEach(plegarPreguntas);
  // La introducción (primer apartado) se queda a la vista
  const apartados = secs.slice(1).map(plegarApartado).filter(Boolean);
  if (!apartados.length) return;

  let abiertos = [];
  try { abiertos = JSON.parse(sessionStorage.getItem(CLAVE)) || []; } catch { /* sin almacenamiento */ }
  apartados.forEach((d) => { d.open = abiertos.includes(d.dataset.apartado); });

  // Abrir o plegar todo: al principio del tema y en el índice
  const botones = [document.getElementById('toc-todo'), document.createElement('button')].filter(Boolean);
  const barra = document.createElement('div');
  barra.className = 'plegable-barra';
  barra.append(span('plegable-n', ''), botones[botones.length - 1]);
  secs[0].before(barra);
  const todos = () => apartados.every((d) => d.open);
  const pintar = () => {
    const n = apartados.filter((d) => d.open).length;
    barra.firstChild.textContent = `${n} DE ${apartados.length} APARTADOS ABIERTOS`;
    botones.forEach((b) => { b.textContent = todos() ? 'PLEGAR TODO' : 'ABRIR TODO'; });
  };
  botones.forEach((b) => {
    b.type = 'button';
    b.hidden = false;
    b.classList.add('plegable-todo');
    b.addEventListener('click', () => {
      const abrir = !todos();
      apartados.forEach((d) => { d.open = abrir; });
    });
  });
  pintar();

  apartados.forEach((d) => d.addEventListener('toggle', () => {
    pintar();
    // Las figuras miden su ancho: si la ventana cambió con el apartado plegado, que se recalculen
    if (d.open) window.dispatchEvent(new Event('resize'));
    try {
      sessionStorage.setItem(CLAVE, JSON.stringify(apartados.filter((x) => x.open).map((x) => x.dataset.apartado)));
    } catch { /* sin almacenamiento */ }
  }));

  // Un enlace a un apartado (índice, #sec-4) lo abre antes de desplazarse
  const abrirDestino = (hash) => {
    const e = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!e || !main.contains(e)) return null;
    for (let d = e.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
    const propio = e.querySelector(':scope > .plegable-apartado');
    if (propio) propio.open = true;
    return e;
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href^="#"]');
    if (a) abrirDestino(a.getAttribute('href'));
  }, true);
  window.addEventListener('hashchange', () => abrirDestino(location.hash)?.scrollIntoView());
  abrirDestino(location.hash)?.scrollIntoView({ behavior: 'instant' });

  // Al imprimir sale el tema completo
  let cerrados = [];
  window.addEventListener('beforeprint', () => {
    cerrados = [...main.querySelectorAll('.plegable:not([open])')];
    cerrados.forEach((d) => { d.open = true; });
  });
  window.addEventListener('afterprint', () => cerrados.forEach((d) => { d.open = false; }));
}

if (main) iniciar();
