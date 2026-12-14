import { useLayoutEffect, useRef, useState } from 'react'
import { MarcoTinge, Etiqueta, Boton } from './Inicio.jsx'
import { useAparece } from './useAparece.js'
import { CASOS, CAPACIDADES, CATEGORIAS, W } from './casos-datos.js'
import './casos-tinge.css'

// Página de Proyectos (14-dic). Estructura de orenza /work (encabezado, filtros, lista) con lo de TINGE:
// filtros por capacidad con sus colores, tarjetas con la pieza (el video corre al pasar el cursor) y el reto en una línea.
const u = (src) => (src.startsWith('/tinge/') ? src : `${W}${src}`)
export function Medio({ c, clase = '' }) {
  if (c.video) return <video className={clase} src={u(c.video)} poster={c.portada ? u(c.portada) : undefined} muted loop playsInline preload="metadata" />
  return <img className={clase} src={u(c.portada)} alt={c.cliente} loading="lazy" />
}

export function Puntos({ caps }) {
  return <span className="cs-puntos">{caps.map((k) => <i key={k} style={{ background: CAPACIDADES[k].c }} title={CAPACIDADES[k].n} />)}</span>
}

export default function Casos() {
  const ref = useRef(), [filtro, setFiltro] = useState('todos')
  useAparece(ref, 'tinge-casos', 'TINGE · Proyectos', 'Encabezado y tarjetas entran con el desenfoque de la página.')
  const lista = CASOS.filter((c) => filtro === 'todos' || c.categorias.includes(filtro))
  const cuenta = (k) => CASOS.filter((c) => c.categorias.includes(k)).length
  // El video de cada tarjeta corre solo mientras el cursor está encima
  const jugar = (e, si) => { const v = e.currentTarget.querySelector('video'); if (v) si ? v.play().catch(() => {}) : v.pause() }
  return (
    <MarcoTinge>
      <section ref={ref} className="cs">
        {/* Encabezado compacto: qué es la página en una línea y los filtros a la vista */}
        <header className="cs-cab cs-cab--lista">
          {/* Fondo: la esfera que gira de TINGE (la del artefacto de B.content) */}
          <video className="cs-cab__fondo" src="/tinge/fondos/tinge-esferas.mp4" poster="/tinge/fondos/tinge-esferas.jpg" muted loop autoPlay playsInline aria-hidden="true" />
          <div className="cs-cab__top"><Etiqueta>Better in practice</Etiqueta><p data-or="etiqueta" className="or-mono or-gris2">{String(CASOS.length).padStart(2, '0')} casos</p></div>
          <div className="cs-cab__fila">
            <h1 data-or="palabras" className="cs-titulo">PROYECTOS<span className="mz-punto-azul">.</span></h1>
            <p data-or="sube" className="cs-bajada">Casos reales: el reto de cada marca y cómo lo resolvimos.</p>
          </div>
          <nav data-or="sube" className="cs-filtros" aria-label="Filtrar proyectos">
            <button className={filtro === 'todos' ? 'on' : ''} onClick={() => setFiltro('todos')}>Todos <em>{CASOS.length}</em></button>
            {Object.entries(CATEGORIAS).map(([k, n]) => (
              <button key={k} className={filtro === k ? 'on' : ''} onClick={() => setFiltro(k)}>{n} <em>{cuenta(k)}</em></button>
            ))}
          </nav>
        </header>

        <div className="cs-grid">
          {lista.map((c, i) => (
            <a key={c.slug} data-or="tarjeta" className="cs-card" href={`#/tinge-caso/${c.slug}`}>
              <div className="cs-card__media"><img className="cs-card__img" src={c.tarjeta} alt={c.cliente} loading="lazy" /><span className="cs-card__ver">Ver caso <b>→</b></span></div>
              <div className="cs-card__info">
                <p className="cs-card__fila"><span className="or-mono">{String(i + 1).padStart(2, '0')}</span><span className="cs-card__cats">{c.categorias.map((k) => <em key={k}>{CATEGORIAS[k]}</em>)}</span></p>
                <h2 className="cs-card__cliente">{c.cliente}</h2>
                <p className="cs-card__meta or-mono">{c.categoria}</p>
                <p className="cs-card__reto">{c.reto}</p>
                <p className="cs-card__sol">{c.solucion}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="cs-cierre">
          <p className="cs-cierre__txt">¿Algo podría funcionar mejor en tu negocio?</p>
          <Boton ruta="tinge-final" ancla="contacto">Cuéntanos qué resolver</Boton>
        </div>
      </section>
    </MarcoTinge>
  )
}
