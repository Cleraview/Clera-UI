import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { compare } from './compare.mjs'
import { readStories, shoot } from './shoot.mjs'

const APP = resolve(import.meta.dirname, '..')
const ROOT = resolve(APP, '..', '..')
const CACHE = join(APP, '.visual')

const { values } = parseArgs({
  args: process.argv.slice(2).filter(arg => arg !== '--'),
  options: {
    base: { type: 'string', default: 'main' },
    story: { type: 'string', multiple: true, default: [] },
    'skip-build': { type: 'boolean', default: false },
    'no-open': { type: 'boolean', default: false },
    workers: { type: 'string', default: '3' },
    tolerance: { type: 'string', default: '0.0001' },
  },
})

const run = (command, args, cwd) =>
  execFileSync(command, args, { cwd, stdio: 'inherit' })
const git = (...args) =>
  execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim()

const sha = git('rev-parse', '--verify', `${values.base}^{commit}`)
const short = sha.slice(0, 8)
const baseBuild = join(CACHE, 'builds', sha)
const baseShots = join(CACHE, 'shots', sha)
const currentBuild = join(APP, 'storybook-static')
const currentShots = join(CACHE, 'current')
const reportDir = join(CACHE, 'report')
const workers = Math.max(1, Number(values.workers) || 3)

const buildBase = () => {
  if (existsSync(join(baseBuild, 'index.json'))) {
    console.log(
      `Base ${values.base} (${short}): using the cached Storybook build`
    )
    return
  }
  console.log(
    `Base ${values.base} (${short}): building Storybook in a temporary worktree`
  )
  const tree = join(tmpdir(), `clera-visual-${short}`)
  rmSync(tree, { recursive: true, force: true })
  git('worktree', 'prune')
  run('git', ['worktree', 'add', '--detach', tree, sha], ROOT)
  try {
    run(
      'pnpm',
      ['install', '--frozen-lockfile', '--prefer-offline', '--ignore-scripts'],
      tree
    )
    run(
      'pnpm',
      ['--filter', '@clera/storybook', 'build:static', '--quiet'],
      tree
    )
    mkdirSync(join(CACHE, 'builds'), { recursive: true })
    cpSync(join(tree, 'apps', 'storybook', 'storybook-static'), baseBuild, {
      recursive: true,
    })
  } finally {
    run('git', ['worktree', 'remove', '--force', tree], ROOT)
  }
}

const buildCurrent = () => {
  if (values['skip-build'] && existsSync(join(currentBuild, 'index.json'))) {
    console.log('Current: using the existing storybook-static build')
    return
  }
  console.log('Current: building Storybook from the working tree')
  run('pnpm', ['--filter', '@clera/storybook', 'build:static', '--quiet'], ROOT)
}

buildBase()
buildCurrent()

const baseStories = readStories(baseBuild, values.story)
const currentStories = readStories(currentBuild, values.story)
if (!baseStories.length && !currentStories.length) {
  console.log(`No stories match ${values.story.join(', ')}`)
  process.exit(0)
}

const baseManifest = await shoot({
  dir: baseBuild,
  out: baseShots,
  stories: baseStories,
  port: 6108,
  workers,
  label: 'Base',
  reuse: true,
})
rmSync(currentShots, { recursive: true, force: true })
const currentManifest = await shoot({
  dir: currentBuild,
  out: currentShots,
  stories: currentStories,
  port: 6109,
  workers,
  label: 'Current',
})

const summary = compare({
  base: `${values.base} (${short})`,
  baseShots,
  currentShots,
  baseStories,
  currentStories,
  skipped: new Set([...baseManifest.skipped, ...currentManifest.skipped]),
  failed: { ...baseManifest.failed, ...currentManifest.failed },
  reportDir,
  tolerance: Math.max(0, Number(values.tolerance) || 0),
})

const report = join(reportDir, 'index.html')
console.log(
  `\n${summary.changed} changed, ${summary.added} added, ${summary.removed} removed${
    summary.failed ? `, ${summary.failed} failed to render` : ''
  }\nReport: ${report}`
)
if (!values['no-open'] && !process.env.CI && process.platform === 'darwin')
  execFileSync('open', [report])
