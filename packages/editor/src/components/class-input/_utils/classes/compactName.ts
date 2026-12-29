export interface CompactForms {
  whole: string
  segments: string[]
}

const compactCache = new Map<string, CompactForms>()

export const withoutDashes = (text: string) => text.split('-').join('')

export const compactFormsOf = (name: string) => {
  const cached = compactCache.get(name)
  if (cached) return cached
  const parts = name.split('-')
  const forms = {
    whole: parts.join(''),
    segments: parts
      .slice(1)
      .map((_part, index) => parts.slice(index + 1).join('')),
  }
  compactCache.set(name, forms)
  return forms
}
