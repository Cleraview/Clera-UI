import { execFileSync } from 'child_process'
import fs from 'fs'
import os from 'os'
import path from 'path'
import { fileURLToPath } from 'url'

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const rootDir = path.resolve(appDir, '../..')
const distDir = path.join(rootDir, 'packages/ui/dist')
const SKIPPED = new Set([
  'node_modules',
  '.next',
  'test-results',
  'playwright-report',
  'scripts',
  'next-env.d.ts',
])

const run = (command, args, cwd, env = {}) =>
  execFileSync(command, args, {
    cwd,
    stdio: 'inherit',
    env: { ...process.env, ...env },
  })

const capture = (command, args, cwd) =>
  execFileSync(command, args, { cwd, encoding: 'utf-8' }).trim()

const readJson = file => JSON.parse(fs.readFileSync(file, 'utf-8'))
const writeJson = (file, data) =>
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`)

const installedVersion = name =>
  readJson(path.join(appDir, 'node_modules', name, 'package.json')).version

if (!process.env.SKIP_BUNDLE) {
  run('pnpm', ['--filter', '@clera/ui', 'bundle'], rootDir)
}

const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'clera-packed-'))
const consumerDir = path.join(workDir, 'app')

try {
  const tarball = capture(
    'npm',
    ['pack', '--silent', '--pack-destination', workDir],
    distDir
  )
    .split('\n')
    .pop()
  console.log(`Packed ${tarball}`)

  fs.cpSync(appDir, consumerDir, {
    recursive: true,
    filter: source => !SKIPPED.has(path.basename(source)),
  })

  const pkg = readJson(path.join(consumerDir, 'package.json'))
  pkg.dependencies['@clera/ui'] = `file:../${tarball}`
  delete pkg.dependencies['@clera/tokens']
  pkg.devDependencies['@playwright/test'] = installedVersion('@playwright/test')
  writeJson(path.join(consumerDir, 'package.json'), pkg)

  const layoutFile = path.join(consumerDir, 'app/layout.tsx')
  const layout = fs.readFileSync(layoutFile, 'utf-8')
  const tailwindLayout = layout.replace(
    "import '@clera/ui/styles/globals.css'",
    "import './tailwind.css'"
  )
  if (tailwindLayout === layout)
    throw new Error('app/layout.tsx no longer imports the compiled styles')
  fs.writeFileSync(layoutFile, tailwindLayout)

  const base = readJson(path.join(rootDir, 'tsconfig.base.json'))
  const app = readJson(path.join(consumerDir, 'tsconfig.json'))
  const { paths: _paths, ...appOptions } = app.compilerOptions
  writeJson(path.join(consumerDir, 'tsconfig.json'), {
    ...app,
    extends: undefined,
    compilerOptions: { ...base.compilerOptions, ...appOptions },
  })

  run(
    'pnpm',
    ['install', '--ignore-workspace', '--no-frozen-lockfile'],
    consumerDir
  )
  run(
    'pnpm',
    ['exec', 'playwright', 'test', ...process.argv.slice(2)],
    consumerDir,
    {
      CLERA_UI_PACKED: '1',
    }
  )
} finally {
  if (process.env.KEEP_PACKED) console.log(`Kept ${workDir}`)
  else fs.rmSync(workDir, { recursive: true, force: true })
}
