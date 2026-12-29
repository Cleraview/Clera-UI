import { findFoldRanges } from './foldRanges'
import { toFullOffset, type FoldView } from './foldView'

export interface FoldedEdit {
  text: string
  folded: Set<string>
  caret: number
}

const commonPrefix = (left: string, right: string) => {
  const limit = Math.min(left.length, right.length)
  let index = 0
  while (index < limit && left[index] === right[index]) index++
  return index
}

const commonSuffix = (left: string, right: string, prefix: number) => {
  const limit = Math.min(left.length, right.length) - prefix
  let index = 0
  while (
    index < limit &&
    left[left.length - 1 - index] === right[right.length - 1 - index]
  )
    index++
  return index
}

export const applyFoldedEdit = (
  fullText: string,
  view: FoldView,
  nextVisible: string,
  folded: Set<string>
): FoldedEdit => {
  const prefix = commonPrefix(view.text, nextVisible)
  const suffix = commonSuffix(view.text, nextVisible, prefix)
  const removedEnd = view.text.length - suffix
  const inserted = nextVisible.slice(prefix, nextVisible.length - suffix)
  const fullStart = toFullOffset(view, prefix)
  const fullEnd = toFullOffset(view, removedEnd)
  const text = fullText.slice(0, fullStart) + inserted + fullText.slice(fullEnd)
  const removedFolds = new Set(
    view.folds
      .filter(
        (_, index) =>
          view.markerOffsets[index] >= prefix &&
          view.markerOffsets[index] < removedEnd
      )
      .map(fold => fold.id)
  )
  const validIds = new Set(findFoldRanges(text).map(range => range.id))
  return {
    text,
    caret: fullStart + inserted.length,
    folded: new Set(
      [...folded].filter(id => validIds.has(id) && !removedFolds.has(id))
    ),
  }
}
