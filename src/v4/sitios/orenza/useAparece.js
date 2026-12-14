import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger } from '../../lab/scroll.js'
import { CustomEase } from 'gsap/CustomEase'
import { registrar } from '../../lab/registro.js'

// Apariciones de orenza (medidas en su página y en su JS de Framer):
//  · Curva única: cubic-bezier(.16, 1, .3, 1) (expo out), 0,9 s.
//  · data-or="palabras": títulos partidos en palabras; cada una sube 24 px, pasa de desenfoque 10 px a 0
//    y aparece, 0,05 s después de la anterior.
//  · data-or="etiqueta" (16 px), "sube" (40 px, 0,1 s tarde), "tarjeta" (60 px), "celda" (30 px, en cascada),
//    "escala" (de 0,94 a 1).
//  · No es de una sola vez: al salir de la pantalla vuelve a su estado inicial y se repite al volver
//    (animateOnce: false en Framer). Por eso la portada se desvanece al bajar.
gsap.registerPlugin(CustomEase)
export const EXPO = CustomEase.create('orenza', '0.16,1,0.3,1')
export const DUR = 0.9
const DESDE = { etiqueta: { y: 16 }, sube: { y: 40 }, tarjeta: { y: 60 }, celda: { y: 30 }, escala: { scale: 0.94 } }

function partir(el) {
  if (el.dataset.partido) return
  // Envuelve cada palabra de los textos sin tocar las etiquetas de adentro (<br>, <span> de color)
  const recorrer = (n) => [...n.childNodes].forEach((c) => {
    if (c.nodeType === 3) {
      const f = document.createDocumentFragment()
      c.textContent.split(/(\s+)/).forEach((w) => {
        if (!w) return
        if (/^\s+$/.test(w)) { f.append(' '); return }
        const s = document.createElement('span'); s.className = 'or-palabra'; s.textContent = w; f.append(s)
      })
      c.replaceWith(f)
    } else if (c.nodeType === 1 && c.tagName !== 'BR' && !c.classList.contains('or-palabra')) recorrer(c)   // una .or-palabra ya armada entra como una sola
  })
  recorrer(el)
  el.dataset.partido = '1'
}

export function animarEn(el, tl, en = 0) {
  const tipo = el.dataset.or
  if (tipo === 'palabras') {
    return tl.fromTo(el.querySelectorAll('.or-palabra'), { y: 24, opacity: 0.001, filter: 'blur(10px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: DUR, ease: EXPO, stagger: 0.05, id: 'Palabras: y 24 → 0, desenfoque 10 → 0' }, en)
  }
  const desde = DESDE[tipo] || DESDE.sube
  const retraso = tipo === 'sube' ? 0.1 : 0
  return tl.fromTo(el, { ...desde, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: DUR, ease: EXPO, id: `${el.dataset.lab || tipo}: ${desde.y != null ? `y ${desde.y} → 0` : 'escala 0,94 → 1'}` }, en + retraso + (+el.dataset.retraso || 0))
}

export function useAparece(ref, id, titulo, nota) {
  useLayoutEffect(() => {
    const raiz = ref.current
    const els = [...raiz.querySelectorAll('[data-or]')]
    els.forEach((el) => el.dataset.or === 'palabras' && partir(el))
    const sts = els.map((el) => {
      const tl = gsap.timeline({ paused: true }); animarEn(el, tl)
      tl.progress(0)
      return ScrollTrigger.create({
        trigger: el, start: 'top bottom', end: 'bottom top',
        onEnter: () => tl.play(), onEnterBack: () => tl.play(),
        onLeave: () => tl.reverse(), onLeaveBack: () => tl.reverse(),
      })
    })
    const demo = gsap.timeline({ paused: true })
    els.forEach((el, i) => animarEn(el, demo, i * 0.1))
    demo.progress(1).progress(0).pause()
    const quitar = registrar(id, { titulo, el: raiz, animaciones: [{ nombre: 'Aparición (expo out 0,9 s)', tipo: 'disparo', tl: demo, nota: nota || 'Curva cubic-bezier(.16,1,.3,1). Los títulos entran palabra por palabra saliendo de un desenfoque.' }] })
    return () => { quitar(); sts.forEach((s) => s.kill()); demo.kill() }
  }, [])
}
