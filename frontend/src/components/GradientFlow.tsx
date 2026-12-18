import { useEffect, useRef } from 'react'
import { skipFrame } from '../lib/canvasPace'

const vertex = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`

// Runs once per pixel on the graphics card and returns that pixel's color
const fragment = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform vec2 pointer;   // mouse position, 0 to 1 from the bottom left
uniform float presence; // 0 = mouse is away, 1 = mouse is over the canvas
uniform float quiet;    // 1 = faint version behind the whole page

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
// Smooth random hills between 0 and 1
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / size;

  // Bend the horizontal position with slow noise, so the light hangs like a moving curtain
  float bend = (noise(vec2(uv.y * 1.3, time * 0.16)) - 0.5) * 0.55
             + (noise(vec2(uv.y * 2.6 + 7.0, time * 0.24)) - 0.5) * 0.22;

  // Round, soft falloff around the mouse
  vec2 toPointer = (uv - pointer) * vec2(size.x / size.y, 1.0);
  float near = presence * exp(-dot(toPointer, toPointer) * 7.0);

  // The curtain is pushed aside around the mouse, like cloth
  float x = uv.x + bend + toPointer.x * near * 0.45;

  // Bright at both sides, dark in between; the dark fold sways left and right
  float light = 0.5 + 0.5 * cos(x * 6.2831 * 0.95 + 0.9 * sin(time * 0.22));
  light = pow(light, 1.5);

  // A soft patch of light wandering through the right half
  vec2 spot = vec2(0.72 + 0.16 * sin(time * 0.31), 0.5 + 0.3 * cos(time * 0.23));
  light += 0.4 * smoothstep(0.5, 0.0, distance(uv, spot)) * noise(uv * 2.0 + time * 0.2);

  if (quiet > 0.5) {
    // Whole-page version: faint everywhere, so section text and cards stay easy to read
    light = light * 0.2 + near * 0.24;
  } else {
    // Calmer on the left and towards the bottom, where the text sits
    light *= mix(0.5, 1.0, smoothstep(0.1, 0.85, uv.x)) * mix(0.3, 1.0, smoothstep(0.0, 0.8, uv.y));

    // ...and a light follows the mouse
    float side = smoothstep(0.1, 0.8, uv.x); // 0 = text side, 1 = photo side
    light += near * mix(0.25, 0.6, side);

    // Gently limit the brightness on the text side (a hard limit would leave a visible edge),
    // otherwise the red role text would disappear into the glow
    float limit = mix(0.4, 2.2, side);
    light = limit * (1.0 - exp(-light / limit));
  }

  vec3 color = mix(vec3(0.020, 0.012, 0.012), vec3(0.47, 0.06, 0.125), smoothstep(0.0, 0.55, light));
  color = mix(color, vec3(0.918, 0.157, 0.271), smoothstep(0.4, 1.05, light));

  if (quiet < 0.5) {
    // Color animation: patches of a second color drift through the light. The color itself
    // slowly cycles magenta -> warm orange -> magenta, so the red never looks the same twice.
    vec3 magenta = vec3(0.72, 0.08, 0.42);
    vec3 orange = vec3(1.0, 0.38, 0.16);
    vec3 accent = mix(magenta, orange, 0.5 + 0.5 * sin(time * 0.5));
    float wave = noise(uv * vec2(1.6, 2.2) + vec2(time * 0.14, -time * 0.09));
    // Only where there is light, and mostly on the right, so the text side stays calm
    float tint = smoothstep(0.3, 0.75, wave) * smoothstep(0.05, 0.45, light) * smoothstep(0.15, 0.8, uv.x);
    color = mix(color, accent, tint * 0.8);
  }

  // Tiny random offset per pixel hides visible steps in the dark gradient
  color += (hash(gl_FragCoord.xy) - 0.5) / 128.0;
  gl_FragColor = vec4(color, 1.0);
}
`

/** Slowly flowing red light with a glow that follows the mouse. `quiet` is the faint whole-page version. */
export default function GradientFlow({ className = '', quiet = false }: { className?: string; quiet?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas?.getContext('webgl', { antialias: false, powerPreference: 'low-power' })
    if (!canvas || !gl) return // no WebGL: the card's CSS gradient stays visible

    const program = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)
      if (!shader) return
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)

    // One big triangle that covers the whole canvas
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'position')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const sizeAt = gl.getUniformLocation(program, 'size')
    const timeAt = gl.getUniformLocation(program, 'time')
    const pointerAt = gl.getUniformLocation(program, 'pointer')
    const presenceAt = gl.getUniformLocation(program, 'presence')
    gl.uniform1f(gl.getUniformLocation(program, 'quiet'), quiet ? 1 : 0)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let last = 0
    let time = 12 // start at a good-looking moment
    // Where the mouse is (target) and where the light is (current): the light glides after the mouse
    const target = { x: 0.5, y: 0.5, presence: 0 }
    const current = { ...target }

    const draw = () => {
      gl.uniform2f(sizeAt, canvas.width, canvas.height)
      gl.uniform1f(timeAt, time)
      gl.uniform2f(pointerAt, current.x, current.y)
      gl.uniform1f(presenceAt, current.presence)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (skipFrame(now, last)) return
      // No flashes or fast movement, so reduced motion gets the same drift at a third of the speed
      const seconds = Math.min(now - last, 50) / 1000
      time += seconds * (reduced.matches ? 0.35 : 1)
      last = now
      const ease = 1 - Math.exp(-seconds * 5) // same speed on 60 Hz and 144 Hz screens
      current.x += (target.x - current.x) * ease
      current.y += (target.y - current.y) * ease
      current.presence += (target.presence - current.presence) * ease * 0.6
      draw()
    }

    // Listens on the window because the text sits on top of the canvas. Touch is ignored: there is no hover.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const box = canvas.getBoundingClientRect()
      const x = (e.clientX - box.left) / box.width
      const y = 1 - (e.clientY - box.top) / box.height
      const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1
      target.presence = inside ? 1 : 0
      if (!inside) return
      target.x = x
      target.y = y
      // Coming in from outside: start at the mouse instead of flying across the hero
      if (current.presence < 0.02) {
        current.x = x
        current.y = y
      }
    }
    const onLeave = () => {
      target.presence = 0
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)

    // Half resolution is plenty for such a soft image, and costs a quarter of the work
    const resize = new ResizeObserver(() => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth / 2))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight / 2))
      gl.viewport(0, 0, canvas.width, canvas.height)
      draw()
    })
    // Stop completely while the canvas is off screen
    const onScreen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(loop)
    })
    resize.observe(canvas)
    onScreen.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      resize.disconnect()
      onScreen.disconnect()
    }
  }, [quiet])

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none ${className}`} />
}
