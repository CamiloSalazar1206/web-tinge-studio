import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../../lab/scroll.js'
import Liquido, { ORENZA } from './Liquido.jsx'

// Mezclas sobre la base de orenza, con los colores de TINGE (marca.json › tonos.oscuro):
// carbón #212126, crema #FBFFEE, azul del punto #4141FF, menta #76FFE9 y los neones de Yiss.
// Cada botón toma la idea de una referencia del laboratorio:
export const BOTONES = [
  { id: 'neon', nombre: 'Neón azul', de: 'plenty · estilo general', como: 'Azul TINGE dominante con un toque de menta que corre; el secundario lleva el neón en el borde. Es el estilo general de todos los botones.' },
  { id: 'gota', nombre: 'Gota que se estira', de: 'como el menú', como: 'Mismo movimiento que el menú: sale del puntito, se infla y se estira con la punta adelante y la cola atrás; al salir viaja al puntito del lado por donde se va el cursor.' },
  { id: 'punto', nombre: 'Punto que llena', de: 'orenza', como: 'El punto de la izquierda crece hasta llenar el botón de azul.' },
  { id: 'pildora', nombre: 'Píldora + flecha', de: 'dhnn', como: 'El círculo con la flecha salta del lado derecho al izquierdo.' },
  { id: 'flecha', nombre: 'Flecha que gira', de: 'dhnn + bungee', como: 'La flecha gira −45° con el resorte de bungee.' },
  { id: 'vidrio', nombre: 'Vidrio + «+»', de: 'bungee + orenza', como: 'Vidrio esmerilado; el «+» gira 90° y el texto se pone menta.' },
]

export const INTROS = [
  { id: 'orenza', nombre: 'Título a la izquierda', de: 'orenza', como: 'Título grande a la izquierda y párrafo con enlace debajo, separados por una línea.' },
  { id: 'centrada', nombre: 'Centrada con logos', de: 'bungee', como: 'Frase centrada que entra palabra por palabra y cinta de logos que corre sola con los bordes desvanecidos.' },
]

export const DESENFOQUES = [
  { id: 'si', nombre: 'Con desenfoque abajo', de: 'bungee', como: 'Franja fija abajo (20 % de la pantalla) con 8 capas de desenfoque que se duplican (0,2 → 30 px): el contenido se borra suave al llegar al borde.' },
  { id: 'no', nombre: 'Sin desenfoque', de: 'orenza', como: 'La página llega limpia hasta el borde de abajo.' },
]

export const PORTADAS = [
  { id: 'tarjeta', nombre: 'Tarjeta con titular', de: 'orenza', como: 'Tarjeta con fondo en movimiento y «BETTER BUSINESS.» grande abajo a la izquierda.' },
  { id: 'combo', nombre: 'Titular + óvalo después', de: 'orenza + dhnn', como: 'Primero «BETTER BUSINESS.» (quién es TINGE) y al bajar el óvalo con el video se abre hasta llenar la pantalla (la prueba). El óvalo dura 2 pantallas de scroll.' },
  { id: 'ovalo', nombre: 'Óvalo como portada', de: 'dhnn', como: 'El video vive en un óvalo entre dos frases desde el inicio; al bajar crece hasta llenar la pantalla y las frases se van a los lados (3 pantallas de scroll).' },
]

export const SERVICIOS = [
  { id: 'apilados', nombre: 'Tarjetas apiladas', de: 'dhnn', como: 'Seis servicios en tarjetas que se apilan a la izquierda al avanzar (flechas, arrastre o trackpad), y al final una tarjeta con video para cotizar.' },
  { id: 'lista', nombre: 'Lista con panel', de: 'orenza', como: 'Lista grande de servicios; al pasar el cursor, la fila se aclara y el panel de la derecha cambia de foto y texto.' },
]

export const TRABAJOS = [
  { id: 'mosaico', nombre: 'Mosaico con video', de: 'COSKA', como: 'Tres cuadradas arriba y dos anchas abajo, solo video (corre cuando está en pantalla); el caso aparece en una pastilla al pasar el cursor.' },
  { id: 'mixta', nombre: 'Dos grandes + tres', de: 'con texto', como: 'Arriba, grandes y horizontales, los casos que mandan (Warner, IKIS). Abajo, de a tres y verticales, la variedad (Bimbo, Artesano, Marvel).' },
  { id: 'dos', nombre: 'De a dos', de: 'orenza · bungee', como: 'Tarjetas grandes y horizontales, dos por fila: se ven premium, pero con muchos casos la página se alarga.' },
  { id: 'tres', nombre: 'De a tres', de: 'redes', como: 'Tres por fila en formato vertical 4:5, como las piezas de redes: más casos a la vista, cada uno más pequeño.' },
]

export const FONDOS = [
  { id: 'anillos', nombre: 'Anillos (TINGE)' },
  { id: 'esferas', nombre: 'Esferas (TINGE)' },
  { id: 'liquido', nombre: 'Líquido en colores TINGE' },
]

// El shader de orenza con la paleta de TINGE: carbón, azul del punto y un toque de menta.
const LIQUIDO_TINGE = { ...ORENZA, colors: ['#17171B', '#212126', '#4141FF', '#76FFE9', '#1A1A20'], saturation: 1, scale: 0.42, speed: 0.3 }

export function FondoMezcla({ fondo }) {
  if (fondo === 'liquido') return <Liquido ajustes={LIQUIDO_TINGE} raton />
  const f = fondo === 'esferas' ? 'tinge-esferas' : 'tinge-bg'
  return <video key={f} className="mz-video" src={`/tinge/fondos/${f}.mp4`} poster={`/tinge/fondos/${f}.jpg`} muted loop autoPlay playsInline />
}


// Movimiento «gota que se estira», el mismo para el menú y los botones:
// el borde de adelante sale rápido (0,3 s), el de atrás llega tarde con rebote (0,8 s, 0,08 s después),
// y la gota se aplasta al arrancar y rebota (o pasa a la altura «sy» de destino).
export function viajeGota(x, destino, pintar) {
  const aDerecha = (destino.l + destino.r) / 2 >= (x.l + x.r) / 2
  const tl = gsap.timeline({ onUpdate: pintar })
  tl.to(x, { [aDerecha ? 'r' : 'l']: aDerecha ? destino.r : destino.l, duration: 0.3, ease: 'power3.out' }, 0)
  tl.to(x, { [aDerecha ? 'l' : 'r']: aDerecha ? destino.l : destino.r, duration: 0.8, ease: 'back.out(1.7)' }, 0.08)
  const syFin = destino.sy ?? 1
  if (syFin > x.sy + 0.05) tl.to(x, { sy: syFin, duration: 0.35, ease: 'back.out(2.2)' }, 0)          // de puntito a gota: se infla rápido
  else if (syFin < x.sy - 0.05) tl.to(x, { sy: syFin, duration: 0.5, ease: 'power2.in' }, 0.25)       // de gota a puntito: se encoge al llegar
  else tl.to(x, { keyframes: [{ sy: syFin * 0.78, duration: 0.18, ease: 'power2.out' }, { sy: syFin, duration: 0.6, ease: 'elastic.out(1, 0.45)' }] }, 0)
  return tl
}

// Botón «gota»: el fondo azul es una pastilla con dos bordes que se mueven a destiempo (igual que el menú).
// Entrar: el borde de adelante cruza rápido (0,3 s) y el de atrás se queda en el lado de entrada; se aplasta y rebota.
// Salir: el borde de atrás corre tras el de adelante hacia el lado de salida (0,45 s) y la gota se va.
// Las letras claras son una copia recortada a la gota, así cambian de color justo donde pasa.
function BotonGota({ tipo, children }) {
  const el = useRef(), gota = useRef(), tinta = useRef(), e = useRef(null)
  // La gota en reposo es el puntito del botón (16 px de ancho, aplastada a un círculo)
  const punto = (lado) => { const w = el.current.offsetWidth, h = el.current.offsetHeight; const d = 16, sy = d / h; return lado === 'izq' ? { l: 13, r: 13 + d, sy } : { l: w - 13 - d, r: w - 13, sy } }
  const pintar = () => {
    const { l, r, sy } = e.current, w = el.current.offsetWidth, h = el.current.offsetHeight, m = (h * (1 - sy)) / 2
    gota.current.style.cssText = `left:${l}px;width:${Math.max(0, r - l)}px;transform:scaleY(${sy})`
    tinta.current.style.clipPath = `inset(${m}px ${w - r}px ${m}px ${l}px round 999px)`
  }
  const lado = (ev) => { const b = el.current.getBoundingClientRect(); return ev.clientX < b.left + b.width / 2 ? 'izq' : 'der' }
  const entrar = (ev) => {
    const d = lado(ev)
    if (!e.current || e.current.oculto) e.current = { ...punto(d), oculto: false }
    gsap.killTweensOf(e.current); e.current.oculto = false; gota.current.style.opacity = 1
    viajeGota(e.current, { l: 0, r: el.current.offsetWidth, sy: 1 }, pintar)
  }
  const salir = (ev) => {
    gsap.killTweensOf(e.current)
    viajeGota(e.current, punto(lado(ev)), pintar).to(gota.current, { opacity: 0, duration: 0.2 }, 0.55).add(() => { e.current.oculto = true })
  }
  return (
    <a ref={el} className={`mz mz--gota mz--${tipo}`} href="#/orenza-tinge" onMouseEnter={entrar} onMouseLeave={salir}>
      <span className="mz__fondo" />
      <span ref={gota} className="mz__gota" style={{ opacity: 0 }} />
      <span className="mz__punto" /><span className="mz__txt">{children}</span>
      <span ref={tinta} className="mz__tinta" aria-hidden="true"><span className="mz__punto" /><span>{children}</span></span>
    </a>
  )
}

export function BotonMezcla({ variante, tipo, children, href = '#/tinge-final', onClick }) {
  if (variante === 'gota') return <BotonGota tipo={tipo}>{children}</BotonGota>
  return (
    <a className={`mz mz--${variante} mz--${tipo}`} href={href} onClick={onClick}>
      <span className="mz__fondo" />
      {variante === 'pildora' && <span className="mz__circ mz__circ--a">↗</span>}
      {variante === 'punto' && <span className="mz__punto" />}
      <span className="mz__txt">{children}</span>
      {(variante === 'pildora' || variante === 'flecha') && <span className="mz__circ mz__circ--b">↗</span>}
      {variante === 'vidrio' && <span className="mz__mas">+</span>}
    </a>
  )
}

// Panel de opciones: tarjeta flotante a la izquierda. Cada grupo es una lista de una sola elección
// (círculo azul = elegido) y debajo va cómo se mueve lo elegido. Plegado queda como una píldora abajo.
export function TableroMezcla({ boton, setBoton, fondo, setFondo, menu, setMenu, intro, setIntro, desen, setDesen, portada, setPortada, trabajos, setTrabajos, servicios, setServicios }) {
  const [abierto, setAbierto] = useState(true)
  const [abiertoG, setAbiertoG] = useState('Intro')
  const nombre = (lista, v) => lista.find((x) => x.id === v)
  if (!abierto) return (
    <button className="mz-pildora" onClick={() => setAbierto(true)}>
      <span className="mz-pildora__ic">◐</span> Opciones
      <small>{nombre(BOTONES, boton).nombre} · {nombre(MENUS, menu).nombre} · {nombre(FONDOS, fondo).nombre} · {nombre(INTROS, intro).nombre}</small>
    </button>
  )
  const grupo = (titulo, lista, valor, poner) => {
    const sel = nombre(lista, valor), on = abiertoG === titulo
    return (
      <section className={`mz-panel__grupo ${on ? 'abierto' : ''}`}>
        <button className="mz-panel__fila" aria-expanded={on} onClick={() => setAbiertoG(on ? null : titulo)}>
          <span className="mz-panel__lb">{titulo}</span><span className="mz-panel__elegido">{sel.nombre}</span><span className="mz-panel__flecha">▾</span>
        </button>
        {on && (
          <div className="mz-panel__abre">
            <div className="mz-panel__lista" role="radiogroup" aria-label={titulo}>
              {lista.map((x) => (
                <button key={x.id} role="radio" aria-checked={x.id === valor} className={x.id === valor ? 'on' : ''} onClick={() => poner(x.id)}>
                  <span className="mz-panel__radio" /><span className="mz-panel__nom">{x.nombre}</span>{x.de && <small>{x.de}</small>}
                </button>
              ))}
            </div>
            {sel.como && <p className="mz-panel__como">{sel.como}</p>}
          </div>
        )}
      </section>
    )
  }
  return (
    <aside className="mz-panel">
      <header className="mz-panel__cab">
        <div><p className="mz-panel__titulo">Opciones de la mezcla</p><p className="mz-panel__sub">orenza + TINGE · compara en vivo</p></div>
        <button className="mz-panel__cerrar" onClick={() => setAbierto(false)} aria-label="Plegar">–</button>
      </header>
      <div className="mz-panel__cuerpo">
        {grupo('Menú', MENUS, menu, setMenu)}
        {grupo('Portada', PORTADAS, portada, setPortada)}
        {portada !== 'ovalo' && grupo('Fondo', FONDOS, fondo, setFondo)}
        {grupo('Botones', BOTONES, boton, setBoton)}
        {grupo('Proyectos', TRABAJOS, trabajos, setTrabajos)}
        {grupo('Servicios', SERVICIOS, servicios, setServicios)}
        {grupo('Intro', INTROS, intro, setIntro)}
        {grupo('Abajo', DESENFOQUES, desen, setDesen)}
      </div>
    </aside>
  )
}

// Menú al estilo de los botones de B.content: cápsula de vidrio con pestañas redondas.
// Tres formas de mover la pastilla (se comparan desde el tablero):
//  · resorte: los dos bordes viajan juntos con un resorte corto (0,45 s).
//  · gota:    el borde de adelante sale rápido (0,3 s) y el de atrás llega tarde con rebote (0,8 s):
//             la pastilla se estira hasta cubrir las dos pestañas y luego se recoge; se aplasta al viajar.
//  · agua:    la gota + filtro «gooey» (desenfoque + contraste del alfa): una gotita se queda en la pestaña
//             vieja y se va secando, unida a la pastilla por un puente de agua.
// Las letras oscuras son una copia recortada a los mismos bordes, así cambian de color donde pasa la pastilla.
export const MENUS = [
  { id: 'resorte', nombre: 'Resorte', de: 'actual', como: 'La pastilla viaja entera con un resorte corto.' },
  { id: 'gota', nombre: 'Gota que se estira', de: 'squash & stretch', como: 'La punta sale primero y la cola llega después: se estira y se recoge, y se aplasta al viajar.' },
  { id: 'agua', nombre: 'Agua que se une', de: 'gooey', como: 'Como la gota, pero deja una gotita en la pestaña vieja unida por un puente de agua.' },
]
export function MenuMezcla({ items, modo = 'resorte', activaInicial = 0, activa: activaFuera, hrefs, onElegir }) {
  const caja = useRef(), pild = useRef(), tinta = useRef(), gotita = useRef()
  const [activa, setActiva] = useState(activaFuera ?? activaInicial), [sobre, setSobre] = useState(null), [h, setH] = useState(null)
  // Controlado desde afuera (la sección que se ve en pantalla); -1 = ninguna, la píldora se esconde
  useEffect(() => { if (activaFuera !== undefined) setActiva(activaFuera) }, [activaFuera])
  const borde = useRef(null)
  const medir = (i) => { const el = caja.current?.querySelectorAll(':scope > a')[i]; return el ? { l: el.offsetLeft, r: el.offsetLeft + el.offsetWidth } : null }
  const pintar = () => {
      if (!pild.current || !tinta.current) return   // el menú ya se desmontó (cambio de página)
    const b = borde.current; if (!b) return
    pild.current.style.transform = `translateX(${b.l}px) scaleY(${b.sy})`
    pild.current.style.width = `${b.r - b.l}px`
    tinta.current.style.clipPath = `inset(${4 + 19 * (1 - b.sy)}px calc(100% - ${b.r}px) ${4 + 19 * (1 - b.sy)}px ${b.l}px round 999px)`
  }
  useLayoutEffect(() => {
    const m = medir(activa)
    if (!m) {   // ninguna activa: la píldora se apaga y la próxima aparece en su sitio, sin viajar
      if (borde.current) gsap.killTweensOf(borde.current)
      borde.current = null
      if (pild.current) gsap.to(pild.current, { opacity: 0, duration: 0.25 })
      if (tinta.current) tinta.current.style.clipPath = 'inset(50% 50% 50% 50%)'
      return
    }
    if (!borde.current) { borde.current = { ...m, sy: 1 }; pintar(); gsap.to(pild.current, { opacity: 1, duration: 0.3 }); return }
    const b = borde.current
    gsap.killTweensOf(b)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { Object.assign(b, m, { sy: 1 }); pintar(); return }
    // Todo en una línea de tiempo (window.__mzMenu en el laboratorio, para estudiarla cuadro a cuadro)
    let tl
    if (modo === 'resorte') {
      tl = gsap.timeline({ onUpdate: pintar }).to(b, { l: m.l, r: m.r, duration: 0.45, ease: 'back.out(1.3)' }, 0)
    } else {
      const viejo = { l: b.l, r: b.r }
      tl = viajeGota(b, { ...m, sy: 1 }, pintar)
      if (modo === 'agua') {
        const g = gotita.current
        tl.fromTo(g, { x: viejo.l, width: viejo.r - viejo.l, scale: 1, opacity: 1 }, { scale: 0, duration: 0.9, ease: 'power2.in' }, 0).set(g, { opacity: 0 })
      }
    }
    window.__mzMenu = tl
  }, [activa])
  // Solo al cargar las fuentes (una vez) o al cambiar el ancho de la ventana: recolocar sin animar
  const activaRef = useRef(0); activaRef.current = activa
  useLayoutEffect(() => {
    const f = () => { const m = medir(activaRef.current); if (m && borde.current) { gsap.killTweensOf(borde.current); Object.assign(borde.current, m, { sy: 1 }); pintar() } }
    document.fonts?.ready.then(f); addEventListener('resize', f); return () => removeEventListener('resize', f)
  }, [])
  useLayoutEffect(() => { setH(sobre == null ? null : medir(sobre)) }, [sobre])
  return (
    <nav ref={caja} className={`mz-menu mz-menu--${modo}`} onMouseLeave={() => setSobre(null)}>
      <span className={`mz-menu__sobre ${sobre != null && sobre !== activa ? 'on' : ''}`} style={h ? { transform: `translateX(${h.l}px)`, width: h.r - h.l } : {}} />
      <div className="mz-menu__agua"><span ref={gotita} className="mz-menu__gotita" /><span ref={pild} className="mz-menu__activa" /></div>
      {items.map((t, i) => (
        <a key={t} href={hrefs?.[i] || '#/tinge-final'} className={i === activa ? 'on' : ''} aria-current={i === activa ? 'page' : undefined} onMouseEnter={() => setSobre(i)} onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); setActiva(i); onElegir?.(t, i) }}>{t}</a>
      ))}
      <div ref={tinta} className="mz-menu__tinta" aria-hidden="true">{items.map((t) => <span key={t}>{t}</span>)}</div>
      <svg width="0" height="0" style={{ position: 'absolute' }}><filter id="mz-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b" /><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" /></filter></svg>
    </nav>
  )
}
