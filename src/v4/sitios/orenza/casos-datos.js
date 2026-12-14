// Casos de TINGE para las páginas de Proyectos (14-dic). Copia de web-tinge-studio/src/data/projectCases.js
// (cliente, año, reto, solución, servicios, pasos, cifras, citas y piezas), con tres campos nuestros:
//  · capacidades: las del Plan GENERAL TINGE 2027 (Trayectoria) o, si el caso no está ahí, las que se ven en el caso;
//  · criterio: frase PROPUESTA por Claude a partir del reto y la solución, para que Jonathan la revise;
//  · las cifras se muestran «por confirmar»: el Plan pide confirmar cifras y permisos antes de publicarlas.
// Las rutas de los archivos son de web-tinge-studio/public, servidas aquí en /tinge-web.
export const CASOS = [
 {
  "slug": "warner-channel",
  "cliente": "Warner Channel TV",
  "empresa": "Warner Bros. Discovery",
  "categoria": "Rebranding + Brand Hub",
  "tag": "Rebranding + Hub digital",
  "anio": "2025",
  "problema": "Una marca que lleva décadas en la casa de la gente. El encargo real fue darle sentido a una promesa que ya existía: “Cada vez mejor”.",
  "reto": "Rediseñar una marca que vive en la memoria de varias generaciones, sin perder lo que la hace icónica.",
  "solucion": "Una identidad en movimiento para toda Latinoamérica, con un hub digital que la mantiene viva en cada equipo.",
  "criterio": "No tocar lo que la gente ya quiere de la marca: hacer que se mueva y que cada equipo la use igual.",
  "concepto": "Donde la historia crece contigo.",
  "servicios": [
   "Estrategia de marca",
   "Diseño de identidad",
   "Producción de contenido",
   "Toolkit en 7 categorías",
   "Hub digital"
  ],
  "pasos": [
   "Estrategia de marca",
   "Diseño de identidad",
   "Producción de contenido",
   "Toolkit · 7 categorías",
   "Hub digital"
  ],
  "cifras": [
   {
    "num": "–80%",
    "label": "Búsqueda de assets"
   },
   {
    "num": "3x",
    "label": "Producción on-air"
   },
   {
    "num": "100%",
    "label": "Adopción semana 1"
   },
   {
    "num": "0",
    "label": "Inconsistencias"
   }
  ],
  "citas": [
   {
    "text": "Es que no te puedo explicar lo útil que es para nosotros tener esa Web. Ya desde el vamos el Brand les quedó increíble. Y esto es un extra que no esperábamos. Definitivamente subieron mucho la vara.",
    "role": "Art Manager | Basic Linear Channels (BLC)",
    "company": "Warner Bros. Discovery"
   },
   {
    "text": "Nos entregaron en tiempo récord algo que llevábamos meses intentando resolver internamente. El equipo adoptó la herramienta desde el primer día.",
    "role": "Art Director",
    "company": "Warner Bros. Discovery"
   },
   {
    "text": "O nível de detalhe e a velocidade com que resolveram tudo foi impressionante. Nos deixaram um sistema que realmente funciona no dia a dia.",
    "role": "Production Manager | Creative Services",
    "company": "Warner Bros. Discovery"
   }
  ],
  "portada": "/videos/wbtv-rebrand-bento.jpg",
  "video": "/videos/wbtv-rebrand-bento.mp4",
  "visuales": [
   {
    "type": "video",
    "src": "/videos/wbtv-rebrand-bento.mp4",
    "alt": "Warner Channel TV, rebrand"
   },
   {
    "type": "video",
    "src": "/videos/warner-id-preview.mp4",
    "alt": "Warner Channel TV, ID"
   },
   {
    "type": "image",
    "src": "/casos/title-brand-horizontal.png",
    "alt": "Warner Channel TV, key art"
   },
   {
    "type": "image",
    "src": "/casos/toolkit-preview.png",
    "alt": "Warner Channel TV, toolkit",
    "orient": "v"
   },
   {
    "type": "image",
    "src": "/casos/title-brand-vertical.png",
    "alt": "Warner Channel TV, key art vertical",
    "orient": "v"
   }
  ],
  "capacidades": [
   "strategy",
   "creativity",
   "systems",
   "operations"
  ]
 },
 {
  "slug": "bimbo",
  "cliente": "Bimbo",
  "empresa": "Grupo Bimbo",
  "categoria": "Producción IA + curaduría",
  "tag": "Consumo masivo / FMCG",
  "anio": "2025",
  "problema": "Decenas de submarcas, demanda constante de contenido y un archivo lleno de producciones que ya nadie aprovechaba.",
  "reto": "Más de 40 submarcas y una demanda de contenido que no daba tregua.",
  "solucion": "Un concepto claro, el producto y la experiencia en el centro, y un sistema que combina IA con curaduría humana sobre los assets que ya existían.",
  "criterio": "Antes de producir más, aprovechar lo que ya existía.",
  "concepto": null,
  "servicios": [
   "Estrategia de contenido",
   "Concepto creativo",
   "Integración de IA",
   "Curaduría humana",
   "Producción optimizada"
  ],
  "pasos": [
   "Diagnóstico de flujo",
   "Integración IA",
   "Curaduría humana",
   "Producción optimizada"
  ],
  "cifras": [
   {
    "num": "–50%",
    "label": "Tiempo de producción"
   },
   {
    "num": "+40%",
    "label": "Reutilización de contenido"
   },
   {
    "num": "40+",
    "label": "Submarcas gestionadas"
   },
   {
    "num": "2×",
    "label": "Piezas en la mitad del tiempo"
   }
  ],
  "citas": [
   {
    "text": "Soy cero fan del contenido con IA, pero esto me pareció demasiado wow. Toman las producciones que ya tenemos y las potencian: nuevas vistas, movimiento, animación. Funciona perfecto para cuando querés impulsar algo sin el presupuesto de una producción completa.",
    "role": "Brand Manager",
    "company": "Grupo Bimbo"
   },
   {
    "text": "Teníamos contenido acumulado que no estábamos aprovechando. Con el sistema que nos armaron, hoy producimos el doble de piezas en la mitad del tiempo, sin perder el estándar que la marca necesita.",
    "role": "Gerente de Categoría | Baked Goods",
    "company": "Grupo Bimbo"
   }
  ],
  "portada": "/casos/bimbo-cover.jpg",
  "video": "/casos/video-1.mp4",
  "visuales": [
   {
    "type": "image",
    "src": "/tinge/casos/bimbo/vital-campana.jpg",
    "alt": "Bimbo Vital, campaña Natural con toda"
   },
   {
    "type": "video",
    "src": "/casos/video-1.mp4",
    "alt": "Bimbo, video",
    "orient": "v"
   },
   {
    "type": "video",
    "src": "/casos/story-vital.mp4",
    "alt": "Bimbo, story Vital",
    "orient": "v"
   },
   {
    "type": "image",
    "src": "/casos/post-2.png",
    "alt": "Bimbo, post",
    "orient": "v"
   }
  ],
  "capacidades": [
   "creativity",
   "technology"
  ]
 },
 {
  "slug": "charms-ikis",
  "cliente": "Charms IKIS",
  "empresa": "Marinela · Grupo Bimbo",
  "categoria": "Sistema de producción",
  "tag": "Sistema de producción + FOOH",
  "anio": "2026",
  "problema": "El lanzamiento de los coleccionables IKIS: los personajes tenían que vivir en muchos formatos a la vez, y la producción tradicional no escalaba.",
  "reto": "Llevar los personajes, estáticos en el empaque, a todos los canales del lanzamiento sin multiplicar los tiempos de producción.",
  "solucion": "Un sistema visual que anima los personajes y los adapta a cualquier formato: FOOH en centros comerciales, redes y punto de venta.",
  "criterio": "Diseñar el sistema una vez para no empezar cada formato desde cero.",
  "concepto": null,
  "servicios": [
   "Sistema visual",
   "Animación de personajes",
   "FOOH",
   "Contenido para redes",
   "Activación en punto de venta"
  ],
  "pasos": [],
  "cifras": [
   {
    "num": "–40%",
    "label": "Tiempo de producción"
   },
   {
    "num": "+3×",
    "label": "Capacidad de producción"
   },
   {
    "num": "Récord",
    "label": "El mejor pico de ventas en un mes desde 2024"
   }
  ],
  "citas": [
   {
    "text": "¡Nos fue súper bien! Los comentarios, espectaculares: súper bien recibido por el consumidor. Ventas disparadas, no teníamos ese pico en un mes desde el 2024. Quedamos muy, muy felices: así es como se construye marca, con piezas llamativas y muy alineadas con la marca.",
    "role": "Brand Manager",
    "company": "Marinela · Grupo Bimbo"
   }
  ],
  "portada": "/casos/ikis-cover.jpg",
  "video": "/casos/ikis-hero.mp4",
  "visuales": [
   {
    "type": "video",
    "src": "/casos/ikis-hero.mp4",
    "alt": "Charms IKIS, hero de campaña",
    "orient": "v"
   },
   {
    "type": "video",
    "src": "/casos/ikis-fooh-fontanar.mp4",
    "alt": "Charms IKIS, FOOH Fontanar",
    "orient": "v"
   },
   {
    "type": "video",
    "src": "/casos/ikis-fooh-arkadia.mp4",
    "alt": "Charms IKIS, FOOH Arkadia",
    "orient": "v"
   },
   {
    "type": "video",
    "src": "/casos/ikis-punto-venta.mp4",
    "alt": "Charms IKIS, activación en punto de venta",
    "orient": "v"
   }
  ],
  "capacidades": [
   "creativity",
   "technology"
  ]
 },
 {
  "slug": "artesano-eleva-tus-sentidos",
  "cliente": "Artesano, Eleva tus sentidos",
  "empresa": "Bimbo",
  "categoria": "Advertising",
  "tag": "Campaña + Sistema de producción",
  "anio": "2024",
  "problema": "Una campaña regional para Bimbo bajo el concepto “Eleva tus sentidos”, desplegada en Colombia, Ecuador y Centroamérica.",
  "reto": "Lanzar Artesano alineado a objetivos de negocio en tres mercados a la vez.",
  "solucion": "Un concepto sensorial, “Eleva tus sentidos”, convertido en campaña y sistema de producción consistentes en los tres mercados.",
  "criterio": "Una sola idea para tres mercados, con un sistema que la mantiene igual en cada uno.",
  "concepto": null,
  "servicios": [
   "Concepto creativo",
   "Campaña regional",
   "Sistema de producción",
   "Despliegue en 3 mercados"
  ],
  "pasos": [],
  "cifras": [
   {
    "num": "+22 pp",
    "label": "Participación en valor (value SOM)"
   },
   {
    "num": "143%",
    "label": "TRP en TV frente al promedio de la categoría"
   },
   {
    "num": "300K",
    "label": "Impresiones digitales en la región"
   },
   {
    "num": "+8K",
    "label": "Clics de la campaña digital"
   }
  ],
  "premio": "Ganadores del premio GBF.",
  "citas": [],
  "portada": "/media/wf-a33d55646fbf.png",
  "video": null,
  "visuales": [
   {
    "type": "image",
    "src": "/media/wf-a33d55646fbf.png",
    "alt": "Artesano, pieza de campaña",
    "orient": "v"
   },
   {
    "type": "image",
    "src": "/media/wf-2b4d214d8790.png",
    "alt": "Artesano, pieza de campaña",
    "orient": "v"
   },
   {
    "type": "image",
    "src": "/media/wf-f79d789f5793.png",
    "alt": "Artesano, pieza de campaña",
    "orient": "v"
   }
  ],
  "capacidades": [
   "creativity",
   "systems"
  ]
 },
 {
  "slug": "danet-shake",
  "cliente": "Danet Shake",
  "empresa": "Danone España",
  "categoria": "Advertising",
  "tag": "Campaña + Producción",
  "anio": "2020",
  "problema": "“Supera las distancias con Danet Shake”: una campaña para acercar a la gente cuando más separada estaba.",
  "reto": "Conectar con la juventud española en plena pandemia, cuando la distancia era la norma.",
  "solucion": "Una idea de conexión: cada compra lleva un mensaje personalizado. La contamos con tres de los influencers más relevantes del momento y animación 3D.",
  "criterio": "Si la gente estaba lejos, la marca tenía que ser el mensaje que la acercara.",
  "concepto": null,
  "servicios": [
   "Estrategia de campaña",
   "Concepto creativo",
   "Publicidad dinámica",
   "Animación 3D"
  ],
  "pasos": [],
  "cifras": [],
  "citas": [],
  "portada": "/media/wf-b5b2e6bcd51f.png",
  "video": null,
  "visuales": [
   {
    "type": "image",
    "src": "/media/wf-b5b2e6bcd51f.png",
    "alt": "Danet Shake, pieza de campaña"
   },
   {
    "type": "image",
    "src": "/media/wf-edb456acb9fe.png",
    "alt": "Danet Shake, pieza de campaña"
   },
   {
    "type": "image",
    "src": "/media/wf-b15d6df84a9d.png",
    "alt": "Danet Shake, pieza de campaña",
    "orient": "v"
   }
  ],
  "capacidades": [
   "strategy",
   "creativity"
  ]
 },
 {
  "slug": "espn-scrum-mundial-2023",
  "cliente": "ESPN Scrum Mundial 2023",
  "empresa": "ESPN · Estudio.la",
  "categoria": "Animation",
  "tag": "Dirección de arte + Animación",
  "anio": "2023",
  "problema": "Dirección de arte y animación para que la cobertura del Mundial de Rugby 2023 tuviera identidad propia en ESPN.",
  "reto": "Dirección de arte y animación para que la cobertura del Mundial de Rugby 2023 tuviera identidad propia en ESPN.",
  "solucion": null,
  "criterio": null,
  "concepto": null,
  "servicios": [
   "Dirección de arte",
   "Animación",
   "Producción de contenido"
  ],
  "pasos": [],
  "cifras": [],
  "citas": [],
  "portada": "/media/wf-d05f98e28af4.png",
  "video": null,
  "visuales": [
   {
    "type": "image",
    "src": "/media/wf-d05f98e28af4.png",
    "alt": "ESPN Scrum Mundial, pieza",
    "orient": "v"
   },
   {
    "type": "image",
    "src": "/media/wf-006497e37b46.png",
    "alt": "ESPN Scrum Mundial, pieza",
    "orient": "v"
   },
   {
    "type": "image",
    "src": "/media/wf-a28046a279cb.png",
    "alt": "ESPN Scrum Mundial, pieza",
    "orient": "v"
   }
  ],
  "capacidades": [
   "creativity"
  ]
 },
 {
  "slug": "invasion-marvel",
  "cliente": "Invasión Marvel",
  "empresa": "The Walt Disney Company",
  "categoria": "Animation",
  "tag": "Sistema gráfico + Animación",
  "anio": "2020",
  "problema": "El sistema gráfico de Invasión Marvel: la fuerza de la franquicia traducida a un toolkit que opera el programa día a día.",
  "reto": "El sistema gráfico de Invasión Marvel: la fuerza de la franquicia traducida a un toolkit que opera el programa día a día.",
  "solucion": null,
  "criterio": null,
  "concepto": null,
  "servicios": [
   "Dirección de arte",
   "Sistema gráfico",
   "Animación"
  ],
  "pasos": [],
  "cifras": [],
  "citas": [],
  "portada": "/media/wf-0b8d1a967c3b.png",
  "video": null,
  "visuales": [
   {
    "type": "image",
    "src": "/media/wf-0b8d1a967c3b.png",
    "alt": "Invasión Marvel, pieza",
    "orient": "v"
   },
   {
    "type": "image",
    "src": "/media/wf-7cdccece0c26.png",
    "alt": "Invasión Marvel, pieza",
    "orient": "v"
   },
   {
    "type": "image",
    "src": "/media/wf-ca70cd7f0a58.png",
    "alt": "Invasión Marvel, pieza",
    "orient": "v"
   }
  ],
  "capacidades": [
   "creativity",
   "systems"
  ]
 },
 {
  "slug": "f1-fox-premium",
  "cliente": "F1 Fox Premium",
  "empresa": "Fox",
  "categoria": "Branding TV",
  "tag": "Branding TV",
  "anio": "2020",
  "problema": "Una mezcla de estilos 3D y 2D para dar vida a la experiencia de la Fórmula 1 en FOX Premium, de la creatividad a la producción.",
  "reto": "Una mezcla de estilos 3D y 2D para dar vida a la experiencia de la Fórmula 1 en FOX Premium, de la creatividad a la producción.",
  "solucion": null,
  "criterio": null,
  "concepto": null,
  "servicios": [
   "Concepto creativo",
   "Branding TV",
   "Producción 3D"
  ],
  "pasos": [],
  "cifras": [],
  "citas": [],
  "portada": "/media/wf-5676842c4343.png",
  "video": null,
  "visuales": [
   {
    "type": "image",
    "src": "/media/wf-5676842c4343.png",
    "alt": "F1 Fox Premium, pieza"
   },
   {
    "type": "image",
    "src": "/media/wf-16c33072001f.png",
    "alt": "F1 Fox Premium, pieza"
   },
   {
    "type": "image",
    "src": "/media/wf-4a8544d7d718.png",
    "alt": "F1 Fox Premium, pieza"
   }
  ],
  "capacidades": [
   "creativity"
  ]
 },
 {
  "slug": "f1-fox-premium-2",
  "cliente": "F1 Fox Premium, Toolkit",
  "empresa": "The Walt Disney Company",
  "categoria": "Animation",
  "tag": "Sistema gráfico + Animación",
  "anio": "2020",
  "problema": "El sistema gráfico del programa F1 Fox Premium: una identidad pensada para operar el día a día del canal sin perder fuerza.",
  "reto": "El sistema gráfico del programa F1 Fox Premium: una identidad pensada para operar el día a día del canal sin perder fuerza.",
  "solucion": null,
  "criterio": null,
  "concepto": null,
  "servicios": [
   "Dirección de arte",
   "Sistema gráfico",
   "Animación"
  ],
  "pasos": [],
  "cifras": [],
  "citas": [],
  "portada": "/media/wf-ce2f518e092a.png",
  "video": null,
  "visuales": [
   {
    "type": "image",
    "src": "/media/wf-ce2f518e092a.png",
    "alt": "F1 Fox Premium, toolkit"
   },
   {
    "type": "image",
    "src": "/media/wf-dd0a8d628c4d.png",
    "alt": "F1 Fox Premium, toolkit",
    "orient": "v"
   },
   {
    "type": "image",
    "src": "/media/wf-b368641558ee.png",
    "alt": "F1 Fox Premium, toolkit",
    "orient": "v"
   }
  ],
  "capacidades": [
   "creativity",
   "systems"
  ]
 },
 {
  "slug": "sabaton",
  "cliente": "Sabatón",
  "empresa": "The Walt Disney Company",
  "categoria": "Animation",
  "tag": "Concepto + Sistema gráfico",
  "anio": "2023",
  "problema": "Concepto y sistema gráfico para un maratón de tres horas en Disney Channel: varios programas conviviendo bajo una misma identidad.",
  "reto": "Concepto y sistema gráfico para un maratón de tres horas en Disney Channel: varios programas conviviendo bajo una misma identidad.",
  "solucion": null,
  "criterio": null,
  "concepto": null,
  "servicios": [
   "Concepto creativo",
   "Sistema gráfico",
   "Animación"
  ],
  "pasos": [],
  "cifras": [],
  "citas": [],
  "portada": "/media/wf-6d0f6da65f0f.png",
  "video": null,
  "visuales": [
   {
    "type": "image",
    "src": "/media/wf-6d0f6da65f0f.png",
    "alt": "Sabatón, pieza"
   },
   {
    "type": "image",
    "src": "/media/wf-e2af6c7e301e.png",
    "alt": "Sabatón, pieza"
   },
   {
    "type": "image",
    "src": "/media/wf-d20b711861c6.png",
    "alt": "Sabatón, pieza",
    "orient": "v"
   }
  ],
  "capacidades": [
   "creativity",
   "systems"
  ]
 },
 {
  "slug": "soluu",
  "cliente": "Soluu",
  "empresa": "Soluu",
  "categoria": "Branding",
  "tag": "Estrategia + Identidad de marca",
  "anio": "2021",
  "problema": "Una marca nueva de mantenimiento y reformas para hogares, empresas y conjuntos en Bogotá.",
  "reto": "",
  "solucion": null,
  "criterio": null,
  "concepto": "Tú haz el clic. Nosotros hacemos el resto.",
  "servicios": [
   "Estrategia de marca",
   "Diseño de identidad",
   "Tono de voz y mensajes",
   "Uniformes y papelería",
   "Brochure y redes sociales"
  ],
  "pasos": [],
  "cifras": [],
  "citas": [],
  "portada": "/tinge/casos-web/soluu-cover-v2.jpg",
  "video": null,
  "visuales": [
   {
    "type": "image",
    "src": "/tinge/casos-web/soluu-cover-v2.jpg",
    "alt": "Soluu, logo con manos y herramientas"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/soluu-p33.jpg",
    "alt": "Soluu, logo sobre azul"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/soluu-p37.jpg",
    "alt": "Soluu, versiones del logo"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/soluu-p38.jpg",
    "alt": "Soluu, paleta de color"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/soluu-p39.jpg",
    "alt": "Soluu, tipografía Gilroy"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/soluu-p43.jpg",
    "alt": "Soluu, logo e isotipo con taladro"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/soluu-p47.jpg",
    "alt": "Soluu, casco con marca"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/soluu-p49.jpg",
    "alt": "Soluu, uniforme «Así lucimos»"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/soluu-p53.jpg",
    "alt": "Soluu, publicaciones para redes sociales"
   }
  ],
  "filas": 4,
  "capacidades": [
   "strategy",
   "creativity"
  ]
 },
 {
  "slug": "performance-lab",
  "cliente": "Performance Lab",
  "empresa": "Promitec",
  "categoria": "Branding",
  "tag": "Identidad + Campaña de lanzamiento",
  "anio": "2026",
  "problema": "Promitec lanzó Performance Lab, un programa para productores avícolas y porcícolas, y necesitaba una marca propia.",
  "reto": "",
  "solucion": null,
  "criterio": null,
  "concepto": "El campo no solo se mide, se entrena.",
  "servicios": [
   "Concepto creativo",
   "Logo e identidad",
   "Style guide web",
   "Key visual, cenefa y backing",
   "Logo animado, invitación y carrusel"
  ],
  "pasos": [],
  "cifras": [],
  "citas": [],
  "portada": "/tinge/casos-web/performance-lab-logo.jpg",
  "video": null,
  "visuales": [
   {
    "type": "video",
    "src": "/tinge/casos-web/performance-lab-logo.mp4",
    "alt": "Performance Lab, logo animado"
   },
   {
    "type": "video",
    "src": "/tinge/casos-web/performance-lab-hub.mp4",
    "alt": "Performance Lab, recorrido del style guide web"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/performance-lab-kv-avicola.jpg",
    "alt": "Performance Lab, key visual avícola"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/performance-lab-kv-porcicola.jpg",
    "alt": "Performance Lab, key visual porcícola"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/performance-lab-carrusel.jpg",
    "alt": "Performance Lab, carrusel para redes",
    "orient": "v"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/performance-lab-backing.jpg",
    "alt": "Performance Lab, backing del stand",
    "orient": "v"
   }
  ],
  "capacidades": [
   "strategy",
   "creativity"
  ]
 },
 {
  "slug": "warner-tv-brand-hub",
  "cliente": "Warner TV Brand Hub",
  "empresa": "Warner Bros. Discovery",
  "categoria": "Brand Hub",
  "tag": "Hub de marca + Sistema de producción",
  "anio": "2026",
  "problema": "El rebranding de Warner TV tenía que vivir en el día a día de los equipos de on-air, digital y proveedores en toda Latinoamérica.",
  "reto": "",
  "solucion": null,
  "criterio": null,
  "concepto": null,
  "servicios": [
   "Arquitectura y diseño del hub",
   "Style guide digital",
   "Toolkit en 7 categorías",
   "Centro de descargas",
   "Desarrollo y publicación"
  ],
  "pasos": [],
  "cifras": [],
  "citas": [
   {
    "text": "Estamos muy contentos con el resultado de este proyecto y agradecidos por el profesionalismo con el que encararon el trabajo.",
    "role": "Art Manager | Basic Brands",
    "company": "Warner Bros. Discovery"
   }
  ],
  "portada": "/tinge/casos-web/wbtv-hub-home.jpg",
  "video": null,
  "visuales": [
   {
    "type": "video",
    "src": "/tinge/casos-web/wbtv-hub-navegacion.mp4",
    "alt": "Warner TV Brand Hub, recorrido por la plataforma"
   },
   {
    "type": "video",
    "src": "/tinge/casos-web/wbtv-hub-logos.mp4",
    "alt": "Warner TV Brand Hub, vista previa de las versiones del logo"
   },
   {
    "type": "video",
    "src": "/tinge/casos-web/wbtv-hub-paleta.mp4",
    "alt": "Warner TV Brand Hub, el gotero de la paleta copia el código de cada color"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/wbtv-hub-toolkit-cover.jpg",
    "alt": "Warner TV, toolkit digital",
    "orient": "v"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/wbtv-hub-toolkit-quotes.jpg",
    "alt": "Warner TV, plantilla de quotes del toolkit",
    "orient": "v"
   },
   {
    "type": "image",
    "src": "/casos/title-brand-vertical.png",
    "alt": "Warner TV, pieza vertical del toolkit",
    "orient": "v"
   }
  ],
  "capacidades": [
   "technology",
   "systems"
  ]
 },
 {
  "slug": "match-agency",
  "cliente": "Match Agency",
  "empresa": "Match Agency",
  "categoria": "Branding",
  "tag": "Branding + Toolkit animado",
  "anio": "2022",
  "problema": "Una agencia que une marcas con influencers y talentos, y que necesitaba una marca tan digital como su negocio.",
  "reto": "",
  "solucion": null,
  "criterio": null,
  "concepto": "Logramos el match perfecto para tu marca.",
  "servicios": [
   "Identidad visual",
   "Manual de marca",
   "Redes, web y presentación",
   "Toolkit animado"
  ],
  "pasos": [],
  "cifras": [],
  "citas": [],
  "portada": "/tinge/casos-web/match-portada.jpg",
  "video": null,
  "visuales": [
   {
    "type": "video",
    "src": "/tinge/casos-web/match-intro.mp4",
    "alt": "Match Agency, video de entrada animado"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/match-portada.jpg",
    "alt": "Match Agency, piezas de marca con talentos"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/match-redes.jpg",
    "alt": "Match Agency, publicaciones para redes sociales"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/match-color.jpg",
    "alt": "Match Agency, paleta de color institucional"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/match-web.jpg",
    "alt": "Match Agency, diseño de la página web"
   }
  ],
  "capacidades": [
   "creativity",
   "systems"
  ]
 },
 {
  "slug": "good-taste",
  "cliente": "Good Taste",
  "empresa": "Good Taste",
  "categoria": "Branding",
  "tag": "Branding + Empaque",
  "anio": "2020",
  "problema": "Una marca de comida congelada premium para un consumidor joven y urbano en Colombia.",
  "reto": "",
  "solucion": null,
  "criterio": null,
  "concepto": "Siempre listo.",
  "servicios": [
   "Estrategia de marca",
   "Identidad visual",
   "Tono de voz",
   "Diseño de empaque"
  ],
  "pasos": [],
  "cifras": [],
  "citas": [],
  "portada": "/tinge/casos-web/goodtaste-empaque.jpg",
  "video": null,
  "visuales": [
   {
    "type": "image",
    "src": "/tinge/casos-web/goodtaste-empaque.jpg",
    "alt": "Good Taste, empaque de Pizza Rolls"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/goodtaste-logo.jpg",
    "alt": "Good Taste, logo con el lema Siempre listo"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/goodtaste-linea.jpg",
    "alt": "Good Taste, línea de empaques por sabor"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/goodtaste-papeleria.jpg",
    "alt": "Good Taste, papelería de marca"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/goodtaste-producto.jpg",
    "alt": "Good Taste, Pizza Rolls sobre rojo"
   }
  ],
  "capacidades": [
   "strategy",
   "creativity"
  ]
 },
 {
  "slug": "bnutrition",
  "cliente": "B-Nutrition",
  "empresa": "Grupo Bimbo México",
  "categoria": "Diseño web + UI",
  "tag": "Diseño web + UI",
  "anio": "2022",
  "problema": "Grupo Bimbo preparaba el relanzamiento de Nutrición Bimbo: un sitio con información de nutrición respaldada en ciencia, para especialistas y consumidores.",
  "reto": "",
  "solucion": null,
  "criterio": null,
  "concepto": null,
  "servicios": [
   "Auditoría y mapa del sitio",
   "Tendencias UX y SEO",
   "Diseño de interfaz web y mobile",
   "Sistema de categorías e íconos 3D"
  ],
  "pasos": [],
  "cifras": [],
  "citas": [],
  "portada": "/tinge/casos-web/bnutrition-cover.jpg",
  "video": null,
  "visuales": [
   {
    "type": "image",
    "src": "/tinge/casos-web/bnutrition-cover.jpg",
    "alt": "B-Nutrition, la home en computador, portátil, tableta y celular"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/bnutrition-desktop.jpg",
    "alt": "B-Nutrition, pantallas de computador"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/bnutrition-contenidos.jpg",
    "alt": "B-Nutrition, contenidos por tema con scroll horizontal",
    "orient": "v"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/bnutrition-mobile.jpg",
    "alt": "B-Nutrition, pantallas de celular"
   },
   {
    "type": "image",
    "src": "/tinge/casos-web/bnutrition-pantallas.jpg",
    "alt": "B-Nutrition, home en computador y celular"
   }
  ],
  "capacidades": [
   "technology",
   "creativity"
  ]
 }
]

export const CAPACIDADES = {
  strategy: { n: 'Estrategia', en: 'Better thinking.', c: '#80A5FF' },
  creativity: { n: 'Creatividad', en: 'Better creativity.', c: '#AD95FF' },
  technology: { n: 'Tecnología', en: 'Better technology.', c: '#BDEB55' },
  systems: { n: 'Diseño de sistemas', en: 'Better systems.', c: '#52D6CC' },
  operations: { n: 'Operaciones', en: 'Better operations.', c: '#FFAD44' },
}
export const W = ''

// Portada de tarjeta (14-dic): composición 16:10 con las piezas donde más se ve la marca, completas y sobre negro
// (public/tinge/portadas/<slug>.jpg, armadas a partir de las piezas de cada caso)
CASOS.forEach((c) => { c.tarjeta = `/tinge/portadas/${c.slug}.jpg?v=7` })
// Pieza grande de la primera pantalla cuando la primera de la lista no muestra la marca (auditoría 14-dic)
const PRIMERA = { bimbo: '/tinge/casos/bimbo/vital-campana.jpg', 'danet-shake': '/media/wf-b15d6df84a9d.png' }
CASOS.forEach((c) => { if (PRIMERA[c.slug]) c.primera = PRIMERA[c.slug] })

// Textos con el tono de Comunicación del Plan (14-dic): el reto en una frase clara, la solución con verbo en plural,
// y un contexto corto y profesional. Reescritos a partir de los datos de cada caso, sin agregar hechos nuevos.
const TEXTOS = {
  'warner-channel': {
    contexto: 'Warner Channel lleva décadas en los hogares de Latinoamérica. El encargo: darle un nuevo sentido a su promesa, «Cada vez mejor».',
    reto: 'Renovar una marca que varias generaciones reconocen, sin perder lo que la hace icónica.',
    solucion: 'Creamos una identidad en movimiento para Latinoamérica y un hub digital para que cada equipo la use igual.' },
  bimbo: {
    contexto: 'Grupo Bimbo gestiona más de 40 submarcas con una demanda de contenido constante.',
    reto: 'Producir contenido constante, con calidad, para más de 40 submarcas.',
    solucion: 'Creamos un sistema que combina IA y curaduría humana sobre los assets existentes.' },
  'charms-ikis': {
    contexto: 'Lanzamiento de los coleccionables IKIS de Marinela.',
    reto: 'Llevar los personajes del empaque a todos los canales del lanzamiento, sin multiplicar los tiempos.',
    solucion: 'Diseñamos un sistema visual que anima los personajes y los adapta a FOOH, redes y punto de venta.' },
  'artesano-eleva-tus-sentidos': {
    contexto: 'Campaña regional de Bimbo para Colombia, Ecuador y Centroamérica.',
    reto: 'Lanzar Artesano en tres mercados a la vez, alineado a los objetivos de negocio.',
    solucion: 'Convertimos «Eleva tus sentidos» en una campaña y un sistema de producción consistentes en los tres mercados.' },
  'danet-shake': {
    contexto: 'Campaña de Danone España: «Supera las distancias con Danet Shake».',
    reto: 'Conectar con jóvenes en España en plena pandemia, cuando la distancia era la norma.',
    solucion: 'Creamos una idea de conexión: cada compra lleva un mensaje personalizado, contada con influencers y animación 3D.' },
  'espn-scrum-mundial-2023': {
    contexto: 'Cobertura del Mundial de Rugby 2023 en ESPN.',
    reto: 'Darle identidad propia a la cobertura del Mundial de Rugby 2023.',
    solucion: 'Diseñamos la dirección de arte y la animación de toda la cobertura.' },
  'invasion-marvel': {
    contexto: 'Programa Invasión Marvel.',
    reto: 'Llevar la fuerza de la franquicia a un programa que se opera todos los días.',
    solucion: 'Diseñamos el sistema gráfico y un toolkit para operar el programa.' },
  'f1-fox-premium': {
    contexto: 'La Fórmula 1 en FOX Premium.',
    reto: 'Darle una experiencia visual propia a la Fórmula 1 en FOX Premium.',
    solucion: 'Combinamos 3D y 2D, de la creatividad a la producción.' },
  'f1-fox-premium-2': {
    contexto: 'Sistema gráfico del programa F1 Fox Premium.',
    reto: 'Operar el programa a diario sin que la identidad pierda fuerza.',
    solucion: 'Diseñamos un sistema gráfico pensado para el día a día del canal.' },
  sabaton: {
    contexto: 'Maratón de tres horas en Disney Channel.',
    reto: 'Hacer convivir varios programas en un maratón de tres horas.',
    solucion: 'Creamos el concepto y el sistema gráfico que los une bajo una misma identidad.' },
  soluu: {
    contexto: 'Marca nueva de mantenimiento y reformas para hogares, empresas y conjuntos en Bogotá.',
    reto: 'Lograr que la gente le abra la puerta de su casa a una marca que nadie conocía, en un mercado lleno de servicios informales.',
    solucion: 'Creamos una estrategia y una identidad cercanas, simples y confiables, llevadas a cada punto de contacto.' },
  'performance-lab': {
    contexto: 'Promitec, biotecnología para nutrición animal, lanzó Performance Lab para productores avícolas y porcícolas.',
    reto: 'Darle identidad propia a un servicio técnico sin perder el respaldo de Promitec, y tenerla lista para la feria.',
    solucion: 'Creamos una marca que habla de rendimiento, con un universo oscuro y verde y un concepto que guía cada pieza.' },
  'warner-tv-brand-hub': {
    contexto: 'El rebranding de Warner TV tenía que vivir en el día a día de on-air, digital y proveedores en Latinoamérica.',
    reto: 'Que cada equipo y cada proveedor use la marca nueva igual, sin pedir archivos por correo ni esperar respuestas.',
    solucion: 'Construimos un sitio privado con el style guide, el toolkit y los archivos listos para descargar.' },
  'match-agency': {
    contexto: 'Agencia que une marcas con influencers y talentos.',
    reto: 'Que el match entre una marca y su influencer se entendiera de un vistazo en redes, web y presentaciones.',
    solucion: 'Creamos un isotipo que une la m con un corazón, una paleta 100 % digital y un toolkit animado para redes y web.' },
  bnutrition: {
    contexto: 'Relanzamiento del sitio Nutrición Bimbo en México, para especialistas y consumidores.',
    reto: 'Convertir el sitio en un referente de ciencia y nutrición, fácil de consultar.',
    solucion: 'Hicimos la auditoría y el mapa del sitio, y diseñamos una interfaz por temas para computador y celular, con íconos 3D por categoría.' },
  'good-taste': {
    contexto: 'Marca de comida congelada premium para un consumidor joven y urbano en Colombia.',
    reto: 'Destacar en una categoría donde lo congelado suena a poco fresco y todo se parece.',
    solucion: 'Pusimos el sabor y la practicidad al centro, con una identidad roja y negra, directa y moderna, llevada al empaque.' },
}
CASOS.forEach((c) => { const t = TEXTOS[c.slug]; if (t) { c.reto = t.reto; c.solucion = t.solucion; c.contexto = t.contexto } })

// Categorías en español
const CAT_ES = { Advertising: 'Publicidad', Animation: 'Animación' }
CASOS.forEach((c) => { if (CAT_ES[c.categoria]) c.categoria = CAT_ES[c.categoria] })

// Forma (ancho/alto) de cada pieza, medida de los archivos (14-dic), para armar el bento sin recortes
export const RATIOS = {
 "/videos/wbtv-rebrand-bento.mp4": 1.6931,
 "/videos/warner-id-preview.mp4": 1.7778,
 "/casos/title-brand-horizontal.png": 1.7778,
 "/casos/toolkit-preview.png": 0.8,
 "/casos/title-brand-vertical.png": 0.5625,
 "/casos/video-1.mp4": 0.806,
 "/casos/story-vital.mp4": 0.5594,
 "/casos/post-1.png": 0.7537,
 "/casos/post-2.png": 0.7537,
 "/casos/ikis-hero.mp4": 0.5625,
 "/casos/ikis-fooh-fontanar.mp4": 0.5625,
 "/casos/ikis-fooh-arkadia.mp4": 0.5625,
 "/casos/ikis-punto-venta.mp4": 0.5624,
 "/media/wf-a33d55646fbf.png": 1.0,
 "/media/wf-2b4d214d8790.png": 1.0,
 "/media/wf-f79d789f5793.png": 1.0,
 "/media/wf-b5b2e6bcd51f.png": 1.7778,
 "/media/wf-edb456acb9fe.png": 1.7778,
 "/media/wf-b15d6df84a9d.png": 1.0,
 "/media/wf-d05f98e28af4.png": 1.0,
 "/media/wf-006497e37b46.png": 1.0,
 "/media/wf-a28046a279cb.png": 1.0141,
 "/media/wf-5676842c4343.png": 1.7555,
 "/media/wf-16c33072001f.png": 1.7778,
 "/media/wf-4a8544d7d718.png": 1.7555,
 "/media/wf-ce2f518e092a.png": 1.7766,
 "/media/wf-dd0a8d628c4d.png": 1.0,
 "/media/wf-b368641558ee.png": 1.0,
 "/media/wf-0b8d1a967c3b.png": 1.0,
 "/media/wf-7cdccece0c26.png": 1.0019,
 "/media/wf-ca70cd7f0a58.png": 1.0,
 "/media/wf-6d0f6da65f0f.png": 1.7778,
 "/media/wf-e2af6c7e301e.png": 1.7778,
 "/media/wf-d20b711861c6.png": 1.0,
 "/tinge/casos-web/performance-lab-hub.mp4": 1.7778,
 "/tinge/casos-web/soluu-cover-v2.jpg": 1.7778,
 "/tinge/casos-web/soluu-p33.jpg": 1.7778,
 "/tinge/casos-web/soluu-p37.jpg": 1.7778,
 "/tinge/casos-web/soluu-p38.jpg": 1.7778,
 "/tinge/casos-web/soluu-p39.jpg": 1.7778,
 "/tinge/casos-web/soluu-p43.jpg": 1.7778,
 "/tinge/casos-web/soluu-p47.jpg": 1.7778,
 "/tinge/casos-web/soluu-p49.jpg": 1.7778,
 "/tinge/casos-web/soluu-p53.jpg": 1.7778,
 "/tinge/casos-web/bnutrition-cover.jpg": 1.7778,
 "/tinge/casos-web/bnutrition-desktop.jpg": 1.7778,
 "/tinge/casos-web/bnutrition-mobile.jpg": 1.7778,
 "/tinge/casos-web/bnutrition-pantallas.jpg": 1.7778,
 "/tinge/casos-web/bnutrition-contenidos.jpg": 0.8889,
 "/tinge/casos-web/wbtv-hub-navegacion.mp4": 1.9692,
 "/tinge/casos-web/wbtv-hub-logos.mp4": 1.7778,
 "/tinge/casos-web/wbtv-hub-paleta.mp4": 1.7778,
 "/tinge/casos-web/match-intro.mp4": 1.7778,
 "/tinge/casos-web/match-portada.jpg": 1.7778,
 "/tinge/casos-web/match-redes.jpg": 1.7778,
 "/tinge/casos-web/match-color.jpg": 1.7778,
 "/tinge/casos-web/match-web.jpg": 1.7778,
 "/tinge/casos-web/goodtaste-empaque.jpg": 1.7778,
 "/tinge/casos-web/goodtaste-logo.jpg": 1.7778,
 "/tinge/casos-web/goodtaste-linea.jpg": 1.7778,
 "/tinge/casos-web/goodtaste-papeleria.jpg": 1.7778,
 "/tinge/casos-web/goodtaste-producto.jpg": 1.7778,
 "/tinge/casos/bimbo/vital-campana.jpg": 1.9605,
 "/tinge/casos-web/soluu-cover.jpg": 1.7778,
 "/tinge/casos-web/soluu-logo-sistema.jpg": 1.7778,
 "/tinge/casos-web/soluu-uniforme.jpg": 1.7778,
 "/tinge/casos-web/soluu-casco.jpg": 1.7778,
 "/tinge/casos-web/soluu-redes.jpg": 1.7778,
 "/tinge/casos-web/performance-lab-logo.mp4": 1.7778,
 "/tinge/casos-web/performance-lab-kv-avicola.jpg": 3.6502,
 "/tinge/casos-web/performance-lab-kv-porcicola.jpg": 3.6502,
 "/tinge/casos-web/performance-lab-carrusel.jpg": 0.8,
 "/tinge/casos-web/performance-lab-backing.jpg": 1.0,
 "/tinge/casos-web/wbtv-hub-home.jpg": 2.1009,
 "/tinge/casos-web/wbtv-hub-toolkit-cover.jpg": 0.8,
 "/tinge/casos-web/wbtv-hub-toolkit-quotes.jpg": 0.8,
 "/tinge/casos-web/wbtv-hub-toolkit-cover-vertical.jpg": 0.5625
}

// Video horizontal (16:9) para abrir el caso como Warner, cuando existe (14-dic): del Drive de TINGE
// (IKIS: pieza hero emocional para YouTube, 1920×1080) y de Descargas (Artesano: «Dulce salado 30 s», cierra con
// «Una obra maestra que eleva tus sentidos»). Las piezas del tablero de Canva (500 px) se quitaron: se veían pixeladas.
export const HERO = {
  'charms-ikis': '/tinge/casos/ikis/hero-16x9.mp4',
  'artesano-eleva-tus-sentidos': '/tinge/casos/artesano/eleva-16x9.mp4',
  'espn-scrum-mundial-2023': '/tinge/casos/espn/hero-16x9.mp4',
  'invasion-marvel': '/tinge/casos/marvel/hero-16x9.mp4',
  'f1-fox-premium-2': '/tinge/casos/f1-toolkit/hero-16x9.mp4',
  'sabaton': '/tinge/casos/sabaton/hero-16x9.mp4',
  'performance-lab': '/tinge/casos-web/performance-lab-logo.mp4',
  'warner-tv-brand-hub': '/tinge/casos-web/wbtv-hub-navegacion.mp4',
  'match-agency': '/tinge/casos-web/match-intro.mp4',
}
export const BENTO = {}

// Categorías que la gente entiende, para los filtros de Proyectos (14-dic). Cada una con al menos dos casos.
export const CATEGORIAS = {
  campanas: 'Campañas', branding: 'Branding e identidad', contenido: 'Contenido y producción', animacion: 'Animación y motion', web: 'Web y plataformas',
}
const CAT_CASO = {
  'warner-channel': ['branding', 'contenido'], bimbo: ['contenido'], 'charms-ikis': ['campanas', 'contenido'],
  'artesano-eleva-tus-sentidos': ['campanas'], 'danet-shake': ['campanas'], 'espn-scrum-mundial-2023': ['animacion', 'contenido'],
  'invasion-marvel': ['branding', 'animacion'], 'f1-fox-premium': ['animacion', 'contenido'], 'f1-fox-premium-2': ['branding', 'animacion'], sabaton: ['branding', 'animacion'],
  soluu: ['branding'], 'performance-lab': ['branding', 'campanas', 'web'], 'warner-tv-brand-hub': ['branding', 'web'], bnutrition: ['web'],
  'match-agency': ['branding', 'animacion'], 'good-taste': ['branding'],
}
CASOS.forEach((c) => { c.categorias = CAT_CASO[c.slug] || [] })

// Ancho real (px) de cada pieza: tope para que nada se muestre más grande de lo que su resolución aguanta
export const ANCHOS = {"/videos/wbtv-rebrand-bento.mp4": 1280, "/videos/warner-id-preview.mp4": 1280, "/casos/title-brand-horizontal.png": 1920, "/casos/toolkit-preview.png": 1080, "/casos/title-brand-vertical.png": 1080, "/casos/video-1.mp4": 1080, "/casos/story-vital.mp4": 716, "/casos/post-1.png": 814, "/casos/post-2.png": 814, "/casos/ikis-hero.mp4": 720, "/casos/ikis-fooh-fontanar.mp4": 1080, "/casos/ikis-fooh-arkadia.mp4": 1080, "/casos/ikis-punto-venta.mp4": 478, "/media/wf-a33d55646fbf.png": 1080, "/media/wf-2b4d214d8790.png": 1080, "/media/wf-f79d789f5793.png": 1080, "/media/wf-b5b2e6bcd51f.png": 1920, "/media/wf-edb456acb9fe.png": 1920, "/media/wf-b15d6df84a9d.png": 1500, "/media/wf-d05f98e28af4.png": 1080, "/media/wf-006497e37b46.png": 1080, "/media/wf-a28046a279cb.png": 1080, "/media/wf-5676842c4343.png": 1608, "/media/wf-16c33072001f.png": 1920, "/media/wf-4a8544d7d718.png": 1608, "/media/wf-ce2f518e092a.png": 1400, "/media/wf-dd0a8d628c4d.png": 1080, "/media/wf-b368641558ee.png": 1080, "/media/wf-0b8d1a967c3b.png": 1080, "/media/wf-7cdccece0c26.png": 1080, "/media/wf-ca70cd7f0a58.png": 1080, "/media/wf-6d0f6da65f0f.png": 960, "/media/wf-e2af6c7e301e.png": 960, "/media/wf-d20b711861c6.png": 1080, "/tinge/casos-web/performance-lab-hub.mp4": 1280, "/tinge/casos-web/soluu-cover-v2.jpg": 1920, "/tinge/casos-web/soluu-p33.jpg": 1920, "/tinge/casos-web/soluu-p37.jpg": 1920, "/tinge/casos-web/soluu-p38.jpg": 1920, "/tinge/casos-web/soluu-p39.jpg": 1920, "/tinge/casos-web/soluu-p43.jpg": 1920, "/tinge/casos-web/soluu-p47.jpg": 1920, "/tinge/casos-web/soluu-p49.jpg": 1920, "/tinge/casos-web/soluu-p53.jpg": 1920, "/tinge/casos-web/bnutrition-cover.jpg": 1920, "/tinge/casos-web/bnutrition-desktop.jpg": 1920, "/tinge/casos-web/bnutrition-mobile.jpg": 1920, "/tinge/casos-web/bnutrition-pantallas.jpg": 1920, "/tinge/casos-web/bnutrition-contenidos.jpg": 960, "/tinge/casos-web/wbtv-hub-navegacion.mp4": 1280, "/tinge/casos-web/wbtv-hub-logos.mp4": 1280, "/tinge/casos-web/wbtv-hub-paleta.mp4": 1280, "/tinge/casos-web/match-intro.mp4": 1280, "/tinge/casos-web/match-portada.jpg": 1920, "/tinge/casos-web/match-redes.jpg": 1920, "/tinge/casos-web/match-color.jpg": 1920, "/tinge/casos-web/match-web.jpg": 1920, "/tinge/casos-web/goodtaste-empaque.jpg": 1920, "/tinge/casos-web/goodtaste-logo.jpg": 1920, "/tinge/casos-web/goodtaste-linea.jpg": 1920, "/tinge/casos-web/goodtaste-papeleria.jpg": 1920, "/tinge/casos-web/goodtaste-producto.jpg": 1920, "/tinge/casos/bimbo/vital-campana.jpg": 2880, "/tinge/casos-web/soluu-cover.jpg": 1920, "/tinge/casos-web/soluu-logo-sistema.jpg": 1920, "/tinge/casos-web/soluu-uniforme.jpg": 1920, "/tinge/casos-web/soluu-casco.jpg": 1920, "/tinge/casos-web/soluu-redes.jpg": 1920, "/tinge/casos-web/performance-lab-logo.mp4": 1280, "/tinge/casos-web/performance-lab-kv-avicola.jpg": 1920, "/tinge/casos-web/performance-lab-kv-porcicola.jpg": 1920, "/tinge/casos-web/performance-lab-carrusel.jpg": 1080, "/tinge/casos-web/performance-lab-backing.jpg": 1600, "/tinge/casos-web/wbtv-hub-home.jpg": 1895, "/tinge/casos-web/wbtv-hub-toolkit-cover.jpg": 1080, "/tinge/casos-web/wbtv-hub-toolkit-quotes.jpg": 1080, "/tinge/casos-web/wbtv-hub-toolkit-cover-vertical.jpg": 1080}

// Videos de los casos en Vimeo/YouTube (del CMS de la web anterior, «Video Link»): abren el caso en 16:9 como Warner
export const EMBED = {
  'danet-shake': { yt: 'wQWO0d23WCI' },
}
// ESPN, F1 Toolkit, Invasión Marvel y Sabatón: bajados de Vimeo (14-dic) y servidos locales desde HERO.
// El reproductor de Vimeo no se pudo comprobar desde aquí; mientras tanto esos casos abren con su bento.
