let context: CanvasRenderingContext2D | null = null

const toRgb = (color: string) => {
  context ??= document
    .createElement('canvas')
    .getContext('2d', { willReadFrequently: true })
  if (!context) return [0, 0, 0]
  context.clearRect(0, 0, 1, 1)
  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)
  return Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3)
}

const channel = (value: number) => {
  const v = value / 255
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}

const luminance = (color: string) => {
  const [r, g, b] = toRgb(color)
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

export const contrastRatio = (foreground: string, background: string) => {
  const a = luminance(foreground)
  const b = luminance(background)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

export const measureContrast = (text: Element, surface: Element) =>
  contrastRatio(
    getComputedStyle(text).color,
    getComputedStyle(surface).backgroundColor
  )
