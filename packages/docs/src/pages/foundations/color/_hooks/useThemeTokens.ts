import { useEffect, useMemo, useState } from 'react'
import {
  auditThemes,
  exemptionFor,
  parseColor,
  SURFACES,
  type ContrastResult,
  type Theme,
} from '@tokens/contrast'
import { isColorToken } from '@/pages/foundations/color/_utils/tokens'

export type ThemeValues = Record<Theme, Record<string, string>>

export interface ThemeTokens {
  names: string[]
  values: ThemeValues
  ready: boolean
}

type RuleLike = { cssRules?: ArrayLike<RuleLike>; style?: CSSStyleDeclaration }

export const collectTokenNames = (rules: ArrayLike<RuleLike>) => {
  const names = new Set<string>()
  const visit = (list: ArrayLike<RuleLike>) => {
    for (const rule of Array.from(list)) {
      if (rule.style)
        for (let index = 0; index < rule.style.length; index++) {
          const name = rule.style[index]
          if (isColorToken(name)) names.add(name)
        }
      if (rule.cssRules) visit(rule.cssRules)
    }
  }
  visit(rules)
  return [...names].sort((left, blue) =>
    left.localeCompare(blue, undefined, { numeric: true })
  )
}

export const normalizeColor = (value: string) => {
  try {
    const [red, green, blue, alpha] = parseColor(value)
    return `rgba(${red}, ${green}, ${blue}, ${Math.round(alpha * 1000) / 1000})`
  } catch {
    return null
  }
}

const readSheets = () => {
  const rules: RuleLike[] = []
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      rules.push(...Array.from(sheet.cssRules as ArrayLike<RuleLike>))
    } catch {
      continue
    }
  }
  return rules
}

const resolveValues = (names: string[]): ThemeValues => {
  const host = document.createElement('div')
  host.setAttribute('aria-hidden', 'true')
  host.style.cssText = 'position:fixed;left:-9999px;top:0;visibility:hidden'
  const probes = (['light', 'dark'] as const).map(theme => {
    const scope = document.createElement('div')
    scope.setAttribute('data-theme', theme)
    if (theme === 'dark') scope.className = 'dark'
    const probe = document.createElement('span')
    scope.appendChild(probe)
    host.appendChild(scope)
    return [theme, probe] as const
  })
  document.body.appendChild(host)
  const values: ThemeValues = { light: {}, dark: {} }
  for (const [theme, probe] of probes)
    for (const name of names) {
      probe.style.color = 'transparent'
      probe.style.color = `var(${name})`
      const color = normalizeColor(getComputedStyle(probe).color)
      if (color) values[theme][name] = color
    }
  host.remove()
  return values
}

export const useThemeTokens = (): ThemeTokens => {
  const [state, setState] = useState<ThemeTokens>({
    names: [],
    values: { light: {}, dark: {} },
    ready: false,
  })
  useEffect(() => {
    const names = collectTokenNames(readSheets())
    setState({ names, values: resolveValues(names), ready: true })
  }, [])
  return state
}

export interface TokenContrast {
  light?: ContrastResult
  dark?: ContrastResult
  exemption?: string
}

export const worstResults = (results: ContrastResult[]) => {
  const worst = new Map<string, ContrastResult>()
  const keep = (key: string, result: ContrastResult) => {
    const current = worst.get(key)
    if (!current || result.ratio - result.min < current.ratio - current.min)
      worst.set(key, result)
  }
  for (const result of results) {
    keep(`${result.theme}:${result.foreground}`, result)
    if (!SURFACES.includes(result.background))
      keep(`${result.theme}:${result.background}`, result)
  }
  return worst
}

export const useTokenContrast = (tokens: ThemeTokens) =>
  useMemo(() => {
    const byToken = new Map<string, TokenContrast>()
    if (!tokens.ready) return byToken
    let results: ContrastResult[] = []
    try {
      results = auditThemes(tokens.values)
    } catch {
      results = []
    }
    const worst = worstResults(results)
    for (const name of tokens.names) {
      const light = worst.get(`light:${name}`)
      const dark = worst.get(`dark:${name}`)
      const exemption = exemptionFor(name)?.reason
      byToken.set(name, { light, dark, exemption })
    }
    return byToken
  }, [tokens])
