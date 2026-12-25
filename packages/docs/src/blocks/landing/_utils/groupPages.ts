import {
  categoryLabel,
  OTHER_CATEGORY,
} from '@/blocks/landing/_utils/categoryLabel'
import type { LandingPage } from '@/blocks/landing/_utils/landingEntries'

export interface LandingGroup {
  id: string
  label: string
  pages: LandingPage[]
}

const byName = (left: LandingPage, right: LandingPage) =>
  Number(Boolean(left.planned)) - Number(Boolean(right.planned)) ||
  left.name.localeCompare(right.name)

const byLabel = (left: LandingGroup, right: LandingGroup) => {
  if (left.id === OTHER_CATEGORY) return 1
  if (right.id === OTHER_CATEGORY) return -1
  return left.label.localeCompare(right.label)
}

export const groupPages = (pages: LandingPage[]): LandingGroup[] => {
  const groups = new Map<string, LandingPage[]>()
  for (const page of pages)
    groups.set(page.category, [...(groups.get(page.category) ?? []), page])
  return [...groups]
    .map(([id, list]) => ({
      id,
      label: categoryLabel(id),
      pages: [...list].sort(byName),
    }))
    .sort(byLabel)
}
