'use client'
// One grid of dots that lights up as an engine's logo. Another engine sends a ripple through the grid from the place it
// was picked at, and each dot changes as the ripple reaches it. This is a single canvas that draws only while a ripple is
// on its way: in between, and off screen, it does nothing. A pick during a ripple goes on from what the dots show then.
import { useEffect, useRef, type RefObject } from 'react'
import type { Engine } from '@/lib/site'

const N = 48 // dots along each side of a logo
const SPEED = 1.9 // how far the ripple gets in a millisecond, in px
const TURN = 360 // how long a dot takes to change, in ms
const FULL = 0.43 // the radius of a lit dot, as a part of the distance between two dots

// How much of each dot's square the logo covers. The files in public/logos are one path each; an engine without a logo
// shows its letters.
async function sample(e: Engine) {
  const c = document.createElement('canvas')
  c.width = c.height = N
  const x = c.getContext('2d', { willReadFrequently: true })!
  const svg = e.slug && (await fetch(`/logos/${e.slug}.svg`).then((r) => (r.ok ? r.text() : ''), () => ''))
  const path = svg && / d="([^"]+)"/.exec(svg)?.[1]
  if (path) {
    const side = +(/viewBox="0 0 ([\d.]+)/.exec(svg)?.[1] ?? 24), stroke = /stroke-width="([\d.]+)"/.exec(svg)
    x.scale(N / side, N / side)
    if (stroke) { x.lineWidth = +stroke[1]; x.stroke(new Path2D(path)) } else x.fill(new Path2D(path))
  } else {
    x.font = `800 ${N * 0.46}px ${getComputedStyle(document.body).fontFamily}`
    x.textAlign = 'center'; x.textBaseline = 'middle'
    x.fillText(e.mark ?? e.name, N / 2, N / 2 + 1, N)
  }
  const px = x.getImageData(0, 0, N, N).data
  return Float32Array.from({ length: N * N }, (_, i) => Math.sqrt(px[i * 4 + 3] / 255)) // as a radius
}
const samples = new Map<string, Promise<Float32Array>>()
const logo = (e: Engine) => samples.get(e.name) ?? samples.set(e.name, sample(e)).get(e.name)!

const rgb = (hex: string, white: number, alpha = 1) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${[n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * white)).join()},${alpha})`
}

type Ripple = { engine: Engine; x: number; y: number; began: number; ends: number }

export function Dots({ engine, from, className = '' }: { engine?: Engine; from: RefObject<HTMLElement | null>; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const show = useRef<(e: Engine) => void>(() => {})
  useEffect(() => {
    const cv = canvas.current!, ctx = cv.getContext('2d')!, rest = document.createElement('canvas') // rest: the unlit grid
    const calm = matchMedia('(prefers-reduced-motion: reduce)')
    let W = 0, H = 0, dpr = 1, pitch = 1, x0 = 0, y0 = 0 // x0, y0: the corner of the logo, which is in the middle
    let ripples: Ripple[] = [] // the logo follows the newest one, the others only run out
    let lit: Float32Array = new Float32Array(N * N)
    const old = new Float32Array(N * N), whose: Engine[] = [] // each dot before the newest ripple, and the engine it was lit for
    let by: Engine, wanted: Engine | undefined, frame = 0

    // How far a dot has changed, from 0 to 1, since a ripple reached it.
    const turned = (r: Ripple, x: number, y: number, t: number) => Math.min(1, Math.max(0, (t - r.began - Math.hypot(x - r.x, y - r.y) / SPEED) / TURN))
    // The radius of a dot of the logo: the old logo shrinks away as the new one grows. by: the engine it is lit for.
    const radius = (i: number, t: number) => {
      const r = ripples[ripples.length - 1], k = turned(r, x0 + ((i % N) + 0.5) * pitch, y0 + (Math.floor(i / N) + 0.5) * pitch, t), q = 1 - (1 - k) ** 3
      const a = old[i] * (1 - q), b = lit[i] * q * (1 + Math.sin(Math.PI * k) * 0.16)
      by = b >= a ? r.engine : whose[i]
      return Math.max(a, b)
    }
    const dot = (p: Path2D, x: number, y: number, r: number) => { p.moveTo(x + r, y); p.arc(x, y, r, 0, 7) }
    const shaded = (e: Engine) => {
      const g = ctx.createLinearGradient(x0, y0, x0 + N * pitch, y0 + N * pitch)
      g.addColorStop(0, rgb(e.color, 0.5)); g.addColorStop(0.6, e.color); g.addColorStop(1, rgb(e.color, 0.08))
      return g
    }
    const pool = (g: CanvasRenderingContext2D, color: string, alpha: number) => { // the grid and the ripples fade out before the edges
      const far = Math.max(W, H) * 0.56, p = g.createRadialGradient(W / 2, H / 2, far * 0.4, W / 2, H / 2, far)
      p.addColorStop(0, rgb(color, 0.2, alpha)); p.addColorStop(1, rgb(color, 0.2, 0))
      return p
    }

    const draw = () => {
      const t = performance.now()
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, cv.width, cv.height)
      ctx.drawImage(rest, 0, 0)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      for (const r of ripples) {
        if (t >= r.ends) continue
        const ring = new Path2D()
        for (let y = y0 % pitch - pitch / 2; y < H + pitch; y += pitch) for (let x = x0 % pitch - pitch / 2; x < W + pitch; x += pitch) {
          const k = turned(r, x, y, t)
          if (k > 0 && k < 1) dot(ring, x, y, Math.sin(Math.PI * k) * pitch * 0.17)
        }
        ctx.fillStyle = pool(ctx, r.engine.color, 0.6); ctx.fill(ring)
      }
      if (ripples.length) {
        const logos = new Map<Engine, Path2D>()
        for (let i = 0; i < lit.length; i++) {
          const r = lit[i] || old[i] ? radius(i, t) : 0
          if (r < 0.02) continue
          if (!logos.has(by)) logos.set(by, new Path2D())
          dot(logos.get(by)!, x0 + ((i % N) + 0.5) * pitch, y0 + (Math.floor(i / N) + 0.5) * pitch, r * pitch * FULL)
        }
        logos.forEach((p, e) => { ctx.fillStyle = shaded(e); ctx.fill(p) })
      }
      ripples = ripples.filter((r, n) => t < r.ends || n === ripples.length - 1)
      frame = ripples.some((r) => t < r.ends) ? requestAnimationFrame(draw) : 0
    }

    show.current = async (e) => {
      wanted = e
      const next = await logo(e), t = performance.now()
      if (wanted !== e || ripples.at(-1)?.engine === e) return
      if (ripples.length) for (let i = 0; i < old.length; i++) { old[i] = radius(i, t); whose[i] = by }
      const box = cv.getBoundingClientRect(), at = from.current?.getBoundingClientRect() ?? box
      const x = Math.min(W, Math.max(0, at.x + at.width / 2 - box.x)), y = Math.min(H, Math.max(0, at.y + at.height / 2 - box.y))
      lit = next
      ripples.push(calm.matches ? { engine: e, x, y, began: -1e6, ends: 0 } : { engine: e, x, y, began: t, ends: t + Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) / SPEED + TURN })
      if (!frame) draw()
    }

    const sized = new ResizeObserver(() => {
      W = cv.clientWidth; H = cv.clientHeight; dpr = Math.min(2, devicePixelRatio)
      cv.width = rest.width = Math.round(W * dpr); cv.height = rest.height = Math.round(H * dpr)
      pitch = Math.max(2, Math.floor((Math.min(W * 0.78, H * 0.8) / N) * dpr) / dpr) // whole pixels, so the dots are even
      x0 = Math.round((W - N * pitch) / 2); y0 = Math.round((H - N * pitch) / 2)
      const g = rest.getContext('2d')!
      g.scale(dpr, dpr)
      g.fillStyle = pool(g, '#dcdff0', 0.24)
      for (let y = y0 % pitch - pitch / 2; y < H; y += pitch) for (let x = x0 % pitch - pitch / 2; x < W; x += pitch) g.fillRect(x - 0.75, y - 0.75, 1.5, 1.5)
      if (!frame) draw()
    })
    sized.observe(cv)
    return () => { sized.disconnect(); cancelAnimationFrame(frame); wanted = undefined }
  }, [from])
  useEffect(() => { if (engine) show.current(engine) }, [engine])
  return <canvas ref={canvas} aria-hidden="true" className={className} />
}
