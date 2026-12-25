import { readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '../../..')
const out = path.resolve(
  here,
  '../src/pages/foundations/color/_data/palette.json'
)

const FAMILIES = [
  'neutral',
  'gray',
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'teal',
  'blue',
  'violet',
  'purple',
  'fuchsia',
]

const STEPS = [
  '50',
  '100',
  '200',
  '300',
  '400',
  '500',
  '600',
  '700',
  '800',
  '900',
  '950',
]

const require = createRequire(path.join(root, 'packages/ui/package.json'))
const tailwindTheme = await readFile(
  require.resolve('tailwindcss/theme.css'),
  'utf8'
)
const tokenTheme = await readFile(
  path.join(root, 'packages/tokens/dist/themes/color.css'),
  'utf8'
)

const darkStart = tokenTheme.indexOf("[data-theme='dark']")
const blocks = {
  light: tokenTheme.slice(0, darkStart),
  dark: tokenTheme.slice(darkStart),
}

const usage = new Map()
const tones = new Map()

const record = (map, key, theme, name) => {
  const entry = map.get(key) ?? { light: [], dark: [] }
  entry[theme].push(name)
  map.set(key, entry)
}

for (const [theme, block] of Object.entries(blocks)) {
  for (const [, name, value] of block.matchAll(
    /^\s*(--[\w-]+):\s*([^;]+);/gm
  )) {
    const ref = value.match(/^theme\(colors\.([a-z]+)\.(\d+)\)$/)
    if (ref) record(usage, `${ref[1]}.${ref[2]}`, theme, name)
    else if (/^#[0-9a-f]{6}$/i.test(value))
      record(tones, value.toUpperCase(), theme, name)
  }
}

const families = FAMILIES.map(name => ({
  name,
  steps: STEPS.map(step => {
    const value = tailwindTheme.match(
      new RegExp(`--color-${name}-${step}:\\s*([^;]+);`)
    )
    const used = usage.get(`${name}.${step}`) ?? { light: [], dark: [] }
    return { step, value: value[1].trim(), ...used }
  }),
}))

const data = {
  families,
  tones: [...tones.entries()]
    .map(([value, used]) => ({ value, ...used }))
    .sort((left, right) => left.value.localeCompare(right.value)),
}

await writeFile(out, `${JSON.stringify(data, null, 2)}\n`)
console.log(
  `Wrote ${path.relative(process.cwd(), out)}: ${families.length} families, ${data.tones.length} status tones.`
)
