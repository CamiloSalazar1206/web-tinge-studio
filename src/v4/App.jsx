// Web de TINGE (v4, 14-dic-2026): las páginas que se diseñaron en el laboratorio (laboratorio-web, #/tinge-*),
// pasadas tal cual. Rutas con # como en el laboratorio: #/ (inicio), #/tinge-casos, #/tinge-caso/<slug>,
// #/tinge-precios. Las rutas viejas (/proyectos, /proyecto/:slug, /precios, /contact) las redirige public/_redirects.
import { useEffect, useState } from 'react'
import { ScrollTrigger, lenis } from './lab/scroll.js'
import InicioOrenza from './sitios/orenza/Inicio.jsx'
import CasosTinge from './sitios/orenza/Casos.jsx'
import PreciosTinge from './sitios/orenza/Precios.jsx'
import CasoTinge from './sitios/orenza/Caso.jsx'
import { medirPagina, medirCaso, medirPrecios, medirContacto } from './medicion.js'
import './base.css'

const Inicio = () => <InicioOrenza tema="tinge" final />
const RUTAS = { '': Inicio, 'tinge-final': Inicio, 'tinge-casos': CasosTinge, 'tinge-precios': PreciosTinge }
const leer = () => location.hash.replace(/^#\/?/, '')

// Clics de contacto (WhatsApp, correo, agenda) para GA4 y Meta, con los mismos nombres de la web anterior
function canalDe(href) {
  if (/wa\.me|whatsapp/.test(href)) return 'whatsapp'
  if (href.startsWith('mailto:')) return 'correo'
  if (/calendar\.app\.google|calendly/.test(href)) return 'agenda'
  return null
}

export default function App() {
  const [ruta, setRuta] = useState(leer)
  useEffect(() => {
    const f = () => { setRuta(leer()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', f)
    const clic = (e) => { const a = e.target.closest?.('a[href]'); const c = a && canalDe(a.getAttribute('href')); if (c) medirContacto(c, leer().split('?')[0] || 'inicio') }
    document.addEventListener('click', clic, true)
    medirPagina()
    return () => { window.removeEventListener('hashchange', f); document.removeEventListener('click', clic, true) }
  }, [])
  const limpia = ruta.split('?')[0]
  useEffect(() => {
    lenis.scrollTo(0, { immediate: true }); requestAnimationFrame(() => ScrollTrigger.refresh())
    if (limpia.startsWith('tinge-caso/')) medirCaso(limpia.split('/')[1])
    if (limpia === 'tinge-precios') medirPrecios('co')
  }, [limpia])
  if (limpia.startsWith('tinge-caso/')) return <CasoTinge key={limpia} slug={limpia.split('/')[1]} />
  const Pagina = RUTAS[limpia] || Inicio
  return <Pagina key={limpia} />
}
