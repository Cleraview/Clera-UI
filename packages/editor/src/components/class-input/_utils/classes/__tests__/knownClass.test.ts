import { loadClassCatalog } from '../classCatalog'
import { isKnownClass } from '../knownClass'
import type { ClassCatalog } from '../classCatalog'

let catalog: ClassCatalog

beforeAll(async () => {
  catalog = await loadClassCatalog()
})

describe('isKnownClass', () => {
  it.each([
    'p-4',
    'bg-ds-neutral',
    'hover:bg-ds-primary-bold',
    'dark:md:hover:text-ds-subtle',
    '-mt-2',
    '!p-4',
    'p-4!',
    'w-1/2',
    'bg-ds-neutral/50',
    'bg-red-500/[0.3]',
    'text-sm/6',
    'group',
    'peer/item',
    'group-hover/item:flex',
    '@md:grid',
    '*:p-2',
    'data-[state=open]:rotate-90',
    'data-stuck:shadow-ds-elevation-overlay',
    'data-stuck:ring-1',
    'not-data-selected:flex',
    'group-data-disabled/header:flex',
    'dark:data-drag-over:flex',
    'w-[calc(100%-2rem)]',
    'bg-(--chart-ds-categorical-1)',
    'mask-linear-0',
    'animate-in',
    'text-ds-code-sm',
  ])('knows %p', token => {
    expect(isKnownClass(token, catalog)).toBe(true)
  })

  it.each([
    'decoration-ds-destructive',
    'bg-ds-nope',
    'flexx',
    'hovr:flex',
    'data:flex',
    'data-:flex',
    'dat-stuck:flex',
    'data-stuck:flexx',
    'p-4/50',
    'ring-ds-focused',
  ])('does not know %p', token => {
    expect(isKnownClass(token, catalog)).toBe(false)
  })
})
