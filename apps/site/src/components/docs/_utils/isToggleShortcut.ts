import { isTyping } from '~/utils/dom/isTyping'

export const isToggleShortcut = (event: KeyboardEvent) =>
  (event.metaKey || event.ctrlKey) &&
  !event.altKey &&
  !event.shiftKey &&
  event.key.toLowerCase() === 'b' &&
  !isTyping(event.target)
