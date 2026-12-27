/**
 * Makes every size of every photo ahead of time, so visitors never wait for resizing.
 *
 * To change a photo: replace the file in /photos (keep the name), then run `pnpm photos`.
 */
import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const WIDTHS = [160, 320, 640, 960, 1280, 1920] // keep in step with next.config.js
const SOURCE = 'photos'
const OUTPUT = 'public/photos'

await rm(OUTPUT, { recursive: true, force: true })
await mkdir(OUTPUT, { recursive: true })

const files = (await readdir(SOURCE)).filter((file) => /\.(jpe?g|png|webp)$/i.test(file)).sort()

const entries = await Promise.all(
  files.map(async (file) => {
    const input = await readFile(path.join(SOURCE, file))
    const name = path.parse(file).name
    // The hash changes with the photo, so browsers can safely keep each file for a year
    const hash = createHash('sha256').update(input).digest('hex').slice(0, 8)
    const { width, height, hasAlpha } = await sharp(input).metadata()

    await Promise.all(
      WIDTHS.map((size) =>
        sharp(input)
          .resize({ width: size, withoutEnlargement: true })
          .webp({ quality: width < 1000 ? 82 : 72, effort: 6 })
          .toFile(path.join(OUTPUT, `${name}.${hash}-${size}.webp`))
      )
    )

    const photo = { src: `/photos/${name}.${hash}`, width, height }
    if (!hasAlpha) {
      const tiny = await sharp(input).resize({ width: 12 }).webp({ quality: 50 }).toBuffer()
      photo.blurDataURL = `data:image/webp;base64,${tiny.toString('base64')}`
    }
    return [name, photo]
  })
)

await writeFile('lib/photos.json', JSON.stringify(Object.fromEntries(entries), null, 2) + '\n')
console.log(`${files.length} photos, ${files.length * WIDTHS.length} files written to ${OUTPUT}`)
