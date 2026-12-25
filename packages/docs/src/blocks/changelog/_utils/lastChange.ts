import type { Changelog, Release } from '@/utils/changelog/changelogData'

export type LastChange =
  | { kind: 'upcoming'; count: number }
  | { kind: 'release'; release: Release }
  | null

export const lastChange = (changes: Changelog): LastChange => {
  if (changes.upcoming.length > 0)
    return { kind: 'upcoming', count: changes.upcoming.length }
  const [latest] = changes.releases
  return latest ? { kind: 'release', release: latest } : null
}
