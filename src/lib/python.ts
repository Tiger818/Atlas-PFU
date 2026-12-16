// Resaltado mínimo de Python con las clases de Quiet Press (kw, str, com, fn, num).
const KW = new Set('and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield'.split(' '));
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const TOKEN = /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|[rfbu]?'(?:\\.|[^'\\\n])*'|[rfbu]?"(?:\\.|[^"\\\n])*")|(\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b)|([A-Za-z_]\w*)(?=\s*\()|([A-Za-z_]\w*)/g;

export function resaltarPython(codigo: string): string {
  let out = '', ultimo = 0, m: RegExpExecArray | null;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(codigo))) {
    out += esc(codigo.slice(ultimo, m.index));
    const [t, com, str, num, fn, id] = m;
    if (com) out += `<span class="com">${esc(t)}</span>`;
    else if (str) out += `<span class="str">${esc(t)}</span>`;
    else if (num) out += `<span class="num">${t}</span>`;
    else if (fn) out += KW.has(fn) ? `<span class="kw">${fn}</span>` : `<span class="fn">${fn}</span>`;
    else out += KW.has(id) ? `<span class="kw">${id}</span>` : id;
    ultimo = m.index + t.length;
  }
  return out + esc(codigo.slice(ultimo));
}
export { esc };
