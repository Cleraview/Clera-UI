import fs from 'node:fs'
import { parseArgs } from 'node:util'
import { PACKAGES, SHOWN_CHANGE, WARNING } from '../bundle-size.config.mjs'
import { compareSizes } from '../src/compare.mjs'
import { LIMITS_FILE, readJson } from '../src/files.mjs'
import { formatReport } from '../src/report.mjs'

const { values } = parseArgs({
  options: { base: { type: 'string' }, head: { type: 'string' } },
})

const comparison = compareSizes({
  base: readJson(values.base),
  head: readJson(values.head),
  limits: readJson(LIMITS_FILE),
  warning: WARNING,
  shownChange: SHOWN_CHANGE,
})
const report = formatReport(comparison, PACKAGES)

console.log(report)

if (process.env.GITHUB_OUTPUT)
  fs.appendFileSync(
    process.env.GITHUB_OUTPUT,
    `status=${comparison.status}\nbody<<END_OF_REPORT\n${report}\nEND_OF_REPORT\n`
  )
if (process.env.GITHUB_STEP_SUMMARY)
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${report}\n`)
