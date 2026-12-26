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
  const channel = value / 255
  return channel <= 0.03928
    ? channel / 12.92
    : ((channel + 0.055) / 1.055) ** 2.4
}

const luminance = (color: string) => {
  const [red, green, blue] = toRgb(color)
  return (
    0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue)
  )
}

export const contrastRatio = (foreground: string, background: string) => {
  const foregroundLuminance = luminance(foreground)
  const backgroundLuminance = luminance(background)
  return (
    (Math.max(foregroundLuminance, backgroundLuminance) + 0.05) /
    (Math.min(foregroundLuminance, backgroundLuminance) + 0.05)
  )
}

export const measureContrast = (text: Element, surface: Element) =>
  contrastRatio(
    getComputedStyle(text).color,
    getComputedStyle(surface).backgroundColor
  )
