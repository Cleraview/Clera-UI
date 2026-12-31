import Link from 'next/link'
import type React from 'react'
import { FiGithub } from 'react-icons/fi'
import { cn } from '@clera/ui/utils'
import site from '@ui/config/site'
import { CookieSettingsButton } from '~/components/consent'
import { ComingSoonBadge } from '~/components/layout/ComingSoonBadge'
import { SiteLogo } from '~/components/layout/SiteLogo'
import { focusRing, iconButton } from '~/components/layout/styles'
import { docHref, type SiteLink } from '~/content/links'

interface FooterColumn {
  title: string
  links: SiteLink[]
}

const COLUMNS: FooterColumn[] = [
  {
    title: 'Foundations',
    links: [
      { label: 'Colors', href: docHref('Foundations/Color') },
      { label: 'Spacing', href: docHref('Foundations/Spacing') },
      { label: 'Typography', href: docHref('Foundations/Typography') },
    ],
  },
  {
    title: 'Components',
    links: [
      { label: 'Button', href: docHref('Components/Button') },
      { label: 'Dialog', href: docHref('Components/Dialog') },
      {
        label: 'Navigation menu',
        href: docHref('Components/Navigation/Menu'),
      },
      { label: 'All components', href: docHref('Components') },
    ],
  },
  {
    title: 'Charts',
    links: [
      { label: 'Bar', href: docHref('Charts/Bar') },
      { label: 'Line', href: docHref('Charts/Line') },
      { label: 'Pie', href: docHref('Charts/Pie') },
      { label: 'All charts', href: docHref('Charts/Overview') },
    ],
  },
  {
    title: 'Clera AI',
    links: [
      { label: 'Chat' },
      { label: 'Prompt input' },
      { label: 'All AI components' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Accessibility', href: docHref('Foundations/Accessibility') },
      { label: 'Changelog', href: docHref('Changelog') },
    ],
  },
]

const LINK = cn(
  'rounded-sm text-ds-body-md text-ds-subtle decoration-from-font underline-offset-4 transition-colors hover:text-ds-default hover:underline',
  focusRing
)

interface FooterProps {
  docs?: boolean
}

const Brand: React.FC<FooterProps> = ({ docs }) => (
  <div className="flex flex-col items-start gap-space-md">
    <Link
      href="/"
      className={cn('rounded-sm', focusRing)}
      aria-label="Cleraview home"
    >
      <SiteLogo />
    </Link>
    {!docs && (
      <>
        <p className="max-w-xs text-ds-body-md text-ds-subtle">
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
          <span className="sr-only">Clera on GitHub (opens in a new tab)</span>
        </a>
      </>
    )}
  </div>
)

const Columns: React.FC<FooterProps> = ({ docs }) => (
  <nav
    aria-label="Footer"
    className={cn(
      'grid gap-x-space-lg gap-y-space-lg md:gap-y-space-2xl',
      docs
        ? 'grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))] gap-x-space-xl'
        : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
    )}
  >
    {COLUMNS.map(column => (
      <div key={column.title}>
        <h2 className="text-ds-label-md font-semibold whitespace-nowrap text-ds-default">
          {column.title}
        </h2>
        <ul className="mt-space-md flex list-none flex-col gap-space-sm">
          {column.links.map(link => (
            <li key={link.label} className={cn(docs && 'whitespace-nowrap')}>
              {link.href ? (
                <Link href={link.href} className={LINK}>
                  {link.label}
                </Link>
              ) : (
                <span className="inline-flex items-center gap-space-xs text-ds-body-md text-ds-subtlest">
                  {link.label}
                  <ComingSoonBadge variant={docs ? 'info' : undefined} />
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </nav>
)

export const SiteFooter: React.FC<FooterProps> = ({ docs }) => (
  <footer className="border-t border-ds-default bg-ds-elevation-surface">
    <div className={cn('mx-auto px-space-md', docs ? 'lg:px-8' : 'max-w-6xl')}>
      <div
        className={cn(
          'grid py-space-lg md:py-16',
          docs
            ? 'gap-space-xl'
            : 'gap-space-lg md:gap-space-2xl lg:grid-cols-[minmax(0,1.2fr)_minmax(0,3fr)] lg:gap-16 lg:py-20'
        )}
      >
        <Brand docs={docs} />
        <Columns docs={docs} />
      </div>
      <div
        className={cn(
          'flex flex-col gap-space-xs border-t border-ds-default py-space-lg text-ds-body-sm text-ds-subtle',
          docs
            ? 'sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-space-lg'
            : 'sm:flex-row sm:items-center sm:justify-between'
        )}
      >
        <p>
          © 2026 Cleraview. Built by{' '}
          <span className="font-semibold text-ds-default">Ferdi Ardiansa</span>.
        </p>
        <div className="flex flex-wrap items-center gap-x-space-lg gap-y-space-xs">
          <CookieSettingsButton
            className={cn(
              LINK,
              'cursor-pointer text-ds-body-sm hover:no-underline'
            )}
          />
          <p>Released under the MIT License.</p>
        </div>
      </div>
    </div>
  </footer>
)
