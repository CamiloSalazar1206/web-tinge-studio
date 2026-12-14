import { useEffect, useRef } from 'react'
import { EMPUJE, PRINCIPAL } from './liquido.glsl.js'

// Fondo líquido de la portada de orenza: el componente Shader de Framer rehecho en WebGL2.
// Lo que hace Framer por dentro y aquí se replica:
//  · Un rectángulo que cubre el lienzo y un fragment shader que pinta cada píxel.
//  · Uniformes: resolución, tiempo, delta, ratón (posición en uv + velocidad) y los controles del componente.
//  · Búfer «push» a media resolución que se lee a sí mismo (ping-pong) y guarda el empuje del cursor.
// En orenza el ratón está apagado (mouse: 'disabledByDefault'), así que el degradado solo se mueve con el tiempo.
// Con raton={true} se enciende el empuje, como lo permite el componente.

const CABECERA = `#version 300 es
precision highp float; precision highp int;
in vec2 v_uv; out vec4 fragColor;
uniform vec2 u_resolution; uniform float u_time; uniform float u_deltaTime; uniform float u_pixelRatio;
uniform vec4 u_mousePosition; uniform float u_mouseHover;
uniform sampler2D u_push_buffer;
uniform vec4 u_colors[8]; uniform int u_colors_length;
uniform float u_seed, u_speed, u_loop, u_scale, u_turbAmp, u_turbFreq, u_turbIter, u_waveFreq, u_distBias, u_jellify;
uniform float u_mousePush, u_mouseRadius, u_mouseStretch, u_mousePersist, u_ditherMode, u_dither, u_exposure, u_contrast, u_saturation;
`
const VERTICE = `#version 300 es
in vec2 p; out vec2 v_uv;
void main() { v_uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`

// Valores que usa orenza (sacados de su página): grises casi negros, saturación 0, grano 0,08.
export const ORENZA = {
  colors: ['rgb(9, 9, 10)', 'rgb(20, 21, 23)', 'rgb(52, 54, 59)', 'rgb(124, 127, 135)', 'rgb(13, 13, 15)'],
  seed: 648, speed: 0.35, loop: 0, scale: 0.5, turbAmp: 0.6, turbFreq: 0.1, turbIter: 7, waveFreq: 3.8, distBias: 0, jellify: 0,
  mousePush: 0.5, mouseRadius: 1, mouseStretch: 0, mousePersist: 0.8, ditherMode: 2, dither: 0.08, exposure: 1.1, contrast: 1.1, saturation: 0,
}

const aRGB = (c) => {
  if (c.startsWith('#')) { const n = parseInt(c.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255, 1] }
  const m = c.match(/[\d.]+/g).map(Number); return [m[0] / 255, m[1] / 255, m[2] / 255, 1]
}

function programa(gl, frag) {
  const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s }
  const p = gl.createProgram()
  gl.attachShader(p, sh(gl.VERTEX_SHADER, VERTICE)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, CABECERA + frag))
  gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p))
  return p
}

export default function Liquido({ ajustes = ORENZA, raton = false, className }) {
  const lienzo = useRef()
  const vivos = useRef(ajustes); vivos.current = ajustes
  useEffect(() => {
    const cv = lienzo.current
    const gl = cv.getContext('webgl2', { antialias: false, premultipliedAlpha: false })
    if (!gl) return
    const flotante = !!gl.getExtension('EXT_color_buffer_float')
    const pPrincipal = programa(gl, PRINCIPAL)
    const pEmpuje = flotante ? programa(gl, EMPUJE) : null
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

    // Búfer de empuje: dos texturas que se turnan (una se lee, en la otra se escribe)
    let tex = [], fbo = [], ancho = 1, alto = 1, lado = 0
    const textura = (w, h) => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t)
      if (flotante) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null)
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]))
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      return t
    }
    const medir = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.round(cv.clientWidth * dpr)), h = Math.max(1, Math.round(cv.clientHeight * dpr))
      if (w === cv.width && h === cv.height && tex.length) return
      cv.width = w; cv.height = h
      tex.forEach((t) => gl.deleteTexture(t)); fbo.forEach((f) => gl.deleteFramebuffer(f))
      ancho = Math.max(1, w >> 1); alto = Math.max(1, h >> 1)
      tex = [textura(ancho, alto), textura(ancho, alto)]
      fbo = flotante ? tex.map((t) => { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return f }) : []
      gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    }
    const ro = new ResizeObserver(medir); ro.observe(cv); medir()

    // Ratón: posición en uv (origen abajo a la izquierda, como GL) y cuánto se movió en este cuadro
    const m = { x: 0.5, y: 0.5, dx: 0, dy: 0, dentro: 0 }
    const mover = (e) => {
      const r = cv.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width, y = 1 - (e.clientY - r.top) / r.height
      m.dx += x - m.x; m.dy += y - m.y; m.x = x; m.y = y
      m.dentro = x >= 0 && x <= 1 && y >= 0 && y <= 1 ? 1 : 0
    }
    if (raton) addEventListener('pointermove', mover)

    const uni = (p, n) => gl.getUniformLocation(p, n)
    const comunes = (p, dt, t) => {
      gl.uniform2f(uni(p, 'u_resolution'), cv.width, cv.height)
      gl.uniform1f(uni(p, 'u_time'), t); gl.uniform1f(uni(p, 'u_deltaTime'), dt)
      gl.uniform1f(uni(p, 'u_pixelRatio'), Math.min(devicePixelRatio || 1, 2))
      gl.uniform4f(uni(p, 'u_mousePosition'), m.x, m.y, m.dx, m.dy); gl.uniform1f(uni(p, 'u_mouseHover'), raton ? m.dentro : 0)
      const a = vivos.current
      for (const k of ['seed', 'speed', 'loop', 'scale', 'turbAmp', 'turbFreq', 'turbIter', 'waveFreq', 'distBias', 'jellify', 'mousePush', 'mouseRadius', 'mouseStretch', 'mousePersist', 'ditherMode', 'dither', 'exposure', 'contrast', 'saturation']) {
        const l = uni(p, 'u_' + k); if (l) gl.uniform1f(l, +a[k])
      }
      const cols = a.colors.slice(0, 8).map(aRGB)
      const lc = uni(p, 'u_colors'); if (lc) gl.uniform4fv(lc, new Float32Array([...cols.flat(), ...new Array((8 - cols.length) * 4).fill(0)]))
      const ll = uni(p, 'u_colors_length'); if (ll) gl.uniform1i(ll, cols.length)
      gl.uniform1i(uni(p, 'u_push_buffer'), 0)
    }

    let raf, t0 = performance.now(), antes = t0
    const cuadro = (ahora) => {
      const dt = Math.min(0.1, (ahora - antes) / 1000); antes = ahora
      const t = (ahora - t0) / 1000
      if (flotante) {
        // Paso 1: actualizar el empuje (lee el búfer viejo, escribe el nuevo)
        gl.useProgram(pEmpuje); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[1 - lado]); gl.viewport(0, 0, ancho, alto)
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[lado])
        comunes(pEmpuje, dt, t); gl.uniform2f(uni(pEmpuje, 'u_resolution'), ancho, alto)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); lado = 1 - lado
      }
      // Paso 2: el degradado, desplazado por el empuje
      gl.useProgram(pPrincipal); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height)
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[lado])
      comunes(pPrincipal, dt, t)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      m.dx = 0; m.dy = 0
      raf = requestAnimationFrame(cuadro)
    }
    raf = requestAnimationFrame(cuadro)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('pointermove', mover) }
  }, [raton])
  return <canvas ref={lienzo} className={className} style={{ display: 'block', width: '100%', height: '100%' }} />
}
