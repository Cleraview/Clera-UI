import fs from 'node:fs'
import path from 'node:path'
import { withConsumer } from '../src/consumer.mjs'
import { scriptSubpaths, toSpecifier } from '../src/entries.mjs'
import { PACKAGE_DIR, TARBALL, writeJson } from '../src/files.mjs'
import { run } from '../src/run.mjs'

const LOADER = 'load-entries.mjs'

const prepare = consumerDir => {
  fs.cpSync(
    path.join(PACKAGE_DIR, 'fixtures/node', LOADER),
    path.join(consumerDir, LOADER)
  )
  writeJson(path.join(consumerDir, 'package.json'), {
    private: true,
    type: 'module',
    dependencies: {
      '@clera/ui': `file:${TARBALL}`,
      react: '^19.2.3',
      'react-dom': '^19.2.3',
    },
  })
}

await withConsumer(prepare, consumerDir =>
  run(
    process.execPath,
    [LOADER, ...scriptSubpaths().map(toSpecifier)],
    consumerDir
  )
)
