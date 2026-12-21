'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type React from 'react'
import { FiGithub } from 'react-icons/fi'
import { Button } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import site from '@ui/config/site'
import { SiteLogo } from './SiteLogo'
import { ThemeToggle } from './ThemeToggle'
import { sections, startHref } from './sections'

const pillLink =
  'inline-flex h-9 items-center rounded-full px-space-md text-label-sm uppercase tracking-wider text-ds-default transition-colors hover:bg-ds-neutral-subtle-hovered focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-focused'

export const SiteNav: React.FC = () => {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 px-space-md pt-space-md md:px-space-xl">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-space-md rounded-full border border-ds-default bg-ds-elevation-surface-sunken pr-space-sm pl-space-lg shadow-sm">
        <Link
          href="/"
          aria-label="Clera home"
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ds-focused"
        >
          <SiteLogo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-space-xs">
            {sections.map(section => {
              const prefix = section.href.split('/')[1]
              const active = pathname.split('/')[1] === prefix
              return (
                <li key={section.name}>
                  <Link
                    href={section.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      pillLink,
                      active && 'bg-ds-selected text-ds-selected'
                    )}
                  >
                    {section.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-space-xs">
          <a
            href={site.repoUrl}
            aria-label="Clera on GitHub"
            className="inline-flex size-9 items-center justify-center rounded-full text-ds-default hover:bg-ds-neutral-subtle-hovered focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-focused"
          >
            <FiGithub aria-hidden className="size-4" />
          </a>
          <ThemeToggle />
          {startHref ? (
            <Button
              asChild
              variant="primary"
              rounded="full"
              size="sm"
              className="ml-space-xs"
            >
              <Link href={`/${startHref}/`}>Get started</Link>
            </Button>
          ) : null}
        </div>
      </div>
    </header>
  )
}
