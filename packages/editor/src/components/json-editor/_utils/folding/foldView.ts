import type { FoldRange } from './foldRanges'

export const FOLD_MARK = '\u2026'

export interface FoldView {
  text: string
  folds: FoldRange[]
  markerOffsets: number[]
}

const hiddenLength = (fold: FoldRange) => fold.close - fold.open - 1

export const activeFolds = (ranges: FoldRange[], folded: Set<string>) =>
  ranges
    .filter(range => folded.has(range.id))
    .reduce<FoldRange[]>((active, range) => {
      const outer = active[active.length - 1]
      if (outer && range.open < outer.close) return active
      return [...active, range]
    }, [])

export const buildFoldView = (
  text: string,
  ranges: FoldRange[],
  folded: Set<string>
): FoldView => {
  const folds = activeFolds(ranges, folded)
  const parts: string[] = []
  const markerOffsets: number[] = []
  let cursor = 0
  let visibleLength = 0
  folds.forEach(fold => {
    const before = text.slice(cursor, fold.open + 1)
    parts.push(before, FOLD_MARK)
    visibleLength += before.length
    markerOffsets.push(visibleLength)
    visibleLength += 1
    cursor = fold.close
  })
  parts.push(text.slice(cursor))
  return { text: parts.join(''), folds, markerOffsets }
}

export const toFullOffset = (view: FoldView, visible: number) =>
  view.folds.reduce(
    (offset, fold, index) =>
      view.markerOffsets[index] < visible
        ? offset + hiddenLength(fold) - 1
        : offset,
    visible
  )

export const toVisibleOffset = (view: FoldView, full: number) => {
  let visible = full
  for (const fold of view.folds) {
    if (full <= fold.open) break
    if (full < fold.close) return visible - (full - fold.open - 1)
    visible -= hiddenLength(fold) - 1
  }
  return visible
}

export const visibleLineNumbers = (view: FoldView) => {
  const numbers: number[] = []
  let line = 1
  let markerIndex = 0
  let offset = 0
  view.text.split('\n').forEach(visibleLine => {
    numbers.push(line)
    const lineEnd = offset + visibleLine.length
    while (
      markerIndex < view.markerOffsets.length &&
      view.markerOffsets[markerIndex] <= lineEnd
    ) {
      const fold = view.folds[markerIndex]
      line += fold.endLine - fold.startLine
      markerIndex++
    }
    line++
    offset = lineEnd + 1
  })
  return numbers
}
