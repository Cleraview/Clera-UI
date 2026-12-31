'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotion } from '../../motion/use-reduced-motion'
import {
  findScroller,
  focusSection,
  readScrollport,
  readScrollSpy,
  resolveOffset,
  sectionInset,
} from './_utils'
import type { UseScrollSpyOptions, UseScrollSpyResult } from './types'

const SETTLE_DELAY = 150

export const useScrollSpy = (
  ids: string[],
  { offset = 0, onActiveChange, onProgress }: UseScrollSpyOptions = {}
): UseScrollSpyResult => {
  const [activeId, setActiveId] = useState<string | null>(null)
  const isReducedMotion = useReducedMotion()
  const settleTimer = useRef<number | null>(null)
  const chosenId = useRef<string | null>(null)
  const reportedId = useRef<string | null>(null)
  const progressListener = useRef(onProgress)
  const idKey = ids.join(' ')
  const sectionIds = useMemo(() => idKey.split(' ').filter(Boolean), [idKey])

  useEffect(() => {
    progressListener.current = onProgress
  }, [onProgress])

  const holdUntilSettled = useCallback(() => {
    if (settleTimer.current !== null) window.clearTimeout(settleTimer.current)
    settleTimer.current = window.setTimeout(() => {
      settleTimer.current = null
      const index = sectionIds.indexOf(chosenId.current ?? '')
      if (index < 0) return
      progressListener.current?.({ index, progress: 0, distanceToNext: null })
    }, SETTLE_DELAY)
  }, [sectionIds])

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const reading = readScrollSpy(sectionIds, offset)
      if (settleTimer.current === null) setActiveId(reading?.activeId ?? null)
      if (!reading) return
      const { index, progress, distanceToNext } = reading
      progressListener.current?.({ index, progress, distanceToNext })
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const handleScroll = () => {
      if (settleTimer.current !== null) holdUntilSettled()
      schedule()
    }
    update()
    document.addEventListener('scroll', handleScroll, {
      capture: true,
      passive: true,
    })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('scroll', handleScroll, { capture: true })
      window.removeEventListener('resize', schedule)
    }
  }, [sectionIds, offset, holdUntilSettled])

  useEffect(
    () => () => {
      if (settleTimer.current !== null) window.clearTimeout(settleTimer.current)
    },
    []
  )

  useEffect(() => {
    if (activeId === null || reportedId.current === activeId) return
    reportedId.current = activeId
    onActiveChange?.(activeId)
  }, [activeId, onActiveChange])

  const scrollToSection = useCallback(
    (id: string) => {
      const section = document.getElementById(id)
      if (!section) return
      const scroller = findScroller(section)
      const { top, height, scrollTop } = readScrollport(scroller)
      const distance =
        section.getBoundingClientRect().top -
        top -
        sectionInset(section, scroller, resolveOffset(offset, height))
      chosenId.current = id
      setActiveId(id)
      holdUntilSettled()
      ;(scroller ?? window).scrollTo({
        top: scrollTop + distance,
        behavior: isReducedMotion ? 'auto' : 'smooth',
      })
      focusSection(section)
    },
    [offset, isReducedMotion, holdUntilSettled]
  )

  return { activeId, scrollToSection }
}
