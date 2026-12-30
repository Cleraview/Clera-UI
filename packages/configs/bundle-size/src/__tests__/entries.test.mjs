import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { after, before, describe, it } from 'node:test'
import { findEntries } from '../entries.mjs'

const FILES = {
  'index.js': `
    export * from "./components/date-field/index.js";
    export * from "./components/form/index.js";
    export * from "./components/types-only/index.js";
    export * from "./hooks/index.js";`,
  'hooks/index.js': 'export const useThing = () => {};',
  'components/date-field/index.js':
    'const DateField = 1; export { DateField }; export default DateField;',
  'components/types-only/index.js': 'export {};',
  'components/form/index.js': `
    export { Form } from "./Form.js";
    export { FormItem } from "./FormItem.js";
    export { default as Calendar } from "./calendar/index.js";`,
  'components/form/calendar/index.js': 'export default 1;',
}

let rootDir

before(() => {
  rootDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bundle-size-'))
  for (const [file, content] of Object.entries(FILES)) {
    const target = path.join(rootDir, file)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, content)
  }
})

after(() => fs.rmSync(rootDir, { recursive: true, force: true }))

describe('findEntries', () => {
  it('finds each component with everything it exports', async () => {
    const entries = await findEntries(
      {
        packages: [{ name: 'ui', index: 'index.js', groups: ['form'] }],
        stylesheets: [{ name: 'styles.css', file: 'styles.css' }],
      },
      rootDir
    )
    assert.deepEqual(
      entries.map(entry => [entry.group, entry.name, entry.import]),
      [
        ['Totals', 'ui', '*'],
        ['Totals', 'styles.css', undefined],
        ['ui', 'Calendar', '{ Calendar }'],
        ['ui', 'DateField', '{ DateField }'],
        ['ui', 'Form', '{ Form, FormItem }'],
      ]
    )
  })
})
