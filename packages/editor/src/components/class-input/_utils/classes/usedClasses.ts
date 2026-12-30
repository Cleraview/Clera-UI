import type { ClassFragment, TextRange } from './classFragment'

export const usedClasses = (
  text: string,
  range: TextRange,
  fragment: ClassFragment
): ReadonlySet<string> => {
  const before = text.slice(range.start, fragment.start)
  const after = text.slice(fragment.end, range.end)
  return new Set(`${before} ${after}`.split(/\s+/).filter(Boolean))
}
