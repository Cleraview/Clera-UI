export const focusSection = (section: HTMLElement) => {
  section.focus({ preventScroll: true })
  if (section.ownerDocument.activeElement === section) return
  section.setAttribute('tabindex', '-1')
  section.addEventListener('blur', () => section.removeAttribute('tabindex'), {
    once: true,
  })
  section.focus({ preventScroll: true })
}
