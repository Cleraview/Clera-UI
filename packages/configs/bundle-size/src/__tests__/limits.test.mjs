import assert from 'node:assert/strict'
import { it } from 'node:test'
import { updateLimits } from '../limits.mjs'

const sizes = [
  { group: 'ui', name: 'Button', size: 14000 },
  { group: 'ui', name: 'Tabs', size: 9000 },
]
const update = (limits, names = []) =>
  updateLimits({ sizes, limits, names, headroomPercent: 10 })

it('adds missing limits with headroom, rounded up to half a kB', () => {
  assert.deepEqual(update({}), { ui: { Button: 15.5, Tabs: 10 } })
})

it('keeps existing limits and drops removed components', () => {
  assert.deepEqual(update({ ui: { Button: 20, Gone: 5 } }), {
    ui: { Button: 20, Tabs: 10 },
  })
})

it('recalculates only the named components', () => {
  assert.deepEqual(update({ ui: { Button: 20, Tabs: 30 } }, ['Tabs']), {
    ui: { Button: 20, Tabs: 10 },
  })
})
