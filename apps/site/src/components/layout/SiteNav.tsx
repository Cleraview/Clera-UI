'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import type React from 'react'
import { FiArrowRight, FiGithub, FiMenu } from 'react-icons/fi'
import { Button, NavigationMenu, NavigationMenuDrawer } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import site from '@ui/config/site'
import { SiteLogo } from '~/components/layout/SiteLogo'
import { MENU, isSectionActive } from '~/components/layout/menu/menu'
import { focusRing, iconButton } from '~/components/layout/styles'
import { ThemeToggle } from '~/components/layout/ThemeToggle'
import { isDocsPath, startHref } from '~/content/sections'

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
            className={iconButton}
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

        <NavigationMenu
          aria-label="Main"
          items={MENU}
          linkAs={Link}
          activeHref={pathname}
          isActive={section => isSectionActive(pathname, section)}
          layout="mega"
          variant="elevated"
          classNames={{
            container: docs
              ? 'max-w-[1440px] pr-space-xl pl-space-md lg:pr-space-3xl'
              : 'max-w-6xl px-space-md',
          }}
          className="hidden md:block"
        />

        <div className="ml-auto flex items-center gap-1">
          <a
            href={site.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={iconButton}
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

      <NavigationMenuDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        items={MENU}
        linkAs={Link}
        activeHref={pathname}
        isActive={section => isSectionActive(pathname, section)}
      />
    </header>
  )
}
