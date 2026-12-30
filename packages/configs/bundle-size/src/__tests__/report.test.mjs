import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { compareSizes } from '../compare.mjs'
import { formatReport } from '../report.mjs'

const packages = [
  { name: '@clera/ui', noun: 'component' },
  { name: '@clera/charts', noun: 'chart' },
]
const limits = {
  Totals: { '@clera/ui': 370 },
  '@clera/ui': { Button: 16, Select: 35 },
  '@clera/charts': { Bar: 352 },
}

const total = size => ({ group: 'Totals', name: '@clera/ui', size })
const button = size => ({ group: '@clera/ui', name: 'Button', size })
const select = size => ({ group: '@clera/ui', name: 'Select', size })
const bar = size => ({ group: '@clera/charts', name: 'Bar', size })

const compare = (base, head) =>
  compareSizes({
    base,
    head,
    limits,
    warning: { percent: 2, bytes: 500 },
    shownChange: { percent: 1, bytes: 100 },
  })

const statusFor = (before, after) =>
  compare([button(before)], [button(after)]).status

const reportFor = (base, head) => formatReport(compare(base, head), packages)

describe('compareSizes', () => {
  it('passes when nothing grew noticeably', () => {
    assert.equal(statusFor(14000, 14000), 'success')
    assert.equal(statusFor(14000, 12000), 'success')
    assert.equal(statusFor(14000, 14279), 'success')
    assert.equal(statusFor(1000, 1400), 'success')
  })

  it('warns when it grew noticeably but fits the limit', () => {
    assert.equal(statusFor(14000, 14600), 'warning')
  })

  it('fails only above the limit', () => {
    assert.equal(statusFor(15900, 16000), 'success')
    assert.equal(statusFor(15900, 16001), 'error')
  })

  it('fails when a new component has no limit', () => {
    const tabs = { group: '@clera/ui', name: 'Tabs', size: 9000 }
    assert.equal(compare([], [tabs]).status, 'error')
    assert.equal(compare([], [button(14000)]).status, 'success')
  })

  it('takes the worst status and lists the worst change first', () => {
    const result = compare(
      [select(31000), button(14000)],
      [select(34000), button(17800)]
    )
    assert.equal(result.status, 'error')
    assert.deepEqual(
      result.changed.map(({ name }) => name),
      ['Button', 'Select']
    )
  })

  it('leaves tiny changes out of the changed list', () => {
    assert.deepEqual(compare([button(14000)], [button(14090)]).changed, [])
  })
})

describe('formatReport', () => {
  it('colors the change by its status', () => {
    const report = reportFor(
      [button(14000), select(31000), bar(320000)],
      [button(17800), select(34000), bar(310000)]
    )
    assert.ok(report.includes('\\color{#da3633}{\\textsf{↑ 3.8 kB (27.1\\%)}}'))
    assert.ok(report.includes('\\color{#9e6a03}{\\textsf{↑ 3.0 kB (9.7\\%)}}'))
    assert.ok(report.includes('\\color{#238636}{\\textsf{↓ 10.0 kB (3.1\\%)}}'))
  })

  it('keeps small growth and unchanged sizes without color', () => {
    const report = reportFor(
      [button(14000), select(31000)],
      [button(14100), select(31000)]
    )
    assert.match(report, /\| 14\.1 kB \| ↑ 0\.1 kB \(0\.7%\) \|/)
    assert.match(report, /\| `Select` \| 31\.0 kB \| 31\.0 kB \| - \|/)
    assert.doesNotMatch(report, /\\color/)
    assert.doesNotMatch(report, /### Changed/)
  })

  it('shows one banner that matches the result', () => {
    const bannerFor = after => reportFor([button(14000)], [button(after)])
    assert.match(bannerFor(14000), /> \[!TIP\]/)
    assert.match(
      bannerFor(14600),
      /> \[!WARNING\]\n> \*\*1 component grew noticeably/
    )
    assert.match(
      bannerFor(17000),
      /> \[!CAUTION\]\n> \*\*1 component over the limit/
    )
    assert.match(bannerFor(17000), /16 kB, \*\*over\*\*/)
  })

  it('tells how to add a missing limit', () => {
    const tabs = { group: '@clera/ui', name: 'Tabs', size: 9000 }
    const report = reportFor([], [tabs])
    assert.match(report, /1 component without a limit/)
    assert.match(report, /\| `Tabs` \| - \| 9\.0 kB \| new \| \*\*missing\*\*/)
  })

  it('lists every component, the totals and what was removed', () => {
    const report = reportFor(
      [total(330000), button(14000), select(31000)],
      [total(330000), button(14000), bar(320000)]
    )
    assert.match(report, /All components in <code>@clera\/ui<\/code> \(1\)/)
    assert.match(report, /All charts in <code>@clera\/charts<\/code> \(1\)/)
    assert.match(report, /### Totals[\s\S]*`@clera\/ui` \| 330\.0 kB/)
    assert.match(report, /Removed: `Select`/)
  })

  it('never mentions a GitHub user by accident', () => {
    const report = reportFor([total(330000)], [total(330000), button(14000)])
    const outsideCode = report
      .replace(/`[^`]*`/g, '')
      .replace(/<code>.*?<\/code>/g, '')
    assert.doesNotMatch(outsideCode, /@/)
  })
})
