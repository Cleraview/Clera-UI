import type { ClassCatalog, ClassKind } from './classCatalog'

interface ClassLookup {
  classes: Map<string, ClassKind>
  variants: Set<string>
}

const ARBITRARY = /[[(]/
const MODIFIER = /^(\d+(\.\d+)?|\[.+\]|\(.+\))$/
const MARKER_CLASSES = /^(group|peer)(\/[\w-]+)?$/
const UNLISTED_PREFIXES = ['mask-']
const ANY_CHILD_VARIANTS = new Set(['*', '**'])
const DATA_VARIANT =
  /^((group|peer|not|has|in)-)*data-[a-z][a-z0-9]*(-[a-z0-9]+)*(\/[\w-]+)?$/

const lookups = new WeakMap<ClassCatalog, ClassLookup>()

const lookupFor = (catalog: ClassCatalog): ClassLookup => {
  const cached = lookups.get(catalog)
  if (cached) return cached
  const lookup = {
    classes: new Map(
      catalog.classes.map(entry => [entry.className, entry.kind] as const)
    ),
    variants: new Set(
      catalog.variants.map(entry => entry.className.slice(0, -1))
    ),
  }
  lookups.set(catalog, lookup)
  return lookup
}

const withoutName = (variant: string) => variant.replace(/\/[\w-]+$/, '')

const isKnownVariant = (variant: string, lookup: ClassLookup) =>
  ANY_CHILD_VARIANTS.has(variant) ||
  DATA_VARIANT.test(variant) ||
  lookup.variants.has(variant) ||
  lookup.variants.has(withoutName(variant))

const isListed = (utility: string, lookup: ClassLookup) =>
  lookup.classes.has(utility) ||
  MARKER_CLASSES.test(utility) ||
  UNLISTED_PREFIXES.some(prefix => utility.startsWith(prefix))

const takesModifier = (base: string, lookup: ClassLookup) => {
  const kind = lookup.classes.get(base)
  return kind === 'color' || (kind === 'typography' && base.startsWith('text-'))
}

const hasKnownModifier = (utility: string, lookup: ClassLookup) => {
  const slash = utility.lastIndexOf('/')
  if (slash < 0 || !MODIFIER.test(utility.slice(slash + 1))) return false
  return takesModifier(utility.slice(0, slash), lookup)
}

const isKnownUtility = (utility: string, lookup: ClassLookup) => {
  const bare = utility.replace(/^!|!$/g, '')
  const positive = bare.replace(/^-/, '')
  return (
    isListed(bare, lookup) ||
    isListed(positive, lookup) ||
    hasKnownModifier(positive, lookup)
  )
}

export const isKnownClass = (token: string, catalog: ClassCatalog) => {
  if (ARBITRARY.test(token)) return true
  const lookup = lookupFor(catalog)
  const segments = token.split(':')
  const utility = segments.pop() ?? ''
  return (
    segments.every(variant => isKnownVariant(variant, lookup)) &&
    isKnownUtility(utility, lookup)
  )
}
