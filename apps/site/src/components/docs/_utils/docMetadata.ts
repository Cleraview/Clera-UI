import type { Metadata } from 'next'
import { SITE_DESCRIPTION, SITE_NAME, socialMetadata } from '~/config/seo'
import { pages } from '~/content/index.generated'

export const docMetadata = (slug: string): Metadata => {
  const page = pages.find(entry => entry.slug === slug)
  if (!page) return {}
  const name = page.label
  const description = page.description
    ? `${page.description} ${name} docs, usage and props for ${SITE_NAME}.`
    : SITE_DESCRIPTION
  const url = `/${page.slug}/`
  return {
    title: name,
    description,
    alternates: { canonical: url },
    ...socialMetadata(`${name} · ${SITE_NAME}`, description, url, 'article'),
  }
}
