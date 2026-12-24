import type {
  NavigationMenuGroupDef,
  NavigationMenuItemDef,
  NavigationMenuLinkDef,
} from '@clera/ui'
import { ComingSoonBadge } from '~/components/layout/ComingSoonBadge'
import { docHref, docLabel, type DocTitle } from '~/content/links'

export const docLink = (
  title: DocTitle,
  label: string = docLabel(title)
): NavigationMenuLinkDef => ({ title: label, href: docHref(title) })

export const soonLink = (title: string): NavigationMenuLinkDef => ({
  title,
  badge: <ComingSoonBadge />,
})

export const linkGroup = (
  title: string,
  items: NavigationMenuLinkDef[]
): NavigationMenuGroupDef => ({ title, items })

export const isSectionActive = (
  pathname: string,
  section: NavigationMenuItemDef
) => {
  const hrefs = [section.href, ...(section.items ?? []).map(item => item.href)]
  const prefix = pathname.split('/')[1]
  return Boolean(prefix) && hrefs.some(href => href?.split('/')[1] === prefix)
}
