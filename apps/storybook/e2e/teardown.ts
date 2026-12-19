import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { BASELINE_PATH, RESULTS_DIR, UPDATE, type Baseline } from './a11y'

export default function teardown() {
  if (!UPDATE || !existsSync(RESULTS_DIR)) return
  const baseline: Baseline = {}
  for (const file of readdirSync(RESULTS_DIR).sort()) {
    const { key, rules } = JSON.parse(
      readFileSync(join(RESULTS_DIR, file), 'utf8')
    ) as { key: string; rules: string[] }
    if (rules.length) baseline[key] = rules
  }
  const sorted = Object.fromEntries(
    Object.entries(baseline).sort(([a], [b]) => a.localeCompare(b))
  )
  writeFileSync(BASELINE_PATH, `${JSON.stringify(sorted, null, 2)}\n`)
}
