// Servicios de /precios, contados desde el problema (pedido de Jonathan, 10-dic-2026:
// «como lo teníamos en el artefacto, como están en Capacidades, que arranca desde el
// problema»).
//
// Fuente: artefacto «Plan GENERAL TINGE 2027» (index.html, versión 1796924450-f481),
// lista de productos por territorio: problema (pb), promesa (pr), solución (so),
// entregables (en), resultado (re) y cómo se contrata (mo). Textos copiados tal cual.
// Van los de «Prioridad comercial» y «Por consolidar»; los de «Futuro desarrollo»
// (insight, growth, film, experience, adapt) no, porque aún no se venden.
// precios: id de PRODUCTOS en precios.js cuando el servicio tiene paquetes con precio.

export const TERRITORIOS = [
  { id: 'dec', k: '01', n: 'Decidir', d: 'Entender qué cambiar antes de invertir en hacerlo.' },
  { id: 'cre', k: '02', n: 'Crear', d: 'Construir marcas, contenidos y experiencias relevantes.' },
  { id: 'opt', k: '03', n: 'Optimizar', d: 'Eliminar las fricciones que limitan el trabajo.' },
  { id: 'aut', k: '04', n: 'Automatizar', d: 'Desarrollar tecnología que amplíe las capacidades del negocio.' },
]

export const SERVICIOS = [
  {
    id: 'strategy', t: 'dec', servicio: 'Estrategia',
    problema: 'Estamos invirtiendo en iniciativas de marca y comunicación sin una dirección clara.',
    promesa: 'Claridad antes de ejecutar.',
    solucion: 'Diagnóstico estratégico, investigación, auditoría y hoja de ruta en marca y comunicación.',
    entregables: 'Auditoría, hallazgos, prioridades, recomendaciones y plan de acción.',
    resultado: 'Dirección clara y decisiones accionables antes de producir.',
    modelo: 'Consultoría por proyecto, con opción de seguimiento.',
  },
  {
    id: 'brand', t: 'cre', servicio: 'Marca', precios: 'brand',
    problema: 'Nuestra marca ya no representa lo que somos, no se diferencia o perdió relevancia.',
    promesa: 'Marcas preparadas para evolucionar.',
    solucion: 'Estrategia, posicionamiento, identidad y sistemas de marca.',
    entregables: 'Diagnóstico, plataforma de marca, identidad visual, lineamientos, aplicaciones y toolkit según paquete.',
    resultado: 'Una marca diferenciada, coherente y escalable.',
  },
  {
    id: 'content', t: 'cre', servicio: 'Campañas y contenido', precios: 'content',
    problema: 'Necesitamos producir campañas y contenido de calidad con más velocidad y consistencia.',
    promesa: 'Mejor contenido. Menos fricción.',
    solucion: 'Producción creativa de video, motion, 3D, contenido digital y mix-media con IA.',
    entregables: 'Conceptos y guiones según alcance, piezas audiovisuales, versiones y adaptaciones por formato.',
    resultado: 'Mayor capacidad de comunicación y producción creativa.',
  },
  {
    id: 'launch', t: 'cre', servicio: 'Lanzamientos',
    problema: 'Tenemos un lanzamiento importante, pero mensajes, canales y proveedores están desconectados.',
    promesa: 'Lanzamientos que conectan todas las piezas.',
    solucion: 'Concepto de campaña, estrategia creativa, KV maestro y sistema de despliegue.',
    entregables: 'Concepto, KV, toolkit de lanzamiento, adaptaciones para medios y lineamientos de implementación.',
    resultado: 'Campaña coherente y más fácil de desplegar en múltiples puntos de contacto.',
    modelo: 'Paquetes de lanzamiento y campañas por proyecto.',
  },
  {
    id: 'studio', t: 'cre', servicio: 'Equipo creativo dedicado',
    problema: 'Nuestro equipo de marketing no tiene capacidad suficiente para atender la demanda.',
    promesa: 'Amplía tu capacidad creativa sin ampliar tu estructura.',
    solucion: 'Equipos creativos dedicados, dirección creativa, producción y gestión de proyectos.',
    entregables: 'Composición del equipo, capacidad contratada, flujos de trabajo, acuerdos de servicio y reportes.',
    resultado: 'Capacidad de ejecución flexible, coordinada y escalable.',
    modelo: 'Contratos mensuales de operación creativa.',
  },
  {
    id: 'digital', t: 'cre', servicio: 'Web y experiencia digital',
    problema: 'Nuestra web o experiencia digital no responde a lo que necesitan nuestros usuarios.',
    promesa: 'Experiencias digitales que funcionan mejor.',
    solucion: 'Investigación UX, diseño UI, sitios web, landing pages y prototipos.',
    entregables: 'Mapa de experiencia, arquitectura, diseño, prototipo, implementación web según alcance.',
    resultado: 'Experiencias digitales más claras, útiles y orientadas a conversión.',
    modelo: 'Proyecto de diseño y desarrollo web, con soporte opcional.',
  },
  {
    id: 'work', t: 'opt', servicio: 'Gestión del trabajo',
    problema: 'Tenemos tareas, conversaciones y proyectos dispersos en diferentes herramientas.',
    promesa: 'Menos desorden. Mejor trabajo.',
    solucion: 'Software para centralizar gestión de proyectos, tareas, responsables y flujos de trabajo.',
    entregables: 'Acceso a la plataforma, configuración inicial, onboarding y soporte según plan.',
    resultado: 'Mayor coordinación, visibilidad y control.',
    modelo: 'Suscripción de software + implementación opcional.',
  },
  {
    id: 'flow', t: 'opt', servicio: 'Procesos',
    problema: 'Dependemos de tareas manuales, personas específicas y procesos improvisados.',
    promesa: 'Procesos que no frenan el negocio.',
    solucion: 'Diagnóstico, rediseño, documentación y sistematización de procesos.',
    entregables: 'Mapa actual, flujo optimizado, procedimientos, responsables e indicadores.',
    resultado: 'Menos fricción operativa y procesos replicables.',
    modelo: 'Proyecto de optimización + acompañamiento recurrente.',
  },
  {
    id: 'hub', t: 'opt', servicio: 'Hub de marca',
    problema: 'Nuestros activos, manuales y recursos están dispersos y los equipos pierden tiempo buscando o recreando materiales.',
    promesa: 'El conocimiento de tu marca, en un solo lugar.',
    solucion: 'Hubs de marca, bibliotecas digitales, toolkits, plantillas y documentación centralizada.',
    entregables: 'Arquitectura del hub, organización de recursos, permisos, plantillas y guía de actualización según alcance.',
    resultado: 'Mayor autonomía, consistencia y reutilización.',
    modelo: 'Implementación + alojamiento, actualizaciones o mantenimiento recurrente.',
  },
  {
    id: 'automate', t: 'aut', servicio: 'Automatización e IA',
    problema: 'Nuestro equipo dedica demasiado tiempo a actividades que podrían automatizarse.',
    promesa: 'Menos tareas repetitivas. Más capacidad.',
    solucion: 'Automatizaciones, integraciones, asistentes y sistemas agénticos con controles y supervisión adecuados.',
    entregables: 'Identificación de casos de uso, flujos automatizados, integraciones, pruebas, documentación y monitoreo acordado.',
    resultado: 'Menor carga manual y mayor capacidad operativa.',
    modelo: 'Implementación + mantenimiento mensual.',
  },
  {
    id: 'build', t: 'aut', servicio: 'Software a la medida',
    problema: 'Las herramientas del mercado no se adaptan a nuestra manera de operar.',
    promesa: 'Software pensado para tu negocio.',
    solucion: 'Diseño y desarrollo de aplicaciones, plataformas y software empresarial a medida.',
    entregables: 'Descubrimiento, especificaciones, prototipo, desarrollo, pruebas, despliegue y documentación, según alcance.',
    resultado: 'Tecnología alineada con las necesidades específicas del negocio.',
    modelo: 'Desarrollo por proyecto + soporte recurrente.',
  },
]
