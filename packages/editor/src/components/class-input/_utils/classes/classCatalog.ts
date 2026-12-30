import { loadPlaygroundData } from '@editor/utils/playground/playgroundData'

export type ClassKind =
  | 'color'
  | 'spacing'
  | 'sizing'
  | 'typography'
  | 'border'
  | 'effect'
  | 'motion'
  | 'layout'
  | 'variant'
  | 'key'

export type ClassSource =
  | 'token'
  | 'tailwind'
  | 'plugin'
  | 'custom'
  | 'variant'
  | 'key'

export interface ClassEntry {
  className: string
  kind: ClassKind
  source: ClassSource
  detail?: string
  swatch?: string
  alias?: string
}

export interface ClassCatalog {
  classes: ClassEntry[]
  variants: ClassEntry[]
}

export type RawClassEntry = [string, string, string, string, string?, string?]

export interface RawClassCatalog {
  classes: RawClassEntry[]
  variants: string[]
}

const toEntry = ([
  className,
  kind,
  source,
  detail,
  swatch,
  alias,
]: RawClassEntry): ClassEntry => ({
  className,
  kind: kind as ClassKind,
  source: source as ClassSource,
  detail,
  swatch: swatch || undefined,
  alias,
})

const toVariantEntry = (name: string): ClassEntry => ({
  className: `${name}:`,
  kind: 'variant',
  source: 'variant',
})

export const toClassCatalog = (raw: RawClassCatalog): ClassCatalog => ({
  classes: raw.classes.map(toEntry),
  variants: raw.variants.map(toVariantEntry),
})

let loadedCatalog: ClassCatalog | null = null
let pendingCatalog: Promise<ClassCatalog> | null = null

export const readClassCatalog = () => loadedCatalog

const fetchClassCatalog = async () => {
  const raw = await loadPlaygroundData<RawClassCatalog>('classCatalog.json')
  loadedCatalog = toClassCatalog(raw)
  return loadedCatalog
}

export const loadClassCatalog = () => {
  pendingCatalog ??= fetchClassCatalog().catch(error => {
    pendingCatalog = null
    throw error
  })
  return pendingCatalog
}
