import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  applyFoldedEdit,
  buildFoldView,
  findFoldRanges,
  toFullOffset,
  toVisibleOffset,
  visibleLineNumbers,
  type FoldRange,
} from '@/blocks/playground/json-editor/_utils/folding'

interface UseCodeFoldingOptions {
  value: string
  onChange: (value: string) => void
  getTextarea: () => HTMLTextAreaElement | null
  scrollToLine: (visibleLine: number) => void
}

interface PendingCaret {
  offset: number
  shouldScroll: boolean
}

const sameIds = (left: Set<string>, right: Set<string>) =>
  left.size === right.size && [...left].every(id => right.has(id))

const containing = (ranges: FoldRange[], offset: number) =>
  ranges.filter(range => range.open < offset && offset <= range.close)

export const useCodeFolding = ({
  value,
  onChange,
  getTextarea,
  scrollToLine,
}: UseCodeFoldingOptions) => {
  const [folded, setFolded] = useState<Set<string>>(() => new Set())
  const pendingCaret = useRef<PendingCaret | null>(null)
  const ranges = useMemo(() => findFoldRanges(value), [value])
  const view = useMemo(
    () => buildFoldView(value, ranges, folded),
    [value, ranges, folded]
  )
  const lineNumbers = useMemo(() => visibleLineNumbers(view), [view])
  const rangeByLine = useMemo(
    () => new Map(ranges.map(range => [range.startLine, range])),
    [ranges]
  )

  const placeCaret = useCallback(
    ({ offset, shouldScroll }: PendingCaret) => {
      const textarea = getTextarea()
      if (!textarea) return
      const caret = toVisibleOffset(view, offset)
      textarea.setSelectionRange(caret, caret)
      if (shouldScroll)
        scrollToLine(view.text.slice(0, caret).split('\n').length)
    },
    [view, getTextarea, scrollToLine]
  )

  useLayoutEffect(() => {
    const pending = pendingCaret.current
    if (!pending) return
    pendingCaret.current = null
    placeCaret(pending)
  }, [placeCaret])

  const currentCaret = () => {
    const textarea = getTextarea()
    return textarea ? toFullOffset(view, textarea.selectionStart) : 0
  }

  const updateFolded = (next: Set<string>) => {
    pendingCaret.current = { offset: currentCaret(), shouldScroll: false }
    setFolded(next)
  }

  const editVisible = (nextVisible: string) => {
    const result = applyFoldedEdit(value, view, nextVisible, folded)
    if (!sameIds(result.folded, folded)) {
      pendingCaret.current = { offset: result.caret, shouldScroll: false }
      setFolded(result.folded)
    }
    onChange(result.text)
  }

  const isFolded = (range: FoldRange) => folded.has(range.id)

  const toggle = (range: FoldRange) => {
    const next = new Set(folded)
    if (next.has(range.id)) next.delete(range.id)
    else next.add(range.id)
    updateFolded(next)
  }

  const foldAtCaret = () => {
    const open = containing(ranges, currentCaret()).filter(
      range => !folded.has(range.id)
    )
    const innermost = open[open.length - 1]
    if (innermost) updateFolded(new Set(folded).add(innermost.id))
  }

  const unfoldAtCaret = () => {
    const caret = currentCaret()
    const line = value.slice(0, caret).split('\n').length
    const targets = ranges.filter(
      range =>
        folded.has(range.id) &&
        (range.startLine === line ||
          (range.open < caret && caret <= range.close))
    )
    if (!targets.length) return
    const next = new Set(folded)
    targets.forEach(range => next.delete(range.id))
    updateFolded(next)
  }

  const reveal = (offset: number) => {
    const next = new Set(folded)
    containing(ranges, offset).forEach(range => next.delete(range.id))
    if (sameIds(next, folded)) {
      placeCaret({ offset, shouldScroll: true })
      return
    }
    pendingCaret.current = { offset, shouldScroll: true }
    setFolded(next)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const isShortcut = (event.metaKey || event.ctrlKey) && event.shiftKey
    if (!isShortcut) return false
    if (event.code === 'BracketLeft') foldAtCaret()
    else if (event.code === 'BracketRight') unfoldAtCaret()
    else return false
    event.preventDefault()
    return true
  }

  return {
    view,
    lineNumbers,
    rangeByLine,
    isFolded,
    toggle,
    editVisible,
    reveal,
    onKeyDown,
  }
}
