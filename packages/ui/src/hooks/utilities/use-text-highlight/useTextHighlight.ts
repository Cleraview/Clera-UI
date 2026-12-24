'use client'

import { useEffect, type RefObject } from 'react'

export interface UseTextHighlightOptions {
  name?: string
  enabled?: boolean
  clearOnInteraction?: boolean
}

const SKIPPED_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA'])

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const termPattern = (terms: readonly string[]) =>
  new RegExp(
    `(?<![\\p{L}\\p{N}])(?:${[...terms]
      .filter(Boolean)
      .sort((a, b) => b.length - a.length)
      .map(escape)
      .join('|')})[\\p{L}\\p{N}]*`,
    'giu'
  )

export const findTextRanges = (
  root: Node,
  terms: readonly string[]
): Range[] => {
  if (!terms.some(Boolean)) return []
  const pattern = termPattern(terms)
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: node =>
      node.parentElement && SKIPPED_TAGS.has(node.parentElement.tagName)
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  })
  const ranges: Range[] = []
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    for (const match of (node.textContent ?? '').matchAll(pattern)) {
      const range = document.createRange()
      range.setStart(node, match.index)
      range.setEnd(node, match.index + match[0].length)
      ranges.push(range)
    }
  }
  return ranges
}

export const supportsTextHighlight = () =>
  typeof CSS !== 'undefined' &&
  'highlights' in CSS &&
  typeof Highlight !== 'undefined'

export const useTextHighlight = (
  ref: RefObject<HTMLElement | null>,
  terms: readonly string[],
  {
    name = 'search-match',
    enabled = true,
    clearOnInteraction = true,
  }: UseTextHighlightOptions = {}
) => {
  const key = terms.join('\u0000')

  useEffect(() => {
    const root = ref.current
    const words = key ? key.split('\u0000') : []
    if (!enabled || !root || !words.length || !supportsTextHighlight()) return

    const apply = () =>
      CSS.highlights.set(name, new Highlight(...findTextRanges(root, words)))
    let frame = 0
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(apply)
    })
    const clear = () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      CSS.highlights.delete(name)
      window.removeEventListener('pointerdown', clear)
      window.removeEventListener('keydown', clear)
    }

    apply()
    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    })
    if (clearOnInteraction) {
      window.addEventListener('pointerdown', clear)
      window.addEventListener('keydown', clear)
    }
    return clear
  }, [ref, key, name, enabled, clearOnInteraction])
}
