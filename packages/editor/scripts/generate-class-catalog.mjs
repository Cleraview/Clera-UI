import { mkdir, readFile, utimes, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { __unstable__loadDesignSystem as loadDesignSystem } from '@tailwindcss/node'

const here = path.dirname(fileURLToPath(import.meta.url))
const stylesDir = path.resolve(here, '../../ui/src/styles')
const tokensDist = path.resolve(here, '../../tokens/dist')
export const CLASS_CATALOG_FILE = path.resolve(
  here,
  '../.generated/classCatalog.json'
)

const SKIPPED_ROOTS = /^(-|mask-)/
const DETAIL_LIMIT = 72

const COLOR_PROPERTIES = new Set([
  'color',
  'background-color',
  'border-color',
  'border-top-color',
  'border-right-color',
  'border-bottom-color',
  'border-left-color',
  'border-inline-color',
  'border-block-color',
  'border-inline-start-color',
  'border-inline-end-color',
  'outline-color',
  'text-decoration-color',
  'accent-color',
  'caret-color',
  'fill',
  'stroke',
  '--tw-ring-color',
  '--tw-inset-ring-color',
  '--tw-ring-offset-color',
  '--tw-shadow-color',
  '--tw-inset-shadow-color',
  '--tw-drop-shadow-color',
  '--tw-text-shadow-color',
  '--tw-gradient-from',
  '--tw-gradient-via',
  '--tw-gradient-to',
])

const KIND_RULES = [
  [
    'spacing',
    /^(padding|margin|gap|row-gap|column-gap|scroll-(margin|padding))|^--tw-space-/,
  ],
  [
    'sizing',
    /^(width|height|min-width|min-height|max-width|max-height|inline-size|block-size|flex-basis)$/,
  ],
  [
    'typography',
    /^(font|line-height|letter-spacing|text-|white-space|word-break|overflow-wrap|hyphens|vertical-align|list-style|--tw-font|--tw-leading|--tw-tracking|font-size)/,
  ],
  [
    'border',
    /^(border|outline|--tw-border|--tw-outline|--tw-ring|--tw-divide)/,
  ],
  [
    'effect',
    /^(box-shadow|opacity|filter|backdrop-filter|mix-blend|background-blend|--tw-shadow|--tw-inset|--tw-blur|--tw-backdrop|--tw-drop|--tw-brightness|--tw-contrast|--tw-grayscale|--tw-hue|--tw-invert|--tw-saturate|--tw-sepia|--tw-opacity)/,
  ],
  [
    'motion',
    /^(transition|animation|--tw-duration|--tw-ease|transform|translate|rotate|scale|--tw-translate|--tw-rotate|--tw-scale|--tw-skew|--tw-enter|--tw-exit|--tw-animation)/,
  ],
]

const COMPOUND_VARIANTS = ['group', 'peer', 'not', 'has', 'in']
const COMPOUND_STATES = [
  'hover',
  'focus',
  'focus-visible',
  'focus-within',
  'active',
  'disabled',
  'checked',
  'open',
  'invalid',
  'required',
  'empty',
  'first',
  'last',
  'aria-expanded',
  'aria-selected',
  'aria-checked',
  'aria-disabled',
]
const DATA_VARIANTS = [
  'data-stuck',
  'data-selected',
  'data-disabled',
  'data-dragging',
  'data-[state=open]',
  'data-[state=closed]',
  'data-[state=checked]',
  'data-[state=active]',
  'data-[disabled]',
  'data-[highlighted]',
  'data-[side=top]',
  'data-[side=bottom]',
  'data-[side=left]',
  'data-[side=right]',
  'data-[orientation=horizontal]',
  'data-[orientation=vertical]',
]

const variablesOf = css =>
  [...css.matchAll(/^\s*(--[\w-]+)\s*:/gm)].map(match => match[1])

const firstRule = css => {
  const end = css.indexOf('\n}\n')
  return end === -1 ? css : css.slice(0, end)
}

const declarationsOf = css =>
  [...firstRule(css).matchAll(/^\s*(-{0,2}[a-z][\w-]*)\s*:\s*(.+);\s*$/gm)].map(
    ([, property, value]) => ({ property, value })
  )

const visibleDeclarations = declarations => {
  const plain = declarations.filter(
    ({ property }) => !property.startsWith('--tw-')
  )
  return plain.length ? plain : declarations
}

const clip = text =>
  text.length > DETAIL_LIMIT ? `${text.slice(0, DETAIL_LIMIT - 1)}…` : text

const colorOf = declarations =>
  declarations.find(
    ({ property, value }) =>
      COLOR_PROPERTIES.has(property) &&
      !value.includes('--tw-') &&
      !value.startsWith('linear-gradient')
  )?.value

const kindOf = (declarations, color) => {
  if (color) return 'color'
  const properties = declarations.map(({ property }) => property)
  const rule = KIND_RULES.find(([, pattern]) =>
    properties.some(property => pattern.test(property))
  )
  return rule ? rule[0] : 'layout'
}

const TOKEN_NAMESPACES = [
  'background-color',
  'text-color',
  'border-color',
  'border-width',
  'fill',
  'shadow',
  'spacing',
  'radius',
  'text',
  'leading',
  'blur',
  'duration',
  'ease',
]

const VARIABLE_FORMS = {
  'border-color': [
    'ring',
    'ring-offset',
    'inset-ring',
    'outline',
    'stroke',
    'decoration',
  ],
  'background-color': ['stroke', 'from', 'via', 'to'],
  'text-color': ['caret', 'accent', 'decoration'],
  duration: ['duration'],
  ease: ['ease'],
}

const namespaceOf = variable =>
  TOKEN_NAMESPACES.filter(namespace =>
    variable.startsWith(`--${namespace}-`)
  ).sort((left, right) => right.length - left.length)[0]

const tokenOf = variable => {
  const namespace = namespaceOf(variable)
  if (
    !namespace ||
    variable.endsWith('-line-height') ||
    variable.includes('--', 2)
  )
    return null
  return { variable, namespace, key: variable.slice(namespace.length + 3) }
}

const matchesKey = (className, { namespace, key }) =>
  key.includes('-')
    ? className.endsWith(`-${key}`)
    : className === `${namespace}-${key}`

const tokenVariableOf = (className, css, tokens) => {
  const referenced = [...css.matchAll(/var\((--[\w-]+)/g)]
    .map(match => match[1])
    .find(variable => tokens.variables.has(variable))
  if (referenced) return referenced
  return tokens.list
    .filter(token => matchesKey(className, token))
    .sort((left, right) => right.key.length - left.key.length)[0]?.variable
}

const loadTokens = async () => {
  const themesDir = path.join(tokensDist, 'themes')
  const files = await readdir(themesDir)
  const sources = await Promise.all(
    files.map(file => readFile(path.join(themesDir, file), 'utf8'))
  )
  const variables = new Set(sources.flatMap(variablesOf))
  const list = [...variables].map(tokenOf).filter(Boolean)
  const typography = await readFile(
    path.join(tokensDist, 'utilities', 'typography.css'),
    'utf8'
  )
  const utilities = new Set(
    [...typography.matchAll(/^@utility\s+([\w-]+)/gm)].map(match => match[1])
  )
  return { variables, list, utilities }
}

const variableForms = tokens =>
  tokens.list.flatMap(({ variable, namespace, key }) =>
    (VARIABLE_FORMS[namespace] ?? []).flatMap(prefix => [
      { className: `${prefix}-${key}` },
      { className: `${prefix}-(${variable})`, alias: `${prefix}-${key}` },
    ])
  )

const classNamesOf = designSystem =>
  designSystem
    .getClassList()
    .map(([className]) => className)
    .filter(className => !SKIPPED_ROOTS.test(className))

const variantNamesOf = designSystem =>
  designSystem.getVariants().flatMap(variant => {
    if (variant.name === '*' || variant.name === '**') return []
    if (COMPOUND_VARIANTS.includes(variant.name))
      return COMPOUND_STATES.map(state => `${variant.name}-${state}`)
    if (variant.name === 'data') return DATA_VARIANTS
    if (!variant.values.length) return variant.isArbitrary ? [] : [variant.name]
    const separator = variant.hasDash ? '-' : ''
    return variant.values.map(value => `${variant.name}${separator}${value}`)
  })

const sourceOf = (className, variable, systems, tokens) => {
  if (tokens.utilities.has(className)) return 'token'
  if (systems.vanilla.has(className)) return 'tailwind'
  if (variable) return 'token'
  return systems.plugin.has(className) ? 'plugin' : 'custom'
}

const detailOf = (className, source, variable, declarations) => {
  if (source === 'token' && variable && !className.includes(variable))
    return variable
  return clip(
    visibleDeclarations(declarations)
      .map(({ property, value }) => `${property}: ${value}`)
      .join('; ')
  )
}

const loadSystem = async css => loadDesignSystem(css, { base: stylesDir })

export const buildClassCatalog = async (file = CLASS_CATALOG_FILE) => {
  const globalsCss = await readFile(path.join(stylesDir, 'globals.css'), 'utf8')
  const [designSystem, vanillaSystem, pluginSystem, tokens] = await Promise.all(
    [
      loadSystem(globalsCss),
      loadSystem("@import 'tailwindcss';"),
      loadSystem("@import 'tailwindcss';\n@import 'tw-animate-css';"),
      loadTokens(),
    ]
  )

  const systems = {
    vanilla: new Set(classNamesOf(vanillaSystem)),
    plugin: new Set(classNamesOf(pluginSystem)),
  }
  const aliases = new Map(
    variableForms(tokens)
      .filter(form => form.alias)
      .map(form => [form.className, form.alias])
  )
  const classNames = [
    ...new Set([
      ...classNamesOf(designSystem),
      ...variableForms(tokens).map(form => form.className),
    ]),
  ]
  const cssList = designSystem.candidatesToCss(classNames)

  const classes = classNames.flatMap((className, index) => {
    const css = cssList[index]
    if (!css) return []
    const declarations = declarationsOf(css)
    const isTypography = tokens.utilities.has(className)
    const color = isTypography ? undefined : colorOf(declarations)
    const variable = isTypography
      ? undefined
      : tokenVariableOf(className, css, tokens)
    const source = sourceOf(className, variable, systems, tokens)
    const entry = [
      className,
      isTypography ? 'typography' : kindOf(declarations, color),
      source,
      detailOf(className, source, variable, declarations),
    ]
    const alias = aliases.get(className)
    if (alias) return [[...entry, color ?? '', alias]]
    return color ? [[...entry, color]] : [entry]
  })

  const variants = [...new Set(variantNamesOf(designSystem))]

  const content = `${JSON.stringify({ classes, variants })}\n`
  await mkdir(path.dirname(file), { recursive: true })
  const previous = await readFile(file, 'utf8').catch(() => null)
  if (previous !== content) await writeFile(file, content)
  else await utimes(file, new Date(), new Date())
  const counts = classes.reduce(
    (total, [, , source]) => ({ ...total, [source]: (total[source] ?? 0) + 1 }),
    {}
  )
  console.log(
    `Wrote ${classes.length} classes (${JSON.stringify(counts)}) and ${variants.length} variants to ${path.relative(process.cwd(), file)}`
  )
}

if (process.argv[1] === fileURLToPath(import.meta.url))
  await buildClassCatalog()
