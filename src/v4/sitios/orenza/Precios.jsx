import { useRef, useState } from 'react'
import { MarcoTinge, Etiqueta, Boton } from './Inicio.jsx'
import { useAparece } from './useAparece.js'
import { CONTACTO } from './navegar.js'
import { PAISES, CODIGOS_ENLACE, PRODUCTOS, PAISES_USO, precioEn, formatoPrecio, ENTERPRISE } from './precios-datos.js'
import { TERRITORIOS, SERVICIOS } from './capacidades-datos.js'
import { CASOS, W } from './casos-datos.js'
import './casos-tinge.css'
import './precios-tinge.css'

// Página de precios de la web de TINGE (14-dic). Campañas y contenido usa los textos y precios de la página de B.content
// del artefacto de Yiss (Jonathan, 14-dic): planes, cotizador y condiciones de esa página dentro de este diseño; ver BContent.
// El recorrido y los valores son los de /precios de la web
// (rama casos-hub-goodtaste, elegido por Jonathan el 10-dic: «Recorrido» en 4 pasos con el recibo fijo al costado),
// que a su vez es la cotización «Así lo vería el cliente» del artefacto de Yiss (B.content). Aquí va con el diseño
// del laboratorio: Klein en títulos, Geist, tarjetas oscuras con la elegida en crema, azul del punto y distintivos B.
// Datos: precios-datos.js y capacidades-datos.js, copiados tal cual de la web (no se cambian cifras aquí).

const CAL = 'https://calendar.app.google/9Yp4LodhEX57QxDQ8'   // el mismo enlace de agenda de la web
const wa = (t) => `${CONTACTO.whatsapp}?text=${encodeURIComponent(t)}`
const WA_TEXT = 'Hola TINGE 👋 Vi los precios y quiero hablar de mi proyecto.'
const C = { dec: '#80A5FF', cre: '#AD95FF', opt: '#FFAD44', aut: '#BDEB55' }   // colores de los territorios del Plan

const VISTAS = [{ id: 'brand', nombre: 'Marca' }, { id: 'content', nombre: 'Campañas y contenido' }, { id: 'otros', nombre: 'Otros servicios' }]
const OTROS = SERVICIOS.filter((x) => !x.precios)
const BRAND = PRODUCTOS.find((p) => p.id === 'brand')
const porc = (v) => `${Math.round(v * 100)} %`
const plazoDe = (plan) => plan.tiempo.split(/ · |\. | de producción/)[0]
const notaDe = (plan) => plan.aviso || plan.tiempo.split(' · ')[1] || ''

// País: el del código del enlace del correo (#/tinge-precios?r=…), si no Colombia. Se guarda en la sesión.
function paisInicial() {
  const r = new URLSearchParams(location.hash.split('?')[1] || '').get('r')
  if (r && CODIGOS_ENLACE[r]) { try { sessionStorage.setItem('tinge-precios-pais', CODIGOS_ENLACE[r]) } catch { /* */ } return CODIGOS_ENLACE[r] }
  try { const g = sessionStorage.getItem('tinge-precios-pais'); if (PAISES[g]) return g } catch { /* */ }
  // index.html guarda el código del correo (?r=…) en la sesión y lo quita de la URL antes de que lo lea GA4
  try { const c = sessionStorage.getItem('tinge-precios-r'); if (c && CODIGOS_ENLACE[c]) return CODIGOS_ENLACE[c] } catch { /* */ }
  return 'co'
}

// Cada línea se redondea como se muestra y el total es la suma de lo que se ve, para que el recibo cuadre
function enMoneda(pais, lineas) {
  const vis = lineas.map(([t, cop]) => [t, cop == null ? null : precioEn(pais, { cop: pais === 'co' ? Math.round(cop / 1e4) * 1e4 : cop })])
  const moneda = precioEn(pais, { cop: 1 }).moneda
  return { vis, total: { moneda, valor: vis.reduce((s, [, v]) => s + (v ? v.valor : 0), 0) } }
}

function Paso({ n, id, titulo, ayuda, children }) {
  return (
    <section className="pr-paso" id={id}>
      <div className="pr-rail"><span className="pr-n">{n}</span></div>
      <div className="pr-paso__c">
        <header className="pr-paso__h"><h2><span className="pr-n pr-n--m">{n}</span>{titulo}</h2>{ayuda && <p>{ayuda}</p>}</header>
        {children}
      </div>
    </section>
  )
}

function irAAjustar() {
  const el = document.getElementById('pr-ajusta'); if (!el) return
  el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}

// Lo que traen todos los planes se dice una vez arriba; cada tarjeta muestra solo lo suyo
function Tarjetas({ planes, pais, unidad, actual, elegir, comunTitulo }) {
  const conLista = planes.filter((p) => !p.usd && !p.ent)
  const comun = conLista.length > 2 ? conLista[0].incluye.filter((i) => conLista.every((p) => p.incluye.includes(i))) : []
  return (
    <>
      {comun.length > 0 && <p className="pr-comun"><b>{comunTitulo}:</b> {comun.map((i) => i.charAt(0).toLowerCase() + i.slice(1)).join(' · ')}.</p>}
      <div className={`pr-ts pr-ts--${planes.length}`}>
        {planes.map((plan) => {
          const on = plan.nombre === actual
          return (
            <article key={plan.nombre} className={`pr-t${on ? ' on' : ''}${plan.usd || plan.ent ? ' pr-t--ent' : ''}`} onClick={() => { if (!plan.usd && !plan.ent) elegir(plan.nombre) }}>
              <div className="pr-t__cuerpo">
                <div className="pr-t__top"><h3>{plan.nombre}</h3>{plan.nivel.length > 2 && plan.nivel !== 'XL' ? <span className="pr-t__tag">{plan.nivel}</span> : <span className="pr-t__sz">{plan.nivel}</span>}</div>
                <p className="pr-t__para">{plan.para}</p>
                <ul className="pr-t__list">{plan.incluye.filter((i) => !comun.includes(i)).map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
              <div className="pr-t__pie">
                {plan.ent
                  ? <p className="pr-t__pr"><small>A presupuesto</small>{plan.desdeCop ? <b>{plan.bajo} {formatoPrecio(precioEn(pais, { cop: plan.desdeCop }))}</b> : <b className="pr-t__min">{plan.bajo}</b>}</p>
                  : plan.antes
                    ? <p className="pr-t__pr"><s>{formatoPrecio(precioEn(pais, { cop: plan.antes }))}</s><em className="pr-t__dto">−{Math.round(plan.dto * 100)} %</em><b>{formatoPrecio(precioEn(pais, plan))}</b></p>
                    : <p className="pr-t__pr"><small>Desde</small><b>{formatoPrecio(precioEn(pais, plan))}</b></p>}
                {!plan.ent && <span className="pr-t__un">/ {unidad.replace('Por ', 'por ')}</span>}
                {plan.ahorro > 0 && <p className="pr-t__ahorro">Ahorras {formatoPrecio(precioEn(pais, { cop: plan.ahorro }))}</p>}
                {plan.usd || plan.ent
                  ? <a className="pr-btn" href={wa(plan.wa || `Hola TINGE 👋 Quiero cotizar el ${plan.nombre.toLowerCase()}.`)} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>Cotizar por WhatsApp</a>
                  : <button type="button" className="pr-btn" aria-pressed={on} onClick={(e) => { e.stopPropagation(); elegir(plan.nombre); irAAjustar() }}>{on ? 'Ajustar este plan ↓' : 'Elegir este plan'}</button>}
                <p className="pr-t__nota">{plan.usd ? 'Lo cotizamos según tu proyecto' : plan.ent ? plan.tiempo : [plazoDe(plan), notaDe(plan)].filter(Boolean).join(' · ')}</p>
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}

function Opcion({ nombre, texto, valor, on, bloqueada, incluida, onClick, children }) {
  return (
    <div className={`pr-op${incluida ? ' inc' : on ? ' on' : ''}${bloqueada && !incluida ? ' off' : ''}`}>
      <button type="button" aria-pressed={on} disabled={bloqueada} onClick={onClick}>
        <span className="pr-ck" aria-hidden="true" />
        <span className="pr-op__txt"><b>{nombre}</b>{texto && <small>{texto}</small>}</span>
        <em>{valor}</em>
      </button>
      {children}
    </div>
  )
}

function Contador({ etiqueta, valor, min, max = 20, cambiar }) {
  return (
    <div className="pr-cont">
      <span>{etiqueta}</span>
      <button type="button" aria-label={`Menos: ${etiqueta}`} disabled={valor <= min} onClick={() => cambiar(valor - 1)}>−</button>
      <output aria-live="polite">{valor}</output>
      <button type="button" aria-label={`Más: ${etiqueta}`} disabled={valor >= max} onClick={() => cambiar(valor + 1)}>+</button>
    </div>
  )
}

function Seg({ opciones, actual, elegir }) {
  return (
    <div className="pr-seg">
      {opciones.map((x) => <button key={x.id} type="button" aria-pressed={x.id === actual} onClick={() => elegir(x.id)}><span>{x.nombre}</span><small>{x.pct ? `+${porc(x.pct)}` : 'Incluido'}</small></button>)}
    </div>
  )
}

// Paso 4: el recibo. Lo elegido (sin el valor de cada cosa: solo el total suma, Jonathan 10-dic) y el botón de WhatsApp
function Recibo({ titulo, pais, lineas, info, aviso, texto, etiqueta = 'Total' }) {
  const { vis, total } = enMoneda(pais, lineas)
  return (
    <aside className="pr-res" id="pr-recibo" aria-live="polite">
      <header className="pr-res__h"><span className="pr-n pr-n--osc">4</span><div><b>Tu cotización</b><span>{titulo}</span></div></header>
      <ul className="pr-rec">{vis.map(([t, v]) => <li key={t}>{t.replace(/ \(\+[^)]*\)/, '')}{v == null && <em> · por cotizar</em>}</li>)}</ul>
      <div className="pr-tot">
        <small>{etiqueta}</small>
        <strong>{formatoPrecio(total)}</strong>
        <span>En {total.moneda}, antes de IVA y retenciones</span>
        {vis.some(([, v]) => v == null) && <span>Lo que dice «por cotizar» no está en el total: va en la propuesta.</span>}
      </div>
      {info.length > 0 && <dl className="pr-el">{info.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      {aviso && <p className="pr-ent">{aviso}</p>}
      <a className="pr-pedir" href={wa(texto)} target="_blank" rel="noreferrer">Solicitar propuesta <span>→</span></a>
      <small className="pr-res__n">Se abre WhatsApp con tu elección ya escrita.</small>
    </aside>
  )
}

function Mini({ nombre, pais, lineas }) {
  const { total } = enMoneda(pais, lineas)
  return <a className="pr-mini" href="#pr-recibo" onClick={(e) => { e.preventDefault(); document.getElementById('pr-recibo')?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }}><span><b>{nombre}</b><small>Ver la cotización ↓</small></span><strong>{formatoPrecio(total)}</strong></a>
}

function Condiciones({ prod, pais }) {
  return (
    <details className="pr-det">
      <summary>Qué incluye y qué no</summary>
      <div className="pr-cond">
        {prod.incluyeTodos && <div><h3>Incluye en todos los planes</h3><ul className="pr-inc">{prod.incluyeTodos.map((i) => <li key={i}>{i}</li>)}</ul></div>}
        {prod.licencia && <div><h3>Cómo funciona la licencia de uso</h3><p>{prod.licencia}</p></div>}
        {prod.id === 'content' && <div><h3>{prod.extrasTitulo}</h3><ul className="pr-inc">{prod.extras.map((x) => <li key={x.nombre}>{x.nombre} ({x.texto.toLowerCase()}): {formatoPrecio(precioEn(pais, x))}</li>)}</ul><p>{prod.extrasNota}</p></div>}
        <div><h3>No incluye</h3><ul className="pr-inc pr-inc--no">{prod.noIncluye.map((i) => <li key={i}>{i}</li>)}</ul></div>
      </div>
    </details>
  )
}

// Pasos 2 y 3 (y el recibo) con las piezas que arma cada servicio
function Recorrido({ d }) {
  return (
    <>
      <Paso n={2} titulo="Elige un plan" ayuda={d.ayudaPlan}>
        {d.selector}
        <Tarjetas planes={d.planes} pais={d.pais} unidad={d.unidad} actual={d.plan.nombre} elegir={d.elegirPlan} comunTitulo={d.comunTitulo} />
      </Paso>
      <Paso n={3} id="pr-ajusta" titulo={d.tituloAjuste} ayuda="Suma lo que necesitas y mira el total en tu cotización.">
        <div className="pr-cot">
          <div className="pr-qs">{d.opciones}</div>
          <Recibo {...d.recibo} pais={d.pais} />
        </div>
        <Mini nombre={d.plan.nombre} pais={d.pais} lineas={d.recibo.lineas} />
        {d.nota}
        {d.condiciones}
      </Paso>
    </>
  )
}

// ---------- Campañas y contenido (B.content) ----------
const pzM = (v) => '$' + (Math.round(v / 1e4) / 100).toLocaleString('es-CO', { maximumFractionDigits: 2 }) + ' M'
const pwP = (v) => Math.round(v * 100) + ' %'
const r1 = (x) => Math.round(x / 1e5) * 1e5
const pl = (n, a, b) => n + ' ' + (n === 1 ? a : b)
// ---------- Datos del artefacto ----------
const PACKS = [
  { id: 'cr', nombre: 'Esencial', sz: 'S', videos: 2, vers: 4, ad: 2, precio: 14.9e6, dias: 15 },
  { id: 'ec', nombre: 'Plus', sz: 'M', videos: 3, vers: 7, ad: 7 / 3, precio: 19.9e6, dias: 20 },
  { id: 'ca', nombre: 'Pro', sz: 'L', videos: 5, vers: 10, ad: 2, precio: 27.9e6, dias: 25 },
]
const PWM = { cr: [1, 3, 6.9e6], ec: [2, 5, 12.9e6], ca: [3, 8, 17.9e6] }   // mensual: videos/mes, versiones/mes, precio base
const PWTM = { 6: { dto: 0.10, co: 1, kv: 1 }, 12: { dto: 0.15, co: 2, kv: 2 } }
const PWKV = { cr: 0.20, ec: 0.15, ca: 0.10 }, PWCO = { cr: 0.25, ec: 0.20, ca: 0.15 }
const PARA = { u: { cr: 'Lo justo para salir a pautar con contenido que funciona.', ec: 'Más piezas y formatos para estar en todas partes.', ca: 'Volumen y variaciones para pautar sin parar.' },
  c: { cr: 'Contenido nuevo cada mes para mantener tu marca activa.', ec: 'Un flujo constante para varios productos y medios.', ca: 'Volumen todo el año, en todos tus medios.' } }
const INCLUYE = {
  cr: ['Guiones, hooks y call to action', 'Subtítulos', 'Storyboard y dirección creativa', 'Dirección de arte', 'IA generativa y motion graphics', 'Piezas con una misma línea visual', 'Formatos 9:16, 4:5 y 16:9', '2 rondas de ajustes por pieza'],
  ec: ['Producto en 3D con acabado real', 'Cada pieza pensada para su pantalla', 'Formato 1:1', 'TV y cine: hasta 2 comerciales'],
  ca: ['2 aperturas para probar cuál vende más', 'Cortes de 6 s', 'TV y cine: hasta 4 comerciales'],
}
const MAX = {
  u: { para: 'Un comercial con rodaje, concepto y key visual.', bajo: 'Desde $59,9 M', m1: '1 comercial + videos principales', m2: 'Cronograma según el rodaje', titulo: 'Todo lo de Pro, y además:', lista: ['Concepto de campaña', 'Key visual incluido', 'Rodaje y dirección', 'Talento real, casting y locaciones', 'Posproducción y color'] },
  c: { para: 'Un equipo de TINGE dedicado solo a tu marca.', bajo: 'Mínimo 6 meses', m1: 'Tu equipo + capacidad mensual', m2: 'Mínimo 6 meses', titulo: 'Incluye:', lista: ['Dirección creativa y producción', 'Diseño y animación', 'Capacidad mensual reservada', 'Cualquier formato', 'Reunión semanal y reporte mensual'] },
}
// Medios: [id, nombre, texto, % base, incluido, desde (índice de pack), [horas fijas, horas por unidad, unidad, costo por unidad]]
const MEDIOS = [
  ['redes', 'Redes sociales', 'Instagram, Facebook y TikTok, orgánico y pauta', 0, true, 0],
  ['yt', 'YouTube y video digital', 'Pauta en YouTube y video programático', 0.2, false, 0, [0, 1.5, 'v', 0]],
  ['ooh', 'OOH y punto de venta', 'Pantallas, vallas digitales y puntos de venta, en alta resolución por pantalla y pieza', 0.3, false, 0, [4, 2.5, 'v', 0]],
  ['tv', 'TV y cine', 'Master de 20 s con las especificaciones del canal, color y audio broadcast. Plus incluye hasta 2 comerciales y Pro hasta 4', 0.6, false, 1, [6, 10, 'spot', 1.2e6]],
]
const TVS = { ec: 2, ca: 4 }
const EQUIPO = { sueldos: [3860000, 3200000, 3200000, 2720000, 4220000], fix: [12, 0, 6, 18, 4], vid: [0, 7, 4, 0, 0], ad: [0, 1.1, 0.6, 0, 0], imp: 0.15, fee: 0.30 }
// Valor por hora del pack (precio ÷ horas del equipo), como pkCalc().vh del artefacto
const valorHora = (p) => p.precio / EQUIPO.fix.reduce((s, f, i) => s + (f + (EQUIPO.vid[i] + EQUIPO.ad[i] * p.ad) * p.videos) * (1 + EQUIPO.imp), 0)
const voz = (n) => Math.round((1850000 + 600000 * n) * 1.3 / 1e4) * 1e4
const PAISES_BC = [['1', '1 país', 0], ['3', '2 a 3 países', 0.4], ['4', '4 o más países', 0.8]]
const TIEMPO = [['12', '12 meses', 0], ['24', '24 meses', 0.3]]
const ENT = 'Con este alcance te recomendamos Enterprise: lo cotizamos a presupuesto con condiciones corporativas.'

const TERMINOS = (mensual) => [
  ['Incluye', ['Guiones, storyboards y dirección creativa', 'Producción de los videos principales y sus versiones', '2 rondas de ajustes por pieza', 'Archivos finales listos para pautar', mensual ? 'Licencia en redes sociales, 1 país, mientras dure el plan' : 'Licencia en redes sociales, 1 país, 12 meses'], 'si'],
  ['No incluye', ['Pauta y compra de medios: se paga directo a las plataformas', 'Locución, rodaje, talento y música licenciada: se suman como extra o se cotizan', 'Impresión y producción física de material POP y vallas', 'Desarrollo de empaque: lo entrega tu marca', 'Piezas o versiones fuera del alcance acordado'], 'no'],
  ['Licencia de uso', ['Cada pieza se licencia por medio, país y tiempo', 'Lo que eliges en Licencias y Medios queda en tu presupuesto', 'Usarla fuera de lo contratado requiere ampliar la licencia', 'Las piezas hechas con IA se entregan con uso comercial según tu licencia']],
  ['Para empezar', [mensual ? 'Arrancamos con el contrato del plan firmado y tu orden de compra' : 'Arrancamos cuando recibimos tu orden de compra', 'Tu marca entrega el brief, las referencias, los editables de empaque y el key visual si ya existe', 'Producimos cuando apruebas guiones y storyboards', 'Los tiempos corren con tus aprobaciones', 'Las versiones cambian duración y formato de la misma pieza, no crean una nueva']],
  ['Pago y vigencia', ['Valores netos en pesos colombianos, antes de IVA', 'No incluyen retenciones, otros impuestos ni costos transaccionales como comisiones bancarias o de giro. Si aplican, los asume tu empresa', 'Pago contra orden de compra', 'Presupuesto válido por 30 días', 'Rondas adicionales y entregas urgentes se cotizan aparte']],
  ['Propiedad intelectual', ['Las propuestas, conceptos e ideas son de TINGE hasta su aprobación', 'Las piezas finales se usan según la licencia contratada', 'Las marcas y logos son de sus titulares', 'Aplican los Términos y Condiciones de TINGE S.A.S.']],
]

const Check = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
const bajar = (id) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })

// Hoja de solicitud (como la del artefacto): datos y envío por WhatsApp o correo con el pack armado
function Hoja({ abierta, cerrar, titulo, resumen }) {
  const [d, setD] = useState({ nombre: '', empresa: '', correo: '', tel: '', tipo: 'Mediana' }), [listo, setListo] = useState(false)
  if (!abierta) return null
  const texto = [`Solicitud de cotización · ${titulo}`, `Nombre: ${d.nombre}`, `Empresa: ${d.empresa} (${d.tipo})`, `Correo: ${d.correo}`, d.tel && `Teléfono: ${d.tel}`, '', resumen].filter((x) => x !== false && x !== undefined).join('\n')
  const ok = d.nombre.trim() && /@/.test(d.correo)
  const enviar = (via) => { if (!ok) return; window.open(via === 'wa' ? wa(texto) : `mailto:${CONTACTO.correo}?subject=${encodeURIComponent('Solicitud de cotización · ' + titulo)}&body=${encodeURIComponent(texto)}`, '_blank'); setListo(true) }
  return (
    <div className="bc-hoja" role="dialog" aria-modal="true" aria-label={`Hablemos de ${titulo}`} onClick={cerrar}>
      <div className="bc-hoja__c" onClick={(e) => e.stopPropagation()}>
        <button className="bc-hoja__x" aria-label="Cerrar" onClick={cerrar}>×</button>
        <span className="or-mono">Solicitud</span>
        <h3>Hablemos de {titulo}</h3>
        {listo ? <p className="bc-hoja__ok">¡Listo! Te enviamos la cotización formal en 1 día hábil.</p> : (
          <>
            <p>Déjanos tus datos y una persona de TINGE te escribe.</p>
            <div className="bc-hoja__tipo">{['Mediana', 'Corporativa', 'Agencia'].map((t) => <button key={t} aria-pressed={d.tipo === t} onClick={() => setD({ ...d, tipo: t })}>{t}</button>)}</div>
            {[['nombre', 'Nombre'], ['empresa', 'Empresa'], ['correo', 'Correo'], ['tel', 'Teléfono (opcional)']].map(([k, p]) => <input key={k} placeholder={p} value={d[k]} onChange={(e) => setD({ ...d, [k]: e.target.value })} type={k === 'correo' ? 'email' : 'text'} />)}
            <div className="bc-hoja__btns"><button className="bc-btn bc-btn--az" disabled={!ok} onClick={() => enviar('wa')}>Enviar por WhatsApp</button><button className="bc-btn" disabled={!ok} onClick={() => enviar('mail')}>Enviar por correo</button></div>
          </>
        )}
      </div>
    </div>
  )
}

// Campañas y contenido = los planes, el cotizador y las condiciones de la página de B.content de Yiss
// (Jonathan, 14-dic: «un merge entre los dos»; sin la portada, el banner ni los resultados).
function BContent({ pais }) {
  // Moneda según el país del enlace (?r=…): pesos en Colombia, dólares en México y EE. UU. (precioEn de precios-datos.js)
  const fm = (cop) => pais === 'co' ? pzM(cop) : formatoPrecio(precioEn(pais, { cop }))
  const conv = (cop) => pais === 'co' ? Math.round(cop / 1e4) * 1e4 : precioEn(pais, { cop }).valor
  const fv = (v) => pais === 'co' ? pzM(v) : formatoPrecio({ moneda: 'USD', valor: v })
  const [mo, setMo] = useState('u'), [tm, setTm] = useState(12), [plan, setPlan] = useState('ec')
  const [pa, setPa] = useState('1'), [du, setDu] = useState('12'), [ch, setCh] = useState({}), [ex, setEx] = useState({})
  const [abierto, setAbierto] = useState(2), [cond, setCond] = useState(false), [term, setTerm] = useState(null), [hoja, setHoja] = useState(null)
  const cont = mo === 'c', T = PWTM[tm], p = PACKS.find((x) => x.id === plan), idx = PACKS.indexOf(p)
  const mp = (k) => Math.round(PWM[k][2] * (1 - T.dto) / 1e5) * 1e5
  const base = cont ? mp(p.id) : p.precio, nH = cont ? PWM[p.id][0] : p.videos, hv = valorHora(p)
  const pct = (m) => { const [, , , b, , , a] = m; if (!a) return b; const u = a[2] === 'spot' ? (TVS[p.id] || 0) : nH; return Math.round((b + ((a[0] + a[1] * u) * (1 + EQUIPO.imp) * hv + a[3] * u * (1 + EQUIPO.fee)) / base) * 100) / 100 }
  const disp = (m) => idx >= m[5]
  const activos = MEDIOS.filter((m) => m[4] || (ch[m[0]] && disp(m)))
  const paO = PAISES_BC.find((x) => x[0] === pa), duO = TIEMPO.find((x) => x[0] === du), vn = nH
  const pq = cont ? `${PWM[p.id][0]} + ${PWM[p.id][1]} cada mes` : `${p.videos} videos principales + ${p.vers} versiones`
  // Líneas del presupuesto: [texto, valor (null = por cotizar), subtexto, estado]
  const L = [[cont ? `Plan ${p.nombre} · ${tm} meses` : `Pack ${p.nombre}`, base, pq, 'p']]
  activos.filter((m) => m[4]).forEach((m) => L.push([m[1], 0, '', 'inc']))
  activos.filter((m) => !m[4]).forEach((m) => L.push([m[1], r1(base * pct(m)), `+${pwP(pct(m))}`, 'add']))
  if (paO[2]) L.push([paO[1], r1(base * paO[2]), `+${pwP(paO[2])}`, 'add'])
  if (duO[2] && !cont) L.push([`${duO[1]} de uso`, r1(base * duO[2]), `+${pwP(duO[2])}`, 'add'])
  if (ex.voz) L.push(['Locución profesional', r1(voz(vn)), cont ? `${vn} ${vn === 1 ? 'video principal' : 'videos principales'} al mes` : `Para tus ${vn} videos principales`, 'add'])
  if (!cont) { if (ex.co) L.push(['Concepto de campaña', r1(base * PWCO[p.id]), '1 estrategia e idea creativa', 'add']); if (ex.kv) L.push(['Key visual de campaña', r1(base * PWKV[p.id]), '1 imagen maestra + 3 versiones', 'add']) }
  if (cont) { L.push([pl(T.co, 'concepto de campaña', 'conceptos de campaña'), 0, '', 'inc']); L.push([pl(T.kv, 'key visual', 'key visuals'), 0, '', 'inc']) }
  if (ex.ro) L.push(['Rodaje', null, 'Por cotizar', 'cot'])
  if (ex.pm) L.push(['Manejo de pauta', null, 'Según inversión', 'cot'])
  const vis = L.map(([t, c, q, g]) => [t, c == null ? null : conv(c), q, g])
  const total = vis.reduce((s, [, c]) => s + (c || 0), 0)
  const ent = pa === '4' || (activos.some((m) => m[0] === 'tv') && pa !== '1')
  const resumen = ['Pack armado en la web:', ...vis.map(([t, c, q, g]) => `- ${t} · ${g === 'inc' ? 'Incluido' : c == null ? q : fv(c)}`), `${cont ? 'Al mes, estimado' : 'Total estimado'}: ${fv(total)}`].join('\n')
  const elegir = (id) => { setPlan(id); setTimeout(() => bajar('bc-ajusta'), 60) }
  const tog = (set, k) => set((o) => ({ ...o, [k]: !o[k] }))
  const extrasTxt = [ex.co && 'Concepto', ex.kv && 'Key visual', ex.voz && 'Locución', ex.ro && 'Rodaje', ex.pm && 'Pauta'].filter(Boolean)
  const mediosTxt = activos.filter((m) => !m[4]).map((m) => m[1].split(' ')[0])

  return (
    <div className="bc bc-dentro">
        {/* 4 · Elige tu plan */}
        <section className="bc-bloque" id="bc-planes">
          <div className="bc-planes__h">
            <h2 className="bc-h"><b>Elige tu plan</b></h2>
            <div className="bc-seg" role="group" aria-label="Tipo de plan">{[['u', 'Por campaña'], ['c', 'Plan mensual']].map(([k, n]) => <button key={k} aria-pressed={mo === k} onClick={() => setMo(k)}>{n}</button>)}</div>
          </div>
          <p className="bc-sub">{cont ? 'Contenido nuevo cada mes, con descuento.' : 'Para un lanzamiento o una temporada. Sin locaciones, equipo ni días de rodaje.'}</p>
          {cont && <div className="bc-tm"><span>¿Por cuánto tiempo?</span>{[12, 6].map((n) => <button key={n} aria-pressed={tm === n} onClick={() => setTm(n)}>{n} meses</button>)}</div>}
          <div className="bc-ts">
            {PACKS.map((k, i) => {
              const on = k.id === plan, previo = PACKS[i - 1]
              const precio = cont ? mp(k.id) : k.precio, orig = PWM[k.id][2]
              return (
                <article key={k.id} className={`bc-t${on ? ' on' : ''}`} onClick={() => setPlan(k.id)}>
                  <div className="bc-t__top"><h3>{k.nombre}</h3><span className="bc-sz">{k.sz}</span></div>
                  <p className="bc-t__para">{PARA[mo][k.id]}</p>
                  {cont
                    ? <div className="bc-t__pr"><s>{fm(orig)}</s><em>−{Math.round(T.dto * 100)} %</em><span><b>{fm(precio)}</b> al mes</span><p className="bc-ahorro"><b>Ahorras {fm((orig - precio) * tm)}</b> en {tm} meses</p></div>
                    : <div className="bc-t__pr"><small>Desde</small><span><b>{fm(precio)}</b> por pack</span></div>}
                  <button className="bc-btn bc-t__btn" aria-pressed={on} onClick={(e) => { e.stopPropagation(); elegir(k.id) }}>{on ? 'Plan elegido ✓' : 'Elegir plan'}</button>
                  <ul className="bc-t__meta">
                    <li><svg viewBox="0 0 24 24"><path d="M3 6h12v12H3zM15 10l6-3v10l-6-3" /></svg>{cont ? <span>{PWM[k.id][0] * tm} videos principales + {PWM[k.id][1] * tm} versiones<small>{PWM[k.id][0]} + {PWM[k.id][1]} cada mes</small></span> : `${k.videos} videos principales + ${k.vers} versiones`}</li>
                    <li><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>{cont ? 'Entregas cada mes' : `Listo en ${k.dias} días hábiles`}</li>
                  </ul>
                  <p className="bc-t__lt">{previo ? `Todo lo de ${previo.nombre}, y además:` : 'Incluye:'}</p>
                  <ul className="bc-t__list">
                    {cont && <><li className="free"><Check />{pl(T.co, 'concepto de campaña sin costo', 'conceptos de campaña sin costo')}</li><li className="free"><Check />{pl(T.kv, 'key visual sin costo', 'key visuals sin costo')}</li></>}
                    {INCLUYE[k.id].map((x) => <li key={x}><Check />{x}</li>)}
                  </ul>
                </article>
              )
            })}
            <article className="bc-t bc-t--max">
              <div className="bc-t__top"><h3>Max</h3><span className="bc-sz">XL</span></div>
              <p className="bc-t__para">{MAX[mo].para}</p>
              <div className="bc-t__pr"><span><b className="bc-t__ap">A presupuesto</b></span><small>{MAX[mo].bajo}</small></div>
              <button className="bc-btn bc-t__btn" onClick={() => setHoja(cont ? 'B.team' : 'B.content')}>Solicitar cotización</button>
              <ul className="bc-t__meta"><li><svg viewBox="0 0 24 24"><path d="M3 6h12v12H3zM15 10l6-3v10l-6-3" /></svg>{MAX[mo].m1}</li><li><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>{MAX[mo].m2}</li></ul>
              <p className="bc-t__lt">{MAX[mo].titulo}</p>
              <ul className="bc-t__list">{MAX[mo].lista.map((x) => <li key={x}><Check />{x}</li>)}</ul>
            </article>
          </div>
        </section>

        {/* 5 · Ajusta tu pack */}
        <section className="bc-bloque" id="bc-ajusta">
          <div className="bc-aj__h">
            <h2 className="bc-h"><b>{cont ? 'Ajusta tu plan' : 'Ajusta tu pack'}</b></h2>
            <label className="bc-pill"><span className="bc-sz">{p.sz}</span>{p.nombre}<select value={plan} onChange={(e) => setPlan(e.target.value)} aria-label="Plan">{PACKS.map((k) => <option key={k.id} value={k.id}>{k.sz} · {k.nombre}</option>)}</select></label>
            <label className="bc-pill">{cont ? `Plan ${tm} meses` : 'Por campaña'}<select value={cont ? String(tm) : 'u'} onChange={(e) => { const v = e.target.value; if (v === 'u') setMo('u'); else { setMo('c'); setTm(+v) } }} aria-label="Modalidad"><option value="u">Por campaña</option><option value="12">Plan 12 meses · −15 %</option><option value="6">Plan 6 meses · −10 %</option></select></label>
            <span className="bc-aj__s">Suma lo que necesites.</span>
          </div>
          <div className="bc-aj">
            <div className="bc-aj__ops">
              {/* 1. Licencias */}
              <div className={`bc-acc${abierto === 1 ? ' on' : ''}`}>
                <button className="bc-acc__b" aria-expanded={abierto === 1} onClick={() => setAbierto(abierto === 1 ? 0 : 1)}><span><b>1. Licencias.</b> <em>¿Dónde y por cuánto tiempo?</em></span><i>{paO[1]} · {cont ? 'mientras dure el plan' : duO[1]}</i><span className="bc-acc__mas" /></button>
                {abierto === 1 && (
                  <div className="bc-acc__c">
                    <div className="bc-fila"><span>Países</span><div className="bc-pills">{PAISES.map(([k, n, v]) => <button key={k} aria-pressed={pa === k} onClick={() => setPa(k)}>{n}{!v && <small>Incluido</small>}</button>)}</div></div>
                    <div className="bc-fila"><span>Tiempo de pauta</span><div className="bc-pills">{cont ? <button aria-pressed disabled>Mientras dure tu plan<small>Incluido</small></button> : TIEMPO.map(([k, n, v]) => <button key={k} aria-pressed={du === k} onClick={() => setDu(k)}>{n}{!v && <small>Incluido</small>}</button>)}</div></div>
                  </div>
                )}
              </div>
              {/* 2. Medios */}
              <div className={`bc-acc${abierto === 2 ? ' on' : ''}`}>
                <button className="bc-acc__b" aria-expanded={abierto === 2} onClick={() => setAbierto(abierto === 2 ? 0 : 2)}><span><b>2. Medios.</b> <em>¿Dónde más? Elige los que quieras.</em></span><i>{mediosTxt.length ? mediosTxt.join(', ') : 'Agrega YouTube, OOH o TV'}</i><span className="bc-acc__mas" /></button>
                {abierto === 2 && (
                  <div className="bc-acc__c bc-tiles">
                    {MEDIOS.map((m) => {
                      const okm = disp(m), on = m[4] || (ch[m[0]] && okm)
                      return <button key={m[0]} className={`bc-tile${m[4] ? ' inc' : ''}`} aria-pressed={!!on} disabled={m[4] || !okm} onClick={() => tog(setCh, m[0])} title={m[2]}><span><b>{m[1]}</b><small>{m[4] ? 'Incluido' : okm ? `+${pwP(pct(m))}` : `Desde ${PACKS[m[5]].nombre}`}</small></span><span className="bc-ck" /></button>
                    })}
                  </div>
                )}
              </div>
              {/* 3. Extras */}
              <div className={`bc-acc${abierto === 3 ? ' on' : ''}`}>
                <button className="bc-acc__b" aria-expanded={abierto === 3} onClick={() => setAbierto(abierto === 3 ? 0 : 3)}><span><b>3. Extras.</b> <em>Para llegar más lejos.</em></span><i>{extrasTxt.length ? extrasTxt.join(', ') : 'Concepto, key visual, locución'}</i><span className="bc-acc__mas" /></button>
                {abierto === 3 && (
                  <div className="bc-acc__c bc-tiles">
                    {cont
                      ? <><button className="bc-tile inc" aria-pressed disabled><span><b>{pl(T.co, 'Concepto de campaña', 'Conceptos de campaña')}</b><small>{T.co === 1 ? '1 idea incluida en tu plan' : 'Ideas, una por semestre'} · Sin costo</small></span><span className="bc-ck" /></button><button className="bc-tile inc" aria-pressed disabled><span><b>{pl(T.kv, 'Key visual', 'Key visuals')}</b><small>{T.kv === 1 ? 'Imagen maestra incluida' : 'Imágenes maestras, una por semestre'} · Sin costo</small></span><span className="bc-ck" /></button></>
                      : <><button className="bc-tile" aria-pressed={!!ex.co} onClick={() => tog(setEx, 'co')}><span><b>Concepto de campaña</b><small>1 estrategia e idea creativa · +{pwP(PWCO[p.id])}</small></span><span className="bc-ck" /></button><button className="bc-tile" aria-pressed={!!ex.kv} onClick={() => tog(setEx, 'kv')}><span><b>Key visual</b><small>1 imagen maestra + 3 versiones · +{pwP(PWKV[p.id])}</small></span><span className="bc-ck" /></button></>}
                    <button className="bc-tile" aria-pressed={!!ex.ro} onClick={() => tog(setEx, 'ro')}><span><b>Rodaje</b><small>Equipo, dirección y talento · Por cotizar</small></span><span className="bc-ck" /></button>
                    <button className="bc-tile" aria-pressed={!!ex.voz} onClick={() => tog(setEx, 'voz')}><span><b>Locución</b><small>Voz en estudio para tus {vn} {vn === 1 ? 'video principal' : 'videos principales'}{cont ? ' al mes' : ''} · {fm(voz(vn))}</small></span><span className="bc-ck" /></button>
                    <button className="bc-tile" aria-pressed={!!ex.pm} onClick={() => tog(setEx, 'pm')}><span><b>Manejo de pauta</b><small>Estrategia, montaje y optimización · Según inversión</small></span><span className="bc-ck" /></button>
                  </div>
                )}
              </div>
              <aside className="bc-ayuda">
                <b>¿No sabes qué elegir?</b>
                <p>Te ayudamos a armar el pack justo para tu campaña.</p>
                <div><a className="bc-btn bc-btn--cr" href={wa('Hola TINGE, quiero ayuda para armar mi pack de B.content')} target="_blank" rel="noreferrer">Escríbenos por WhatsApp</a><button className="bc-btn bc-btn--noche" onClick={() => setHoja('B.content')}>Agenda una llamada</button></div>
              </aside>
            </div>

            {/* Tu presupuesto */}
            <aside className="bc-pres" id="bc-pres" aria-live="polite">
              <h3>Tu presupuesto</h3>
              <span className="bc-pres__m">{cont ? 'Plan mensual' : 'Por campaña'}</span>
              <ul className="bc-pres__l">
                {vis.map(([t, c, q, g], i) => (
                  <li key={t} className={i === 0 ? 'pk' : g}>
                    <span>{t}{q && i === 0 && <small>{q}</small>}{q && i > 0 && g === 'add' && t === 'Locución profesional' && <small>{q}</small>}</span>
                    {i > 0 && <em>{g === 'inc' ? 'Incluido' : g === 'cot' ? q : fv(c)}</em>}
                  </li>
                ))}
                {!cont && <li className="info"><span>Plazo</span><em>{p.dias} días hábiles</em></li>}
                <li className="info"><span>Licencia de uso</span><em>{paO[1]} · {cont ? 'mientras dure el plan' : duO[1]}</em></li>
              </ul>
              {ent && <p className="bc-pres__ent">{ENT}</p>}
              <div className="bc-pres__tot"><span>{cont ? 'Al mes, estimado' : 'Total estimado'}</span><strong key={total}>{fv(total)}</strong><small>En {pais === 'co' ? 'COP' : 'USD'}, antes de IVA y retenciones</small></div>
              {cont && <div className="bc-pres__caja"><span>Total {tm} meses</span><b>{fv(total * tm)}</b></div>}
              {vis.some(([, c]) => c == null) && <p className="bc-pres__n">Lo que dice «por cotizar» va en la propuesta, no en el total.</p>}
              <p className="bc-pres__est">Es un valor estimado. <b>Te confirmamos el valor final en la cotización formal.</b></p>
              <button className="bc-btn bc-btn--az bc-pres__pedir" onClick={() => setHoja('B.content')}>Solicitar cotización formal</button>
              <button className="bc-pres__pdf" onClick={() => window.print()}>Descargar PDF</button>
              <button className="bc-pres__cond" aria-expanded={cond} onClick={() => setCond(!cond)}>Ver condiciones {cond ? '↑' : '↓'}</button>
              {cond && <ul className="bc-pres__faq"><li>2 rondas de ajustes por pieza.</li><li>Recibes los archivos finales listos para pautar. El uso lo cubre tu licencia.</li><li>Pago contra orden de compra.</li></ul>}
              <p className="bc-pres__pie">No producimos hasta que apruebes el guion.</p>
            </aside>
          </div>
          <a className="bc-mini" href="#bc-pres" onClick={(e) => { e.preventDefault(); bajar('bc-pres') }}><span><b>{p.nombre}</b><small>Ver el presupuesto ↓</small></span><strong>{fv(total)}</strong></a>
        </section>

        <ComoTrabajamos pasos={PASOS} />
        <BWork volver="bc-planes" />

        {/* 8 · Qué incluye y qué no */}
        <section className="bc-bloque">
          <h2 className="bc-h"><b>Qué incluye y qué no.</b> <span>Las condiciones de tu presupuesto.</span></h2>
          <div className="bc-terms">{TERMINOS(cont).map(([t, l, tipo], i) => (
            <div key={t} className={`bc-term${term === i ? ' on' : ''}`}>
              <button aria-expanded={term === i} onClick={() => setTerm(term === i ? null : i)}><b>{t}</b><span className="bc-acc__mas" /></button>
              {term === i && <ul className={tipo === 'no' ? 'no' : ''}>{l.map((x) => <li key={x}>{tipo === 'no' ? '✕' : <Check />}<span>{x}</span></li>)}</ul>}
            </div>
          ))}</div>
        </section>

        <Hoja abierta={!!hoja} cerrar={() => setHoja(null)} titulo={hoja || 'B.content'} resumen={resumen} />
    </div>
  )
}


// ---------- Secciones comunes de las dos pestañas (Jonathan, 14-dic: «falta Cómo trabajamos… con lo de B.work») ----------
const PASOS = [['Propuesta', 'Propuesta aprobada y orden de compra', '#ff7eb6'], ['Kickoff', 'Cronograma en B.work', '#ffa940'], ['Concepto y guion', 'Guiones aprobados', '#ffe14d'], ['Producción', 'Piezas en revisión', '#b8f035'], ['Revisión', 'Piezas aprobadas', '#a58cff'], ['Entrega', 'Archivos listos para pautar', '#7D8BFF']]
const ICONOS = [
  'M7 3h7l5 5v13H7zM14 3v5h5', 'M5 21V4m0 0h11l-2 4 2 4H5', 'M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  'M3 5h18v12H3zM10 9l5 2.5-5 2.5zM8 21h8', 'M4 5h16v11H9l-5 4z', 'M12 4v11m0 0-4-4m4 4 4-4M5 20h14',
]
const PASOS_MARCA = [['Propuesta', 'Propuesta aprobada y orden de compra', '#ff7eb6'], ['Kickoff', 'Cronograma en B.work', '#ffa940'], ['Diagnóstico y estrategia', 'Estrategia aprobada', '#ffe14d'], ['Rutas creativas', '2 rutas para elegir', '#b8f035'], ['Desarrollo y ajustes', '2 rondas de ajustes', '#a58cff'], ['Entrega', 'Manual y archivos finales', '#7D8BFF']]
const Distintivo = ({ id, ac = '#4141FF' }) => <span className="bt-tag bt-dark" style={{ '--ac': ac }} role="img" aria-label={`B.${id}`}><span className="bt-c"><b>B.</b></span><span className="bt-n" /><span className="bt-p"><span>{id}</span></span></span>

function ComoTrabajamos({ pasos }) {
  return (
    <section className="bc-bloque">
      <h2 className="bc-h"><b>Cómo trabajamos.</b> <span>De la propuesta a la entrega.</span></h2>
      <p className="bc-sub">Seis pasos, cada uno con su entregable.</p>
      <div className="bc-pasos">{pasos.map(([n, e, c], i) => <div key={n} className="bc-paso"><span className="bc-paso__i" style={{ background: c }}><svg viewBox="0 0 24 24"><path d={ICONOS[i]} /></svg></span><small>Paso {i + 1}</small><h4>{n}</h4><p>{e}.</p></div>)}</div>
    </section>
  )
}

function BWork({ volver }) {
  return (
    <section className="bc-bloque bc-work">
      <div className="bc-work__tx">
        <Distintivo id="work" ac="#b8f035" />
        <h2>Todo tu proyecto en un solo lugar.</h2>
        <p>Tu equipo y el nuestro en la misma herramienta. Cada pieza tiene su responsable, su fecha y su estado, y comentas, apruebas y descargas sin perder nada en el chat.</p>
        <div className="bc-work__cta"><button className="bc-btn bc-btn--az" onClick={() => bajar(volver)}>Arma tu presupuesto ↑</button><small>Cotización formal<br />en 1 día hábil.</small></div>
      </div>
      <div className="bc-bw" aria-hidden="true">
        <div className="bc-bw__top"><b>TINGE<i>.</i></b><span>B-work</span><em>Buscar tareas…</em></div>
        <p className="bc-bw__mig">★ Tu marca / Campañas / <b>Lanzamiento de temporada</b></p>
        <div className="bc-bw__tabs"><span className="on">Lista</span><span>Calendario</span><em>+ Tarea</em></div>
        <div className="bc-bw__g"><b>PRODUCCIÓN</b><span>5</span><i><em style={{ width: '40%' }} /></i><span>40 %</span></div>
        {[['Guion · Pieza 1 Lanzamiento', 'TS', '2 sep', 'aprobado', '#1f9d57'], ['Storyboard · Pieza 2 Producto', 'CL', '3 sep', 'en espera', '#d6337f'], ['Producción · Pieza 3 Promoción', 'TS', '5 sep', 'en curso', '#d9731c'], ['Versiones 16:9 y 4:5', 'TS', '8 sep', 'por hacer', '#3d6ff0'], ['Entrega · 10 piezas finales', 'CL', '10 sep', 'por hacer', '#3d6ff0']].map(([t, r, f, e, c]) => <div key={t} className="bc-bw__f"><span>{t}</span><i>{r}</i><span>{f}</span><em style={{ background: c }}>{e}</em></div>)}
      </div>
    </section>
  )
}

// ---------- Marca: mismo diseño que Campañas (planes en tarjetas, «Ajusta tu marca» y «Tu presupuesto»), 14-dic ----------
// Precios y alcance de precios-datos.js (Plan 2027 con los ajustes de Jonathan del 10-dic); aquí solo se ordenan:
// cada plan dice lo que suma frente al anterior, con plazo, propuestas y piezas arriba.
const PLANES_MARCA = {
  r: {
    sub: 'Tu marca ya existe y conserva su nombre. La ajustamos, la ordenamos o la replanteamos.',
    planes: [
      { n: 'Restyling base', sz: 'XS', para: 'Un ajuste para que tu marca se vea actual.', piezas: 3, dias: 10, prop: 1, lista: ['Ajustamos tu logo', 'Afinamos colores y tipografías', 'Lo aplicamos en 3 piezas', 'Guía rápida de uso'], no: 'No incluye estrategia ni nombre nuevo' },
      { n: 'Restyling completo', sz: 'S', para: 'Tu marca ordenada en un sistema completo, con su manual.', piezas: 5, dias: 20, prop: 1, lista: ['Revisamos tu marca actual', 'Sistema de logos', 'Lo aplicamos en 5 piezas', 'Manual de identidad en vez de la guía rápida'], no: 'No incluye nombre nuevo' },
      { n: 'Rebranding', sz: 'M', para: 'Conservas el nombre y cambias todo lo demás.', piezas: 10, dias: 30, prop: 2, lista: ['Replanteamos cómo se posiciona y a quién le habla', 'Rehacemos toda la identidad visual', 'Forma de hablar de la marca', 'Lo aplicamos en 10 piezas', 'Manual de marca'] },
    ],
  },
  n: {
    sub: 'La creamos desde cero: estrategia, nombre, identidad y manual.',
    planes: [
      { n: 'Marca nueva', sz: 'L', para: 'Tu marca desde cero, lista para salir.', piezas: 10, dias: 30, prop: 2, lista: ['Estrategia y a quién le habla tu marca', 'Le creamos el nombre', 'Identidad visual y forma de hablar', 'La aplicamos en 10 piezas', 'Manual de marca'] },
      { n: 'Marca nueva integral', sz: 'XL', para: 'Marca nueva con movimiento, pensada para digital.', piezas: 20, dias: 45, prop: 2, lista: ['Estrategia más profunda y estudio de tu audiencia', 'Sistema de animación y 5 animaciones', 'La aplicamos en 20 piezas', 'Manual de marca en digital'] },
    ],
  },
}
const TOOLKIT = BRAND.grupos[1].planes.find((p) => p.usd)
const precioMarca = (nombre) => BRAND.grupos.flatMap((g) => g.planes).find((p) => p.nombre === nombre).cop
const IcoPiezas = () => <svg viewBox="0 0 24 24"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /></svg>
const IcoReloj = () => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
const IcoIdea = () => <svg viewBox="0 0 24 24"><path d="M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></svg>

// Extras de marca sin precio todavía: van «por cotizar» y no suman al total (Jonathan, 14-dic)
const EXTRAS_MARCA = [
  { id: 'naming', n: 'Naming', t: 'Nombre nuevo para tu marca o un producto' },
  { id: 'papel', n: 'Papelería', t: 'Tarjetas, hoja membrete, sobres y firma de correo' },
  { id: 'plant', n: 'Plantillas', t: 'Presentaciones y documentos editables' },
]
const CASOS_MARCA = ['good-taste', 'soluu', 'match-agency', 'performance-lab', 'warner-tv-brand-hub'].map((s) => CASOS.find((c) => c.slug === s)).filter(Boolean)
const FAQ_MARCA = [
  ['¿Cuántas rutas y rondas tengo?', 'Todos los planes traen 2 rutas creativas para elegir y 2 rondas de ajustes sobre la ruta elegida. Las rondas adicionales se cotizan aparte.'],
  ['¿De quién es la marca al final?', 'Tuya. Al terminar el pago te cedemos los derechos de la identidad y te entregamos los archivos finales editables.'],
  ['¿El registro de la marca está incluido?', 'No. Las tasas de registro se pagan a la entidad de cada país.'],
  ['¿Qué pasa con las tipografías?', 'Si la identidad usa una tipografía comercial con licencia de pago, esa licencia va aparte.'],
  ['¿Puedo cotizar varias marcas a la vez?', 'Cada cotización es para una sola marca. Si tienes varias, cotizamos cada una por separado.'],
  ['¿Cuándo empezamos?', 'Cuando recibimos tu orden de compra. Los tiempos corren con tus aprobaciones.'],
]

function VistaMarca({ pais }) {
  const [gr, setGr] = useState('r'), [nombre, setNombre] = useState('Restyling completo')
  const [paisSel, setPaisSel] = useState('1'), [on, setOn] = useState(() => new Set()), [lineasEmp, setLineasEmp] = useState(1), [refs, setRefs] = useState(0), [orig, setOrig] = useState(false)
  const [ex, setEx] = useState({}), [faq, setFaq] = useState(null)
  const [abierto, setAbierto] = useState(2), [term, setTerm] = useState(null), [hoja, setHoja] = useState(null)
  const G = PLANES_MARCA[gr], todos = [...PLANES_MARCA.r.planes, ...PLANES_MARCA.n.planes]
  const P = todos.find((x) => x.n === nombre) || G.planes[0]
  const base = precioMarca(P.n), fmt = (cop) => formatoPrecio(precioEn(pais, { cop }))
  const extras = BRAND.extras, emp = extras.find((x) => x.id === 'emp')
  const incluida = (x) => x.incluido || (x.incluidoEn || []).includes(P.n)
  const bloqueada = (x) => (x.noEn || []).includes(P.n)
  const activo = (x) => !incluida(x) && !bloqueada(x) && on.has(x.id)
  const pPais = PAISES_USO.find((x) => x.id === paisSel)
  // Líneas en pesos: [texto, valor (0 incluido, null por cotizar)]
  const lineas = [[`Plan ${P.n}`, base]]
  for (const x of extras) {
    if (incluida(x)) { lineas.push([x.nombre, 0]); continue }
    if (!activo(x)) continue
    if (x.id === 'emp') {
      lineas.push([`Empaques · ${pl(lineasEmp, 'línea', 'líneas')}`, base * x.pct * lineasEmp])
      if (refs) lineas.push([`Referencias extra · ${refs}`, base * x.extra.pct * refs])
      if (orig) lineas.push([x.originales.nombre, null])
    } else lineas.push([x.nombre, base * x.pct])
  }
  for (const x of EXTRAS_MARCA) if (ex[x.id] && !(x.id === 'naming' && gr === 'n')) lineas.push([x.n, null])
  if (pPais.pct) lineas.push([pPais.nombre, base * pPais.pct])
  const { vis, total } = enMoneda(pais, lineas)
  const elegirGrupo = (k) => { setGr(k); setNombre(PLANES_MARCA[k].planes[k === 'r' ? 1 : 0].n) }
  const elegir = (n) => { setNombre(n); setTimeout(() => bajar('bm-ajusta'), 60) }
  const toggle = (id) => setOn((s) => { const m = new Set(s); m.has(id) ? m.delete(id) : m.add(id); return m })
  const lugaresTxt = extras.filter((x) => activo(x)).map((x) => x.nombre.split(' ')[0])
  const resumen = ['Marca armada en la web:', ...vis.map(([t, v]) => `- ${t} · ${v == null ? 'Por cotizar' : v.valor === 0 ? 'Incluido' : formatoPrecio(v)}`), `Plazo: ${P.dias} días hábiles · 2 rutas creativas · 2 rondas de ajustes`, `Total estimado: ${formatoPrecio(total)}`].join('\n')
  const terminos = [['Incluye en todos los planes', BRAND.incluyeTodos], ['No incluye', BRAND.noIncluye, 'no'], ['Para empezar', ['Arrancamos cuando recibimos tu orden de compra', 'Cada cotización es para una sola marca; si tienes varias, cotizamos cada una por separado', 'Los tiempos corren con tus aprobaciones']], ['Pago y vigencia', ['Valores antes de IVA y retenciones', 'Pago contra orden de compra', 'Presupuesto válido por 30 días', 'Rondas adicionales y entregas urgentes se cotizan aparte']]]
  return (
    <div className="bc bc-dentro">
      <section className="bc-bloque" id="bm-planes">
        <div className="bc-planes__h">
          <h2 className="bc-h"><b>Elige tu plan</b></h2>
          <div className="bc-seg" role="group" aria-label="¿Tu marca ya existe?">{[['r', 'Ya tengo marca'], ['n', 'Marca nueva']].map(([k, n]) => <button key={k} aria-pressed={gr === k} onClick={() => elegirGrupo(k)}>{n}</button>)}</div>
        </div>
        <p className="bc-sub">{G.sub}</p>
        <div className="bc-ts bc-ts--3">
          {G.planes.map((k, i) => {
            const sel = k.n === P.n, previo = G.planes[i - 1]
            return (
              <article key={k.n} className={`bc-t${sel ? ' on' : ''}`} onClick={() => setNombre(k.n)}>
                <div className="bc-t__top"><h3>{k.n}</h3><span className="bc-sz">{k.sz}</span></div>
                <p className="bc-t__para">{k.para}</p>
                <div className="bc-t__pr"><small>Desde</small><span><b>{fmt(precioMarca(k.n))}</b> por proyecto</span></div>
                <button className="bc-btn bc-t__btn" aria-pressed={sel} onClick={(e) => { e.stopPropagation(); elegir(k.n) }}>{sel ? 'Plan elegido ✓' : 'Elegir plan'}</button>
                <ul className="bc-t__meta">
                  <li><IcoPiezas />{k.piezas} piezas aplicadas</li>
                  <li><IcoReloj />Listo en {k.dias} días hábiles</li>
                  <li><IcoIdea />2 rutas creativas · 2 rondas de ajustes</li>
                </ul>
                <p className="bc-t__lt">{previo ? `Todo lo de ${previo.n}, y además:` : 'Incluye:'}</p>
                <ul className="bc-t__list">{k.lista.map((x) => <li key={x}><Check />{x}</li>)}</ul>
                {k.no && <p className="bc-t__no">{k.no}.</p>}
              </article>
            )
          })}
          {gr === 'n' && (
            <article className="bc-t bc-t--max">
              <div className="bc-t__top"><h3>{TOOLKIT.nombre}</h3><span className="bc-sz">XXL</span></div>
              <p className="bc-t__para">{TOOLKIT.para}.</p>
              <div className="bc-t__pr"><span><b className="bc-t__ap">A presupuesto</b></span><small>Desde {formatoPrecio(precioEn(pais, TOOLKIT))}</small></div>
              <button className="bc-btn bc-t__btn" onClick={() => setHoja('Toolkit corporativo')}>Solicitar cotización</button>
              <ul className="bc-t__meta"><li><IcoReloj />Lo cotizamos según tu proyecto</li></ul>
              <p className="bc-t__lt">Incluye:</p>
              <ul className="bc-t__list">{TOOLKIT.incluye.map((x) => <li key={x}><Check />{x}</li>)}</ul>
            </article>
          )}
        </div>
      </section>

      <section className="bc-bloque" id="bm-ajusta">
        <div className="bc-aj__h">
          <h2 className="bc-h"><b>Ajusta tu marca</b></h2>
          <label className="bc-pill"><span className="bc-sz">{P.sz}</span>{P.n}<select value={P.n} onChange={(e) => { const n = e.target.value; setGr(PLANES_MARCA.r.planes.some((x) => x.n === n) ? 'r' : 'n'); setNombre(n) }} aria-label="Plan">{todos.map((k) => <option key={k.n} value={k.n}>{k.sz} · {k.n}</option>)}</select></label>
          <span className="bc-aj__s">Suma lo que necesites.</span>
        </div>
        <div className="bc-aj">
          <div className="bc-aj__ops">
            <div className={`bc-acc${abierto === 1 ? ' on' : ''}`}>
              <button className="bc-acc__b" aria-expanded={abierto === 1} onClick={() => setAbierto(abierto === 1 ? 0 : 1)}><span><b>1. Países.</b> <em>¿En cuántos países se va a usar?</em></span><i>{pPais.nombre}</i><span className="bc-acc__mas" /></button>
              {abierto === 1 && <div className="bc-acc__c"><div className="bc-pills">{PAISES_USO.map((x) => <button key={x.id} aria-pressed={paisSel === x.id} onClick={() => setPaisSel(x.id)}>{x.nombre}{x.pct ? <small>+{porc(x.pct)}</small> : <small>Incluido</small>}</button>)}</div></div>}
            </div>
            <div className={`bc-acc${abierto === 2 ? ' on' : ''}`}>
              <button className="bc-acc__b" aria-expanded={abierto === 2} onClick={() => setAbierto(abierto === 2 ? 0 : 2)}><span><b>2. Dónde va a vivir.</b> <em>Cada lugar suma un porcentaje del plan.</em></span><i>{lugaresTxt.length ? lugaresTxt.join(', ') : 'Web, calle, animación, empaques'}</i><span className="bc-acc__mas" /></button>
              {abierto === 2 && (
                <div className="bc-acc__c">
                  <div className="bc-tiles">
                    {extras.map((x) => {
                      const inc = incluida(x), blq = bloqueada(x)
                      return <button key={x.id} className={`bc-tile${inc ? ' inc' : ''}`} aria-pressed={inc || activo(x)} disabled={inc || blq} onClick={() => toggle(x.id)} title={x.texto}><span><b>{x.nombre}</b><small>{inc ? 'Incluido' : blq ? x.desdeTxt : x.id === 'emp' ? `+${porc(x.pct)} por línea` : `+${porc(x.pct)}`}</small></span><span className="bc-ck" /></button>
                    })}
                  </div>
                  {activo(emp) && (
                    <div className="bc-emp">
                      <Contador etiqueta="Líneas de producto" valor={lineasEmp} min={1} cambiar={setLineasEmp} />
                      <Contador etiqueta={`Referencias extra (+${porc(emp.extra.pct)} c/u)`} valor={refs} min={0} cambiar={setRefs} />
                      <button className="bc-tile" aria-pressed={orig} onClick={() => setOrig((v) => !v)}><span><b>{emp.originales.nombre}</b><small>Por referencia · Por cotizar</small></span><span className="bc-ck" /></button>
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className={`bc-acc${abierto === 3 ? ' on' : ''}`}>
              <button className="bc-acc__b" aria-expanded={abierto === 3} onClick={() => setAbierto(abierto === 3 ? 0 : 3)}><span><b>3. Extras.</b> <em>Lo cotizamos según lo que necesites.</em></span><i>{EXTRAS_MARCA.filter((x) => ex[x.id]).map((x) => x.n.split(' ')[0]).join(', ') || 'Naming, papelería, plantillas'}</i><span className="bc-acc__mas" /></button>
              {abierto === 3 && (
                <div className="bc-acc__c bc-tiles">
                  {EXTRAS_MARCA.map((x) => {
                    const inc = x.id === 'naming' && gr === 'n'
                    return <button key={x.id} className={`bc-tile${inc ? ' inc' : ''}`} aria-pressed={inc || !!ex[x.id]} disabled={inc} onClick={() => setEx((o) => ({ ...o, [x.id]: !o[x.id] }))} title={x.t}><span><b>{x.n}</b><small>{inc ? 'Incluido en marca nueva' : `${x.t} · Por cotizar`}</small></span><span className="bc-ck" /></button>
                  })}
                </div>
              )}
            </div>
            <aside className="bc-ayuda">
              <b>¿No sabes qué plan es el tuyo?</b>
              <p>Cuéntanos cómo está tu marca hoy y te decimos por dónde empezar.</p>
              <div><a className="bc-btn bc-btn--cr" href={wa('Hola TINGE, quiero ayuda para elegir el plan de mi marca')} target="_blank" rel="noreferrer">Escríbenos por WhatsApp</a><button className="bc-btn bc-btn--noche" onClick={() => setHoja('B.brand')}>Agenda una llamada</button></div>
            </aside>
          </div>
          <aside className="bc-pres" id="bm-pres" aria-live="polite">
            <h3>Tu presupuesto</h3>
            <span className="bc-pres__m">{gr === 'r' ? 'Ya tengo marca' : 'Marca nueva'}</span>
            <ul className="bc-pres__l">
              {vis.map(([t, v], i) => (
                <li key={t} className={i === 0 ? 'pk' : v && v.valor === 0 ? 'inc' : v == null ? 'cot' : 'add'}>
                  <span>{t}{i === 0 && <small>{P.piezas} piezas · 2 rutas · 2 rondas</small>}</span>
                  {i > 0 && <em>{v == null ? 'Por cotizar' : v.valor === 0 ? 'Incluido' : formatoPrecio(v)}</em>}
                </li>
              ))}
              <li className="info"><span>Plazo</span><em>{P.dias} días hábiles</em></li>
              <li className="info"><span>Uso</span><em>{pPais.nombre}</em></li>
            </ul>
            {paisSel === '4' && <p className="bc-pres__ent">{ENTERPRISE}</p>}
            <div className="bc-pres__tot"><span>Total estimado</span><strong key={total.valor}>{formatoPrecio(total)}</strong><small>En {total.moneda}, antes de IVA y retenciones</small></div>
            {vis.some(([, v]) => v == null) && <p className="bc-pres__n">Lo que dice «por cotizar» va en la propuesta, no en el total.</p>}
            <p className="bc-pres__est">Es un valor estimado. <b>Te confirmamos el valor final en la cotización formal.</b></p>
            <button className="bc-btn bc-btn--az bc-pres__pedir" onClick={() => setHoja('tu marca')}>Solicitar cotización formal</button>
            <button className="bc-pres__pdf" onClick={() => window.print()}>Descargar PDF</button>
          </aside>
        </div>
        <a className="bc-mini" href="#bm-pres" onClick={(e) => { e.preventDefault(); bajar('bm-pres') }}><span><b>{P.n}</b><small>Ver el presupuesto ↓</small></span><strong>{formatoPrecio(total)}</strong></a>
      </section>

      <section className="bc-bloque">
        <h2 className="bc-h"><b>Marcas que hicimos.</b> <span>Del diagnóstico al manual.</span></h2>
        <div className="bm-casos">
          {CASOS_MARCA.map((c) => (
            <a key={c.slug} className="bm-caso" href={`#/tinge-caso/${c.slug}`}>
              <img src={c.portada.startsWith('/tinge/') ? c.portada : `${W}${c.portada}`} alt={c.cliente} loading="lazy" />
              <span><b>{c.cliente}</b><small>{c.tag}</small></span>
            </a>
          ))}
        </div>
      </section>

      <ComoTrabajamos pasos={PASOS_MARCA} />
      <BWork volver="bm-planes" />

      <section className="bc-bloque">
        <h2 className="bc-h"><b>Preguntas frecuentes.</b></h2>
        <div className="bc-terms">{FAQ_MARCA.map(([q, r], i) => (
          <div key={q} className={`bc-term${faq === i ? ' on' : ''}`}>
            <button aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}><b>{q}</b><span className="bc-acc__mas" /></button>
            {faq === i && <p className="bm-faq">{r}</p>}
          </div>
        ))}</div>
      </section>

      <section className="bc-bloque">
        <h2 className="bc-h"><b>Qué incluye y qué no.</b></h2>
        <div className="bc-terms">{terminos.map(([t, l, tipo], i) => (
          <div key={t} className={`bc-term${term === i ? ' on' : ''}`}>
            <button aria-expanded={term === i} onClick={() => setTerm(term === i ? null : i)}><b>{t}</b><span className="bc-acc__mas" /></button>
            {term === i && <ul className={tipo === 'no' ? 'no' : ''}>{l.map((x) => <li key={x}>{tipo === 'no' ? '✕' : <Check />}<span>{x}</span></li>)}</ul>}
          </div>
        ))}</div>
      </section>
      <Hoja abierta={!!hoja} cerrar={() => setHoja(null)} titulo={hoja || 'tu marca'} resumen={resumen} />
    </div>
  )
}

// ---------- Otros servicios: tarjetas con «Cómo se contrata» en lugar del precio ----------
const lista = (txt) => txt.replace(/\.$/, '').replace(/, según alcance$/, '').split(/, | [ye] (?=[^,]+$)/).map((t) => t.charAt(0).toUpperCase() + t.slice(1))
function Otros() {
  const items = TERRITORIOS.flatMap((ter) => OTROS.filter((x) => x.t === ter.id).map((x) => ({ x, ter })))
  return (
    <Paso n={2} titulo="Elige lo que necesitas" ayuda="Cada uno depende de tu caso: cuéntanos qué necesitas y te cotizamos.">
      <div className="pr-ts pr-ts--otros">
        {items.map(({ x, ter }) => (
          <article key={x.id} className="pr-t pr-t--otro">
            <div className="pr-t__cuerpo">
              <span className="bt-tag bt-dark" style={{ '--ac': C[ter.id] }} role="img" aria-label={`B.${x.id} · ${ter.n}`}><span className="bt-c"><b>B.</b></span><span className="bt-n" /><span className="bt-p"><span>{x.id}</span></span></span>
              <div className="pr-t__top"><h3>{x.servicio}</h3></div>
              <p className="pr-t__para pr-t__problema">«{x.problema}»</p>
              <ul className="pr-t__list">{lista(x.entregables).map((e) => <li key={e}>{e}</li>)}</ul>
            </div>
            <div className="pr-t__pie">
              <div className="pr-t__modelo"><span>Cómo se contrata</span><p>{x.modelo}</p></div>
              <a className="pr-btn" href={wa(`Hola TINGE 👋 Quiero cotizar ${x.servicio.charAt(0).toLowerCase() + x.servicio.slice(1)}.`)} target="_blank" rel="noreferrer">Cotizar por WhatsApp</a>
            </div>
          </article>
        ))}
      </div>
    </Paso>
  )
}

export default function Precios() {
  const ref = useRef(), [pais] = useState(paisInicial)
  const { nombre, moneda } = PAISES[pais]
  const [vista, setVista] = useState('brand')
  useAparece(ref, 'tinge-precios', 'TINGE · Precios', 'Encabezado y pasos entran con el desenfoque de la página.')
  return (
    <MarcoTinge>
      <section ref={ref} className="cs pr">
        <header className="cs-cab cs-cab--lista pr-cab">
          <video className="cs-cab__fondo" src="/tinge/fondos/tinge-esferas.mp4" poster="/tinge/fondos/tinge-esferas.jpg" muted loop autoPlay playsInline aria-hidden="true" />
          <div className="cs-cab__top"><Etiqueta>Better pricing</Etiqueta><p data-or="etiqueta" className="or-mono or-gris2">Precios · {nombre}</p></div>
          <div className="cs-cab__fila">
            <h1 data-or="palabras" className="cs-titulo">PRECIOS<span className="mz-punto-azul">.</span></h1>
            <p data-or="sube" className="cs-bajada">Elige un servicio y ajústalo a tu caso. Valores en {moneda === 'COP' ? 'pesos colombianos' : 'dólares'}, antes de impuestos.</p>
          </div>
          <div data-or="sube" className="pr-p1">
            <p><span className="pr-n">1</span>Elige el servicio</p>
            <nav className="cs-filtros pr-servicios" aria-label="Servicios">
              {VISTAS.map((v) => <button key={v.id} className={vista === v.id ? 'on' : ''} aria-pressed={vista === v.id} onClick={() => setVista(v.id)}>{v.nombre}</button>)}
            </nav>
          </div>
        </header>

        <div className="pr-cuerpo" key={vista}>
          {vista === 'brand' && <VistaMarca pais={pais} />}
          {vista === 'content' && <BContent pais={pais} />}
          {vista === 'otros' && <Otros />}
        </div>

        <div className="cs-cierre pr-cierre">
          <p className="cs-cierre__txt">¿Cuál es el tuyo?</p>
          <div className="pr-cierre__btns">
            <Boton href={wa(WA_TEXT)}>WhatsApp</Boton>
            <Boton tipo="oscuro" href={CAL}>Agendar una reunión</Boton>
          </div>
          <p className="pr-legal">Precios de referencia en {moneda}, antes de impuestos, para {nombre}. Confirmamos el valor final al responder tu solicitud.</p>
        </div>
      </section>
    </MarcoTinge>
  )
}
