import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { readJson, requireFile, TARBALL, writeJson } from '../src/files.mjs'
import { run } from '../src/run.mjs'

requireFile(TARBALL, 'Run the pack script first.')

const findWorkspaceRanges = ({ dependencies = {}, peerDependencies = {} }) =>
  Object.entries({ ...dependencies, ...peerDependencies })
    .filter(([, range]) => range.startsWith('workspace:'))
    .map(([name]) => name)

const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'clera-publish-'))

try {
  run('tar', ['-xzf', TARBALL, '-C', workDir], workDir)
  const packageDir = path.join(workDir, 'package')
  const manifestFile = path.join(packageDir, 'package.json')
  const manifest = readJson(manifestFile)

  if (manifest.private) throw new Error('The package is marked private.')
  const unresolved = findWorkspaceRanges(manifest)
  if (unresolved.length)
    throw new Error(`Workspace ranges left in: ${unresolved.join(', ')}`)

  writeJson(manifestFile, {
    ...manifest,
    version: `${manifest.version}-check.${Date.now()}`,
  })
  run(
    'npm',
    ['publish', '--dry-run', '--access', 'public', '--tag', 'check'],
    packageDir
  )
} finally {
  fs.rmSync(workDir, { recursive: true, force: true })
}
