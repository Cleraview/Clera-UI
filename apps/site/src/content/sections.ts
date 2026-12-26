import { pages } from '~/content/index.generated'
import { docHref } from '~/content/links'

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

export const startHref = docHref('Getting Started')

export const isDocsPath = (pathname: string) => {
  const path = pathname.replace(/\/+$/, '')
  return pages.some(page => path === `/${page.slug}`)
}
