import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const locales = ['es', 'en']
const lines = []

for (const locale of locales) {
  const file = resolve(root, `src/data/content/${locale}.ts`)
  const mod = await import(pathToFileURL(file).href)
  const content = mod[locale]

  lines.push(
    JSON.stringify({
      _id: `siteContent-${locale}`,
      _type: 'siteContent',
      locale,
      ...content,
    }),
  )
}

const out = resolve(root, 'studio/seed/siteContent.ndjson')
await mkdir(dirname(out), { recursive: true })
await writeFile(out, `${lines.join('\n')}\n`)

console.log(`Generado ${out} con ${lines.length} documentos (${locales.join(', ')}).`)
