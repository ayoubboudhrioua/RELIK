// Turns a photograph into an archive cut-out: plain background removed,
// empty margins trimmed, at most 1200 px, saved as WebP with transparency.
//   npm run cut-out -- photo.jpg public/images/objects/name.webp [options]
//
//   --tolerance 30     how far a pixel may be from the background colour (0-441) and still be removed
//   --crop x,y,w,h     keep only this part of the photo first (in pixels of the original)
//   --erode 1          trim this many pixels off the edge, to remove a coloured fringe
//   --holes x,y;x,y    also empty enclosed areas (inside a strap or a handle), given one point in each,
//                      in pixels of the original
//   --path "M0 0L..."  keep only what is inside this hand-traced outline (an SVG path in pixels of the
//                      original), for a shadow too close in colour to the device
//
// A photo that is already transparent is only trimmed and resized.
// Only use photographs with a licence that allows changes, and add the author
// to src/data/credits.js. Run `npm run images` afterwards.
//
// How it works: starting from the borders, the background spreads to every
// neighbour close to the background colour. White areas inside the device are
// safe as long as a darker edge closes them off. Always check the result at
// 400 % on a light and a dark background: a white device on white paper can lose its edge.
import sharp from 'sharp'

const [input, output, ...rest] = process.argv.slice(2)
if (!input || !output) {
  console.error(
    'Usage: npm run cut-out -- photo.jpg output.webp [--tolerance 30] [--crop x,y,w,h] [--erode 1] [--holes x,y;x,y] [--path "M..."]',
  )
  process.exit(1)
}

function option(name, fallback) {
  const index = rest.indexOf(`--${name}`)
  return index === -1 ? fallback : rest[index + 1]
}

const tolerance = Number(option('tolerance', 30))
const erode = Number(option('erode', 1))
const crop = option('crop', null)?.split(',').map(Number)
const outline = option('path', null)
const holes = (option('holes', '') || '')
  .split(';')
  .filter(Boolean)
  .map((point) => point.split(',').map(Number))

const MAX_SIDE = 1200

let photo = sharp(input).rotate()
if (crop) photo = photo.extract({ left: crop[0], top: crop[1], width: crop[2], height: crop[3] })
const cropped = await photo.png().toBuffer()
const { width: originalWidth, height: originalHeight } = await sharp(cropped).metadata()

// Work at twice the final size: edges come out smooth when the result is scaled down.
const workSide = 2 * Math.min(MAX_SIDE, Math.max(originalWidth, originalHeight))

const { data, info } = await sharp(cropped)
  .resize({ width: workSide, height: workSide, fit: 'inside' })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })
const { width, height } = info

const corners = [0, width - 1, (height - 1) * width, height * width - 1]
const alreadyTransparent = corners.every((i) => data[i * 4 + 3] < 10)

if (!alreadyTransparent) removeBackground()
if (outline) await keepInside(outline)

// Trims the transparent margins, then scales down.
const { data: trimmed, info: size } = await sharp(data, { raw: { width, height, channels: 4 } })
  .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 8 })
  .png()
  .toBuffer({ resolveWithObject: true })
const finalSide = Math.min(MAX_SIDE, Math.round(Math.max(size.width, size.height) / 2))
const result = await sharp(trimmed)
  .resize({ width: finalSide, height: finalSide, fit: 'inside' })
  .webp({ quality: 82, alphaQuality: 90, effort: 6, smartSubsample: true })
  .toFile(output)
console.log(
  `${output}: ${result.width} x ${result.height}, ${Math.round(result.size / 1024)} KB` +
    (alreadyTransparent ? ' (was already transparent)' : ''),
)

function removeBackground() {
  // The background colour is the median of the border pixels, so a cable or a shadow touching it does not matter.
  const border = []
  for (let x = 0; x < width; x++) border.push(x, (height - 1) * width + x)
  for (let y = 0; y < height; y++) border.push(y * width, y * width + width - 1)
  const median = [0, 1, 2].map((c) => {
    const values = border.map((i) => data[i * 4 + c]).sort((a, b) => a - b)
    return values[values.length >> 1]
  })
  const distance = (i) => Math.hypot(data[i * 4] - median[0], data[i * 4 + 1] - median[1], data[i * 4 + 2] - median[2])

  const outside = new Uint8Array(width * height)
  const stack = []
  const visit = (i) => {
    if (outside[i] || distance(i) > tolerance) return
    outside[i] = 1
    stack.push(i)
  }
  border.forEach(visit)
  const scale = width / originalWidth
  for (const [x, y] of holes) {
    const left = x - (crop?.[0] ?? 0)
    const top = y - (crop?.[1] ?? 0)
    visit(Math.round(top * scale) * width + Math.round(left * scale))
  }
  while (stack.length) {
    const i = stack.pop()
    const x = i % width
    if (x > 0) visit(i - 1)
    if (x < width - 1) visit(i + 1)
    if (i >= width) visit(i - width)
    if (i < width * (height - 1)) visit(i + width)
  }

  for (let n = 0; n < erode; n++) {
    const grown = []
    for (let i = 0; i < outside.length; i++) {
      if (outside[i]) continue
      const x = i % width
      if ((x > 0 && outside[i - 1]) || (x < width - 1 && outside[i + 1]) || outside[i - width] || outside[i + width])
        grown.push(i)
    }
    for (const i of grown) outside[i] = 1
  }

  keepLargestParts(outside)
  for (let i = 0; i < outside.length; i++) if (outside[i]) data[i * 4 + 3] = 0
}

// Dust and noise leave small islands behind: anything under 0.5 % of the biggest part goes.
function keepLargestParts(outside) {
  const part = new Int32Array(outside.length)
  const sizes = [0]
  for (let start = 0; start < outside.length; start++) {
    if (outside[start] || part[start]) continue
    const id = sizes.length
    let size = 0
    const stack = [start]
    part[start] = id
    while (stack.length) {
      const i = stack.pop()
      size++
      const x = i % width
      const neighbours = [x > 0 ? i - 1 : -1, x < width - 1 ? i + 1 : -1, i - width, i + width]
      for (const next of neighbours) {
        if (next < 0 || next >= outside.length || outside[next] || part[next]) continue
        part[next] = id
        stack.push(next)
      }
    }
    sizes.push(size)
  }
  const smallest = Math.max(...sizes) * 0.005
  for (let i = 0; i < outside.length; i++) if (!outside[i] && sizes[part[i]] < smallest) outside[i] = 1
}

async function keepInside(path) {
  const [x, y, w, h] = crop ?? [0, 0, originalWidth, originalHeight]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="none"><path d="${path}"/></svg>`
  const mask = await sharp(Buffer.from(svg)).ensureAlpha().extractChannel(3).raw().toBuffer()
  for (let i = 0; i < mask.length; i++) data[i * 4 + 3] = Math.min(data[i * 4 + 3], mask[i])
}
