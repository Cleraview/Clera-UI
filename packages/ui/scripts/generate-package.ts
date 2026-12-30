import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const FORMATS = { es: 'module', lib: 'commonjs' } as const
const SIDE_EFFECTS = ['**/*.css']
const ALIAS_PATTERN = /(from\s+|import\(\s*)(['"])@\/([^'"]+)\2/g
const RELATIVE_PATTERN = /(from\s+|import\(\s*|import\s+)(['"])(\.[^'"]*)\2/g

const readJson = (file: string) => JSON.parse(fs.readFileSync(file, 'utf-8'))

const rootPackageJson = readJson(path.join(rootDir, 'package.json'))

const walk = (dir: string): string[] =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })

const toRelative = (fromFile: string, formatRoot: string, target: string) => {
  const relative = path.relative(
    path.dirname(fromFile),
    path.join(formatRoot, target)
  )
  return relative.startsWith('.') ? relative : `./${relative}`
}

const withExtension = (fromFile: string, specifier: string) => {
  const target = path.resolve(path.dirname(fromFile), specifier)
  if (fs.existsSync(`${target}.d.ts`)) return `${specifier}.js`
  if (fs.existsSync(path.join(target, 'index.d.ts')))
    return `${specifier.replace(/\/$/, '')}/index.js`
  return specifier
}

const rewriteDeclarationImports = (formatRoot: string) => {
  walk(formatRoot)
    .filter(file => file.endsWith('.d.ts'))
    .forEach(file => {
      const source = fs.readFileSync(file, 'utf-8')
      const next = source
        .replace(
          ALIAS_PATTERN,
          (_, lead: string, quote: string, target: string) =>
            `${lead}${quote}${toRelative(file, formatRoot, target)}${quote}`
        )
        .replace(
          RELATIVE_PATTERN,
          (_, lead: string, quote: string, specifier: string) =>
            `${lead}${quote}${withExtension(file, specifier)}${quote}`
        )
      if (next !== source) fs.writeFileSync(file, next)
    })
}

const isImportedAtRuntime = (name: string) =>
  walk(path.join(distDir, 'es'))
    .filter(file => file.endsWith('.js'))
    .some(file => {
      const source = fs.readFileSync(file, 'utf-8')
      return (
        source.includes(`'${name}'`) ||
        source.includes(`"${name}"`) ||
        source.includes(`'${name}/`) ||
        source.includes(`"${name}/`)
      )
    })

const workspaceVersion = (name: string) => {
  const packagesDir = path.resolve(rootDir, '..')
  const match = fs
    .readdirSync(packagesDir)
    .map(dir => path.join(packagesDir, dir, 'package.json'))
    .filter(file => fs.existsSync(file))
    .map(readJson)
    .find(pkg => pkg.name === name)
  if (!match) throw new Error(`Cannot find workspace package ${name}`)
  return `^${match.version}`
}

const resolveDependencies = (dependencies: Record<string, string> = {}) =>
  Object.fromEntries(
    Object.entries(dependencies).flatMap(([name, range]) => {
      if (!range.startsWith('workspace:')) return [[name, range]]
      return isImportedAtRuntime(name) ? [[name, workspaceVersion(name)]] : []
    })
  )

const runtimePeers = (peers: Record<string, string> = {}) =>
  Object.fromEntries(
    Object.entries(peers).filter(([name]) => isImportedAtRuntime(name))
  )

const runtimePeersMeta = (
  meta: Record<string, { optional?: boolean }> = {},
  peers: Record<string, string>
) => {
  const kept = Object.entries(meta).filter(([name]) => name in peers)
  return kept.length ? Object.fromEntries(kept) : undefined
}

const peerDependencies = {
  ...runtimePeers(rootPackageJson.peerDependencies),
  tailwindcss: rootPackageJson.devDependencies.tailwindcss,
}

const PUBLISHED_FILES = ['es', 'lib', 'umd/*.js']

const entry = (subpath: string) => ({
  import: {
    types: `./es/${subpath}.d.ts`,
    default: `./es/${subpath}.js`,
  },
  require: {
    types: `./lib/${subpath}.d.ts`,
    default: `./lib/${subpath}.js`,
  },
})

Object.entries(FORMATS).forEach(([format, type]) => {
  const formatRoot = path.join(distDir, format)
  fs.writeFileSync(
    path.join(formatRoot, 'package.json'),
    JSON.stringify({ type, sideEffects: SIDE_EFFECTS }, null, 2)
  )
  rewriteDeclarationImports(formatRoot)
})

const distPackageJson = {
  ...rootPackageJson,
  type: undefined,
  files: PUBLISHED_FILES,
  main: './lib/index.js',
  module: './es/index.js',
  types: './es/index.d.ts',
  exports: {
    '.': entry('index'),
    './theme': entry('theme/index'),
    './utils': entry('utils/index'),
    './hooks': entry('hooks/index'),
    './styles.css': './es/clera-ui.css',
    './tailwind.css': './es/tailwind.css',
    './styles/globals.css': './es/clera-ui.css',
    './styles/satoshi.css': './es/satoshi.css',
    './styles/jetbrains-mono.css': './es/jetbrains-mono.css',
    './package.json': './package.json',
  },
  sideEffects: SIDE_EFFECTS,
  dependencies: resolveDependencies(rootPackageJson.dependencies),
  peerDependencies,
  peerDependenciesMeta: {
    ...runtimePeersMeta(rootPackageJson.peerDependenciesMeta, peerDependencies),
    tailwindcss: { optional: true },
  },
  scripts: undefined,
  devDependencies: undefined,
  pnpm: undefined,
  private: false,
}

fs.writeFileSync(
  path.join(distDir, 'package.json'),
  JSON.stringify(distPackageJson, null, 2)
)

console.log('Generated clean package.json in dist/')
