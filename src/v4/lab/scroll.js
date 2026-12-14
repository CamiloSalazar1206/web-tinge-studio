// Motor de scroll del laboratorio: Lenis (scroll suave) + GSAP ScrollTrigger,
// conectados igual que en dhnn: Lenis mueve la página y le avisa a ScrollTrigger
// en cada cuadro; GSAP marca el ritmo con su reloj (ticker).
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((t) => lenis.raf(t * 1000))
gsap.ticker.lagSmoothing(0)

// Como dhnn: si cambia el alto de la página (cargan imágenes o videos de arriba),
// se recalculan todos los disparadores 300 ms después. Sin esto, las secciones de
// abajo quedan con inicios viejos y animan corridas.
let espera
new ResizeObserver(() => { clearTimeout(espera); espera = setTimeout(() => ScrollTrigger.refresh(), 300) }).observe(document.body)

// Lleva la página a un punto exacto del recorrido de un ScrollTrigger (0 a 1).
export function irA(st, p) {
  const y = st.start + Math.min(1, Math.max(0, p)) * (st.end - st.start)
  lenis.scrollTo(y, { immediate: true, force: true })
}

export { gsap, ScrollTrigger }
