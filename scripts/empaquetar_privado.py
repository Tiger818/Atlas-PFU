"""Prepara un tema HTML autocontenido para una asignatura privada (zona /privado/).

Uso:
  python3 scripts/empaquetar_privado.py <asignatura.json> <salida.json> <tema.html> [<tema.html> …]

<asignatura.json>  { slug, nombre, corto, c, periodo, programa, temas: [{ n, titulo }] }
<salida.json>      archivo para IMPORTAR DATOS en /privado/. Guárdalo fuera del repositorio.

Separa cada tema igual que scripts/migrar_html.py (mismos descartes de scripts y CSS comunes), pero en
lugar de escribirlo en src/content lo deja en el JSON que el Worker guarda en KV.
"""
import json
import os
import re
import subprocess
import sys
import tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def leer(ruta):
    return open(ruta, encoding='utf-8').read()


def empaquetar(html, slug):
    with tempfile.TemporaryDirectory() as d:
        subprocess.run([sys.executable, os.path.join(RAIZ, 'scripts/migrar_html.py'), html, slug, d,
                        '--base', os.path.join(RAIZ, 'src/styles/quiet-press.css')], check=True)
        fm = leer(os.path.join(d, 'index.mdx')).split('---')[1]
        campo = lambda k: (lambda m: json.loads(m.group(1)) if m else None)(re.search(rf'^\s*{k}: (".*")$', fm, re.M))
        css = os.path.join(d, 'tema.css')
        viz = os.path.join(d, 'viz')
        return int(re.search(r'^numero: (\d+)$', fm, re.M).group(1)), {
            'titulo': campo('titulo'), 'titular': campo('titular'), 'entradilla': campo('entradilla'),
            'ficha': {k: campo(k) for k in ('lectura', 'nivel', 'previo', 'edicion') if campo(k)},
            'cuerpo': leer(os.path.join(d, 'cuerpo.html')),
            'css': leer(css) if os.path.exists(css) else '',
            'viz': [leer(os.path.join(viz, f)) for f in sorted(os.listdir(viz))],
        }


def main():
    if len(sys.argv) < 4:
        raise SystemExit(__doc__)
    asig, salida, temas = json.loads(leer(sys.argv[1])), os.path.abspath(sys.argv[2]), sys.argv[3:]
    if salida.startswith(RAIZ + os.sep):
        raise SystemExit('La salida es privada: guárdala fuera del repositorio.')
    titulos = {t['n']: t['titulo'] for t in asig['temas']}
    datos = {'asignaturas': [asig], 'temas': {}}
    for ruta in temas:
        n, tema = empaquetar(ruta, asig['slug'])
        if titulos.get(n) != tema['titulo']:
            raise SystemExit(f'{ruta}: el título «{tema["titulo"]}» no es el del tema {n} en la asignatura')
        datos['temas'][f'{asig["slug"]}/{n}'] = tema
    with open(salida, 'w', encoding='utf-8') as f:
        json.dump(datos, f, ensure_ascii=False, indent=1)
    print(f'{salida}: {len(datos["temas"])} temas, {os.path.getsize(salida) // 1024} KB')


if __name__ == '__main__':
    main()
