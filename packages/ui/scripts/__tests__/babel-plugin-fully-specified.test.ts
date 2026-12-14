import path from 'path'
import { transformSync } from '@babel/core'

const plugin = path.resolve(__dirname, '../babel-plugin-fully-specified.cjs')
const filename = path.resolve(
  __dirname,
  '../../src/components/form/input/MaskedInput.tsx'
)

const transform = (code: string) =>
  transformSync(code, {
    filename,
    babelrc: false,
    configFile: false,
    plugins: [plugin],
  })?.code

describe('babel-plugin-fully-specified', () => {
  it('adds the extension to static imports and exports', () => {
    const output = transform(
      "import { Input } from './Input'\nexport * from './Input'"
    )
    expect(output).toContain('from "./Input.js"')
    expect(output).not.toMatch(/["']\.\/Input["']/)
  })

  it('adds the extension to dynamic imports', () => {
    const output = transform(
      "const load = () => import('../../icons/card/Visa')"
    )
    expect(output).toContain('import("../../icons/card/Visa.js")')
  })

  it('points dynamic imports of a folder at its index file', () => {
    const output = transform("const load = () => import('../select')")
    expect(output).toContain('import("../select/index.js")')
  })

  it('leaves non string dynamic imports and other calls alone', () => {
    const output = transform(
      "const load = name => import(name)\nrequire('./Input')"
    )
    expect(output).toContain('import(name)')
    expect(output).toContain("require('./Input')")
  })
})
