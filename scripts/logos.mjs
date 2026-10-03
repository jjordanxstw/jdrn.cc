// Prepares company and university logos (public/logos/*.png) in their real colours.
// Sources are each organisation's own public site assets; marks belong to their owners and are
// shown only to identify where I worked or studied. They render on a fixed white plate
// (CompanyLogo.astro), the background these logos were designed for, in both themes.
//
// Usage: npm run assets:logos -- <dir-with-downloaded-sources>
//   solveserve.png       https://solveserve.group/SolveServe_Light.png
//   stream.png           https://www.stream.co.th/wp-content/uploads/2024/06/cropped-favicon-192x192.png
//   index-wordmark.png   https://www.indexlivingmall.com/static/images/logo-2x_1-jKE.png
//   chula.webp           https://web-cdn.chula.ac.th/web-dev/2026/07/favicon-1-300x300.webp

import sharp from 'sharp'

const dir = process.argv[2]
if (!dir) throw new Error('Pass the folder that holds the downloaded source logos')

const MAX = 160 // longest side of the output: sharp at 3× density on an 88×48 plate

const sources = {
  solveserve: 'solveserve.png',
  stream: 'stream.png',
  index: 'index-wordmark.png',
  chula: 'chula.webp',
}

for (const [name, file] of Object.entries(sources)) {
  // Trim the margin (white or transparent) so every mark is sized by its own artwork,
  // then make near-white pixels transparent so the plate shows through cleanly.
  const trimmed = await sharp(`${dir}/${file}`)
    .ensureAlpha()
    .trim({ threshold: 12 }) // trims whatever the corner colour is: white or transparent
    .resize(MAX, MAX, { fit: 'inside', withoutEnlargement: true })
    .raw()
    .toBuffer({ resolveWithObject: true })
  const { data, info } = trimmed
  for (let i = 0; i < data.length; i += 4) {
    if (data[i] > 245 && data[i + 1] > 245 && data[i + 2] > 245) data[i + 3] = 0
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png({ compressionLevel: 9, palette: true, quality: 92, effort: 10 })
    .toFile(`public/logos/${name}.png`)
  console.log(`public/logos/${name}.png  ${info.width}×${info.height}`)
}
