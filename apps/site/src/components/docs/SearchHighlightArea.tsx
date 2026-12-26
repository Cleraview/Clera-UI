'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useSyncExternalStore, type RefObject } from 'react'
import type React from 'react'
import { useTextHighlight } from '@clera/ui/hooks'
import { pathOf } from '~/content/links'
import {
  clearHighlight,
  highlightSnapshot,
  subscribeHighlight,
} from '~/utils/search/searchClient'

const Painter: React.FC<{
  target: RefObject<HTMLElement | null>
  terms: string[]
}> = ({ target, terms }) => {
  useTextHighlight(target, terms)
  return null
}

export const SearchHighlightArea: React.FC<{
  className?: string
  children: React.ReactNode
}> = ({ className, children }) => {
  const ref = useRef<HTMLDivElement>(null)
  const path = pathOf(usePathname())
  const previous = useRef(path)
  const handoff = useSyncExternalStore(
    subscribeHighlight,
    highlightSnapshot,
    () => null
  )

  useEffect(() => {
    if (previous.current === path) return
    previous.current = path
    if (highlightSnapshot()?.path !== path) clearHighlight()
  }, [path])

  return (
    <div ref={ref} className={className}>
      {children}
      {handoff?.path === path ? (
        <Painter key={handoff.nonce} target={ref} terms={handoff.terms} />
      ) : null}
    </div>
  )
}
