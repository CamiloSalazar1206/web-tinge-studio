// Precios públicos de B.brand y B.content, por país.
//
// Fuente: artefacto «Plan GENERAL TINGE 2027», pestaña Precios
// (precios.html, versión 1796924450-f481, leída el 10-dic-2026):
// - B.brand: cotizador de la pestaña (niveles Restyling / Marca nueva y
//   Toolkit corporativo), extras «Dónde va a vivir tu marca», incluye y no incluye.
// - B.content: packs por cantidad de videos, add-ons de adaptaciones, licencia
//   de uso y lo que no incluye.
//
// Monedas (pedido de Jonathan, 10-dic-2026):
// - Colombia: pesos (COP), tal cual el plan.
// - México y EE. UU.: dólares (USD) = pesos ÷ 3.500, redondeado a decenas
//   (la misma conversión que usa el plan).
// - EE. UU.: dólares de México × 1,6, redondeado a decenas (fórmula del plan:
//   pais==='us' ? 1.6 : 1). Decisión de Jonathan, 10-dic-2026. Lo que el plan
//   ya da en dólares (Toolkit, desde USD 40.000) no cambia.
// Todos los precios son antes de impuestos.
// Si cambian los precios del plan, se cambian aquí (solo los valores en pesos).

export const TRM_PLAN = 3500
export const FACTOR_US = 1.6

export const PAISES = {
  co: { nombre: 'Colombia', moneda: 'COP' },
  mx: { nombre: 'México', moneda: 'USD' },
  us: { nombre: 'Estados Unidos', moneda: 'USD' },
}

// Códigos para el enlace del correo (?r=...). No dicen el país a simple vista
// para que nadie lo cambie a mano y compare. Se leen una vez y se guardan en
// la sesión; la URL queda limpia.
export const CODIGOS_ENLACE = {
  a7q2: 'co',
  r3kd: 'mx',
  v9tp: 'us',
}

// cop: valor en pesos del plan. usd: valor que el plan ya da en dólares
// (se muestra igual en todos los países).
export function precioEn(pais, { cop, usd }) {
  if (usd) return { moneda: 'USD', valor: usd }
  if (pais === 'co') return { moneda: 'COP', valor: cop }
  const f = pais === 'us' ? FACTOR_US : 1
  return { moneda: 'USD', valor: Math.round((cop / TRM_PLAN) * f / 10) * 10 }
}

// Formato corto, como en el plan: $8 M en pesos, USD 2.290 en dólares.
export function formatoPrecio({ moneda, valor }) {
  if (moneda === 'COP') return `$${(valor / 1e6).toLocaleString('es-CO', { maximumFractionDigits: 2 })} M`
  return `USD ${valor.toLocaleString('es-CO')}`
}

export const PRODUCTOS = [
  {
    id: 'brand',
    nombre: 'B.brand',
    titulo: 'Crea o renueva tu marca.',
    texto: 'Primero vemos qué necesita tu marca. Cada cotización es para una sola marca y hasta dos países. Si tienes varias marcas, cotizamos cada una por separado.',
    unidad: 'Por proyecto',
    grupos: [
      {
        titulo: 'Restyling · tu marca ya existe y conserva su nombre',
        planes: [
          {
            nivel: 'XS', nombre: 'Restyling base', para: 'Tu marca ya existe y conserva su nombre', cop: 8e6,
            incluye: ['Ajustamos tu logo', 'Afinamos colores y tipografías', 'Lo aplicamos en 3 piezas', 'Te entregamos una guía rápida de uso'],
            tiempo: '10 días hábiles · 1 propuesta creativa',
            aviso: 'No incluye estrategia ni nombre nuevo.',
          },
          {
            nivel: 'S', nombre: 'Restyling completo', para: 'Tu marca ya existe y conserva su nombre', cop: 15e6,
            incluye: ['Revisamos tu marca actual', 'Armamos el sistema de logos', 'Afinamos colores y tipografías', 'Lo aplicamos en 5 piezas', 'Te entregamos el manual de identidad'],
            tiempo: '20 días hábiles · 1 propuesta creativa',
            aviso: 'No incluye nombre nuevo.',
          },
          {
            nivel: 'M', nombre: 'Rebranding', para: 'Tu marca conserva su nombre y cambia lo demás', cop: 25e6,
            incluye: ['Replanteamos cómo se posiciona tu marca y a quién le habla', 'Rehacemos toda la identidad visual y la forma de hablar de la marca', 'Lo aplicamos en 10 piezas', 'Te entregamos el manual de marca'],
            tiempo: '30 días hábiles · 2 propuestas creativas',
          },
        ],
      },
      {
        titulo: 'Marca nueva · la creamos desde cero',
        planes: [
          {
            nivel: 'L', nombre: 'Marca nueva', para: 'La creamos desde cero', cop: 30e6,
            incluye: ['Definimos la estrategia y a quién le habla tu marca', 'Le creamos el nombre', 'Diseñamos su identidad visual y su forma de hablar', 'La aplicamos en 10 piezas', 'Te entregamos el manual de marca'],
            tiempo: '30 días hábiles · 2 propuestas creativas',
          },
          {
            nivel: 'XL', nombre: 'Marca nueva integral', para: 'La creamos desde cero, con movimiento', cop: 55e6,
            incluye: ['Hacemos una estrategia más profunda y estudiamos a tu audiencia', 'Le creamos el nombre', 'Diseñamos su identidad visual y su forma de hablar', 'Le damos movimiento con un sistema de animación y 5 animaciones', 'La aplicamos en 20 piezas', 'Te entregamos el manual de marca en digital'],
            tiempo: '45 días hábiles · 2 propuestas creativas',
          },
          {
            nivel: 'E', nombre: 'Toolkit corporativo', para: 'Para marcas grandes de televisión o de consumo masivo', usd: 40000, desde: true,
            incluye: ['Definimos el estilo visual de la marca o del canal', 'Diseñamos de 60 a 80 piezas por versión', 'Escribimos una guía de uso para tus equipos y agencias', 'Animamos las piezas y los identificadores de la marca', 'Trabajamos con condiciones para empresas, con acuerdo de servicio, confidencialidad y aprobaciones'],
            tiempo: 'Lo cotizamos según la lista de piezas que necesites',
          },
        ],
      },
    ],
    extrasTitulo: 'Dónde va a vivir tu marca',
    extrasNota: 'Son valores fijos por cada lugar donde vive la marca. Cada cotización cubre hasta 2 países.',
    extras: [
      { nombre: 'Redes sociales', texto: 'Plantillas, foto de perfil y piezas base', incluido: true },
      { nombre: 'Tienda en línea y web', texto: 'Banners, fichas de producto e iconos', cop: 5e6 },
      { nombre: 'Calle y señalética', texto: 'Vallas, pantallas y la tienda física', cop: 4e6 },
      { nombre: 'Animación', texto: 'Logo animado y un sistema de movimiento. Ya viene en Marca nueva integral', cop: 6e6 },
      { nombre: 'Empaques', texto: 'Diseño base por cada línea de producto, desde Restyling completo', cop: 4.5e6, sufijo: 'por línea', extra: { cop: 1e6, texto: 'por cada referencia extra' } },
    ],
    incluyeTodos: ['Cesión de derechos de la identidad al terminar el pago', 'Archivos finales editables', 'Uso de la marca sin límite de canales ni de tiempo. El diseño para cada lugar donde vive la marca se suma aparte'],
    noIncluye: ['Tasas de registro de marca (se pagan a la entidad de cada país)', 'Tipografías comerciales con licencia de pago', 'Fotografía o ilustración de terceros', 'Impresión y producción física'],
  },
  {
    id: 'content',
    nombre: 'B.content',
    titulo: 'Campañas y contenido para tu pauta.',
    texto: 'Packs de 3 a 15 videos para tu pauta, con precio cerrado y sin cotizar cada pieza.',
    unidad: 'Por pack',
    grupos: [
      {
        planes: [
          {
            nivel: '3 videos', nombre: 'Esencial', para: 'Una idea creativa para activar tu marca y salir a pautar.', cop: 11.9e6,
            incluye: ['Brief estratégico, concepto creativo y presentación de propuesta', 'Guiones y dirección creativa', '3 piezas de video de hasta 15 s, en motion e IA', 'Master 9:16 + adaptación a 4:5', '2 rondas de ajustes por pieza'],
            tiempo: '10 días hábiles de producción. Los tiempos de revisión del cliente no cuentan.',
          },
          {
            nivel: '6 videos', nombre: 'Crecimiento', para: 'Una campaña para mover un producto o una temporada.', cop: 18.9e6,
            incluye: ['Brief estratégico, concepto creativo y presentación de propuesta', 'Guiones y dirección creativa', '6 piezas de video de hasta 15 s, en motion e IA', 'Master 9:16 + adaptaciones a 4:5 y 16:9', '2 rondas de ajustes por pieza'],
            tiempo: '15 días hábiles de producción. Los tiempos de revisión del cliente no cuentan.',
          },
          {
            nivel: '10 videos', nombre: 'Escala', para: 'Una campaña sostenida en varios medios.', cop: 28.9e6,
            incluye: ['Brief estratégico, concepto creativo y presentación de propuesta', 'Guiones y dirección creativa', '10 piezas de video de hasta 15 s, en motion e IA', 'Master 9:16 + adaptaciones a 4:5, 16:9 y 1:1', '2 rondas de ajustes por pieza'],
            tiempo: '20 días hábiles de producción. Los tiempos de revisión del cliente no cuentan.',
          },
          {
            nivel: '15 videos', nombre: 'Campaña', para: 'Una campaña integral para un lanzamiento o una marca grande.', cop: 42.9e6,
            incluye: ['Brief estratégico, concepto creativo y presentación de propuesta', 'Guiones y dirección creativa', '15 piezas de video de hasta 15 s, en motion e IA', 'Master 9:16 + 4:5, 16:9, 1:1 y cortes de 6 s', '2 rondas de ajustes por pieza'],
            tiempo: '25 días hábiles de producción. Los tiempos de revisión del cliente no cuentan.',
          },
        ],
      },
    ],
    extrasTitulo: 'Extras',
    extrasNota: 'Locución, ronda adicional, entrega urgente, OOH (pantallas, vallas y puntos de venta) y condiciones corporativas (derechos ampliados, SLA y aprobaciones) se cotizan según el alcance.',
    extras: [
      { nombre: '30 adaptaciones', texto: 'A más formatos', cop: 5e6 },
      { nombre: '60 adaptaciones', texto: '2 mercados', cop: 9e6 },
      { nombre: '120 adaptaciones', texto: '4 mercados', cop: 16e6 },
    ],
    licencia: 'Cada pieza se licencia por medio, país y tiempo. Redes sociales en un país por 12 meses va incluido en el pack. Si la pieza va a YouTube, pantallas, TV o más países, su alcance crece, y la licencia y las adaptaciones también. Lo hecho con IA incluye los derechos de producción.',
    noIncluye: ['La inversión en medios: se paga directo a las plataformas', 'Música licenciada, rodaje y talento: se cotizan aparte', 'Locución: los packs no la incluyen', 'Uso fuera de los medios, países o tiempo contratados'],
    nota: '¿Tu marca ya tiene key visual? Partimos de él y te damos un video más.',
  },
]
