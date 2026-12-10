import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import WebflowPage from './components/WebflowPage.jsx'
import LanguageToggle from './components/LanguageToggle.jsx'
import { useI18n } from './i18n/index.jsx'
import HomePage from './pages/HomePage.jsx'
import WorkPage from './pages/WorkPage.jsx'
import ProjectDetailPage from './pages/ProjectDetailPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import LandingDemo from './pages/legacy/LandingDemo.jsx'
import LandingDemoV2 from './pages/legacy/LandingDemoV2.jsx'
import HomeV3 from './pages/v3/Home.jsx'
import CaseStudyV3 from './pages/v3/CaseStudy.jsx'
import ContactV3 from './pages/v3/Contact.jsx'
import ProjectsV3 from './pages/v3/Projects.jsx'
import SegmentLanding from './pages/v3/SegmentLanding.jsx'
import Pricing from './pages/v3/Pricing.jsx'
import { medirPagina, medirCaso, medirContacto, canalDe } from './lib/medicion.js'

import error404Html from './pages/raw/404.html?raw'

// Cada cambio de ruta arranca arriba (React Router conserva el scroll).
// Si la URL trae un #anchor, se respeta y se scrollea a esa sección.
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) { el.scrollIntoView(); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// Medición (GA4 + píxel de Meta) en todo el sitio:
// - vista de página en cada ruta y vista de caso en /proyecto/:slug
//   (la vista de precios la manda /precios cuando sabe el país);
// - clic en WhatsApp, agenda, correo o /contact en cualquier página.
function Medicion() {
  const { pathname } = useLocation()
  // PageView de Meta: solo al cargar; los cambios de ruta los cuenta el píxel.
  useEffect(() => { medirPagina() }, [])
  useEffect(() => {
    const caso = pathname.match(/^\/proyecto(?:-v3)?\/([^/]+)/)
    if (caso) medirCaso(caso[1])
  }, [pathname])
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest && e.target.closest('a, button')
      if (!el) return
      const canal = canalDe(el)
      if (!canal) return
      let pais = null
      if (window.location.pathname === '/precios') {
        try { pais = sessionStorage.getItem('tinge-precios-pais') } catch { /* sin sesión */ }
      }
      medirContacto(canal, window.location.pathname, pais)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return null
}

// Redirect del detalle Webflow viejo al caso nuevo (misma slug).
function RedirectProject() {
  const { slug } = useParams()
  return <Navigate to={`/proyecto/${slug}`} replace />
}

// El toggle de idioma (widget global de Webflow) no aplica al preview v3.
function GlobalLanguageToggle() {
  const { pathname } = useLocation()
  const v3 = pathname === '/' || pathname === '/contact' || pathname === '/work' ||
    pathname === '/entretenimiento' || pathname === '/consumo-masivo' ||
    pathname === '/proyectos' || pathname === '/precios' ||
    pathname.startsWith('/ejemplo') || pathname.startsWith('/proyecto')
  if (v3) return null
  return <LanguageToggle />
}

export default function App() {
  const { locale } = useI18n()
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Medicion />
      <GlobalLanguageToggle />
      <Routes>
        <Route path="/" element={<HomeV3 />} />
        <Route path="/home-old" element={<HomePage />} />
        <Route path="/work" element={<ProjectsV3 />} />
        <Route path="/proyectos" element={<ProjectsV3 />} />
        <Route path="/entretenimiento" element={<SegmentLanding segment="entretenimiento" />} />
        <Route path="/consumo-masivo" element={<SegmentLanding segment="consumo-masivo" />} />
        <Route path="/work-old" element={<WorkPage />} />
        <Route path="/project/:slug" element={<RedirectProject />} />
        <Route path="/project-old/:slug" element={<ProjectDetailPage />} />

        <Route path="/precios" element={<Pricing />} />
        <Route path="/contact" element={<ContactV3 />} />
        <Route path="/contact-old" element={<ContactPage />} />
        <Route path="/ejemplo" element={<LandingDemo />} />
        <Route path="/ejemplo-v2" element={<LandingDemoV2 />} />
        <Route path="/ejemplo-v3" element={<HomeV3 />} />
        <Route path="/proyecto/:slug" element={<CaseStudyV3 />} />
        <Route path="/proyecto-v3/:slug" element={<CaseStudyV3 />} />
        <Route path="/404" element={<WebflowPage html={error404Html} refreshKey={locale} />} />
        <Route path="*" element={<WebflowPage html={error404Html} refreshKey={locale} />} />
      </Routes>
    </BrowserRouter>
  )
}
