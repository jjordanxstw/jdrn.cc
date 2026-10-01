// Builds the 1-bit sculpture used in the hero.
//
// Source: Augustus Saint-Gaudens, "Victory" (1892–1903), The Metropolitan Museum of Art,
// accession 17.90.1. The work is in the public domain and The Met releases this image
// under CC0 (Open Access, isPublicDomain: true). https://www.metmuseum.org/art/collection/search/12019
//
// Output (public/sculpture/):
//   victory-1bit.png      low-res Atkinson dither — the static image every visitor gets
//   victory-1bit@2x.png   2x-res dither — loaded lazily by the magnifying loupe (pointer devices)
// Ink pixels are opaque black, paper pixels transparent, so CSS/canvas can recolor per theme.
//
// Usage: npm run assets:sculpture

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import sharp from 'sharp'

const SOURCE_URL = 'https://images.metmuseum.org/CRDImages/ad/original/DT2570.jpg'
const CACHE = '.cache/victory.jpg'
const OUT = 'public/sculpture'

// Crop (original pixels, 2978×3722): head, wing, palm and drapery — 3:4 portrait.
const CROP = { left: 763, top: 540, width: 2085, height: 2780 }
const BASE = { width: 360, height: 480 } // dither resolution of the static image (shown 1:1)

// Tone curve: background (≈188–210) clips to paper; deep shadows clip to ink.
const BLACK = 28
const WHITE = 182
const GAMMA = 1.15

async function source() {
  if (!existsSync(CACHE)) {
    const res = await fetch(SOURCE_URL)
    if (!res.ok) throw new Error(`Download failed: ${res.status} ${SOURCE_URL}`)
    await mkdir('.cache', { recursive: true })
    await writeFile(CACHE, Buffer.from(await res.arrayBuffer()))
  }
  return readFile(CACHE)
}

async function grayscale(input, width, height) {
  const { data } = await sharp(input)
    .extract(CROP)
    .grayscale()
    .resize(width, height, { kernel: 'lanczos3' })
    .raw()
    .toBuffer({ resolveWithObject: true })
  const out = new Float32Array(width * height)
  for (let i = 0; i < out.length; i++) {
    const v = Math.min(1, Math.max(0, (data[i] - BLACK) / (WHITE - BLACK)))
    out[i] = Math.pow(v, GAMMA)
  }
  return out
}

// Atkinson: diffuses 6/8 of the error, so highlights stay clean paper.
function atkinson(gray, width, height) {
  const g = Float32Array.from(gray)
  const ink = new Uint8Array(width * height)
  const spread = [
    [1, 0],
    [2, 0],
    [-1, 1],
    [0, 1],
    [1, 1],
    [0, 2],
  ]
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x
      const on = g[i] < 0.5
      ink[i] = on ? 1 : 0
      const err = (g[i] - (on ? 0 : 1)) / 8
      for (const [dx, dy] of spread) {
        const nx = x + dx
        const ny = y + dy
        if (nx >= 0 && nx < width && ny < height) g[ny * width + nx] += err
      }
    }
  }
  return ink
}

async function writeBitmap(file, ink, width, height) {
  const rgba = Buffer.alloc(width * height * 4)
  for (let i = 0; i < ink.length; i++) rgba[i * 4 + 3] = ink[i] ? 255 : 0
  await sharp(rgba, { raw: { width, height, channels: 4 } })
    .png({ palette: true, colours: 2, compressionLevel: 9, effort: 10 })
    .toFile(file)
}

const input = await source()
await mkdir(OUT, { recursive: true })

for (const scale of [1, 2]) {
  const width = BASE.width * scale
  const height = BASE.height * scale
  const ink = atkinson(await grayscale(input, width, height), width, height)
  const file = `${OUT}/victory-1bit${scale === 1 ? '' : '@2x'}.png`
  await writeBitmap(file, ink, width, height)
  const coverage = ink.reduce((a, b) => a + b, 0) / ink.length
  console.log(`${file}  ${width}×${height}  ink ${(coverage * 100).toFixed(1)}%`)
}
