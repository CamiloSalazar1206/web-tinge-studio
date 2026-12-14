// Curva de resorte medida en bungee (Framer Motion): amortiguación 0,8 y
// frecuencia 4,5 rad/s. Llega a destino a los ~0,95 s, se pasa 1,5 % y se
// asienta a los ~2 s. Se usa como "ease" de GSAP con duration = DURACION.
export const DURACION = 2.2

export function resorte(z = 0.8, w = 4.5, dur = DURACION) {
  const wd = w * Math.sqrt(1 - z * z)
  const x = (t) => 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t))
  const fin = x(dur)
  return (p) => (p >= 1 ? 1 : x(p * dur) / fin)
}
