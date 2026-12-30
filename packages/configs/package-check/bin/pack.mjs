import fs from 'node:fs'
import path from 'node:path'
import { DIST_DIR, PACKED_DIR, requireFile, TARBALL } from '../src/files.mjs'
import { capture } from '../src/run.mjs'

requireFile(
  path.join(DIST_DIR, 'package.json'),
  'Run pnpm --filter @clera/ui bundle first.'
)
fs.rmSync(PACKED_DIR, { recursive: true, force: true })
fs.mkdirSync(PACKED_DIR)

const packed = capture(
  'npm',
  ['pack', '--silent', '--pack-destination', PACKED_DIR],
  DIST_DIR
)
  .split('\n')
  .pop()
fs.renameSync(path.join(PACKED_DIR, packed), TARBALL)
console.log(`Packed ${packed} (${fs.statSync(TARBALL).size} bytes)`)
