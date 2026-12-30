import fs from 'fs'
import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const entryFile = path.join(rootDir, 'src/styles/clera.css')
const outFile = path.join(rootDir, 'dist/es/tailwind.css')
const COMPONENTS_SOURCE = "@source './**/*.js';"
const IMPORT = /^@import\s+['"]([^'"]+)['"];[ \t]*$/gm

const resolveStylePackage = (name: string) => {
  const packageDir = path.join(rootDir, 'node_modules', name)
  const manifest = JSON.parse(
    fs.readFileSync(path.join(packageDir, 'package.json'), 'utf-8')
  )
  return path.join(packageDir, manifest.exports['.'].style)
}

const resolveStylesheet = (target: string, importer: string) => {
  if (target.startsWith('.'))
    return path.resolve(path.dirname(importer), target)
  if (target.endsWith('.css')) return createRequire(importer).resolve(target)
  return resolveStylePackage(target)
}

const inlineImports = (file: string): string =>
  fs
    .readFileSync(file, 'utf-8')
    .replace(IMPORT, (_, target: string) =>
      inlineImports(resolveStylesheet(target, file)).trim()
    )

const css = inlineImports(entryFile).trim()

if (css.includes('@import')) {
  throw new Error('tailwind.css still has an @import that was not inlined')
}

fs.mkdirSync(path.dirname(outFile), { recursive: true })
fs.writeFileSync(outFile, `${COMPONENTS_SOURCE}\n\n${css}\n`)
console.log('Wrote dist/es/tailwind.css')
