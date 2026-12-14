import { useLayoutEffect, useRef, useState } from 'react'
import { MarcoTinge, Etiqueta, Boton } from './Inicio.jsx'
import { useAparece } from './useAparece.js'
import { CASOS, CAPACIDADES, CATEGORIAS, W, RATIOS, BENTO, HERO, ANCHOS, EMBED } from './casos-datos.js'
// Una imagen se ve nítida si se muestra hasta su ancho real ÷ 1,5 (en pantallas retina); más grande, se pixela
const NITIDO = 1.5
import { Medio, Puntos } from './Casos.jsx'
import './casos-tinge.css'

// Página de cada caso (14-dic, v2). Diseño de bungee /projects/lunar desde la primera pantalla:
// a la izquierda, fijo, el nombre, la descripción y los datos en filas con línea; a la derecha, las piezas grandes
// corriendo, con el relato (el reto → el criterio → la solución → resultados) metido entre las piezas.
// Al final, lo que dijo el cliente, «Más casos» y el llamado. Estética de TINGE: Klein, colores del Plan, neón.

// Pieza: los videos llevan su imagen de portada (mismo nombre en .jpg) mientras cargan
const url = (src) => (src.startsWith('/tinge/') ? src : `${W}${src}`)
function Pieza({ v }) {
  if (v.type !== 'video') return <img src={url(v.src)} alt={v.alt} loading="lazy" />
  return <video src={url(v.src)} poster={url(v.src.replace(/\.mp4$/, '.jpg'))} muted loop autoPlay playsInline preload="metadata" />
}
// Primera pieza (auditoría 14-dic): la caja toma la forma de la pieza. Las horizontales llenan sin franjas;
// las verticales y cuadradas van completas sobre un fondo hecho con la misma pieza ampliada y desenfocada.
function Primera({ v }) {
  const src = url(v.src), fondo = v.type === 'video' ? src.replace(/\.mp4$/, '.jpg') : src
  const medir = (e) => { const t = e.currentTarget, w = t.naturalWidth || t.videoWidth, h = t.naturalHeight || t.videoHeight; if (w && h && t.closest('.cs-primera')) t.closest('.cs-primera').classList.toggle('cs-primera--ancha', w / h > 1.3) }
  return (
    <figure className={`cs-primera${(RATIOS[v.src] || 0) > 1.3 ? ' cs-primera--ancha' : ''}`}>
      <img className="cs-primera__fondo" src={fondo} alt="" aria-hidden="true" />
      {v.type === 'video'
        ? <video className="cs-primera__medio" src={src} poster={fondo} muted loop autoPlay playsInline onLoadedMetadata={medir} />
        : <img className="cs-primera__medio" src={src} alt={v.alt} onLoad={medir} style={ANCHOS[v.src] && (RATIOS[v.src] || 0) <= 1.3 ? { maxWidth: `min(calc(100% - 64px), ${Math.round(ANCHOS[v.src] / NITIDO)}px)` } : undefined} />}
    </figure>
  )
}
// Bento de la primera pantalla (14-dic) cuando no hay video horizontal. Regla de la web anterior de TINGE:
// nada se recorta. Se prueban las combinaciones de 1 a 4 piezas en una o dos filas (alto parejo por fila, ancho
// según la forma de cada pieza) y se queda la que más pantalla llena; detrás, la primera pieza desenfocada.
function armarBento(piezas, W, H, pad = 28, gap = 14) {
  const r = piezas.map((v) => RATIOS[v.src] || 1), Wi = W - 2 * pad, Hi = H - 2 * pad
  const fila = (a, b) => { const s = r.slice(a, b).reduce((x, y) => x + y, 0); return Math.min(Hi, (Wi - gap * (b - a - 1)) / s) }
  let mejor = null
  const probar = (filas) => { // filas: [[a,b], ...]
    let hs = filas.map(([a, b]) => fila(a, b)); const tot = hs.reduce((x, y) => x + y, 0) + gap * (filas.length - 1)
    if (tot > Hi) { const k = (Hi - gap * (filas.length - 1)) / (tot - gap * (filas.length - 1)); hs = hs.map((h) => h * k) }
    const area = filas.reduce((ac, [a, b], i) => ac + r.slice(a, b).reduce((x, y) => x + y, 0) * hs[i] * hs[i], 0)
    if (!mejor || area > mejor.area * 1.04) mejor = { area, filas: filas.map(([a, b], i) => ({ items: piezas.slice(a, b), h: hs[i] })) }
  }
  probar([[0, piezas.length]])   // una sola fila: las piezas ya vienen elegidas con la regla de la galería
  return mejor
}
function Bento({ piezas }) {
  const caja = useRef(), [tam, setTam] = useState(null)
  useLayoutEffect(() => { const ro = new ResizeObserver(([e]) => setTam([e.contentRect.width, e.contentRect.height])); ro.observe(caja.current); return () => ro.disconnect() }, [])
  let b = tam && armarBento(piezas, tam[0], tam[1])
  if (b) { // tope de nitidez: si alguna imagen quedaría ampliada de más, se achica todo el bento por igual
    const k = Math.min(1, ...b.filas.flatMap((f) => f.items.filter((v) => v.type !== 'video' && ANCHOS[v.src]).map((v) => ANCHOS[v.src] / NITIDO / (f.h * (RATIOS[v.src] || 1)))))
    if (k < 1) b = { ...b, filas: b.filas.map((f) => ({ ...f, h: f.h * k })) }
  }
  const fondo = url(piezas[0].src).replace(/\.mp4$/, '.jpg')
  return (
    <figure ref={caja} className="cs-primera cs-bento">
      <img className="cs-primera__fondo" src={fondo} alt="" aria-hidden="true" />
      {b && <div className="cs-bento__filas">{b.filas.map((f, i) => (
        <div key={i} className="cs-bento__fila">{f.items.map((v) => (
          <div key={v.src} className="cs-bento__celda" style={{ height: f.h, width: f.h * (RATIOS[v.src] || 1) }}><Pieza v={v} /></div>
        ))}</div>
      ))}</div>}
    </figure>
  )
}
// Grilla pareja (tableros de Yiss): todas las piezas del mismo formato; se elige columnas × filas para que las
// piezas queden lo más grandes posible dentro de la primera pantalla, centradas sobre negro.
function Grilla({ r, piezas }) {
  const caja = useRef(), [tam, setTam] = useState(null)
  useLayoutEffect(() => { const ro = new ResizeObserver(([e]) => setTam([e.contentRect.width, e.contentRect.height])); ro.observe(caja.current); return () => ro.disconnect() }, [])
  let mejor = null
  if (tam) { const [Wc, Hc] = tam, pad = 28, gap = 12
    for (let cols = 1; cols <= piezas.length; cols++) for (let filas = 1; cols * filas <= piezas.length; filas++) {
      const w = Math.min((Wc - 2 * pad - gap * (cols - 1)) / cols, ((Hc - 2 * pad - gap * (filas - 1)) / filas) * r)
      const area = w * (w / r) * cols * filas
      if (!mejor || area > mejor.area * 1.02) mejor = { area, cols, filas, w } } }
  return (
    <figure ref={caja} className="cs-primera cs-grilla">
      {mejor && <div className="cs-grilla__red" style={{ gridTemplateColumns: `repeat(${mejor.cols}, ${mejor.w}px)` }}>
        {piezas.slice(0, mejor.cols * mejor.filas).map((src) => <img key={src} src={src} alt="" style={{ width: mejor.w, height: mejor.w / r }} />)}
      </div>}
    </figure>
  )
}
// Video del caso en Vimeo/YouTube (web anterior), en 16:9, sin controles, en silencio y en bucle
function Embebido({ e, titulo }) {
  const src = e.vimeo
    ? `https://player.vimeo.com/video/${e.vimeo}?background=1&autoplay=1&loop=1&muted=1&dnt=1`
    : `https://www.youtube-nocookie.com/embed/${e.yt}?autoplay=1&mute=1&loop=1&playlist=${e.yt}&controls=0&modestbranding=1&playsinline=1&rel=0`
  return <figure className="cs-primera cs-primera--ancha cs-embed"><iframe src={src} title={titulo} allow="autoplay; fullscreen; picture-in-picture" loading="eager" /></figure>
}
const Figura = ({ v, clase = '' }) => <figure data-or="tarjeta" className={`cs-pieza ${clase}`}><Pieza v={v} /></figure>

// Piezas verticales de a dos, como el mosaico: cada una toma el ancho que le da su forma (flex-grow = ancho/alto),
// así quedan del mismo alto y completas, sin recortes ni franjas negras debajo
function FiguraFila({ v }) {
  const medir = (e) => { const t = e.currentTarget, w = t.naturalWidth || t.videoWidth, h = t.naturalHeight || t.videoHeight; if (w && h && t.parentElement) t.parentElement.style.flex = `${w / h} 1 0` }
  return (
    <figure data-or="tarjeta" className="cs-pieza cs-pieza--v" style={{ flex: '0.5625 1 0' }}>
      {v.type === 'video'
        ? <video src={`${url(v.src)}#t=2`} muted loop autoPlay playsInline onLoadedMetadata={medir} />   // arranca en el s 2: varios videos abren con una transición borrosa
        : <img src={url(v.src)} alt={v.alt} onLoad={medir} />}
    </figure>
  )
}

// Galería corta (14-dic): máximo dos filas y solo las mejores piezas, en el orden del caso (videos primero).
// Cada fila es «una horizontal + una vertical» o «tres verticales», del mismo alto y sin recortes.
// Tope de alto de una fila de galería (~620 px): el ancho máximo sale de la forma de sus piezas
const topeFila = (fila) => ({ maxWidth: 620 * fila.reduce((a, v) => a + (RATIOS[v.src] || 0.8), 0) + 16 * (fila.length - 1), marginInline: 'auto', width: '100%' })
function galeria(horiz, vert, max = 2) {
  const H = [...horiz], V = [...vert], filas = []
  while (filas.length < max) {
    if (H.length && V.length) filas.push([H.shift(), V.shift()])
    else if (V.length >= 3) filas.push(V.splice(0, 3))
    else if (H.length >= 2 && !V.length) filas.push(H.splice(0, 2))   // solo horizontales: de a dos, lado a lado
    else if (H.length) filas.push([H.shift()])
    else if (V.length === 2) filas.push(V.splice(0, 2))
    else break
  }
  return filas
}

function repartir(xs) {
  const n = xs.length; if (!n) return []
  const tam = n <= 3 ? [n] : n % 3 === 1 ? [...Array((n - 4) / 3).fill(3), 2, 2] : [...Array(Math.floor(n / 3)).fill(3), ...(n % 3 ? [n % 3] : [])]
  let i = 0; return tam.map((t) => xs.slice(i, (i += t)))
}

function Bloque({ etq, nota, children }) {
  return (
    <div data-or="sube" className="cs-bloque">
      <p className="cs-sec__titulo">{etq}{nota && <span className="cs-nota">{nota}</span>}</p>
      {children}
    </div>
  )
}

export default function Caso({ slug }) {
  const ref = useRef()
  const i = Math.max(0, CASOS.findIndex((x) => x.slug === slug)), c = CASOS[i]
  useLayoutEffect(() => { ref.current.querySelectorAll('.cs-lunar video').forEach((v) => v.play().catch(() => {})) }, [slug])
  useAparece(ref, `tinge-caso-${c.slug}`, `TINGE · Caso ${c.cliente}`, 'La columna fija y las piezas entran con el desenfoque de la página.')
  const siguientes = [CASOS[(i + 1) % CASOS.length], CASOS[(i + 2) % CASOS.length]]
  // Primera pieza: un video si hay (si no, la primera horizontal); el resto, horizontales y luego verticales de a dos
  const vis = [...c.visuales]
  const kv = vis.findIndex((v) => v.type === 'video')
  const k0 = c.primera ? Math.max(0, vis.findIndex((v) => v.src === c.primera)) : Math.max(0, kv >= 0 ? kv : vis.findIndex((v) => v.orient !== 'v'))
  const primera = vis[k0]
  // Abre a todo el ancho un video horizontal, o una imagen horizontal con resolución para llenar la columna sin pixelarse
  const ancha = primera && (RATIOS[primera.src] || 1) > 1.3 && (primera.type === 'video' || (ANCHOS[primera.src] || 0) >= 1800)
  // Sin video horizontal: bento con la pieza de marca primero y luego las demás (videos antes que imágenes)
  // Misma regla en la primera pantalla y en la galería (14-dic): cada fila es «una horizontal + una vertical» o
  // «tres verticales» (las cuadradas cuentan como verticales). La primera fila abre el caso; las siguientes, la galería.
  const esH = (v) => (RATIOS[v.src] || 1) > 1.2
  const orden = [primera, ...vis.filter((v, i) => i !== k0 && v.type === 'video'), ...vis.filter((v, i) => i !== k0 && v.type !== 'video')].filter(Boolean)
  const filaUno = HERO[c.slug] || EMBED[c.slug] || BENTO[c.slug] || ancha ? [] : (galeria(orden.filter(esH), orden.filter((v) => !esH(v)))[0] || [])
  const enBento = filaUno
  const usadas = new Set(HERO[c.slug] ? [HERO[c.slug]] : EMBED[c.slug] || BENTO[c.slug] ? [] : ancha ? [primera.src] : filaUno.map((v) => v.src))
  vis.splice(0, vis.length, ...vis.filter((v) => !usadas.has(v.src)))
  // Relato en tarjetas; si el caso no tiene solución escrita, va «Lo que hicimos» con sus servicios para no dejar huecos
  const tarjetas = [['El reto', c.reto, null], ['El criterio', c.criterio, 'Propuesta'], ['La solución', c.solucion, null]].filter((x) => x[1])
  if (!c.solucion) tarjetas.push(['Lo que hicimos', c.servicios.join(' · '), null])
  const horiz = vis.filter(esH), vert = vis.filter((v) => !esH(v))
  return (
    <MarcoTinge>
      <div ref={ref} className="cs cs--caso" key={c.slug}>
        <section className="cs-lunar">
          {/* Columna fija (bungee): nombre, descripción y datos en filas con línea. Entra una sola vez con CSS:
              con las animaciones de scroll se reiniciaba al bajar porque la columna está fija. */}
          <aside className="cs-lunar__fija">
            <div className="cs-lunar__top"><p className="or-tag"><span className="or-punto" />Caso</p><a className="or-mono or-gris2 cs-volver" href="#/tinge-casos">← Proyectos</a></div>
            <h1 className="cs-lunar__titulo cs-entra">{c.cliente.toUpperCase()}<span className="mz-punto-azul">.</span></h1>
            {c.concepto && <p className="cs-lunar__concepto cs-entra cs-entra--2">{c.concepto}</p>}
            <p className="cs-lunar__desc cs-entra cs-entra--2">{c.contexto || c.problema}</p>
            <dl className="cs-lunar__datos cs-entra cs-entra--3">
              <div><dt>Cliente</dt><dd>{c.empresa || c.cliente}</dd></div>
              <div><dt>Proyecto</dt><dd>{c.categoria}</dd></div>
              </dl>
            <div className="cs-lunar__caps cs-entra cs-entra--3"><p>Capacidades</p><div className="cs-caps">{c.capacidades.map((k) => <span key={k} className="bt-tag bt-dark" style={{ '--ac': CAPACIDADES[k].c }} role="img" aria-label={`B.${k} · ${CAPACIDADES[k].n}`} title={CAPACIDADES[k].n}><span className="bt-c"><b>B.</b></span><span className="bt-n" /><span className="bt-p"><span>{k}</span></span></span>)}</div></div>
          </aside>

          {/* Piezas a la derecha, con el relato entre ellas */}
          <div className="cs-lunar__piezas">
            {HERO[c.slug] ? <Primera v={{ type: 'video', src: HERO[c.slug], alt: c.cliente }} /> : EMBED[c.slug] ? <Embebido e={EMBED[c.slug]} titulo={c.cliente} /> : BENTO[c.slug] ? <Grilla {...BENTO[c.slug]} /> : ancha ? <Primera v={primera} /> : enBento.length > 0 && <Bento piezas={enBento} />}
            {/* El reto → el criterio → la solución: tres tarjetas en horizontal, sencillas */}
            <div className="cs-tres" style={{ gridTemplateColumns: `repeat(${tarjetas.length}, 1fr)` }}>
              {tarjetas.map(([etq, txt, nota], k) => (
                <article key={etq} data-or="tarjeta" className={`cs-tres__card ${k ? 'cs-tres__card--crema' : ''}`}>
                  <p className="cs-tres__etq"><span className="or-mono">{String(k + 1).padStart(2, '0')}</span>{etq}{nota && <span className="cs-nota">{nota}</span>}</p>
                  <p className="cs-tres__txt">{txt}</p>
                </article>
              ))}
            </div>
            {galeria(horiz, vert, c.filas).slice(0, 1).map((fila, k) => <div key={'g' + k} className="cs-pares" style={topeFila(fila)}>{fila.map((v) => <FiguraFila key={v.src} v={v} />)}</div>)}
            {c.cifras.length > 0 && (
              <div className="cs-relato2">
                <Bloque etq="Resultados" nota="Cifras por confirmar"><div className="cs-cifras">{c.cifras.map((m) => <div key={m.label}><b>{m.num}</b><span>{m.label}</span></div>)}</div>{c.premio && <p className="cs-premio">{c.premio}</p>}</Bloque>
              </div>
            )}
            {galeria(horiz, vert, c.filas).slice(1).map((fila, k) => <div key={'h' + k} className="cs-pares" style={topeFila(fila)}>{fila.map((v) => <FiguraFila key={v.src} v={v} />)}</div>)}
          </div>
        </section>

        {/* Lo que dijo el cliente: tarjetas tipo comentario */}
        {c.citas.length > 0 && (
          <section className="cs-coment">
            <div className="cs-mas__cab"><h2 className="cs-mas__titulo">Lo que dijo el cliente<span className="mz-punto-azul">.</span></h2></div>
            <div className={`cs-coment__grid cs-coment__grid--${Math.min(c.citas.length, 3)}`}>
              {c.citas.map((q) => (
                <article key={q.text} data-or="tarjeta" className="cs-coment__card">
                  <span className="cs-coment__comillas" aria-hidden="true">“</span>
                  <p className="cs-coment__txt">{q.text}</p>
                  <footer className="cs-coment__pie">
                    <span className="cs-coment__avatar">{(q.company || c.cliente).split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()}</span>
                    <span><b>{q.role.split('|')[0].trim()}</b><em>{q.company}</em></span>
                  </footer>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Más casos + llamado (bungee) */}
        <section className="cs-mas">
          <div className="cs-mas__cab"><h2 className="cs-mas__titulo">Más casos<span className="mz-punto-azul">.</span></h2><a className="or-mono or-gris2 cs-volver" href="#/tinge-casos">Ver todos →</a></div>
          <div className="cs-grid cs-grid--dos">
            {siguientes.map((s) => (
              <a key={s.slug} className="cs-card" href={`#/tinge-caso/${s.slug}`}>
                <div className="cs-card__media"><img className="cs-card__img" src={s.tarjeta} alt={s.cliente} loading="lazy" /><span className="cs-card__ver">Ver caso <b>→</b></span></div>
                <div className="cs-card__info"><p className="cs-card__fila"><span className="cs-card__cats">{s.categorias.map((k) => <em key={k}>{CATEGORIAS[k]}</em>)}</span></p><h2 className="cs-card__cliente">{s.cliente}</h2><p className="cs-card__reto">{s.reto}</p><p className="cs-card__sol">{s.solucion}</p></div>
              </a>
            ))}
          </div>
          <div className="cs-cierre">
            <p className="cs-cierre__txt">¿Algo podría funcionar mejor en tu negocio?</p>
            <Boton ruta="tinge-final" ancla="contacto">Cuéntanos qué resolver</Boton>
          </div>
        </section>
      </div>
    </MarcoTinge>
  )
}
