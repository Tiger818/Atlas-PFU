// Enlaces internos que respetan el «base» del despliegue (p. ej. /atlas-pfu/ en GitHub Pages).
export const url = (ruta = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + ruta.replace(/^\//, '');
