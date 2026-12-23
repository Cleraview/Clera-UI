import Link from 'next/link'
import type React from 'react'
import { FiGithub } from 'react-icons/fi'
import { cn } from '@clera/ui/utils'
import site from '@ui/config/site'
import { CookieSettingsButton } from '~/components/consent'
import { SiteLogo } from '~/components/layout/SiteLogo'
import { focusRing, iconButton } from '~/components/layout/styles'

interface FooterColumn {
  title: string
  links: { label: string; href: string }[]
}

const COLUMNS: FooterColumn[] = [
  {
    title: 'Foundations',
    links: [
      { label: 'Colors', href: '/foundations/colors/' },
      { label: 'Spacing', href: '/foundations/spacing/' },
      { label: 'Typography', href: '/foundations/typography/' },
    ],
  },
  {
    title: 'Components',
    links: [
      { label: 'Button', href: '/components/button/' },
      { label: 'Dialog', href: '/components/dialog/' },
      { label: 'Navigation menu', href: '/components/navigation/menu/' },
      { label: 'All components', href: '/components/' },
    ],
  },
  {
    title: 'Charts',
    links: [
      { label: 'Bar', href: '/charts/bar/' },
      { label: 'Line', href: '/charts/line/' },
      { label: 'Pie', href: '/charts/pie/' },
      { label: 'All charts', href: '/charts/' },
    ],
  },
  {
    title: 'Clera AI',
    links: [
      { label: 'Chat', href: '/ai/chat/' },
      { label: 'Prompt input', href: '/ai/prompt-input/' },
      { label: 'All AI components', href: '/ai/' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Accessibility', href: '/guides/accessibility/' },
      { label: 'Changelog', href: '/changelog/' },
    ],
  },
]

const LINK = cn(
  'rounded-sm text-body-md text-ds-subtle decoration-from-font underline-offset-4 transition-colors hover:text-ds-default hover:underline',
  focusRing
)

export const SiteFooter: React.FC<{ wide?: boolean }> = ({ wide }) => (
  <footer className="border-t border-ds-default bg-ds-elevation-surface">
    <div className={cn('mx-auto px-space-md', wide ? 'lg:px-8' : 'max-w-6xl')}>
      <div className="grid gap-space-2xl py-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,3fr)] lg:gap-16 lg:py-20">
        <div className="flex flex-col items-start gap-space-md">
          <Link
            href="/"
            className={cn('rounded-sm', focusRing)}
            aria-label="Cleraview home"
          >
            <SiteLogo />
          </Link>
          <p className="max-w-xs text-body-md text-ds-subtle">
            Accessible React components, charts and design tokens for light and
            dark.
          </p>
          <a
            href={site.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(iconButton, '-ml-2')}
          >
            <FiGithub aria-hidden className="size-4" />
            <span className="sr-only">
              Clera on GitHub (opens in a new tab)
            </span>
          </a>
        </div>
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-space-lg gap-y-space-2xl sm:grid-cols-3 lg:grid-cols-5"
        >
          {COLUMNS.map(column => (
            <div key={column.title}>
              <h2 className="text-label-md font-semibold text-ds-default">
                {column.title}
              </h2>
              <ul className="mt-space-md flex list-none flex-col gap-space-sm">
                {column.links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className={LINK}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="flex flex-col gap-space-xs border-t border-ds-default py-space-lg text-body-sm text-ds-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © 2026 Cleraview. Built by{' '}
          <span className="font-semibold text-ds-default">Ferdi Ardiansa</span>.
        </p>
        <div className="flex flex-wrap items-center gap-x-space-lg gap-y-space-xs">
          <CookieSettingsButton
            className={cn(LINK, 'text-body-sm hover:no-underline')}
          />
          <p>Released under the MIT License.</p>
        </div>
      </div>
    </div>
  </footer>
)
