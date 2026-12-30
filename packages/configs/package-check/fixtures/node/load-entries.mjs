import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const INTEROP_NAMES = new Set(['__esModule', 'default', 'module.exports'])

const exportedNames = loaded =>
  Object.keys(loaded)
    .filter(name => !INTEROP_NAMES.has(name))
    .sort()

const missingFrom = (names, others) =>
  names.filter(name => !others.includes(name))

for (const specifier of process.argv.slice(2)) {
  const imported = exportedNames(await import(specifier))
  const required = exportedNames(require(specifier))
  const different = [
    ...missingFrom(imported, required),
    ...missingFrom(required, imported),
  ]
  if (!imported.length) throw new Error(`${specifier} exports nothing`)
  if (different.length)
    throw new Error(
      `${specifier} differs between import and require: ${different.join(', ')}`
    )
  console.log(`${specifier}: ${imported.length} exports, same in both`)
}
