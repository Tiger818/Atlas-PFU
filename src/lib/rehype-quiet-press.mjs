// Adapta el Markdown de los temas MDX al marcado Quiet Press:
//  - ### título  → <h3 class="sub">
//  - tablas      → envueltas en <div class="table-wrap">
export function rehypeQuietPress() {
  return (tree) => {
    const visitar = (nodo) => {
      if (!nodo.children) return;
      nodo.children = nodo.children.map((hijo) => {
        if (hijo.type === 'element' && hijo.tagName === 'h3') {
          const cls = hijo.properties.className || [];
          if (!cls.length) hijo.properties.className = ['sub'];
        }
        if (hijo.type === 'element' && hijo.tagName === 'table') {
          return { type: 'element', tagName: 'div', properties: { className: ['table-wrap'] }, children: [hijo] };
        }
        visitar(hijo);
        return hijo;
      });
    };
    visitar(tree);
  };
}
