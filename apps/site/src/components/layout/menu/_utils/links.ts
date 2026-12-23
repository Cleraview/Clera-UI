import type { NavigationMenuItemDef } from '@clera/ui'

export const docLink = (prefix: string, title: string) => ({
  title,
  href: `/${prefix}/${title.toLowerCase().replace(/\s+/g, '-')}/`,
})

export const docGroup = (prefix: string, title: string, names: string[]) => ({
  title,
  items: names.map(name => docLink(prefix, name)),
})

export const isSectionActive = (
  pathname: string,
  section: NavigationMenuItemDef
) => {
  const hrefs = [section.href, ...(section.items ?? []).map(item => item.href)]
  const prefix = pathname.split('/')[1]
  return Boolean(prefix) && hrefs.some(href => href?.split('/')[1] === prefix)
}
