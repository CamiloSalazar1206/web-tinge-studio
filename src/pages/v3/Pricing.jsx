import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Reveal from '../../components/v3/Reveal.jsx'
import RcNav from '../../components/v3/RcNav.jsx'
import RcFooter from '../../components/v3/RcFooter.jsx'
import LeadForm from '../../components/v3/LeadForm.jsx'
import { CALENDAR_URL, waLink } from '../../lib/contact.js'
import { WhatsAppIcon, CalendarIcon, WaFloat } from '../../components/v3/Cta.jsx'
import { medirPrecios } from '../../lib/medicion.js'
import { PAISES, CODIGOS_ENLACE, PRODUCTOS, precioEn, formatoPrecio } from '../../data/precios.js'
import '../../styles/v3/base.css'
import '../../styles/v3/contact.css'
import '../../styles/v3/pricing.css'

// /precios — muestra solo los precios de UN país, sin selector visible.
// El país sale, en este orden:
//   1. del código del enlace del correo (?r=…, ver CODIGOS_ENLACE), o
//   2. del país del visitante según Netlify (/api/pais, edge function).
// Se guarda en la sesión para que no cambie al recargar ni con una VPN.
// Fuera de Colombia, México y EE. UU.: botón para cotizar.
const CLAVE = 'tinge-precios-pais'

function leerGuardado() {
  try { return sessionStorage.getItem(CLAVE) } catch { return null }
}
function guardar(pais) {
  try { sessionStorage.setItem(CLAVE, pais) } catch { /* sesión no disponible */ }
}

// index.html guarda aquí el código del enlace del correo antes de quitarlo de
// la URL (para que no llegue a Google Analytics).
function codigoGuardado(borrar) {
  try {
    const r = sessionStorage.getItem('tinge-precios-r')
    if (borrar) sessionStorage.removeItem('tinge-precios-r')
    return r
  } catch { return null }
}

function usePais() {
  const { search } = useLocation()
  const navigate = useNavigate()
  const [pais, setPais] = useState(() => {
    const r = new URLSearchParams(search).get('r') || codigoGuardado()
    if (r && CODIGOS_ENLACE[r]) return CODIGOS_ENLACE[r]
    return leerGuardado()
  })

  useEffect(() => {
    const enUrl = new URLSearchParams(search).get('r')
    const r = enUrl || codigoGuardado(true)
    if (r && CODIGOS_ENLACE[r]) {
      guardar(CODIGOS_ENLACE[r])
      // URL limpia, sin el código (index.html ya la limpia en la carga).
      if (enUrl) navigate('/precios', { replace: true })
      return
    }
    if (pais) return
    let vivo = true
    fetch('/api/pais', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : {}))
      .catch(() => ({}))
      .then(({ pais: code } = {}) => {
        const p = PAISES[code] ? code : 'otro'
        guardar(p)
        if (vivo) setPais(p)
      })
    return () => { vivo = false }
  }, [search, pais, navigate])

  return pais
}

const WA_TEXT = 'Hola TINGE 👋 Vi los precios y quiero hablar de mi proyecto.'

function Precio({ item, pais }) {
  const p = precioEn(pais, item)
  return <>{item.desde && <small className="rc-pr-desde">Desde </small>}{formatoPrecio(p)}</>
}

function Plan({ plan, pais, unidad }) {
  const precio = precioEn(pais, plan)
  return (
    <div className={`rc-pr-plan${plan.usd ? ' rc-pr-plan-e' : ''}`}>
      <div className="rc-pr-plan-top">
        <span className="rc-pr-nivel">{plan.nivel}</span>
        <h3 className="rc-pr-nombre">{plan.nombre}</h3>
        <p className="rc-pr-para">{plan.para}</p>
      </div>
      <div className="rc-pr-precio">
        <span className="rc-pr-valor"><Precio item={plan} pais={pais} /></span>
        <span className="rc-pr-meta">
          {precio.moneda} · antes de impuestos · {PAISES[pais].nombre} · {unidad.toLowerCase()}
        </span>
      </div>
      <ul className="rc-pr-incluye">
        {plan.incluye.map((i) => <li key={i}>{i}</li>)}
      </ul>
      <p className="rc-pr-tiempo">{plan.tiempo}</p>
      {plan.aviso && <p className="rc-pr-aviso">{plan.aviso}</p>}
    </div>
  )
}

function Extras({ prod, pais }) {
  if (!prod.extras) return null
  return (
    <div className="rc-pr-extras">
      <h3 className="rc-pr-h3">{prod.extrasTitulo}</h3>
      {prod.extras.map((x) => (
        <div className="rc-pr-extra" key={x.nombre}>
          <b>{x.nombre}</b>
          <span>{x.texto}</span>
          <b className="rc-pr-extra-v">
            {x.incluido ? 'Ya está incluido' : (
              <>
                {formatoPrecio(precioEn(pais, x))}{x.sufijo ? ` ${x.sufijo}` : ''}
                {x.extra && <> y {formatoPrecio(precioEn(pais, x.extra))} {x.extra.texto}</>}
              </>
            )}
          </b>
        </div>
      ))}
      <p className="rc-pr-nota">{prod.extrasNota}</p>
    </div>
  )
}

function Producto({ prod, pais }) {
  return (
    <section className="rc-pr-prod" id={prod.id}>
      <Reveal className="rc-pr-prod-head">
        <span className="rc-eyebrow">{prod.nombre} · {prod.unidad}</span>
        <h2 className="rc-display">{prod.titulo}</h2>
        <p className="rc-core-sub">{prod.texto}</p>
      </Reveal>
      {prod.grupos.map((g, gi) => (
        <div className="rc-pr-grupo" key={gi}>
          {g.titulo && <h3 className="rc-pr-h3">{g.titulo}</h3>}
          <div className={`rc-pr-grid rc-pr-grid-${g.planes.length}`}>
            {g.planes.map((plan, i) => (
              <Reveal key={plan.nombre} delay={(i % 4) * 0.06}>
                <Plan plan={plan} pais={pais} unidad={prod.unidad} />
              </Reveal>
            ))}
          </div>
        </div>
      ))}
      <Extras prod={prod} pais={pais} />
      <div className="rc-pr-cond">
        {prod.incluyeTodos && (
          <div>
            <h3 className="rc-pr-h3">Incluye en todos los planes</h3>
            <ul className="rc-pr-incluye">{prod.incluyeTodos.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        )}
        {prod.licencia && (
          <div>
            <h3 className="rc-pr-h3">Cómo funciona la licencia de uso</h3>
            <p className="rc-pr-texto">{prod.licencia}</p>
          </div>
        )}
        <div>
          <h3 className="rc-pr-h3">No incluye</h3>
          <ul className="rc-pr-incluye rc-pr-no">{prod.noIncluye.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      </div>
      {prod.nota && <p className="rc-pr-nota">{prod.nota}</p>}
    </section>
  )
}

function Precios({ pais }) {
  const { nombre, moneda } = PAISES[pais]
  return (
    <>
      <section className="rc-pr-hero">
        <Reveal as="span" className="rc-eyebrow">Precios · {nombre}</Reveal>
        <Reveal as="h1" className="rc-pr-title rc-poster" delay={0.1}>Precios claros, antes de empezar.</Reveal>
        <Reveal as="p" className="rc-pr-sub" delay={0.2}>
          Los valores de esta página están en {moneda === 'COP' ? 'pesos colombianos (COP)' : 'dólares estadounidenses (USD)'},
          son antes de impuestos y aplican para proyectos en {nombre}.
        </Reveal>
      </section>

      {PRODUCTOS.map((prod) => <Producto key={prod.id} prod={prod} pais={pais} />)}

      <section className="rc-pr-cta">
        <p className="rc-pr-legal">
          Precios de referencia en {moneda}, antes de impuestos, para {nombre}. Confirmamos el valor final al responder tu solicitud.
        </p>
        <h2 className="rc-display">¿Cuál es el tuyo?</h2>
        <div className="rc-lp-ctas rc-pr-ctas">
          <a href={waLink(WA_TEXT)} target="_blank" rel="noreferrer" className="rc-btn-wa">
            <WhatsAppIcon /> WhatsApp
          </a>
          <a href={CALENDAR_URL} target="_blank" rel="noreferrer" className="rc-btn-cal">
            <CalendarIcon /> Agendar una reunión
          </a>
        </div>
      </section>
    </>
  )
}

function Cotizar() {
  const [abierto, setAbierto] = useState(false)
  return (
    <section className="rc-contact rc-pr-cotizar">
      <div className="rc-contact-intro">
        <span className="rc-eyebrow">Precios</span>
        <h1 className="rc-contact-title rc-poster">Cotiza tu proyecto.</h1>
        <p className="rc-contact-text">
          Cuéntanos qué necesita tu marca y te enviamos una propuesta con el valor para tu país.
        </p>
        {!abierto && (
          <button type="button" className="rc-btn-blue rc-pr-btn" data-medir="cotizar" onClick={() => setAbierto(true)}>
            Cotizar →
          </button>
        )}
      </div>
      {abierto && <LeadForm origen="precios-cotizar" />}
    </section>
  )
}

export default function Pricing() {
  const pais = usePais()

  // Que buscadores no indexen esta página (los precios se comparten por enlace).
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    const titulo = document.title
    document.title = 'Precios · TINGE'
    return () => { meta.remove(); document.title = titulo }
  }, [])

  useEffect(() => {
    if (!pais) return
    medirPrecios(pais)
  }, [pais])

  return (
    <div className="rc">
      <RcNav base="/" />
      {!pais && <section className="rc-pr-hero rc-pr-cargando" aria-busy="true" />}
      {pais && PAISES[pais] && <Precios pais={pais} />}
      {pais === 'otro' && <Cotizar />}
      <RcFooter base="/" />
      <WaFloat text={WA_TEXT} />
    </div>
  )
}
