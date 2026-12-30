import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'
import { isTextColor, isTextSize, isTextStyleClass } from './textStyles'

const SPACING_TOKEN = /^(space|gap)-(xs|sm|md|lg|xl|[2-4]xl)$/

const isSpacingToken = (value: string) => SPACING_TOKEN.test(value)

const twMerge = extendTailwindMerge<string, string>({
  extend: {
    theme: {
      spacing: [isSpacingToken],
    },
    classGroups: {
      'text-color': [{ text: [isTextColor] }],
      'font-size': [{ text: [isTextSize] }],
    },
    conflictingClassGroups: {
      'font-size': [],
      text: [],
      'text-color': [],
    },
  },
  override: {
    classGroups: {
      text: [{ text: [isTextColor, isTextSize] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  const raw = clsx(inputs)
  const dsRegex = /(?:^|\s)((?:[^\s:]+:)?(?:text|bg|border)-ds-[^\s]+)/g
  const dsMatches = [] as string[]
  let m: RegExpExecArray | null
  while ((m = dsRegex.exec(raw))) {
    if (m[1] && !isTextStyleClass(m[1])) dsMatches.push(m[1])
  }

  let merged = twMerge(raw)
  const escapeForRegExp = (s: string) =>
    s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  if (dsMatches.length) {
    const baseMap = new Map<string, string[]>()

    dsMatches.forEach(token => {
      const parts = token.split(':')
      const base = parts[parts.length - 1]
      const arr = baseMap.get(base) || []
      arr.push(token)
      baseMap.set(base, arr)
    })

    let adjusted = merged

    const presentBases = new Set<string>()
    baseMap.forEach((_, base) => {
      if (
        new RegExp(`(?:^|\\s)${escapeForRegExp(base)}(?:$|\\s)`).test(adjusted)
      ) {
        presentBases.add(base)
      }
    })

    baseMap.forEach((tokens, base) => {
      const prefixed = tokens.filter(t => t.includes(':'))

      if (presentBases.has(base)) {
        const parts = adjusted.split(/\s+/).filter(Boolean)
        prefixed.forEach(tok => {
          if (!parts.includes(tok)) parts.push(tok)
        })
        adjusted = parts.join(' ')
      }
    })

    if (adjusted !== merged) {
      merged = adjusted
    }
  }

  const hasDsInMerged = merged
    .split(/\s+/)
    .some(
      className =>
        /^(?:[^\s:]+:)?(?:text|bg|border)-ds-[^\s]+/.test(className) &&
        !isTextStyleClass(className)
    )

  const missing = dsMatches.filter(ds => {
    const safe = escapeForRegExp(ds)
    return !new RegExp(`(?:^|\\s)${safe}(?:$|\\s)`).test(merged)
  })

  if (!hasDsInMerged && missing.length) {
    merged = `${merged} ${missing.join(' ')}`.trim()
  }

  const dedupe = (s: string) => {
    const parts = s.split(/\s+/).filter(Boolean)
    const seen = new Set<string>()
    const out: string[] = []
    parts.forEach(p => {
      if (!seen.has(p)) {
        seen.add(p)
        out.push(p)
      }
    })
    return out.join(' ')
  }

  return dedupe(merged)
}
