// Devuelve el país del visitante para la página /precios.
// Netlify lo saca de la IP (context.geo.country.code, código ISO de 2 letras).
// Solo dice el país; no guarda nada.
export default async (request, context) => {
  const code = context.geo?.country?.code || ''
  return new Response(JSON.stringify({ pais: code.toLowerCase() }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex',
    },
  })
}

export const config = { path: '/api/pais' }
