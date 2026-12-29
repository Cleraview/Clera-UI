export interface ClassFragment {
  start: number
  end: number
  text: string
}

export interface TextRange {
  start: number
  end: number
}

const isSeparator = (char: string | undefined) =>
  char === undefined || /\s/.test(char)

export const classFragmentAt = (
  value: string,
  caret: number,
  range: TextRange = { start: 0, end: value.length }
): ClassFragment => {
  let start = caret
  while (start > range.start && !isSeparator(value[start - 1])) start--
  let end = caret
  while (end < range.end && !isSeparator(value[end])) end++
  return { start, end, text: value.slice(start, caret) }
}

export const replaceFragment = (
  value: string,
  fragment: ClassFragment,
  replacement: string
) => ({
  value: `${value.slice(0, fragment.start)}${replacement}${value.slice(fragment.end)}`,
  caret: fragment.start + replacement.length,
})
