import { execFileSync } from 'child_process'
import fs from 'fs'
import path from 'path'

const stylesDir = path.resolve(__dirname, '..')
const repoRoot = path.resolve(stylesDir, '../../../..')
const typographyFile = path.join(
  repoRoot,
  'packages/tokens/dist/utilities/typography.css'
)
const PREFIXED = /^(?:[a-z]+-)?ds-/
const CUSTOM_NAMES = [
  /@utility\s+([\w-]+)/g,
  /@keyframes\s+([\w-]+)/g,
  /^\s*--animate-([\w-]+)\s*:/gm,
  /(?<![\w-])\.([a-z][\w-]*)(?=(?:\[[^\]]*\]|[^{};'"[])*\{)/g,
]

const withoutAtRulePreludes = (css: string) =>
  css.replace(/@custom-variant[^;]+;/g, '')

const customNamesIn = (css: string) =>
  CUSTOM_NAMES.flatMap(pattern =>
    [...withoutAtRulePreludes(css).matchAll(pattern)].map(match => match[1])
  )

const unprefixedNamesIn = (css: string) =>
  customNamesIn(css).filter(name => !PREFIXED.test(name))

const stylesheets = [
  ...fs
    .readdirSync(stylesDir, { recursive: true, encoding: 'utf-8' })
    .filter(file => file.endsWith('.css'))
    .map(file => path.join(stylesDir, file)),
  typographyFile,
]

describe('custom class names', () => {
  it.each(stylesheets.map(file => [path.basename(file), file]))(
    '%s prefixes every class, utility and animation with ds-',
    (_, file) => {
      expect(unprefixedNamesIn(fs.readFileSync(file, 'utf-8'))).toEqual([])
    }
  )

  it('reads the names it is meant to check', () => {
    const names = stylesheets.flatMap(file =>
      customNamesIn(fs.readFileSync(file, 'utf-8'))
    )
    expect(names).toEqual(
      expect.arrayContaining([
        'ds-scrollbar',
        'ds-scrollbar-thin',
        'ds-progress-trace',
        'ds-fade-in',
        'text-ds-body-md',
      ])
    )
  })

  it.each([
    ['class', '.scrollbar { width: 0.5rem; }', 'scrollbar'],
    [
      'class with a quoted attribute',
      '.scrollbar[data-state="open"] { width: 0.5rem; }',
      'scrollbar',
    ],
    ['utility', '@utility text-muted { color: red; }', 'text-muted'],
    ['animation', '@keyframes trace { to { opacity: 0; } }', 'trace'],
    ['theme animation', '  --animate-trace: trace 1s;', 'trace'],
  ])('catches a %s without the prefix', (_, css, name) => {
    expect(unprefixedNamesIn(css)).toEqual([name])
  })
})

const SOURCE_FILES = ['*.ts', '*.tsx', '*.mdx', '*.css']

const sourceFiles = () =>
  execFileSync(
    'git',
    [
      'ls-files',
      '--cached',
      '--others',
      '--exclude-standard',
      '--',
      ...SOURCE_FILES,
    ],
    { cwd: repoRoot, encoding: 'utf-8' }
  )
    .split('\n')
    .filter(file => /^(packages|apps)\//.test(file))
    .filter(file => !file.includes('__tests__/'))
    .filter(file => fs.existsSync(path.join(repoRoot, file)))

const textStyleNames = () =>
  [
    ...fs
      .readFileSync(typographyFile, 'utf-8')
      .matchAll(/@utility\s+text-ds-([\w-]+)/g),
  ].map(match => match[1])

const unprefixedTextStyles = new RegExp(
  `(?<![\\w-])text-(?:${textStyleNames().join('|')})(?![\\w-])`,
  'g'
)

const unprefixedTextStylesIn = (source: string) =>
  source.match(unprefixedTextStyles) ?? []

describe('text styles used in the repo', () => {
  it('always use the ds- prefix', () => {
    const files = sourceFiles()
    const usages = files.flatMap(file =>
      unprefixedTextStylesIn(
        fs.readFileSync(path.join(repoRoot, file), 'utf-8')
      ).map(name => `${file}: ${name}`)
    )
    expect(files.length).toBeGreaterThan(0)
    expect(usages).toEqual([])
  })

  it.each([
    ['text-label-md', ['text-label-md']],
    ['md:text-body-sm! font-bold', ['text-body-sm']],
    ['text-ds-label-md', []],
    ['my-text-label-md', []],
  ])('reads %s', (source, expected) => {
    expect(unprefixedTextStylesIn(source)).toEqual(expected)
  })
})
