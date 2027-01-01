import type { AnatomyPart } from '@/blocks/anatomy/types'

export const measureParts = (stage: HTMLElement, parts: AnatomyPart[]) => {
  const stageLeft = stage.getBoundingClientRect().left
  return parts.flatMap(({ slot, index = 0 }) => {
    const element = stage.querySelectorAll(`[data-slot="${slot}"]`)[index]
    if (!element) return []
    const { left, width } = element.getBoundingClientRect()
    return [{ slot, left: Math.round(left - stageLeft + width / 2) }]
  })
}
