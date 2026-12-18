// Barra de cada visualización Mono (.mv-top), 18 dic 2026: agrupa cada rótulo con su control,
// cambia el desplegable de ejemplos por botones a la vista y el botón de práctica (CLASIFICAR o
// PREDECIR) por un interruptor de modo de dos posiciones. No toca la lógica de las visualizaciones:
// el desplegable y el botón originales siguen en la página, ocultos, y los controles nuevos los accionan.

function boton(texto) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'btn';
  b.textContent = texto;
  return b;
}

function opciones(sel) {
  const caja = document.createElement('span');
  caja.className = 'opc';
  caja.setAttribute('role', 'group');
  caja.setAttribute('aria-label', sel.getAttribute('aria-label') || 'Opciones');
  const bs = [...sel.options].map((o) => {
    const b = boton(o.textContent);
    b.addEventListener('click', () => {
      if (sel.value !== o.value) {
        sel.value = o.value;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
      marcar();
    });
    caja.appendChild(b);
    return b;
  });
  function marcar() {
    bs.forEach((b, i) => b.setAttribute('aria-pressed', String(sel.selectedIndex === i)));
  }
  sel.addEventListener('change', marcar);
  sel.hidden = true;
  sel.tabIndex = -1;
  marcar();
  return caja;
}

function modo(pr) {
  const g = document.createElement('div');
  g.className = 'grp modo';
  const rot = document.createElement('span');
  rot.className = 'mut';
  rot.textContent = 'MODO';
  const sw = document.createElement('span');
  sw.className = 'seg';
  sw.setAttribute('role', 'group');
  sw.setAttribute('aria-label', 'Modo');
  const a = boton('PASO A PASO');
  const b = boton(pr.textContent.trim());
  b.classList.add('pr');
  sw.append(a, b);
  const activo = () => pr.getAttribute('aria-pressed') === 'true';
  a.addEventListener('click', () => { if (activo()) pr.click(); });
  b.addEventListener('click', () => { if (!activo()) pr.click(); });
  function marcar() {
    a.setAttribute('aria-pressed', String(!activo()));
    b.setAttribute('aria-pressed', String(activo()));
  }
  new MutationObserver(marcar).observe(pr, { attributes: true, attributeFilter: ['aria-pressed'] });
  pr.hidden = true;
  pr.tabIndex = -1;
  g.append(rot, sw, pr);
  marcar();
  return g;
}

function mejorar(top) {
  if (top.dataset.barra) return;
  top.dataset.barra = '1';
  const hijos = [...top.children];
  const sc = hijos.find((e) => e.classList.contains('sc'));
  const pr = hijos.find((e) => e.tagName === 'BUTTON' && /-pr$/.test(e.id) && e.hasAttribute('aria-pressed'));
  const grupos = [];
  let g = null;
  for (const e of hijos) {
    if (e === sc || e === pr) continue;
    if (!g || e.classList.contains('mut')) {
      g = document.createElement('div');
      g.className = 'grp';
      grupos.push(g);
    }
    g.appendChild(e);
    if (e.tagName === 'SELECT') g.appendChild(opciones(e));
  }
  top.textContent = '';
  grupos.forEach((x) => top.appendChild(x));
  if (pr) top.appendChild(modo(pr));
  if (sc) top.appendChild(sc);
}

document.querySelectorAll('.mv .mv-top').forEach(mejorar);
