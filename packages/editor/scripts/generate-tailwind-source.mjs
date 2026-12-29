import { mkdir, readFile, utimes, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from 'tailwindcss'

const here = path.dirname(fileURLToPath(import.meta.url))
const uiRoot = path.resolve(here, '../../ui')
const stylesDir = path.join(uiRoot, 'src/styles')
const tokensDist = path.resolve(here, '../../tokens/dist')
export const TAILWIND_SOURCE_FILE = path.resolve(
  here,
  '../.generated/tailwindSource.json'
)

const IMPORT = /^@import\s+['"]([^'"]+)['"]\s*;?\s*$/gm
const SOURCE = /^@source\s+[^;]+;\s*$/gm
const SKIPPED_IMPORTS = new Set(['react-day-picker/style.css'])

const packageDir = name => path.join(uiRoot, 'node_modules', name)

const tailwindFile = name => path.join(packageDir('tailwindcss'), name)

const tailwindEntry = async () => {
  const theme = await readFile(tailwindFile('theme.css'), 'utf8')
  return [
    '@layer theme, base, components, utilities;',
    `@layer theme {\n${theme}\n}`,
    '@layer utilities {\n  @tailwind utilities;\n}',
  ].join('\n')
}

const resolveImport = (target, fromDir) => {
  if (target.startsWith('.')) return path.resolve(fromDir, target)
  if (target.startsWith('@clera/tokens/'))
    return path.join(tokensDist, target.slice('@clera/tokens/'.length))
  return path.join(uiRoot, 'node_modules', target)
}

const resolvePackageStyle = async target => {
  const manifest = JSON.parse(
    await readFile(path.join(packageDir(target), 'package.json'), 'utf8')
  )
  const style = manifest.exports?.['.']?.style ?? manifest.style
  return path.join(packageDir(target), style)
}

const inlineFile = async (file, seen) => {
  if (seen.has(file)) return ''
  seen.add(file)
  const css = await readFile(file, 'utf8')
  return inlineImports(css, path.dirname(file), seen)
}

const inlineImport = async (target, fromDir, seen) => {
  if (SKIPPED_IMPORTS.has(target)) return ''
  if (target === 'tailwindcss') return tailwindEntry()
  if (target.endsWith('.css'))
    return inlineFile(resolveImport(target, fromDir), seen)
  return inlineFile(await resolvePackageStyle(target), seen)
}

const inlineImports = async (css, fromDir, seen) => {
  const withoutSources = css.replace(SOURCE, '')
  const imports = [...withoutSources.matchAll(IMPORT)]
  let result = withoutSources
  for (const [statement, target] of imports) {
    const inlined = await inlineImport(target, fromDir, seen)
    result = result.replace(statement, inlined)
  }
  return result
}

const SAMPLE = [
  'bg-lime-300',
  'p-8',
  'hover:bg-blue-600',
  'dark:text-ds-subtle',
]

const checkSource = async source => {
  const compiler = await compile(source)
  const css = compiler.build(SAMPLE)
  const missing = SAMPLE.filter(name => !css.includes(name.split(':').pop()))
  if (missing.length)
    throw new Error(`The flattened source misses ${missing.join(', ')}`)
}

export const buildTailwindSource = async (file = TAILWIND_SOURCE_FILE) => {
  const globals = await readFile(path.join(stylesDir, 'globals.css'), 'utf8')
  const source = await inlineImports(globals, stylesDir, new Set())
  await checkSource(source)
  const content = `${JSON.stringify({ css: source })}\n`
  await mkdir(path.dirname(file), { recursive: true })
  const previous = await readFile(file, 'utf8').catch(() => null)
  if (previous !== content) await writeFile(file, content)
  else await utimes(file, new Date(), new Date())
  console.log(
    `Wrote ${path.relative(process.cwd(), file)} (${source.length} chars)`
  )
}

if (process.argv[1] === fileURLToPath(import.meta.url))
  await buildTailwindSource()
