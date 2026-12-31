const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'summary',
  '[contenteditable="true"]',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

const isOutside = (removed: HTMLElement) => (candidate: HTMLElement) =>
  !removed.contains(candidate) && !candidate.closest('[inert]')

const follows = (removed: HTMLElement, candidate: HTMLElement) =>
  Boolean(
    removed.compareDocumentPosition(candidate) &
    Node.DOCUMENT_POSITION_FOLLOWING
  )

export const findFocusAfterRemoval = (
  removed: HTMLElement
): HTMLElement | null => {
  const candidates = Array.from(
    removed.ownerDocument.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  ).filter(isOutside(removed))
  const next = candidates.find(candidate => follows(removed, candidate))
  if (next) return next
  const previous = candidates.filter(candidate => !follows(removed, candidate))
  return previous.at(-1) ?? null
}
