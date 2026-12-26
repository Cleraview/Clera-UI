import type { MetadataRoute } from 'next'
import { absoluteUrl } from '~/config/seo'
import { pages } from '~/content/index.generated'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    {
      url: absoluteUrl('/'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...pages.map(page => ({
      url: absoluteUrl(`/${page.slug}/`),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
