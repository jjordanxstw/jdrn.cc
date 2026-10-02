// 1-bit sculpture: a dithered "develop" on load, then a magnifying loupe on hover.
//
// Both bitmaps are 1-bit PNGs (ink = opaque, paper = transparent). The canvas backing store is
// 2× the low-res bitmap, so one low-res pixel = 2×2 backing pixels and one high-res pixel = 1.
// Inside the lens the high-res bitmap is shown at 2× magnification, so the grain stays the same
// size while the detail doubles: "look closer and there is more".

const LENS = 56 // lens radius, in low-res pixels
const EDGE = 8 // dithered falloff band at the lens edge
const DEVELOP_MS = 600

// 8×8 Bayer matrix, normalized to (0, 1)
const BAYER = (() => {
  const m = [0, 2, 3, 1]
  const out = new Float32Array(64)
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 8; x++) {
      let v = 0
      for (let bit = 0; bit < 3; bit++) {
        const i = (((y >> bit) & 1) << 1) | ((x >> bit) & 1)
        v = v * 4 + m[i]
      }
      out[y * 8 + x] = (v + 0.5) / 64
    }
  return out
})()
const bayer = (x: number, y: number) => BAYER[(y & 7) * 8 + (x & 7)]

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

function inkRGB(): [number, number, number] {
  const hex = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim()
  const m = /^#?([0-9a-f]{6})$/i.exec(hex)
  if (!m) return [0, 0, 0]
  const n = parseInt(m[1], 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

async function bits(img: HTMLImageElement) {
  await img.decode()
  const c = document.createElement('canvas')
  c.width = img.naturalWidth
  c.height = img.naturalHeight
  const ctx = c.getContext('2d', { willReadFrequently: true })
  if (!ctx) throw new Error('2d context unavailable')
  ctx.drawImage(img, 0, 0)
  const { data } = ctx.getImageData(0, 0, c.width, c.height)
  const out = new Uint8Array(c.width * c.height)
  for (let i = 0; i < out.length; i++) out[i] = data[i * 4 + 3] > 127 ? 1 : 0
  return { w: c.width, h: c.height, on: out }
}

function loadImage(src: string) {
  const img = new Image()
  img.src = src
  return img
}

export function mountLoupe(frame: HTMLElement) {
  const img = frame.querySelector('img')
  const canvas = frame.querySelector('canvas')
  const ctx = canvas?.getContext('2d')
  if (!img || !canvas || !ctx) return

  let lo: Awaited<ReturnType<typeof bits>> | null = null
  let hi: Awaited<ReturnType<typeof bits>> | null = null
  let hiLoading: Promise<void> | null = null
  let frameData: ImageData | null = null
  let base: Uint8ClampedArray | null = null
  let ink = inkRGB()
  let raf = 0
  let lens: { x: number; y: number } | null = null
  let dirty: [number, number, number, number] | null = null

  async function loadLo() {
    lo ??= await bits(img!)
    // Resizing a canvas clears it, so only do it once.
    if (canvas!.width !== lo.w * 2) {
      canvas!.width = lo.w * 2
      canvas!.height = lo.h * 2
    }
    return lo
  }

  // The 2× base layer is only needed by the loupe, so it is built on first hover, not on load.
  async function ensureLo() {
    const l = await loadLo()
    if (!frameData) {
      frameData = ctx!.createImageData(canvas!.width, canvas!.height)
      paintBase()
    }
    return l
  }

  function paintBase() {
    if (!lo || !frameData) return
    const W = canvas!.width
    base = new Uint8ClampedArray(frameData.data.length)
    for (let Y = 0; Y < canvas!.height; Y++)
      for (let X = 0; X < W; X++) {
        if (!lo.on[(Y >> 1) * lo.w + (X >> 1)]) continue
        const i = (Y * W + X) * 4
        base[i] = ink[0]
        base[i + 1] = ink[1]
        base[i + 2] = ink[2]
        base[i + 3] = 255
      }
    frameData.data.set(base)
  }

  function syncInk() {
    const next = inkRGB()
    if (next.join() === ink.join()) return
    ink = next
    paintBase()
    ctx!.putImageData(frameData!, 0, 0)
  }

  // ---- One-time develop: pixels appear in Bayer order --------------------------------------
  // Drawn at 1× on a small offscreen canvas, only newly revealed pixels per frame, then scaled
  // up without smoothing. Keeps every frame well under a millisecond of work.
  async function develop() {
    const l = await loadLo()
    const off = document.createElement('canvas')
    off.width = l.w
    off.height = l.h
    const octx = off.getContext('2d')
    if (!octx) return
    const small = octx.createImageData(l.w, l.h)
    const order: number[] = []
    for (let i = 0; i < l.on.length; i++) if (l.on[i]) order.push(i)
    order.sort((a, b) => bayer(a % l.w, (a / l.w) | 0) - bayer(b % l.w, (b / l.w) | 0))
    let shown = 0
    ctx!.imageSmoothingEnabled = false
    frame.dataset.active = ''
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / DEVELOP_MS)
      const target = Math.round((1 - Math.pow(1 - t, 2)) * order.length)
      for (; shown < target; shown++) {
        const i = order[shown] * 4
        small.data[i] = ink[0]
        small.data[i + 1] = ink[1]
        small.data[i + 2] = ink[2]
        small.data[i + 3] = 255
      }
      octx.putImageData(small, 0, 0)
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height)
      ctx!.drawImage(off, 0, 0, canvas!.width, canvas!.height)
      if (t < 1) requestAnimationFrame(step)
      else {
        frame.dataset.done = ''
        delete frame.dataset.active
      }
    }
    requestAnimationFrame(step)
  }

  // ---- Loupe -------------------------------------------------------------------------------
  function render() {
    raf = 0
    if (!lo || !hi || !frameData || !base) return
    const W = canvas!.width
    const H = canvas!.height
    const px = frameData.data

    // restore last lens area from the base layer
    if (dirty) {
      const [x0, y0, x1, y1] = dirty
      for (let Y = y0; Y < y1; Y++) {
        const s = (Y * W + x0) * 4
        px.set(base.subarray(s, (Y * W + x1) * 4), s)
      }
    }
    if (!lens) {
      if (dirty)
        ctx!.putImageData(
          frameData,
          0,
          0,
          dirty[0],
          dirty[1],
          dirty[2] - dirty[0],
          dirty[3] - dirty[1],
        )
      dirty = null
      return
    }

    const { x: cx, y: cy } = lens // low-res pixel units
    const R = LENS
    const x0 = Math.max(0, Math.floor((cx - R) * 2))
    const y0 = Math.max(0, Math.floor((cy - R) * 2))
    const x1 = Math.min(W, Math.ceil((cx + R) * 2))
    const y1 = Math.min(H, Math.ceil((cy + R) * 2))

    for (let Y = y0; Y < y1; Y++)
      for (let X = x0; X < x1; X++) {
        const ox = X / 2 - cx
        const oy = Y / 2 - cy
        const d = Math.hypot(ox, oy)
        if (d >= R) continue
        if (d > R - EDGE && (R - d) / EDGE < bayer(X, Y)) continue
        // magnified 2×: source = cursor + offset/2, in high-res pixels = 2·cursor + offset
        const hx = Math.floor(2 * cx + ox)
        const hy = Math.floor(2 * cy + oy)
        const on = hx >= 0 && hy >= 0 && hx < hi.w && hy < hi.h && hi.on[hy * hi.w + hx]
        const i = (Y * W + X) * 4
        px[i] = ink[0]
        px[i + 1] = ink[1]
        px[i + 2] = ink[2]
        px[i + 3] = on ? 255 : 0
      }

    const ux0 = Math.min(x0, dirty?.[0] ?? x0)
    const uy0 = Math.min(y0, dirty?.[1] ?? y0)
    const ux1 = Math.max(x1, dirty?.[2] ?? x1)
    const uy1 = Math.max(y1, dirty?.[3] ?? y1)
    ctx!.putImageData(frameData, 0, 0, ux0, uy0, ux1 - ux0, uy1 - uy0)
    dirty = [x0, y0, x1, y1]
  }

  function schedule() {
    if (!raf) raf = requestAnimationFrame(render)
  }

  function ensureHi() {
    hiLoading ??= (async () => {
      await ensureLo()
      hi = await bits(loadImage(frame.dataset.hi!))
    })()
    return hiLoading
  }

  if (finePointer()) {
    frame.addEventListener('pointerenter', async () => {
      await ensureHi()
      syncInk()
      ctx.putImageData(frameData!, 0, 0)
      frame.dataset.active = ''
    })
    frame.addEventListener('pointermove', (e) => {
      const rect = frame.getBoundingClientRect()
      const scale = rect.width / (lo?.w ?? 360)
      lens = { x: (e.clientX - rect.left) / scale, y: (e.clientY - rect.top) / scale }
      schedule()
    })
    frame.addEventListener('pointerleave', () => {
      lens = null
      schedule()
      delete frame.dataset.active
    })
  }

  if (reducedMotion()) {
    frame.dataset.done = ''
    return
  }
  const run = () =>
    develop().catch(() => {
      frame.dataset.done = ''
      delete frame.dataset.active
    })
  if (img.complete) void run()
  else img.addEventListener('load', () => void run(), { once: true })
}
