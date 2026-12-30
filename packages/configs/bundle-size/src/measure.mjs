import path from 'node:path'
import esbuildPlugin from '@size-limit/esbuild'
import filePlugin from '@size-limit/file'
import sizeLimit from 'size-limit'

const BUILDS_AT_ONCE = 4
const EXTERNAL = ['react', 'react-dom', 'next']
const UI_IMPORT = /^@clera\/ui(?:\/(.+))?$/

const useBuiltUi = rootDir => ({
  name: 'use-built-ui',
  setup(build) {
    build.onResolve({ filter: UI_IMPORT }, ({ path: request }) => {
      const subpath = request.match(UI_IMPORT)[1]
      return {
        path: path.join(
          rootDir,
          'packages/ui/dist/es',
          subpath ? `${subpath}/index.js` : 'index.js'
        ),
      }
    })
  },
})

const forProduction = rootDir => config => ({
  ...config,
  alias: { '@charts': path.join(rootDir, 'packages/charts/src') },
  define: { 'process.env.NODE_ENV': '"production"' },
  format: 'esm',
  jsx: 'automatic',
  logLevel: 'error',
  plugins: [useBuiltUi(rootDir)],
})

const toSizeLimitCheck = (entry, rootDir) => {
  const file = path.join(rootDir, entry.file)
  if (!entry.import) return { files: [file], gzip: true, esbuild: false }
  return {
    files: [file],
    import: { [file]: entry.import },
    gzip: true,
    ignore: EXTERNAL,
    modifyEsbuildConfig: forProduction(rootDir),
  }
}

const inBatches = (items, size) =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, (index + 1) * size)
  )

export const measure = async (entries, rootDir) => {
  const sizes = []
  for (const batch of inBatches(entries, BUILDS_AT_ONCE)) {
    const results = await sizeLimit([esbuildPlugin, filePlugin], {
      cwd: rootDir,
      checks: batch.map(entry => toSizeLimitCheck(entry, rootDir)),
    })
    batch.forEach(({ group, name }, index) =>
      sizes.push({ group, name, size: results[index].size })
    )
  }
  return sizes
}
