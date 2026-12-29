import {
  isKnownClass,
  readClassCatalog,
} from '@/blocks/playground/class-input/_utils/classes'

export const DRAFT_DELAY_MS = 150

export const UNFINISHED_CLASS_DELAY_MS = 600

const hasUnfinishedClass = (text: string) => {
  const catalog = readClassCatalog()
  if (!catalog) return false
  return text
    .split(/\s+/)
    .some(token => token !== '' && !isKnownClass(token, catalog))
}

export const draftDelay = (text: string, isClassText: boolean) =>
  isClassText && hasUnfinishedClass(text)
    ? UNFINISHED_CLASS_DELAY_MS
    : DRAFT_DELAY_MS
