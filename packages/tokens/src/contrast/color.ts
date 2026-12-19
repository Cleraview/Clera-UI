export type Rgba = readonly [number, number, number, number]
export type Rgb = readonly [number, number, number]

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value))

const parseHex = (value: string): Rgba => {
  const hex = value.slice(1)
  const full =
    hex.length <= 4
      ? hex
          .split('')
          .map(char => char + char)
          .join('')
      : hex
  const channel = (index: number) => parseInt(full.slice(index, index + 2), 16)
  const alpha = full.length === 8 ? channel(6) / 255 : 1
  return [channel(0), channel(2), channel(4), alpha]
}

const splitArgs = (inner: string) =>
  inner
    .replace(/\s*\/\s*/, ' / ')
    .split(/[\s,]+/)
    .filter(Boolean)

const parseNumber = (token: string, percentScale: number) =>
  token.endsWith('%')
    ? (parseFloat(token) / 100) * percentScale
    : parseFloat(token)

const parseAlpha = (token: string | undefined) =>
  token === undefined ? 1 : clamp(parseNumber(token, 1))

const parseRgb = (inner: string): Rgba => {
  const args = splitArgs(inner)
  const slash = args.indexOf('/')
  const channels = slash === -1 ? args.slice(0, 3) : args.slice(0, slash)
  const alpha = slash === -1 ? args[3] : args[slash + 1]
  const [r, g, b] = channels.map(token => parseNumber(token, 255))
  return [r, g, b, parseAlpha(alpha)]
}

const linearToSrgb = (value: number) =>
  value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055

const parseOklch = (inner: string): Rgba => {
  const args = splitArgs(inner)
  const slash = args.indexOf('/')
  const lightness = parseNumber(args[0], 1)
  const chroma = parseNumber(args[1], 0.4)
  const hue = args[2] === 'none' ? 0 : (parseFloat(args[2]) * Math.PI) / 180
  const a = chroma * Math.cos(hue)
  const b = chroma * Math.sin(hue)
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3
  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
  const [r, g, bl] = linear.map(channel =>
    Math.round(clamp(linearToSrgb(clamp(channel))) * 255)
  )
  return [r, g, bl, parseAlpha(slash === -1 ? undefined : args[slash + 1])]
}

const splitTopLevel = (inner: string) => {
  const parts: string[] = []
  let depth = 0
  let current = ''
  for (const char of inner) {
    if (char === '(') depth++
    if (char === ')') depth--
    if (char === ',' && depth === 0) {
      parts.push(current.trim())
      current = ''
    } else current += char
  }
  parts.push(current.trim())
  return parts
}

const parseMixPart = (part: string) => {
  const match = /\s(\d+(?:\.\d+)?)%$/.exec(part)
  return match
    ? { color: part.slice(0, match.index).trim(), weight: parseFloat(match[1]) / 100 }
    : { color: part, weight: undefined }
}

const parseColorMix = (inner: string): Rgba => {
  const [space, ...colors] = splitTopLevel(inner)
  if (space.replace(/\s+/g, ' ') !== 'in srgb' || colors.length !== 2)
    throw new Error(`Unsupported color-mix: ${inner}`)
  const [first, second] = colors.map(parseMixPart)
  const p1 = first.weight ?? 1 - (second.weight ?? 0.5)
  const p2 = second.weight ?? 1 - p1
  const a = parseColor(first.color)
  const b = parseColor(second.color)
  const alpha = a[3] * p1 + b[3] * p2
  if (alpha === 0) return [0, 0, 0, 0]
  const channel = (index: number) =>
    Math.round((a[index] * a[3] * p1 + b[index] * b[3] * p2) / alpha)
  return [channel(0), channel(1), channel(2), clamp(alpha / (p1 + p2))]
}

const parseSrgb = (inner: string): Rgba => {
  const args = inner.trim().split(/\s+/)
  const slash = args.indexOf('/')
  const channels = (slash === -1 ? args : args.slice(0, slash)).slice(1)
  if (args[0] !== 'srgb' || channels.length !== 3)
    throw new Error(`Unsupported color(): ${inner}`)
  const [r, g, b] = channels.map(channel =>
    Math.round(clamp(parseFloat(channel)) * 255)
  )
  return [r, g, b, parseAlpha(slash === -1 ? undefined : args[slash + 1])]
}

export const parseColor = (value: string): Rgba => {
  const input = value.trim().toLowerCase()
  if (input === 'transparent') return [0, 0, 0, 0]
  if (input.startsWith('#')) return parseHex(input)
  if (input.startsWith('color-mix(')) return parseColorMix(input.slice(10, -1))
  if (input.startsWith('color(')) return parseSrgb(input.slice(6, -1))
  const match = /^(rgba?|oklch)\((.*)\)$/.exec(input)
  if (!match) throw new Error(`Unsupported color: ${value}`)
  return match[1] === 'oklch' ? parseOklch(match[2]) : parseRgb(match[2])
}

export const composite = (foreground: Rgba, background: Rgb): Rgb => {
  const alpha = foreground[3]
  return [0, 1, 2].map(index =>
    Math.round(foreground[index] * alpha + background[index] * (1 - alpha))
  ) as unknown as Rgb
}

const channelLuminance = (value: number) => {
  const srgb = value / 255
  return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
}

export const luminance = ([r, g, b]: Rgb) =>
  0.2126 * channelLuminance(r) +
  0.7152 * channelLuminance(g) +
  0.0722 * channelLuminance(b)

export const contrastRatio = (foreground: Rgb, background: Rgb) => {
  const a = luminance(foreground)
  const b = luminance(background)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

export const toHex = ([r, g, b]: Rgb) =>
  `#${[r, g, b].map(channel => channel.toString(16).padStart(2, '0')).join('')}`.toUpperCase()
