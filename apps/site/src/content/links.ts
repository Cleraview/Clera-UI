import { pages } from './index.generated'

export type DocTitle = (typeof pages)[number]['title']

const HREFS = Object.fromEntries(
  pages.map(page => [page.title, `/${page.slug}/`])
) as Record<DocTitle, string>

export const docHref = (title: DocTitle, hash?: string) =>
  hash ? `${HREFS[title]}#${hash}` : HREFS[title]

const LABELS = Object.fromEntries(
  pages.map(page => [page.title, page.label])
) as Record<DocTitle, string>
export const pathOf = (href: string) =>
  href.split(/[?#]/)[0].replace(/\/+$/, '') || '/'

export const docLabel = (title: DocTitle) => LABELS[title]

export interface SiteLink {
  label: string
  href?: string
}
