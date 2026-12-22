"""Migra un tema HTML autocontenido (estándar Quiet Press Mono) al atlas Astro.

Uso:
  python3 scripts/migrar_html.py <tema.html> <asignatura> <carpeta-destino> [--base src/styles/quiet-press.css]
                                 [--privado datos-privados.json]

El bloque «Material del máster relacionado» (material de UNIR) no se publica: se sustituye por un
hueco que solo se rellena con sesión iniciada, y su HTML se guarda en el JSON de --privado (o en la
ruta de la variable ATLAS_PRIVADO), fuera del repositorio. Ese JSON se importa en /privado/.

Separa el tema en:
  index.mdx   frontmatter (portada) + importación del cuerpo
  cuerpo.html contenido de <main> sin la carcasa (barra, tema, índice, pie)
  tema.css    reglas CSS que no están en el CSS común del atlas
  viz/*.js    scripts propios del tema (visualizaciones Mono)
Los scripts comunes (revelado + tema, test, índice) se descartan porque los pone la plantilla.
"""
import html
import json
import os
import re
import sys

COMUNES = {
    'revelado': "classList.add('js')",
    'test': "querySelector('[data-quiz]')",
    'indice': "getElementById('toc-btn')",
    'barra': "dataset.barra",  # barra de las visualizaciones: en el atlas la pone src/scripts/barra.js
}

# Reglas de los HTML autocontenidos que el atlas ya resuelve de otra forma: no pasan a tema.css.
# La del test escondería también el desplegable que lo envuelve (src/scripts/plegar.js).
SUSTITUIDAS = {'.quiz-on details{display:none}'}


def una(patron, texto, flags=re.S):
    m = re.search(patron, texto, flags)
    if not m:
        raise SystemExit(f'No encuentro: {patron}')
    return m


def texto_plano(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s)).strip()


def yaml_str(s):
    return json.dumps(s, ensure_ascii=False)


def main():
    args = sys.argv[1:]
    base_css = 'src/styles/quiet-press.css'
    privado = os.environ.get('ATLAS_PRIVADO')
    if '--privado' in args:
        i = args.index('--privado'); privado = args[i + 1]; del args[i:i + 2]
    if '--base' in args:
        i = args.index('--base'); base_css = args[i + 1]; del args[i:i + 2]
    src, asignatura, destino = args
    s = open(src, encoding='utf-8').read()

    # --- CSS propio del tema: líneas que no están en el CSS común
    estilos = re.findall(r'<style[^>]*>(.*?)</style>', s, re.S)
    comunes = set(l.strip() for l in open(base_css, encoding='utf-8').read().splitlines())
    propias = []
    for st in estilos:
        for l in st.splitlines():
            if l.strip() and l.strip() not in comunes | SUSTITUIDAS:
                propias.append(l)

    # --- Scripts: comunes fuera, propios a viz/
    viz = []
    for cuerpo in re.findall(r'<script[^>]*>(.*?)</script>', s, re.S):
        if any(firma in cuerpo for firma in COMUNES.values()):
            continue
        if cuerpo.strip():
            viz.append(cuerpo.strip())

    # --- Portada
    header = una(r'<header>(.*?)</header>', s).group(1)
    mast = texto_plano(una(r'<div class="mast">(.*?)</div>', header).group(1))
    numero = int(una(r'TEMA\s+(\d+)', mast).group(1))
    titular = una(r'<h1>(.*?)</h1>', header).group(1).strip()
    entradilla = texto_plano(una(r'</h1>\s*<p>(.*?)</p>', header).group(1))
    ficha = {}
    for k, v in re.findall(r'<div><b>(.*?)</b><span>(.*?)</span></div>', header):
        ficha[texto_plano(k).lower()] = texto_plano(v)
    titulo_doc = texto_plano(una(r'<title>(.*?)</title>', s).group(1))

    # --- Cuerpo: interior de <main>, sin scripts
    main_html = una(r'<main>(.*?)</main>', s).group(1)
    main_html = re.sub(r'<script[^>]*>.*?</script>', '', main_html, flags=re.S).strip() + '\n'
    # Temas antiguos marcan el test por id: se añade data-quiz a la sección con las respuestas
    if 'data-quiz' not in main_html:
        secs = list(re.finditer(r'<section class="section-block[^"]*"[^>]*>', main_html))
        for m in reversed(secs):
            if 'class="ans"' in main_html[m.end():]:
                main_html = main_html[:m.end() - 1] + ' data-quiz>' + main_html[m.end():]
                break

    # Material privado de UNIR: fuera de la página pública
    bloque = re.search(r'<h3 class="sub">Material del máster relacionado</h3>.*?'
                       r'MATERIAL DEL MÁSTER RELACIONADO · ELABORACIÓN PROPIA</p>\n?', main_html, re.S)
    if bloque:
        if not privado:
            raise SystemExit('El tema tiene material privado: indica --privado <json> o ATLAS_PRIVADO')
        clave = f'{asignatura}/{numero}'
        datos = json.load(open(privado, encoding='utf-8')) if os.path.exists(privado) else {}
        datos.setdefault('material', {})[clave] = bloque.group(0).strip()
        os.makedirs(os.path.dirname(os.path.abspath(privado)), exist_ok=True)
        json.dump(datos, open(privado, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        hueco = f'<div class="material-privado" data-material="{clave}" hidden></div>\n'
        main_html = main_html[:bloque.start()] + hueco + main_html[bloque.end():]
        print(f'  material privado de {clave} → {privado}')
    assert 'MATERIAL DEL MÁSTER' not in main_html.upper(), 'queda material privado en el cuerpo'

    os.makedirs(os.path.join(destino, 'viz'), exist_ok=True)
    open(os.path.join(destino, 'cuerpo.html'), 'w', encoding='utf-8').write(main_html)
    if propias:
        open(os.path.join(destino, 'tema.css'), 'w', encoding='utf-8').write(
            '/* Reglas propias de este tema (no están en el CSS común) */\n' + '\n'.join(propias) + '\n')
    nombres = []
    for i, js in enumerate(viz, 1):
        m = re.search(r"getElementById\('([\w-]+)'\)", js)
        nombre = f'{i:02d}-{m.group(1) if m else "viz"}.js'
        open(os.path.join(destino, 'viz', nombre), 'w', encoding='utf-8').write(js + '\n')
        nombres.append(nombre)

    fm = ['---',
          f'asignatura: {asignatura}',
          f'numero: {numero}',
          f'titulo: {yaml_str(re.sub(r"^Tema \d+\.\s*", "", titulo_doc.split(" · ")[0]))}',
          f'titular: {yaml_str(titular)}',
          f'entradilla: {yaml_str(entradilla)}',
          'ficha:']
    for k in ('lectura', 'nivel', 'previo', 'edición'):
        if k in ficha:
            fm.append(f'  {k.replace("ó", "o")}: {yaml_str(ficha[k])}')
    fm += [f'origen: {yaml_str(os.path.basename(src))}', 'formato: html', '---', '']
    imports = ["import Viz from '../../../../components/tema/Viz.astro';",
               "import cuerpo from './cuerpo.html?raw';"]
    if propias:
        imports.append("import './tema.css';")
    for i, n in enumerate(nombres):
        imports.append(f"import viz{i + 1} from './viz/{n}?raw';")
    body = ['{/* Tema migrado desde el HTML autocontenido. El contenido está en cuerpo.html. */}',
            '<Fragment set:html={cuerpo} />', '']
    body += [f'<Viz codigo={{viz{i + 1}}} />' for i in range(len(nombres))]
    open(os.path.join(destino, 'index.mdx'), 'w', encoding='utf-8').write(
        '\n'.join(fm) + '\n'.join(imports) + '\n\n' + '\n'.join(body) + '\n')
    print(f'{destino}: tema {numero}, {len(main_html)//1024} KB de cuerpo, '
          f'{len(propias)} líneas CSS propias, {len(nombres)} visualizaciones')


if __name__ == '__main__':
    main()
