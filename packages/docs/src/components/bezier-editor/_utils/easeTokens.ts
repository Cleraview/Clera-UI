export const EASE_TOKEN_PREFIX = '--ease-ds-'

type RuleContainer = { cssRules: CSSRuleList }

const hasRules = (rule: CSSRule): rule is CSSRule & RuleContainer =>
  'cssRules' in rule

const hasStyle = (rule: CSSRule): rule is CSSStyleRule => 'style' in rule

const collectTokenNames = (rules: CSSRuleList, names: Set<string>) => {
  for (const rule of Array.from(rules)) {
    if (hasStyle(rule)) {
      for (let index = 0; index < rule.style.length; index += 1) {
        const property = rule.style[index]
        if (property.startsWith(EASE_TOKEN_PREFIX)) names.add(property)
      }
    }
    if (hasRules(rule)) collectTokenNames(rule.cssRules, names)
  }
}

const rulesOf = (sheet: CSSStyleSheet) => {
  try {
    return sheet.cssRules
  } catch {
    return null
  }
}

export const readEaseTokenNames = (ownerDocument: Document) => {
  const names = new Set<string>()
  for (const sheet of Array.from(ownerDocument.styleSheets)) {
    const rules = rulesOf(sheet)
    if (rules) collectTokenNames(rules, names)
  }
  return [...names]
}

export const easeTokenLabel = (tokenName: string) => {
  const words = tokenName.slice(EASE_TOKEN_PREFIX.length).split('-')
  return words
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
