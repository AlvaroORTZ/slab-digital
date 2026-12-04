// Transición entre páginas, como la de la web de referencia:
// 1) al pulsar un enlace, un telón negro sube desde abajo y tapa la página (la página sube un poco);
// 2) se carga la página nueva ya tapada;
// 3) el telón sigue subiendo y se va por arriba mientras la página nueva sube y aparece.
const SALIDA = 700; // ms, igual que la duración de .saliendo .telon en el CSS

function esInterno(a: HTMLAnchorElement, e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
  if (a.target && a.target !== '_self') return false;
  if (a.hasAttribute('download')) return false;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return false;
  // Ancla dentro de la misma página: desplazamiento normal, sin telón
  if (url.pathname === location.pathname && url.search === location.search) return false;
  return true;
}

export function iniciarTransiciones() {
  const raiz = document.documentElement;
  const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Llegada: retirar el telón
  if (raiz.classList.contains('llegando')) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      raiz.classList.add('revelando');
      setTimeout(() => raiz.classList.remove('llegando', 'revelando'), 1300);
    }));
  }

  // Volver atrás con la caché del navegador: quitar el telón que se quedó puesto
  addEventListener('pageshow', (e) => { if (e.persisted) raiz.classList.remove('saliendo', 'llegando', 'revelando'); });

  if (sinMovimiento) return;
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a');
    if (!a || !esInterno(a, e)) return;
    e.preventDefault();
    if (raiz.classList.contains('saliendo')) return;
    try { sessionStorage.setItem('telon', '1'); } catch {}
    raiz.classList.add('saliendo');
    setTimeout(() => { location.href = a.href; }, SALIDA);
  });
}
