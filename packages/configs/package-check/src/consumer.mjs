import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { requireFile, TARBALL } from './files.mjs'
import { run } from './run.mjs'

export const withConsumer = async (prepare, check) => {
  requireFile(TARBALL, 'Run the pack script first.')
  const consumerDir = fs.mkdtempSync(path.join(os.tmpdir(), 'clera-consumer-'))
  try {
    prepare(consumerDir)
    run(
      'pnpm',
      ['install', '--ignore-workspace', '--no-frozen-lockfile'],
      consumerDir
    )
    await check(consumerDir)
  } finally {
    fs.rmSync(consumerDir, { recursive: true, force: true })
  }
}
