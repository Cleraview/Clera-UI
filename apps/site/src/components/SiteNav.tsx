'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import type React from 'react'
import { FiArrowRight, FiGithub, FiMenu } from 'react-icons/fi'
import { Button, Drawer } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import site from '@ui/config/site'
import { SiteLogo } from './SiteLogo'
import { ThemeToggle } from './ThemeToggle'
import { isDocsPath, sections, startHref } from './sections'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)'

const navLink = cn(
  'inline-flex h-9 items-center rounded-md px-space-sm text-body-sm text-ds-subtle transition-colors hover:bg-ds-neutral-subtle-hovered hover:text-ds-default aria-[current=page]:bg-ds-neutral-subtle aria-[current=page]:text-ds-default',
  focusRing
)

const iconLink = cn(
  'inline-flex size-9 items-center justify-center rounded-full text-ds-subtle transition-colors hover:bg-ds-neutral-subtle-hovered hover:text-ds-default',
  focusRing
)

const isActive = (pathname: string, href: string) =>
  pathname.split('/')[1] === href.split('/')[1]

const SectionLinks: React.FC<{
  pathname: string
  vertical?: boolean
  onNavigate?: () => void
}> = ({ pathname, vertical, onNavigate }) => (
  <ul
    className={cn('flex', vertical ? 'flex-col gap-1' : 'items-center gap-0.5')}
  >
    {sections.map(section => (
      <li key={section.name}>
        <Link
          href={section.href}
          aria-current={isActive(pathname, section.href) ? 'page' : undefined}
          onClick={onNavigate}
          className={cn(navLink, vertical && 'w-full text-body-md')}
        >
          {section.name}
        </Link>
      </li>
    ))}
  </ul>
)

export const SiteNav: React.FC = () => {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const docs = isDocsPath(pathname)

  return (
    <header
      className={cn(
        'sticky top-0 z-40 bg-ds-elevation-surface',
        docs && 'border-b border-ds-default'
      )}
    >
      <div
        className={cn(
          'mx-auto flex h-(--site-header-height) items-center gap-space-sm md:gap-space-xl',
          docs
            ? 'max-w-[1440px] pr-space-xl pl-space-md lg:pr-space-3xl'
            : 'max-w-6xl px-space-md'
        )}
      >
        <div className="flex items-center md:hidden">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className={iconLink}
          >
            <FiMenu aria-hidden className="size-5" />
          </button>
        </div>

        <Link
          href="/"
          aria-label="Clera home"
          className={cn('shrink-0 rounded-md', focusRing)}
        >
          <SiteLogo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <SectionLinks pathname={pathname} />
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <a
            href={site.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={iconLink}
          >
            <FiGithub aria-hidden className="size-4" />
            <span className="sr-only">
              Clera on GitHub (opens in a new tab)
            </span>
          </a>
          <ThemeToggle />
          {startHref ? (
            <Button
              asChild
              variant="secondary"
              rounded="full"
              size="sm"
              className="ml-1"
            >
              <Link href={`/${startHref}/`}>
                Get started
                <FiArrowRight aria-hidden className="size-4" />
              </Link>
            </Button>
          ) : null}
        </div>
      </div>

      <Drawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        position="left"
        size={300}
        title="Menu"
      >
        <Drawer.Content>
          <nav aria-label="Main mobile">
            <SectionLinks
              pathname={pathname}
              vertical
              onNavigate={() => setMenuOpen(false)}
            />
          </nav>
        </Drawer.Content>
      </Drawer>
    </header>
  )
}
