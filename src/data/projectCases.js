// Casos "ricos" curados (data real) para la página de proyecto v3 en layout
// bento. Warner es el caso modelo (cifras, pipeline y quotes reales, tomados de
// icp-hub). Los demás se irán cargando aquí con las cifras reales que pase el
// cliente — mientras tanto la página cae al layout adaptativo desde el CMS.
export const projectCases = {
  'warner-channel': {
    slug: 'warner-channel',
    tag: 'Rebranding + Hub digital',
    client: 'Warner Channel TV',
    company: 'Warner Bros. Discovery',
    category: 'Rebranding + Brand Hub',
    year: '2025',
    problema:
      'Una marca que lleva décadas en la casa de la gente. El encargo real fue darle sentido a una promesa que ya existía: “Cada vez mejor”.',
    story: [
      {
        label: 'El reto',
        text: 'Rediseñar una marca que vive en la memoria de varias generaciones, sin perder lo que la hace icónica.',
      },
      {
        label: 'La solución',
        text: 'Una identidad en movimiento para toda Latinoamérica, con un hub digital que la mantiene viva en cada equipo.',
      },
    ],
    concepto: 'Donde la historia crece contigo.',
    serviciosList: ['Estrategia de marca', 'Diseño de identidad', 'Producción de contenido', 'Toolkit en 7 categorías', 'Hub digital'],
    resultado: 'Brand hub operativo · Toolkit en 7 categorías · Acceso unificado',
    logo: '/casos/warner-logo-animation.mp4',
    cover: '/videos/wbtv-rebrand-bento.jpg',
    pipeline: [
      { step: 'Estrategia de marca', color: '#A3FF12' },
      { step: 'Diseño de identidad', color: '#FF6B9D' },
      { step: 'Producción de contenido', color: '#0055FF' },
      { step: 'Toolkit · 7 categorías', color: '#C084FC' },
      { step: 'Hub digital', color: '#0055FF' },
    ],
    metrics: [
      { num: '–80%', label: 'Búsqueda de assets', color: '#A3FF12' },
      { num: '3x', label: 'Producción on-air', color: '#FF6B9D' },
      { num: '100%', label: 'Adopción semana 1', color: '#0055FF' },
      { num: '0', label: 'Inconsistencias', color: '#C084FC' },
    ],
    // Videos siempre primero; luego key arts. `orient: 'v'` = pieza vertical,
    // se muestran de a dos para no cortarlas.
    visuals: [
      { type: 'video', src: '/videos/wbtv-rebrand-bento.mp4', alt: 'Warner Channel TV, rebrand' },
      { type: 'video', src: '/videos/warner-id-preview.mp4', alt: 'Warner Channel TV, ID' },
      { type: 'image', src: '/casos/title-brand-horizontal.png', alt: 'Warner Channel TV, key art' },
      { type: 'image', src: '/casos/toolkit-preview.png', alt: 'Warner Channel TV, toolkit', orient: 'v' },
      { type: 'image', src: '/casos/title-brand-vertical.png', alt: 'Warner Channel TV, key art vertical', orient: 'v' },
    ],
    quotes: [
      {
        text: 'Es que no te puedo explicar lo útil que es para nosotros tener esa Web. Ya desde el vamos el Brand les quedó increíble. Y esto es un extra que no esperábamos. Definitivamente subieron mucho la vara.',
        role: 'Art Manager | Basic Linear Channels (BLC)',
        company: 'Warner Bros. Discovery',
      },
      {
        text: 'Nos entregaron en tiempo récord algo que llevábamos meses intentando resolver internamente. El equipo adoptó la herramienta desde el primer día.',
        role: 'Art Director',
        company: 'Warner Bros. Discovery',
      },
      {
        text: 'O nível de detalhe e a velocidade com que resolveram tudo foi impressionante. Nos deixaram um sistema que realmente funciona no dia a dia.',
        role: 'Production Manager | Creative Services',
        company: 'Warner Bros. Discovery',
      },
    ],
  },

  bimbo: {
    slug: 'bimbo',
    tag: 'Consumo masivo / FMCG',
    client: 'Bimbo',
    company: 'Grupo Bimbo',
    category: 'Producción IA + curaduría',
    year: '2025',
    problema:
      'Decenas de submarcas, demanda constante de contenido y un archivo lleno de producciones que ya nadie aprovechaba.',
    story: [
      {
        label: 'El reto',
        text: 'Más de 40 submarcas y una demanda de contenido que no daba tregua.',
      },
      {
        label: 'La solución',
        text: 'Un concepto claro, el producto y la experiencia en el centro, y un sistema que combina IA con curaduría humana sobre los assets que ya existían.',
      },
    ],
    resultado: 'Producción IA + curaduría humana · –50% tiempos · Flujo profesional',
    serviciosList: ['Estrategia de contenido', 'Concepto creativo', 'Integración de IA', 'Curaduría humana', 'Producción optimizada'],
    logo: '/casos/bimbo-logo.png',
    cover: '/casos/bimbo-cover.jpg',
    pipeline: [
      { step: 'Diagnóstico de flujo', color: '#A3FF12' },
      { step: 'Integración IA', color: '#FF6B9D' },
      { step: 'Curaduría humana', color: '#0055FF' },
      { step: 'Producción optimizada', color: '#C084FC' },
    ],
    metrics: [
      { num: '–50%', label: 'Tiempo de producción', color: '#A3FF12' },
      { num: '+40%', label: 'Reutilización de contenido', color: '#FF6B9D' },
      { num: '40+', label: 'Submarcas gestionadas', color: '#0055FF' },
      { num: '2×', label: 'Piezas en la mitad del tiempo', color: '#C084FC' },
    ],
    // Videos primero. Todas las piezas de Bimbo son verticales, van en pares.
    visuals: [
      { type: 'video', src: '/casos/video-1.mp4', alt: 'Bimbo, video', orient: 'v' },
      { type: 'video', src: '/casos/story-vital.mp4', alt: 'Bimbo, story Vital', orient: 'v' },
      { type: 'image', src: '/casos/post-1.png', alt: 'Bimbo, post', orient: 'v' },
      { type: 'image', src: '/casos/post-2.png', alt: 'Bimbo, post', orient: 'v' },
    ],
    quotes: [
      {
        text: 'Soy cero fan del contenido con IA, pero esto me pareció demasiado wow. Toman las producciones que ya tenemos y las potencian: nuevas vistas, movimiento, animación. Funciona perfecto para cuando querés impulsar algo sin el presupuesto de una producción completa.',
        role: 'Brand Manager',
        company: 'Grupo Bimbo',
      },
      {
        text: 'Teníamos contenido acumulado que no estábamos aprovechando. Con el sistema que nos armaron, hoy producimos el doble de piezas en la mitad del tiempo, sin perder el estándar que la marca necesita.',
        role: 'Gerente de Categoría | Baked Goods',
        company: 'Grupo Bimbo',
      },
    ],
  },

  'charms-ikis': {
    slug: 'charms-ikis',
    tag: 'Sistema de producción + FOOH',
    client: 'Charms IKIS',
    company: 'Marinela · Grupo Bimbo',
    category: 'Sistema de producción',
    year: '2026',
    problema:
      'El lanzamiento de los coleccionables IKIS: los personajes tenían que vivir en muchos formatos a la vez, y la producción tradicional no escalaba.',
    story: [
      {
        label: 'El reto',
        text: 'Llevar los personajes, estáticos en el empaque, a todos los canales del lanzamiento sin multiplicar los tiempos de producción.',
      },
      {
        label: 'La solución',
        text: 'Un sistema visual que anima los personajes y los adapta a cualquier formato: FOOH en centros comerciales, redes y punto de venta.',
      },
    ],
    serviciosList: ['Sistema visual', 'Animación de personajes', 'FOOH', 'Contenido para redes', 'Activación en punto de venta'],
    metrics: [
      { num: '–40%', label: 'Tiempo de producción', color: '#A3FF12' },
      { num: '+3×', label: 'Capacidad de producción', color: '#FF6B9D' },
      { num: 'Récord', label: 'El mejor pico de ventas en un mes desde 2024', color: '#0055FF' },
    ],
    cover: '/casos/ikis-cover.jpg',
    // Todos los formatos del lanzamiento son verticales, van en pares.
    visuals: [
      { type: 'video', src: '/casos/ikis-hero.mp4', alt: 'Charms IKIS, hero de campaña', orient: 'v' },
      { type: 'video', src: '/casos/ikis-fooh-fontanar.mp4', alt: 'Charms IKIS, FOOH Fontanar', orient: 'v' },
      { type: 'video', src: '/casos/ikis-fooh-arkadia.mp4', alt: 'Charms IKIS, FOOH Arkadia', orient: 'v' },
      { type: 'video', src: '/casos/ikis-punto-venta.mp4', alt: 'Charms IKIS, activación en punto de venta', orient: 'v' },
    ],
    quotes: [
      {
        text: '¡Nos fue súper bien! Los comentarios, espectaculares: súper bien recibido por el consumidor. Ventas disparadas, no teníamos ese pico en un mes desde el 2024. Quedamos muy, muy felices: así es como se construye marca, con piezas llamativas y muy alineadas con la marca.',
        role: 'Brand Manager',
        company: 'Marinela · Grupo Bimbo',
      },
    ],
  },

  'artesano-eleva-tus-sentidos': {
    slug: 'artesano-eleva-tus-sentidos',
    tag: 'Campaña + Sistema de producción',
    client: 'Artesano, Eleva tus sentidos',
    company: 'Bimbo',
    category: 'Advertising',
    year: '2024',
    problema:
      'Una campaña regional para Bimbo bajo el concepto “Eleva tus sentidos”, desplegada en Colombia, Ecuador y Centroamérica.',
    story: [
      {
        label: 'El reto',
        text: 'Lanzar Artesano alineado a objetivos de negocio en tres mercados a la vez.',
      },
      {
        label: 'La solución',
        text: 'Un concepto sensorial, “Eleva tus sentidos”, convertido en campaña y sistema de producción consistentes en los tres mercados.',
      },
    ],
    serviciosList: ['Concepto creativo', 'Campaña regional', 'Sistema de producción', 'Despliegue en 3 mercados'],
    metrics: [
      { num: '+22 pts', label: 'Value SOM', color: '#A3FF12' },
      { num: 'GBF 2022', label: 'Premio de la categoría', color: '#FF6B9D' },
    ],
    video: 'https://vimeo.com/926888136?share=copy',
    visuals: [
      { type: 'image', src: '/media/wf-a33d55646fbf.png', alt: 'Artesano, pieza de campaña', orient: 'v' },
      { type: 'image', src: '/media/wf-2b4d214d8790.png', alt: 'Artesano, pieza de campaña', orient: 'v' },
      { type: 'image', src: '/media/wf-f79d789f5793.png', alt: 'Artesano, pieza de campaña', orient: 'v' },
    ],
    quotes: [],
  },

  'danet-shake': {
    slug: 'danet-shake',
    tag: 'Campaña + Producción',
    client: 'Danet Shake',
    company: 'Danone España',
    category: 'Advertising',
    year: '2020',
    problema:
      '“Supera las distancias con Danet Shake”: una campaña para acercar a la gente cuando más separada estaba.',
    story: [
      {
        label: 'El reto',
        text: 'Conectar con la juventud española en plena pandemia, cuando la distancia era la norma.',
      },
      {
        label: 'La solución',
        text: 'Una idea de conexión: cada compra lleva un mensaje personalizado. La contamos con tres de los influencers más relevantes del momento y animación 3D.',
      },
    ],
    serviciosList: ['Estrategia de campaña', 'Concepto creativo', 'Publicidad dinámica', 'Animación 3D'],
    metrics: [],
    video: 'https://www.youtube.com/watch?v=wQWO0d23WCI',
    visuals: [
      { type: 'image', src: '/media/wf-b5b2e6bcd51f.png', alt: 'Danet Shake, pieza de campaña' },
      { type: 'image', src: '/media/wf-edb456acb9fe.png', alt: 'Danet Shake, pieza de campaña' },
      { type: 'image', src: '/media/wf-b15d6df84a9d.png', alt: 'Danet Shake, pieza de campaña', orient: 'v' },
    ],
    quotes: [],
  },

  'espn-scrum-mundial-2023': {
    slug: 'espn-scrum-mundial-2023',
    tag: 'Dirección de arte + Animación',
    client: 'ESPN Scrum Mundial 2023',
    company: 'ESPN · Estudio.la',
    category: 'Animation',
    year: '2023',
    problema:
      'Dirección de arte y animación para que la cobertura del Mundial de Rugby 2023 tuviera identidad propia en ESPN.',
    story: [],
    serviciosList: ['Dirección de arte', 'Animación', 'Producción de contenido'],
    metrics: [],
    video: 'https://vimeo.com/926882287?share=copy',
    visuals: [
      { type: 'image', src: '/media/wf-d05f98e28af4.png', alt: 'ESPN Scrum Mundial, pieza', orient: 'v' },
      { type: 'image', src: '/media/wf-006497e37b46.png', alt: 'ESPN Scrum Mundial, pieza', orient: 'v' },
      { type: 'image', src: '/media/wf-a28046a279cb.png', alt: 'ESPN Scrum Mundial, pieza', orient: 'v' },
    ],
    quotes: [],
  },

  'f1-fox-premium': {
    slug: 'f1-fox-premium',
    tag: 'Branding TV',
    client: 'F1 Fox Premium',
    company: 'Fox',
    category: 'Branding TV',
    year: '2020',
    problema:
      'Una mezcla de estilos 3D y 2D para dar vida a la experiencia de la Fórmula 1 en FOX Premium, de la creatividad a la producción.',
    story: [],
    serviciosList: ['Concepto creativo', 'Branding TV', 'Producción 3D'],
    metrics: [],
    video: '',
    visuals: [
      { type: 'image', src: '/media/wf-5676842c4343.png', alt: 'F1 Fox Premium, pieza' },
      { type: 'image', src: '/media/wf-16c33072001f.png', alt: 'F1 Fox Premium, pieza' },
      { type: 'image', src: '/media/wf-4a8544d7d718.png', alt: 'F1 Fox Premium, pieza' },
    ],
    quotes: [],
  },

  'f1-fox-premium-2': {
    slug: 'f1-fox-premium-2',
    tag: 'Sistema gráfico + Animación',
    client: 'F1 Fox Premium, Toolkit',
    company: 'The Walt Disney Company',
    category: 'Animation',
    year: '2020',
    problema:
      'El sistema gráfico del programa F1 Fox Premium: una identidad pensada para operar el día a día del canal sin perder fuerza.',
    story: [],
    serviciosList: ['Dirección de arte', 'Sistema gráfico', 'Animación'],
    metrics: [],
    video: 'https://vimeo.com/926867318',
    visuals: [
      { type: 'image', src: '/media/wf-ce2f518e092a.png', alt: 'F1 Fox Premium, toolkit' },
      { type: 'image', src: '/media/wf-dd0a8d628c4d.png', alt: 'F1 Fox Premium, toolkit', orient: 'v' },
      { type: 'image', src: '/media/wf-b368641558ee.png', alt: 'F1 Fox Premium, toolkit', orient: 'v' },
    ],
    quotes: [],
  },

  'invasion-marvel': {
    slug: 'invasion-marvel',
    tag: 'Sistema gráfico + Animación',
    client: 'Invasión Marvel',
    company: 'The Walt Disney Company',
    category: 'Animation',
    year: '2020',
    problema:
      'El sistema gráfico de Invasión Marvel: la fuerza de la franquicia traducida a un toolkit que opera el programa día a día.',
    story: [],
    serviciosList: ['Dirección de arte', 'Sistema gráfico', 'Animación'],
    metrics: [],
    video: 'https://vimeo.com/926862935?share=copy',
    visuals: [
      { type: 'image', src: '/media/wf-0b8d1a967c3b.png', alt: 'Invasión Marvel, pieza', orient: 'v' },
      { type: 'image', src: '/media/wf-7cdccece0c26.png', alt: 'Invasión Marvel, pieza', orient: 'v' },
      { type: 'image', src: '/media/wf-ca70cd7f0a58.png', alt: 'Invasión Marvel, pieza', orient: 'v' },
    ],
    quotes: [],
  },

  sabaton: {
    slug: 'sabaton',
    tag: 'Concepto + Sistema gráfico',
    client: 'Sabatón',
    company: 'The Walt Disney Company',
    category: 'Animation',
    year: '2023',
    problema:
      'Concepto y sistema gráfico para un maratón de tres horas en Disney Channel: varios programas conviviendo bajo una misma identidad.',
    story: [],
    serviciosList: ['Concepto creativo', 'Sistema gráfico', 'Animación'],
    metrics: [],
    video: 'https://vimeo.com/926851198?share=copy',
    visuals: [
      { type: 'image', src: '/media/wf-6d0f6da65f0f.png', alt: 'Sabatón, pieza' },
      { type: 'image', src: '/media/wf-e2af6c7e301e.png', alt: 'Sabatón, pieza' },
      { type: 'image', src: '/media/wf-d20b711861c6.png', alt: 'Sabatón, pieza', orient: 'v' },
    ],
    quotes: [],
  },

  // ── Casos de branding (dic 2026) ─────────────────────────────────────────
  // Textos tomados del borrador «Casos de branding para la web de TINGE».
  // Sin cifras de resultado hasta tener una fuente; sin citas hasta tener permiso.
  // Falta el permiso de cada cliente antes de publicar (ver docs/PENDIENTES.md).

  soluu: {
    slug: 'soluu',
    tag: 'Estrategia + Identidad de marca',
    client: 'Soluu, Tus espacios listos',
    company: 'Soluu',
    category: 'Branding',
    year: '2021',
    problema:
      'Una marca nueva de mantenimiento y reformas para hogares, empresas y conjuntos en Bogotá.',
    story: [
      {
        label: 'El reto',
        text: 'Lograr que la gente le abra la puerta de su casa a una marca que nadie conocía, en un mercado lleno de servicios informales.',
      },
      {
        label: 'La solución',
        text: 'Una estrategia y una identidad cercanas, simples y confiables, llevadas a cada punto de contacto.',
      },
    ],
    concepto: 'Tú haz el clic. Nosotros hacemos el resto.',
    serviciosList: ['Estrategia de marca', 'Diseño de identidad', 'Tono de voz y mensajes', 'Uniformes y papelería', 'Brochure y redes sociales'],
    metrics: [],
    cover: '/casos/soluu-cover.jpg',
    visuals: [
      { type: 'image', src: '/casos/soluu-cover.jpg', alt: 'Soluu, identidad de marca' },
      { type: 'image', src: '/casos/soluu-logo-sistema.jpg', alt: 'Soluu, sistema de logo y colores' },
      { type: 'image', src: '/casos/soluu-uniforme.jpg', alt: 'Soluu, uniforme' },
      { type: 'image', src: '/casos/soluu-casco.jpg', alt: 'Soluu, casco con marca' },
      { type: 'image', src: '/casos/soluu-redes.jpg', alt: 'Soluu, piezas para redes sociales' },
    ],
    quotes: [],
  },

  'performance-lab': {
    slug: 'performance-lab',
    tag: 'Identidad + Campaña de lanzamiento',
    client: 'Performance Lab by Promitec',
    company: 'Promitec',
    category: 'Branding',
    year: '2026',
    problema:
      'Promitec, empresa colombiana de biotecnología para nutrición animal, lanzó Performance Lab, un programa para productores avícolas y porcícolas. Necesitaba una marca propia para salir al mercado.',
    story: [
      {
        label: 'El reto',
        text: 'Darle identidad a un servicio técnico sin perder el respaldo de Promitec, y tenerla lista para su lanzamiento en feria.',
      },
      {
        label: 'La solución',
        text: 'Una marca que habla de rendimiento, con un universo visual oscuro y verde y un concepto que guía cada pieza.',
      },
    ],
    concepto: 'El campo no solo se mide, se entrena.',
    serviciosList: ['Concepto creativo', 'Logo e identidad', 'Style guide web', 'Key visual, cenefa y backing', 'Logo animado, invitación y carrusel'],
    metrics: [],
    cover: '/casos/performance-lab-logo.jpg',
    // Videos primero. El carrusel (4:5) y el backing (1:1) van en par.
    visuals: [
      { type: 'video', src: '/casos/performance-lab-logo.mp4', alt: 'Performance Lab, logo animado' },
      { type: 'image', src: '/casos/performance-lab-kv-avicola.jpg', alt: 'Performance Lab, key visual avícola' },
      { type: 'image', src: '/casos/performance-lab-kv-porcicola.jpg', alt: 'Performance Lab, key visual porcícola' },
      { type: 'image', src: '/casos/performance-lab-carrusel.jpg', alt: 'Performance Lab, carrusel para redes', orient: 'v' },
      { type: 'image', src: '/casos/performance-lab-backing.jpg', alt: 'Performance Lab, backing del stand', orient: 'v' },
    ],
    quotes: [],
  },

  'warner-tv-brand-hub': {
    slug: 'warner-tv-brand-hub',
    tag: 'Hub de marca + Sistema de producción',
    client: 'Warner TV Brand Hub',
    company: 'Warner Bros. Discovery',
    category: 'Brand Hub',
    year: '2026',
    problema:
      'El rebranding de Warner TV tenía que vivir en el día a día de los equipos de on-air, digital y proveedores en toda Latinoamérica.',
    story: [
      {
        label: 'El reto',
        text: 'Que cada equipo y cada proveedor usara la marca nueva igual, sin pedir archivos por correo ni esperar respuestas.',
      },
      {
        label: 'La solución',
        text: 'Un sitio privado con el style guide completo, el toolkit de marca y los archivos listos para descargar: una sola fuente para producir.',
      },
    ],
    serviciosList: ['Arquitectura y diseño del hub', 'Style guide digital', 'Toolkit en 7 categorías', 'Centro de descargas', 'Desarrollo y publicación'],
    metrics: [],
    cover: '/casos/wbtv-hub-home.jpg',
    visuals: [
      { type: 'image', src: '/casos/wbtv-hub-home.jpg', alt: 'Warner TV Brand Hub, inicio del hub' },
      { type: 'image', src: '/casos/wbtv-hub-toolkit-cover.jpg', alt: 'Warner TV, toolkit digital', orient: 'v' },
      { type: 'image', src: '/casos/wbtv-hub-toolkit-quotes.jpg', alt: 'Warner TV, plantilla de quotes del toolkit', orient: 'v' },
    ],
    quotes: [
      {
        text: 'Estamos muy contentos con el resultado de este proyecto y agradecidos por el profesionalismo con el que encararon el trabajo.',
        role: 'Art Manager | Basic Brands',
        company: 'Warner Bros. Discovery',
      },
    ],
  },

  'brand-hub': {
    slug: 'brand-hub',
    tag: 'Hub de contenido de marca',
    client: 'Brand Hub, tu marca en un solo lugar',
    company: 'TINGE',
    category: 'Brand Hub',
    year: '2026',
    problema:
      'Los manuales en PDF se pierden entre correos y versiones. Llevamos la marca a un sitio privado donde equipos, agencias y proveedores encuentran todo.',
    story: [
      {
        label: 'El reto',
        text: 'Evitar que circulen versiones distintas de la marca y que cada pieza nueva empiece desde cero.',
      },
      {
        label: 'La solución',
        text: 'Un sitio con clave que reúne logo, color, tipografía, universo visual, aplicaciones y reglas de uso, con un centro de descargas de archivos oficiales.',
      },
    ],
    serviciosList: ['Auditoría del material de marca', 'Style guide navegable', 'Centro de descargas', 'Diseño y desarrollo web', 'Publicación en la infraestructura del cliente'],
    metrics: [],
    cover: '/casos/wbtv-hub-home.jpg',
    visuals: [
      { type: 'image', src: '/casos/wbtv-hub-home.jpg', alt: 'Brand Hub de Warner TV' },
      { type: 'image', src: '/casos/wbtv-hub-toolkit-cover.jpg', alt: 'Toolkit digital de Warner TV', orient: 'v' },
      { type: 'image', src: '/casos/wbtv-hub-toolkit-cover-vertical.jpg', alt: 'Pieza vertical del toolkit de Warner TV', orient: 'v' },
    ],
    quotes: [],
  },
}
