import { assetSubpaths } from '../src/entries.mjs'
import { PACKAGE_DIR, requireFile, TARBALL } from '../src/files.mjs'
import { run } from '../src/run.mjs'

requireFile(TARBALL, 'Run the pack script first.')

run('pnpm', ['exec', 'publint', 'run', TARBALL, '--strict'], PACKAGE_DIR)
run(
  'pnpm',
  [
    'exec',
    'attw',
    TARBALL,
    '--profile',
    'node16',
    '--exclude-entrypoints',
    ...assetSubpaths(),
  ],
  PACKAGE_DIR
)
