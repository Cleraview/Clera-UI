import fs from 'node:fs'
import path from 'node:path'
import { build } from 'esbuild'

export const TOTALS = 'Totals'

const INDEX_FILES = ['index.js', 'index.ts']
const RE_EXPORT = /export\s+(\*|\{[^}]*\})\s+from\s+['"](\.\/[^'"]+)['"]/g

const toComponentName = folder =>
  path
    .basename(folder)
    .split('-')
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join('')

const indexOf = folder =>
  INDEX_FILES.map(file => path.join(folder, file)).find(file =>
    fs.existsSync(file)
  )

const namesInBraces = braces =>
  braces
    .slice(1, -1)
    .split(',')
    .map(specifier =>
      specifier
        .trim()
        .split(/\s+as\s+/)
        .at(-1)
    )
    .filter(name => name && !name.startsWith('type '))

const reExportsOf = indexFile =>
  [...fs.readFileSync(indexFile, 'utf-8').matchAll(RE_EXPORT)].map(
    ([, exported, target]) => ({
      names: exported === '*' ? null : namesInBraces(exported),
      folder: path.join(
        path.dirname(indexFile),
        target.replace(/\/index(\.js)?$/, '')
      ),
    })
  )

const exportedNames = async file => {
  const { metafile } = await build({
    entryPoints: [file],
    bundle: true,
    format: 'esm',
    logLevel: 'error',
    metafile: true,
    outdir: 'unused',
    packages: 'external',
    plugins: [
      {
        name: 'keep-package-aliases-external',
        setup: ({ onResolve }) =>
          onResolve({ filter: /^@charts\// }, ({ path: request }) => ({
            path: request,
            external: true,
          })),
      },
    ],
    write: false,
  })
  return Object.values(metafile.outputs).flatMap(output =>
    output.exports.filter(name => name !== 'default')
  )
}

const isInComponents = ({ folder }) =>
  folder.split(path.sep).includes('components')

const componentsIn = async (indexFile, groups) => {
  const components = await Promise.all(
    reExportsOf(indexFile)
      .filter(isInComponents)
      .map(async ({ names, folder }) => {
        if (groups.includes(path.basename(folder)))
          return componentsIn(indexOf(folder), [])
        const isFolder = Boolean(indexOf(folder))
        return [
          {
            name: toComponentName(isFolder ? folder : path.dirname(folder)),
            names:
              names ?? (isFolder ? await exportedNames(indexOf(folder)) : []),
          },
        ]
      })
  )
  return components.flat()
}

const mergeByName = components => {
  const merged = new Map()
  for (const { name, names } of components)
    merged.set(name, [...(merged.get(name) ?? []), ...names])
  return [...merged].filter(([, names]) => names.length > 0)
}

const componentEntries = async ({ name, index, groups }, rootDir) => {
  const components = await componentsIn(path.join(rootDir, index), groups)
  return mergeByName(components)
    .map(([component, names]) => ({
      group: name,
      name: component,
      file: index,
      import: `{ ${names.join(', ')} }`,
    }))
    .sort((left, right) => left.name.localeCompare(right.name))
}

export const findEntries = async ({ packages, stylesheets }, rootDir) => {
  const components = await Promise.all(
    packages.map(item => componentEntries(item, rootDir))
  )
  return [
    ...packages.map(({ name, index }) => ({
      group: TOTALS,
      name,
      file: index,
      import: '*',
    })),
    ...stylesheets.map(stylesheet => ({ group: TOTALS, ...stylesheet })),
    ...components.flat(),
  ]
}
