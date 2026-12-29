import { writeFileSync } from 'node:fs'
import sharp from 'sharp'

const svg = (scale, radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">
<rect width="100" height="100" rx="${radius}" fill="#e8890c"/>
<g transform="translate(50 50) scale(${scale}) translate(-55 -56)">
<path d="M22 70c2-19 17-26 33-22l3-16c1-12 18-14 21-3 2 9-7 11-8 20-1 8 3 14-3 24-8 12-36 13-46-3z" fill="#fff" stroke="#2b2620" stroke-width="2.5"/>
<path d="M22 70c9-9 23-12 36-8-6 11-22 17-36 8z" fill="#2b2620"/>
<path d="M77 27l19 9-20 0z" fill="#c8332a"/>
<circle cx="70" cy="26" r="2.8" fill="#2b2620"/>
<path d="M44 82v12m14-13v13" stroke="#c8332a" stroke-width="3.5" stroke-linecap="round"/>
</g></svg>`

const out = (name) => new URL(`../public/icons/${name}`, import.meta.url)
writeFileSync(out('icon.svg'), svg(0.95, 22))
for (const [name, size, scale, radius] of [
  ['icon-192.png', 192, 0.95, 22],
  ['icon-512.png', 512, 0.95, 22],
  ['maskable-512.png', 512, 0.72, 0],
  ['apple-touch-icon.png', 180, 0.88, 0],
]) {
  writeFileSync(out(name), await sharp(Buffer.from(svg(scale, radius))).resize(size, size).png().toBuffer())
}
console.log('iconos generados')
