import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const stylesDir = path.join(rootDir, 'src/styles')
const fontsDir = path.join(rootDir, 'src/assets/fonts')
const SOURCE_URL = /url\((['"])\.\.\/assets\/fonts\/([^'"]+)\1\)/g
const STYLESHEETS = ['satoshi.css', 'jetbrains-mono.css']

let copied = 0

for (const stylesheet of STYLESHEETS) {
  const css = fs.readFileSync(path.join(stylesDir, stylesheet), 'utf-8')
  const fonts = [...css.matchAll(SOURCE_URL)].map(match => match[2])

  if (fonts.length === 0) {
    throw new Error(`${stylesheet} does not reference any font in src/assets/fonts`)
  }

  for (const format of ['es', 'lib']) {
    const outDir = path.join(rootDir, 'dist', format)
    fs.mkdirSync(path.join(outDir, 'fonts'), { recursive: true })
    for (const font of fonts) {
      fs.copyFileSync(path.join(fontsDir, font), path.join(outDir, 'fonts', font))
    }
    fs.writeFileSync(
      path.join(outDir, stylesheet),
      css.replace(SOURCE_URL, "url('./fonts/$2')")
    )
  }

  copied += fonts.length
}

console.log(
  `Copied ${STYLESHEETS.join(', ')} and ${copied} fonts to dist/es and dist/lib`
)
