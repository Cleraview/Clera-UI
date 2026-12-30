import fs from 'node:fs'
import { parseArgs } from 'node:util'
import {
  HEADROOM_PERCENT,
  PACKAGES,
  STYLESHEETS,
} from '../bundle-size.config.mjs'
import { findEntries } from '../src/entries.mjs'
import { LIMITS_FILE, REPO_DIR, readJson, writeJson } from '../src/files.mjs'
import { updateLimits } from '../src/limits.mjs'
import { measure } from '../src/measure.mjs'

const { positionals: names } = parseArgs({ allowPositionals: true })

const entries = await findEntries(
  { packages: PACKAGES, stylesheets: STYLESHEETS },
  REPO_DIR
)
const unknown = names.filter(
  name => !entries.some(entry => entry.name === name)
)
if (unknown.length > 0) throw new Error(`Unknown name: ${unknown.join(', ')}`)

writeJson(
  LIMITS_FILE,
  updateLimits({
    sizes: await measure(entries, REPO_DIR),
    limits: fs.existsSync(LIMITS_FILE) ? readJson(LIMITS_FILE) : {},
    names,
    headroomPercent: HEADROOM_PERCENT,
  })
)
console.log('Updated limits.json')
