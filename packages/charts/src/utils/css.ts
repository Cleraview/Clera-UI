// The element CSS variables are resolved against. Defaults to <body>, but charts
// set it to their own container so a nested `data-theme` scope (e.g. a themed
// Storybook canvas) resolves correctly instead of always using the root theme.
let colorScope: HTMLElement | null = null

export function setColorScope(el: HTMLElement | null): void {
  colorScope = el
}

export function readCssColor(varName: string, fallback: string): string {
  if (typeof document === 'undefined') return fallback
  const host = colorScope?.isConnected ? colorScope : document.body
  const probe = document.createElement('span')
  probe.style.color = `var(${varName})`
  probe.style.position = 'absolute'
  probe.style.opacity = '0'
  probe.style.pointerEvents = 'none'
  host.appendChild(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
  return color || fallback
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function readFontFamily(): string {
  if (typeof document === 'undefined') return ''
  const host = colorScope?.isConnected ? colorScope : document.body
  return getComputedStyle(host).fontFamily || ''
}

export function withFontFamily<T extends object>(option: T): T {
  const fontFamily = readFontFamily()
  if (!fontFamily) return option
  const textStyle = (option as { textStyle?: Record<string, unknown> })
    .textStyle
  return { ...option, textStyle: { fontFamily, ...textStyle } }
}

export function pendingChartFont(
  host: HTMLElement | null
): Promise<unknown> | null {
  if (typeof document === 'undefined' || !document.fonts) return null
  const family = getComputedStyle(host ?? document.body).fontFamily
  if (!family) return null
  const font = `12px ${family}`
  try {
    if (document.fonts.check(font)) return null
    return document.fonts.load(font).catch(() => [])
  } catch {
    return null
  }
}
