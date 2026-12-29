import { buildJsonRules, typesForKey } from '../jsonRules'
import { inferJsonRules } from '../inferJsonRules'

describe('inferJsonRules', () => {
  it('reads value types from a Record summary', () => {
    expect(inferJsonRules('Partial<Record<CollapsibleSlot, string>>')).toEqual({
      keys: [],
      strictKeys: false,
      valueTypes: ['string'],
      keyTypes: {},
    })
  })

  it('reads keys from a literal key union', () => {
    expect(
      inferJsonRules("Record<'track' | 'fill', string | number>")
    ).toMatchObject({
      keys: ['track', 'fill'],
      strictKeys: true,
      valueTypes: ['string', 'number'],
    })
  })

  it('reads keys and types from an object literal summary', () => {
    expect(
      inferJsonRules("{ label: string; count?: number; tone: 'a' | 'b' }")
    ).toEqual({
      keys: ['label', 'count', 'tone'],
      strictKeys: true,
      keyTypes: { label: ['string'], count: ['number'], tone: ['string'] },
    })
  })

  it('reads item rules from an array of object literals', () => {
    expect(
      inferJsonRules(
        '{ value: string, title: ReactNode, disabled?: boolean }[]'
      )
    ).toEqual({
      keys: ['value', 'title', 'disabled'],
      strictKeys: true,
      keyTypes: { value: ['string'], disabled: ['boolean'] },
    })
  })

  it('ignores commas inside nested types', () => {
    expect(
      inferJsonRules(
        '{ onChange: (event: Event, value: string) => void; meta: { a: string; b: number }; label: string }'
      ).keys
    ).toEqual(['onChange', 'meta', 'label'])
  })

  it('returns no rules for summaries it does not understand', () => {
    expect(inferJsonRules('BreadcrumbItem[]')).toEqual({
      keys: [],
      strictKeys: false,
      keyTypes: {},
    })
  })
})

describe('buildJsonRules', () => {
  it('lets the fields config win over the summary', () => {
    const rules = buildJsonRules(
      {
        $keys: { options: ['header', 'title'], strict: true },
        $values: { types: ['string'] },
        badge: { types: ['string', 'number'] },
        disabled: { kind: 'boolean' },
        type: { options: ['item', 'separator'] },
      },
      'Partial<Record<Slot, number>>'
    )
    expect(rules.keys).toEqual(['header', 'title', 'badge', 'disabled', 'type'])
    expect(rules.strictKeys).toBe(true)
    expect(typesForKey(rules, 'header')).toEqual(['string'])
    expect(typesForKey(rules, 'badge')).toEqual(['string', 'number'])
    expect(typesForKey(rules, 'disabled')).toEqual(['boolean'])
    expect(rules.keyOptions.type).toEqual(['item', 'separator'])
  })

  it('leaves types open when nothing is known', () => {
    expect(typesForKey(buildJsonRules(), 'anything')).toBeUndefined()
  })
})
