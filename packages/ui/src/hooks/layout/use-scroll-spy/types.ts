export type ScrollSpyOffset = number | `${number}%`

export interface ScrollSpyProgress {
  index: number
  progress: number
  distanceToNext: number | null
}

export interface UseScrollSpyOptions {
  offset?: ScrollSpyOffset
  onActiveChange?: (id: string) => void
  onProgress?: (progress: ScrollSpyProgress) => void
}

export interface UseScrollSpyResult {
  activeId: string | null
  scrollToSection: (id: string) => void
}
