import { writeFileSync } from 'node:fs'
import sharp from 'sharp'

// Mismo dibujo que el componente Stork de src/components/ui.tsx.
const MARK = `<path d="M27 84C27 66 33 57 41 50c6-6 5-13 7-19 3-10 13-15 22-12 8 3 11 10 10 16L62 43c-7 6-6 13-5 21 1 8 0 14-2 20z" fill="#fff"/>
<path d="M73 24l21 25-31-9z" fill="#f29a1f"/>
<path d="M27 84c1-13 7-22 18-28-3 11-1 20 3 28z" fill="#f29a1f"/>
<circle cx="65" cy="29" r="3.4" fill="#163d32"/>`

const svg = (scale, radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">
<rect width="100" height="100" rx="${radius}" fill="#163d32"/>
<g transform="translate(50 50) scale(${scale}) translate(-50 -50)">${MARK}</g></svg>`

const out = (name) => new URL(`../public/icons/${name}`, import.meta.url)
writeFileSync(out('icon.svg'), svg(1, 24))
const png = (size, scale, radius) => sharp(Buffer.from(svg(scale, radius))).resize(size, size).png().toBuffer()
for (const [name, size, scale, radius] of [
  ['icon-192.png', 192, 1, 24],
  ['icon-512.png', 512, 1, 24],
  ['maskable-512.png', 512, 0.74, 0],
  ['apple-touch-icon.png', 180, 0.9, 0],
]) {
  writeFileSync(out(name), await png(size, scale, radius))
}
// Icono de Windows para el acceso directo: un .ico que envuelve un PNG de 256 px.
const image = await png(256, 1, 24)
const head = Buffer.alloc(22)
head.writeUInt16LE(1, 2)
head.writeUInt16LE(1, 4)
head.writeUInt16LE(1, 10)
head.writeUInt16LE(32, 12)
head.writeUInt32LE(image.length, 14)
head.writeUInt32LE(22, 18)
writeFileSync(out('amberlingo.ico'), Buffer.concat([head, image]))
console.log('iconos generados')
