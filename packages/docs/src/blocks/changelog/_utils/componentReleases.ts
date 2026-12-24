export const RECENT_RELEASES = 5
export const OLDER_RELEASES_STEP = 10
export const UNRELEASED_ANCHOR = 'release-unreleased'

export const visibleCount = (total: number, olderShown: number) =>
  Math.min(total, RECENT_RELEASES + olderShown)

export const olderShownFor = (index: number, olderShown: number) =>
  index < RECENT_RELEASES + olderShown
    ? olderShown
    : Math.ceil((index + 1 - RECENT_RELEASES) / OLDER_RELEASES_STEP) *
      OLDER_RELEASES_STEP
