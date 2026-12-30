import {
  applyTextEdit,
  backspaceIndent,
  deleteEmptyPair,
  indentLines,
  newlineWithIndent,
  outdentLines,
  typeCharacter,
  type TextEdit,
} from '..'

const caretOf = (marked: string) => marked.indexOf('|')
const strip = (marked: string) => {
  const caret = caretOf(marked)
  return marked.slice(0, caret) + marked.slice(caret + 1)
}

const run = (
  edit: (
    text: string,
    selection: { start: number; end: number }
  ) => TextEdit | null,
  marked: string
) => {
  const text = strip(marked)
  const caret = caretOf(marked)
  const result = edit(text, { start: caret, end: caret })
  if (!result) return null
  const next = applyTextEdit(text, result)
  const position = result.selection.start
  return `${next.slice(0, position)}|${next.slice(position)}`
}

describe('newlineWithIndent', () => {
  it('keeps the indent of the current line', () => {
    expect(run(newlineWithIndent, '{\n    "a": 1,|\n}')).toBe(
      '{\n    "a": 1,\n    |\n}'
    )
  })

  it('goes one level deeper after an opening bracket', () => {
    expect(run(newlineWithIndent, '{\n  "a": [|')).toBe('{\n  "a": [\n    |')
  })

  it('puts the closing bracket on its own line', () => {
    expect(run(newlineWithIndent, '  {|}')).toBe('  {\n    |\n  }')
    expect(run(newlineWithIndent, '[| ]')).toBe('[\n  |\n]')
  })

  it('leaves a closer on a later line alone', () => {
    expect(run(newlineWithIndent, '{\n  "a": {|\n}')).toBe(
      '{\n  "a": {\n    |\n}'
    )
  })

  it('starts at column zero on an unindented line', () => {
    expect(run(newlineWithIndent, '"a"|')).toBe('"a"\n|')
  })
})

describe('backspaceIndent', () => {
  it('removes one indent level inside leading spaces', () => {
    expect(run(backspaceIndent, '{\n    |')).toBe('{\n  |')
    expect(run(backspaceIndent, '{\n  |')).toBe('{\n|')
  })

  it('snaps an odd column back to the previous level', () => {
    expect(run(backspaceIndent, '   |')).toBe('  |')
  })

  it('leaves normal deletes to the browser', () => {
    expect(run(backspaceIndent, '  "a|')).toBeNull()
    expect(run(backspaceIndent, '|x')).toBeNull()
  })
})

describe('indentLines', () => {
  it('inserts spaces up to the next indent level at the caret', () => {
    expect(run(indentLines, '|x')).toBe('  |x')
    expect(run(indentLines, ' |x')).toBe('  |x')
    expect(run(indentLines, '{|')).toBe('{ |')
  })

  it('indents every selected line and keeps them selected', () => {
    const text = '{\n"a": 1,\n"b": 2\n}'
    const start = text.indexOf('"a"')
    const end = text.indexOf('2') + 1
    const edit = indentLines(text, { start, end })
    expect(applyTextEdit(text, edit)).toBe('{\n  "a": 1,\n  "b": 2\n}')
    expect(edit.selection).toEqual({ start: 2, end: 2 + edit.insert.length })
  })
})

describe('outdentLines', () => {
  it('removes one level from the caret line', () => {
    expect(run(outdentLines, '    "a"|')).toBe('  "a"|')
  })

  it('outdents every selected line', () => {
    const text = '    "a",\n  "b",\n"c"'
    const edit = outdentLines(text, { start: 0, end: text.length })
    expect(applyTextEdit(text, edit)).toBe('  "a",\n"b",\n"c"')
  })
})

const typing =
  (character: string) =>
  (text: string, selection: { start: number; end: number }) =>
    typeCharacter(text, selection, character)

describe('typeCharacter', () => {
  it('closes brackets and quotes and puts the caret inside', () => {
    expect(run(typing('{'), '|')).toBe('{|}')
    expect(run(typing('['), '"a": |,')).toBe('"a": [|],')
    expect(run(typing('"'), '{|}')).toBe('{"|"}')
  })

  it('steps over a closer that is already there', () => {
    expect(run(typing('}'), '{|}')).toBe('{}|')
    expect(run(typing(']'), '[1|]')).toBe('[1]|')
    expect(run(typing('"'), '"abc|"')).toBe('"abc"|')
  })

  it('does not pair before a word or inside a string', () => {
    expect(run(typing('{'), '|abc')).toBeNull()
    expect(run(typing('"'), 'abc|')).toBeNull()
    expect(run(typing('['), '"a |"')).toBeNull()
    expect(run(typing('"'), '"a \\\\|')).toBeNull()
  })

  it('wraps a selection', () => {
    const text = 'py-2'
    const edit = typeCharacter(text, { start: 0, end: 4 }, '"')
    expect(edit && applyTextEdit(text, edit)).toBe('"py-2"')
    expect(edit?.selection).toEqual({ start: 1, end: 5 })
  })

  it('leaves other characters to the browser', () => {
    expect(run(typing('a'), '{|}')).toBeNull()
  })
})

describe('deleteEmptyPair', () => {
  it('removes both halves of an empty pair', () => {
    expect(run(deleteEmptyPair, '{|}')).toBe('|')
    expect(run(deleteEmptyPair, '"a": "|"')).toBe('"a": |')
  })

  it('ignores pairs with content', () => {
    expect(run(deleteEmptyPair, '{a|}')).toBeNull()
  })
})
