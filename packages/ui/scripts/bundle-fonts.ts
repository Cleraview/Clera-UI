import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const source = path.join(rootDir, 'src/styles/satoshi.css')
const fontsDir = path.join(rootDir, 'src/assets/fonts')
const SOURCE_URL = /url\((['"])\.\.\/assets\/fonts\/([^'"]+)\1\)/g

const css = fs.readFileSync(source, 'utf-8')
const fonts = [...css.matchAll(SOURCE_URL)].map(match => match[2])

if (fonts.length === 0) {
  throw new Error('satoshi.css does not reference any font in src/assets/fonts')
}

for (const format of ['es', 'lib']) {
  const outDir = path.join(rootDir, 'dist', format)
  fs.mkdirSync(path.join(outDir, 'fonts'), { recursive: true })
  for (const font of fonts) {
    fs.copyFileSync(path.join(fontsDir, font), path.join(outDir, 'fonts', font))
  }
  fs.writeFileSync(
    path.join(outDir, 'satoshi.css'),
    css.replace(SOURCE_URL, "url('./fonts/$2')")
  )
}

console.log(
  `Copied satoshi.css and ${fonts.length} fonts to dist/es and dist/lib`
)
