// Turns company logos into single-colour alpha masks (public/logos/*.png) so they render in the
// site's ink colour via CSS `mask`, in both themes. Sources are the companies' own public site
// assets; marks belong to their owners and are shown only to identify where I worked.
//
// Usage: node scripts/logos.mjs <dir-with-downloaded-sources>

import sharp from 'sharp'

const dir = process.argv[2]
if (!dir) throw new Error('Pass the folder that holds the downloaded source logos')

const SIZE = 128
const PAD = 16

// Each source needs a different rule for "which pixels are the mark".
const sources = {
  solveserve: { file: 'solveserve.png', ink: (r, g, b) => 255 - (r + g + b) / 3 > 60 },
  stream: { file: 'stream.png', ink: (r, g, b, a) => a > 40 },
  // The wordmark is "Index" (yellow) + "livingmall" (black); the yellow word is the brand mark.
  index: {
    pad: 4,
    file: 'index-wordmark.png',
    ink: (r, g, b, a) => a > 40 && r > 180 && g > 120 && b < 110,
  },
}

for (const [name, { file, ink, pad = PAD }] of Object.entries(sources)) {
  const { data, info } = await sharp(`${dir}/${file}`)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(info.width * info.height * 4)
  for (let i = 0; i < info.width * info.height; i++) {
    const [r, g, b, a] = data.subarray(i * 4, i * 4 + 4)
    out[i * 4 + 3] = ink(r, g, b, a) ? 255 : 0
  }
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 1 })
    .resize(SIZE - pad * 2, SIZE - pad * 2, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .extend({
      top: pad,
      bottom: pad,
      left: pad,
      right: pad,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png({ compressionLevel: 9 })
    .toFile(`public/logos/${name}.png`)
  console.log(`public/logos/${name}.png`)
}
