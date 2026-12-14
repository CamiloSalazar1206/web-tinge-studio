// Solo el desenfoque progresivo de abajo (de bungee.framer.website), que usa la web de TINGE.
import './desenfoque.css'

export function Desenfoque() {
  const capas = Array.from({ length: 8 }, (_, i) => {
    const a = (k) => `${(i + k) * 12.5}%`
    const mascara = `linear-gradient(to bottom, transparent ${a(0)}, #000 ${a(1)}, #000 ${a(2)}, transparent ${a(3)})`
    const blur = `blur(${0.234375 * 2 ** i}px)`
    return <div key={i} style={{ zIndex: i + 1, backdropFilter: blur, WebkitBackdropFilter: blur, maskImage: mascara, WebkitMaskImage: mascara }} />
  })
  return <div className="bg-desenfoque" aria-hidden="true">{capas}</div>
}
