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

const byName = (a: LandingPage, b: LandingPage) =>
  Number(Boolean(a.planned)) - Number(Boolean(b.planned)) ||
  a.name.localeCompare(b.name)

const byLabel = (a: LandingGroup, b: LandingGroup) => {
  if (a.id === OTHER_CATEGORY) return 1
  if (b.id === OTHER_CATEGORY) return -1
  return a.label.localeCompare(b.label)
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
