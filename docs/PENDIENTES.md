# Pendientes y próximos pasos

Actualizado: 10-dic-2026

## En curso / inmediato

- [ ] **Píxel de Meta y GA4 (rama `casos-precios-pixel`, dic-2026)** — la
  medición ya está en todo el sitio (`src/lib/medicion.js`): vista de página,
  de caso, de precios (con el país), clics de WhatsApp, agenda, correo,
  contacto y cotizar, y formulario enviado, en GA4 y en Meta.
  - GA4: G-S4Y605DSRM es la propiedad de la web (cuenta y propiedad «Tinge
    Studio», flujo «Pagina Tinge Studio» de https://tingestudio.co; revisado
    el 10-dic-2026). Las vistas de página las cuenta GA4 solo (medición
    mejorada, carga y cambios de URL); la app no manda page_view. El código
    `?r=` se quita de la URL en `index.html` antes de que cargue GA4. GA4 solo
    se configura en tingestudio.co y en las vistas previas de Netlify
    (*.netlify.app); las pruebas locales no llegan a Google.
  - Meta: «Píxel web TINGE», ID 1472674947664510, portafolio TINGE 2.0
    (Jonathan lo creó el 10-dic-2026 y manejó las condiciones y la casilla de
    la API de conversiones). Ya está en `PIXEL_ID`. Igual que GA4, solo manda
    datos desde tingestudio.co y *.netlify.app; en local solo anota en la
    consola.
  - Probado en la vista previa de Netlify (10-dic-2026): una vista por página
    en GA4 y en Meta, al cargar y al cambiar de ruta, sin `?r=`. Meta descarta
    un PageView mandado a mano después del primero: la app manda solo el de
    la carga y el píxel cuenta los cambios de ruta.
- [ ] **/precios por país** — país por el enlace del correo (`?r=` con los
  códigos de `src/data/precios.js`) o por la IP con la edge function
  `netlify/edge-functions/pais.js` (`/api/pais`). En local no hay IP: sin
  código sale «Cotizar». Probar en un deploy preview de Netlify que la edge
  function responde. Enlaces para el correo: `/precios?r=a7q2` (Colombia),
  `/precios?r=r3kd` (México), `/precios?r=v9tp` (EE. UU.).
  México: pesos ÷ 3.500. EE. UU.: lo de México × 1,6 (fórmula del plan,
  decisión de Jonathan del 10-dic-2026).
- [x] **Landings segmentadas para pauta** — `/entretenimiento` y
  `/consumo-masivo`: casos del segmento + método CORE + form con campo
  `origen` para saber de qué landing llega cada lead.

## Contenido de casos

- [ ] **Permisos de los casos de branding nuevos** (publicados el 10-dic-2026
  por decisión de Jonathan, sabiendo que faltan los permisos) (Soluu, Performance Lab
  by Promitec, Warner TV Brand Hub, Brand Hub): confirmar con cada cliente
  antes de publicar. Los correos de Promitec traen aviso de confidencialidad y
  el hub de Warner es una herramienta interna.
- [ ] **Captura del hub de Performance Lab**: está detrás de la clave; hace
  falta una imagen aprobada para sumarla al caso y al de Brand Hub.

- [ ] **Confirmar la cifra de Artesano**: el deck dice "+1.6 USD/YEAR
  incremental sales" (¿es +1.6M USD/año?). Al confirmar, agregarla a las
  métricas del caso en `src/data/projectCases.js`.
- [ ] **Cifras y quotes de los casos restantes**: Danet, ESPN, F1 Fox (×2),
  Invasión Marvel y Sabatón hoy no tienen métricas ni testimonios. Formato:
  2 a 4 cifras (número + etiqueta + color de la paleta) y quotes opcionales.
- [ ] **Casos nuevos del deck sin página**: HBO Max CCXP Brasil (+20K
  asistentes, 3 días de ejecución) y B-Nutrition Bimbo México. Faltan las
  piezas (imágenes/videos) para montarlos.

## Técnico

- [ ] **Comprimir videos para producción**: los previews quedaron en ~12MB
  (720p con faststart). Con ffmpeg se pueden bajar a ~4MB con mejor control
  de bitrate. Los originales están en el Desktop de Jonathan y en el icp-hub.
- [ ] **git-lfs para el equipo**: el repo usa LFS (`public/media|images|fonts`).
  GitHub Desktop lo trae incluido; en terminal hay que instalarlo.
- [ ] **Spam**: si se cuela algo pese al honeypot + trampa de tiempo, activar
  Akismet en Netlify (Forms → Spam filtering, sin tocar código).
- [ ] **Rutas de respaldo**: cuando el sitio nuevo esté validado, decidir si
  se eliminan `/home-old`, `/work-old`, `/contact-old`, `/project-old/:slug`
  y las pruebas `/ejemplo`, `/ejemplo-v2`.

## Ideas a futuro

- [ ] Página "Nosotros" con el diseño v3 (la de about se eliminó).
- [ ] Versión EN del sitio v3 (el toggle de idioma era del sitio Webflow).
- [ ] Aplicar tesis "Las grandes marcas nunca dejan de construirse" como
  territorio de posicionamiento (ver docs/home-storytelling.md).
