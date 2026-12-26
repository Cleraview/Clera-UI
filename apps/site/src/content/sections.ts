import { pages } from '~/content/index.generated'

export interface SiteSection {
  name: string
  href: string
}

export const sections: SiteSection[] = pages.reduce<SiteSection[]>(
  (list, page) => {
    const [name] = page.title.split('/')
    if (!list.some(section => section.name === name)) {
      list.push({ name, href: `/${page.slug}/` })
    }
    return list
  },
  []
)

export const startHref =
  pages.find(page => page.title.startsWith('Getting Started'))?.slug ??
  pages[0]?.slug ??
  ''

export const isDocsPath = (pathname: string) =>
  pages.some(page => pathname.startsWith(`/${page.slug}`))
