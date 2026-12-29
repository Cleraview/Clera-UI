import {
  FOLD_MARK,
  applyFoldedEdit,
  buildFoldView,
  findFoldRanges,
  indentGuideColumns,
  splitMarkers,
  toFullOffset,
  toVisibleOffset,
  visibleLineNumbers,
} from '..'

const text = [
  '{',
  '  "rule": {',
  '    "on": [',
  '      2,',
  '      3',
  '    ],',
  '    "how": "{ not a block"',
  '  },',
  '  "left": 1',
  '}',
].join('\n')

const ruleId = '"rule": {#0'
const onId = '"on": [#0'

describe('findFoldRanges', () => {
  it('finds multi line blocks and skips brackets inside strings', () => {
    expect(
      findFoldRanges(text).map(range => [
        range.id,
        range.startLine,
        range.endLine,
      ])
    ).toEqual([
      ['{#0', 1, 10],
      [ruleId, 2, 8],
      [onId, 3, 6],
    ])
  })
})

describe('buildFoldView', () => {
  const ranges = findFoldRanges(text)

  it('hides a folded block behind a marker and keeps outer folds only', () => {
    const view = buildFoldView(text, ranges, new Set([ruleId, onId]))
    expect(view.text.split('\n')).toEqual([
      '{',
      `  "rule": {${FOLD_MARK}},`,
      '  "left": 1',
      '}',
    ])
    expect(visibleLineNumbers(view)).toEqual([1, 2, 9, 10])
  })

  it('maps offsets between the visible and full text', () => {
    const view = buildFoldView(text, ranges, new Set([onId]))
    const visibleLeft = view.text.indexOf('"how"')
    const fullLeft = text.indexOf('"how"')
    expect(toFullOffset(view, visibleLeft)).toBe(fullLeft)
    expect(toVisibleOffset(view, fullLeft)).toBe(visibleLeft)
    expect(toVisibleOffset(view, text.indexOf('2,'))).toBe(
      view.text.indexOf(FOLD_MARK)
    )
  })
})

describe('applyFoldedEdit', () => {
  const ranges = findFoldRanges(text)

  it('applies typing outside a fold and keeps it folded', () => {
    const folded = new Set([onId])
    const view = buildFoldView(text, ranges, folded)
    const next = view.text.replace('"left": 1', '"left": 12')
    const result = applyFoldedEdit(text, view, next, folded)
    expect(result.text).toBe(text.replace('"left": 1', '"left": 12'))
    expect(result.folded).toEqual(folded)
  })

  it('removes the hidden lines when the marker is deleted', () => {
    const folded = new Set([onId])
    const view = buildFoldView(text, ranges, folded)
    const next = view.text.replace(`[${FOLD_MARK}]`, '[]')
    const result = applyFoldedEdit(text, view, next, folded)
    expect(result.text).toContain('"on": [],')
    expect(result.text).not.toContain('2,')
    expect(result.folded.size).toBe(0)
  })
})

describe('indentGuideColumns', () => {
  it('draws a guide for every two spaces of indent', () => {
    expect(indentGuideColumns('      2,')).toEqual([0, 2, 4])
    expect(indentGuideColumns('{')).toEqual([])
  })
})

describe('splitMarkers', () => {
  it('cuts the fold marker out of its token and keeps the rest', () => {
    const tokens = [
      { types: ['property'], content: '"on"' },
      { types: ['plain'], content: `: [${FOLD_MARK}],` },
    ]
    expect(splitMarkers(tokens, [7])).toEqual([
      { kind: 'text', content: '"on"', types: ['property'] },
      { kind: 'text', content: ': [', types: ['plain'] },
      { kind: 'marker', content: FOLD_MARK },
      { kind: 'text', content: '],', types: ['plain'] },
    ])
  })
})
