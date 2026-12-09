// Converts every PNG/JPG in public/assets into a WebP next to it.
// Run after you add or replace images:  npm run images
import sharp from 'sharp'
import { readdir } from 'node:fs/promises'
import path from 'node:path'

const dir = path.resolve('public/assets')

// Max width per file-name prefix (keeps big promo posts light). Others keep their size.
const maxWidth = [
  ['promo-', 720],
  ['logo-dark', 512],
  ['site-', 1280],
  ['og-image', 1200],
  ['tapsy-card', 1050],
]

const files = (await readdir(dir)).filter((f) => /\.(png|jpe?g)$/i.test(f))
for (const file of files) {
  const src = path.join(dir, file)
  const out = path.join(dir, file.replace(/\.(png|jpe?g)$/i, '.webp'))
  const width = maxWidth.find(([prefix]) => file.startsWith(prefix))?.[1]
  let img = sharp(src)
  if (width) img = img.resize({ width, withoutEnlargement: true })
  const info = await img.webp({ quality: 82, effort: 5 }).toFile(out)
  console.log(`${file} -> ${path.basename(out)} (${Math.round(info.size / 1024)} KB)`)
}

// Apple touch icon from the dark logo
await sharp(path.join(dir, 'logo-dark.png')).resize(180, 180).png().toFile(path.resolve('public/apple-touch-icon.png'))
console.log('apple-touch-icon.png written')
