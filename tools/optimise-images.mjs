// Shrinks the photographs in public/images and records their sizes.
//   npm run images
//
// 1. Every photo is re-encoded as WebP (quality 78) and scaled down so its
//    longest side is at most 1200 px for object cut-outs (they are never shown
//    wider than about 600 CSS px, so 1200 px is still sharp on a 2x screen)
//    and 1600 px for context photographs. A file is only replaced when the
//    new one is at least 10 % smaller, so running the script twice changes nothing.
// 2. The width and height of every photo are written to src/data/image-sizes.json.
//    Components put them on <img width height> so the browser reserves the
//    right space before the photo arrives (no layout shift).
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = fileURLToPath(new URL('../', import.meta.url))
const imagesDir = join(root, 'public/images')
const sizesFile = join(root, 'src/data/image-sizes.json')

const LIMITS = { objects: 1200, photographs: 1600 }

let before = 0
let after = 0
const sizes = {}

for (const folder of Object.keys(LIMITS)) {
  for (const name of readdirSync(join(imagesDir, folder)).filter((file) => file.endsWith('.webp'))) {
    const file = join(imagesDir, folder, name)
    const original = readFileSync(file)
    before += original.length

    const smaller = await sharp(original)
      .resize({ width: LIMITS[folder], height: LIMITS[folder], fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 78, alphaQuality: 85, effort: 6, smartSubsample: true })
      .toBuffer()

    const keep = smaller.length < original.length * 0.9 ? smaller : original
    if (keep === smaller) writeFileSync(file, smaller)
    after += keep.length

    const { width, height } = await sharp(keep).metadata()
    sizes[`${folder}/${name}`] = [width, height]
    const kb = (bytes) => `${Math.round(bytes / 1024)} KB`
    console.log(`${relative(imagesDir, file).padEnd(36)} ${kb(original.length).padStart(7)} -> ${kb(keep.length)}`)
  }
}

writeFileSync(sizesFile, `${JSON.stringify(sizes, null, 2)}\n`)
const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MB`
console.log(`\nTotal: ${mb(before)} -> ${mb(after)} (${Math.round((1 - after / before) * 100)} % smaller)`)
console.log(`Sizes written to ${relative(root, sizesFile)} (${statSync(sizesFile).size} bytes)`)
