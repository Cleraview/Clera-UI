import path from 'node:path'
import { parseArgs } from 'node:util'
import { PACKAGES, STYLESHEETS } from '../bundle-size.config.mjs'
import { findEntries } from '../src/entries.mjs'
import { REPO_DIR, writeJson } from '../src/files.mjs'
import { measure } from '../src/measure.mjs'

const { values } = parseArgs({
  options: {
    root: { type: 'string', default: REPO_DIR },
    out: { type: 'string' },
  },
})

const rootDir = path.resolve(values.root)
const entries = await findEntries(
  { packages: PACKAGES, stylesheets: STYLESHEETS },
  rootDir
)
const sizes = await measure(entries, rootDir)

if (values.out) writeJson(values.out, sizes)
for (const { group, name, size } of sizes)
  console.log(`${group}  ${name}: ${(size / 1000).toFixed(1)} kB`)
