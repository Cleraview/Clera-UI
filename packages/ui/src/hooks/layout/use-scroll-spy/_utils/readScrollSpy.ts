import type { ScrollSpyOffset, ScrollSpyProgress } from '../types'
import { findScroller } from './findScroller'
import { measureProgress } from './measureProgress'
import { readingShift } from './readingShift'
import { readScrollport } from './readScrollport'
import { resolveOffset } from './resolveOffset'
import { sectionInset } from './sectionInset'

export interface ScrollSpyReading extends ScrollSpyProgress {
  activeId: string
}

const findSections = (ids: string[]) =>
  ids
    .map(id => document.getElementById(id))
    .filter((section): section is HTMLElement => section !== null)

export const readScrollSpy = (
  ids: string[],
  offset: ScrollSpyOffset
): ScrollSpyReading | null => {
  const sections = findSections(ids)
  if (!sections.length) return null
  const scroller = findScroller(sections[0])
  const scrollport = readScrollport(scroller)
  const offsetPixels = resolveOffset(offset, scrollport.height)
  const distances = sections.map(
    section =>
      section.getBoundingClientRect().top -
      scrollport.top -
      sectionInset(section, scroller, offsetPixels)
  )
  const shift = readingShift(distances[distances.length - 1], scrollport)
  const reading = measureProgress(
    distances.map(distance => distance - shift),
    scrollport.isAtEnd
  )
  const activeId = sections[reading.index].id
  return { ...reading, activeId, index: ids.indexOf(activeId) }
}
