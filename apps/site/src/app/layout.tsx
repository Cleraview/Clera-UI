import type { Metadata, Viewport } from 'next'
import type React from 'react'
import { SiteChrome } from '~/components/layout/SiteChrome'
import {
  AUTHOR,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  socialMetadata,
} from '~/config/seo'
import '~/styles/globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [AUTHOR],
  creator: AUTHOR.name,
  publisher: AUTHOR.name,
  keywords: [
    'React',
    'design system',
    'component library',
    'accessibility',
    'WCAG',
    'Tailwind CSS',
    'charts',
    'design tokens',
  ],
  alternates: { canonical: '/' },
  manifest: '/manifest.json',
  robots: { index: true, follow: true },
  ...socialMetadata(SITE_TITLE, SITE_DESCRIPTION, '/'),
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#1f1f21' },
  ],
}

const themeScript = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.setAttribute('data-theme','dark')}catch(e){}`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  )
}
