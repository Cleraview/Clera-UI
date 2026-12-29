export const CLASS_STYLES_ATTRIBUTE = 'data-playground-classes'

export const injectClassStyles = (
  target: Document | null | undefined,
  css: string
) => {
  if (!target?.head) return
  const existing = target.head.querySelector<HTMLStyleElement>(
    `style[${CLASS_STYLES_ATTRIBUTE}]`
  )
  if (!css) {
    existing?.remove()
    return
  }
  const style = existing ?? target.createElement('style')
  style.setAttribute(CLASS_STYLES_ATTRIBUTE, '')
  if (style.textContent !== css) style.textContent = css
  if (!existing) target.head.appendChild(style)
}
