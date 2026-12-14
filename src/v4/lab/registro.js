// Registro de animaciones: cada sección anota aquí sus líneas de tiempo para que
// el panel de estudio las encuentre. Dos tipos:
//  - 'scrub':   amarrada al scroll (se estudia moviendo la página).
//  - 'disparo': corre una vez al aparecer (se estudia moviendo la línea de tiempo).
const secciones = new Map()
export function registrar(id, datos) { secciones.set(id, datos); return () => secciones.delete(id) }
export function lista() { return [...secciones.entries()].map(([id, d]) => ({ id, ...d })) }

// Sección que ocupa el centro de la pantalla.
export function seccionActiva() {
  const mitad = innerHeight / 2
  let mejor = null
  for (const s of lista()) {
    const r = s.el?.getBoundingClientRect(); if (!r) continue
    if (r.top <= mitad && r.bottom >= mitad) mejor = s
  }
  return mejor
}

// Convierte una línea de tiempo de GSAP en barras para el panel, leyendo sus
// piezas. El nombre sale del data-lab del elemento animado o de su clase.
export function pasosDe(tl) {
  return tl.getChildren(false, true, true).filter((t) => t.totalDuration() > 0 || t.vars?.id).map((t, i) => {
    const el = t.targets?.()[0]
    const props = Object.keys(t.vars || {}).filter((k) => !['duration', 'ease', 'delay', 'stagger', 'onUpdate', 'onComplete', 'immediateRender', 'overwrite', 'id', 'runBackwards', 'startAt', 'parent', 'data'].includes(k))
    const nombre = t.vars?.id || el?.dataset?.lab || (el && el.className && String(el.className).split(' ')[0]) || (t.getChildren ? 'grupo' : 'pausa')
    const ease = typeof t.vars?.ease === 'string' ? t.vars.ease : (t.parent?.vars?.defaults?.ease || 'power1.out')
    return { id: i, nombre, propiedad: props.join(', ') || '—', curva: ease, inicio: t.startTime(), duracion: t.totalDuration() || 0.0001, n: t.targets?.().length || 0 }
  })
}
