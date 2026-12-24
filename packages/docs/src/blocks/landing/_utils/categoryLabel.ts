export const OTHER_CATEGORY = 'more'

export const categoryLabel = (slug: string) => {
  const words = slug.split('-').filter(Boolean).join(' ')
  return words.charAt(0).toUpperCase() + words.slice(1)
}
