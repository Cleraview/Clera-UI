import { existsSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))

const INPUT_DIRS = [
  path.resolve(here, '../ui/src/styles'),
  path.resolve(here, '../tokens/dist'),
  path.resolve(here, 'scripts'),
]

const newestChange = directory =>
  readdirSync(directory, { withFileTypes: true }).reduce((newest, entry) => {
    const full = path.join(directory, entry.name)
    const changed = entry.isDirectory()
      ? newestChange(full)
      : statSync(full).mtimeMs
    return Math.max(newest, changed)
  }, 0)

const isStale = (file, inputsChangedAt) =>
  !existsSync(file) || statSync(file).mtimeMs < inputsChangedAt

const loadBuilders = async () => {
  const [catalog, source] = await Promise.all([
    import('./scripts/generate-class-catalog.mjs'),
    import('./scripts/generate-tailwind-source.mjs'),
  ])
  return [
    [catalog.CLASS_CATALOG_FILE, catalog.buildClassCatalog],
    [source.TAILWIND_SOURCE_FILE, source.buildTailwindSource],
  ]
}

export default async function buildPlaygroundData() {
  const inputsChangedAt = Math.max(...INPUT_DIRS.map(newestChange))
  for (const [file, build] of await loadBuilders())
    if (isStale(file, inputsChangedAt)) await build(file)
}
