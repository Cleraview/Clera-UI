import site from '@ui/config/site'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(
  /\/$/,
  ''
)

export const SITE_NAME = 'Clera UI'

export const SITE_TITLE = 'Clera UI, an accessible React design system'

export const SITE_DESCRIPTION =
  'Clera is a React design system with accessible components, charts and design tokens that meet WCAG 2.2 AA in light and dark.'

export const AUTHOR = { name: 'Ferdi Ardiansa', url: site.repoUrl }

export const absoluteUrl = (path = '/') =>
  `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`

export const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}, an accessible React design system`,
}

export const socialMetadata = (
  title: string,
  description: string,
  url: string,
  type: 'website' | 'article' = 'website'
) => ({
  openGraph: {
    type,
    siteName: SITE_NAME,
    locale: 'en_US',
    url,
    title,
    description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image' as const,
    title,
    description,
    images: [OG_IMAGE.url],
  },
})
