// The width and height of every photograph, measured by `npm run images`
// (tools/optimise-images.mjs). Spread them on an <img>:
//   <img src={`/images/${file}`} {...imageSize(file)} alt="" />
// so the browser reserves the right space before the photo arrives.
import sizes from './image-sizes.json'

export function imageSize(file) {
  const size = sizes[file]
  return size ? { width: size[0], height: size[1] } : {}
}
