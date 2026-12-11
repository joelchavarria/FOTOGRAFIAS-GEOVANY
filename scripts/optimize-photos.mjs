import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { collections, homePhotos, photoUrl } from '../src/lib/photos.ts'
import { services } from '../src/lib/services.ts'

const covers = Object.values(services).map(service => service.cover)
const fullWidth = new Set([homePhotos.hero, homePhotos.contact])
const photos = [...new Set([
  ...Object.values(homePhotos),
  ...covers,
  ...collections.flatMap(collection => [collection.cover, ...collection.photos]),
])].sort()
const output = new URL('../public/photos/', import.meta.url)
const manifest = new URL('../src/lib/photo-assets.json', import.meta.url)

await mkdir(output, { recursive: true })

async function optimize(path) {
  const response = await fetch(photoUrl(path), { signal: AbortSignal.timeout(15000) })
  if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`)

  const source = Buffer.from(await response.arrayBuffer())
  const metadata = await sharp(source).metadata()
  const sourceWidth = metadata.autoOrient.width
  const targets = fullWidth.has(path) ? [560, 1040, 1600] : [480, 960]
  const widths = [...new Set(targets.map(width => Math.min(width, sourceWidth)))]

  const encoded = await Promise.all(widths.map(async width => {
    const { data, info } = await sharp(source)
      .autoOrient()
      .resize({ width, withoutEnlargement: true })
      .avif({ quality: 47, effort: 5, chromaSubsampling: '4:2:0' })
      .toBuffer({ resolveWithObject: true })
    return { width: info.width, data }
  }))

  const hash = createHash('sha256').update(path)
  for (const { data } of encoded) hash.update(data)
  const file = hash.digest('hex').slice(0, 14)
  await Promise.all(encoded.map(({ width, data }) => writeFile(new URL(`${file}-${width}.avif`, output), data)))

  return { path, data: { file, widths: encoded.map(item => item.width) }, sourceBytes: source.length,
    sizes: encoded.map(({ width, data }) => [width, data.length]) }
}

const results = []
for (let start = 0; start < photos.length; start += 4) {
  results.push(...await Promise.all(photos.slice(start, start + 4).map(optimize)))
}

const assets = Object.fromEntries(results.map(({ path, data }) => [path, data]))
await writeFile(manifest, JSON.stringify(assets, null, 2) + '\n')

const sourceBytes = results.reduce((total, item) => total + item.sourceBytes, 0)
const thumbnailBytes = results.reduce((total, item) => total + item.sizes[0][1], 0)
const assetBytes = results.reduce((total, item) => total + item.sizes.reduce((sum, [, bytes]) => sum + bytes, 0), 0)
const hero = results.find(result => result.path === homePhotos.hero)
console.log(JSON.stringify({ photos: results.length, sourceBytes, thumbnailBytes, assetBytes, hero }, null, 2))
