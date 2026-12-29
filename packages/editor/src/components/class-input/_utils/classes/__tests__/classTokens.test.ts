import { loadClassCatalog } from '../classCatalog'
import { classTokenParts, unknownClasses } from '../classTokens'
import type { ClassCatalog } from '../classCatalog'

let catalog: ClassCatalog

beforeAll(async () => {
  catalog = await loadClassCatalog()
})

const statuses = (value: string, caret?: number) =>
  classTokenParts(value, { catalog, caret })
    .filter(part => part.text.trim())
    .map(part => [part.text, part.status])

describe('classTokenParts', () => {
  it('keeps spacing and offsets and flags invalid classes', () => {
    expect(classTokenParts('p-4  m-2; flex')).toEqual([
      { text: 'p-4', start: 0, status: 'plain' },
      { text: '  ', start: 3, status: 'plain' },
      { text: 'm-2;', start: 5, status: 'invalid' },
      { text: ' ', start: 9, status: 'plain' },
      { text: 'flex', start: 10, status: 'plain' },
    ])
  })

  it('returns no parts for an empty value', () => {
    expect(classTokenParts('')).toEqual([])
  })

  it('marks well formed classes that do not exist as unknown', () => {
    expect(statuses('p-4 decoration-ds-destructive m-2;')).toEqual([
      ['p-4', 'plain'],
      ['decoration-ds-destructive', 'unknown'],
      ['m-2;', 'invalid'],
    ])
  })

  it('leaves the class under the caret alone while it is typed', () => {
    expect(statuses('p-4 bg-ds-pri', 13)).toEqual([
      ['p-4', 'plain'],
      ['bg-ds-pri', 'plain'],
    ])
    expect(statuses('p-4 bg-ds-pri')).toContainEqual(['bg-ds-pri', 'unknown'])
  })

  it('lists each unknown class once', () => {
    const parts = classTokenParts('foo p-4 foo bar', { catalog })
    expect(unknownClasses(parts)).toEqual(['foo', 'bar'])
  })
})
