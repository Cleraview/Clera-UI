import type { PlannedPage } from '@/config/plannedPages'
import type { LandingPage } from '@/blocks/landing/_utils/landingEntries'

const keyOf = (name: string) => name.trim().toLowerCase()

export const plannedEntries = (
  planned: readonly PlannedPage[],
  group: string,
  released: readonly LandingPage[]
): LandingPage[] => {
  const shipped = new Set(released.map(page => keyOf(page.name)))
  return planned
    .filter(page => page.group === group && !shipped.has(keyOf(page.name)))
    .map(page => ({
      id: `planned-${keyOf(page.name).replace(/\s+/g, '-')}`,
      title: `${group}/${page.name}`,
      name: page.name,
      description: page.description,
      category: page.category,
      planned: true,
    }))
}
