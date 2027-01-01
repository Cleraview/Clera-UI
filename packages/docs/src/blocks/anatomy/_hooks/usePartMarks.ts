import { useEffect, useState, type RefObject } from 'react'
import { measureParts, placeMarks } from '@/blocks/anatomy/_utils'
import type { AnatomyPart, PartMark } from '@/blocks/anatomy/types'

export const usePartMarks = (
  stageRef: RefObject<HTMLElement | null>,
  parts: AnatomyPart[]
) => {
  const [marks, setMarks] = useState<PartMark[]>([])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const measure = () => setMarks(placeMarks(measureParts(stage, parts)))
    measure()
    void document.fonts?.ready.then(measure)
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [stageRef, parts])

  return marks
}
