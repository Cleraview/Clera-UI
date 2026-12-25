'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMemo, useRef, useState } from 'react'
import type React from 'react'
import { FiArrowRight, FiGithub } from 'react-icons/fi'
import {
  Button,
  NavigationMenu,
  NavigationMenuDrawer,
  NavigationMenuToggle,
} from '@clera/ui'
import { cn } from '@clera/ui/utils'
import site from '@ui/config/site'
import { SiteLogo } from '~/components/layout/SiteLogo'
import { SiteSearch } from '~/components/search/SiteSearch'
import { MENU } from '~/components/layout/menu/menu'
import { isSectionActive } from '~/components/layout/menu/_utils/links'
import { withDrawerLabels } from '~/components/layout/menu/_utils/withDrawerLabels'
import { useMenuDrawer } from '~/components/layout/_hooks/useMenuDrawer'
import { focusRing, iconButton } from '~/components/layout/styles'
import { ThemeToggle } from '~/components/layout/ThemeToggle'
import { useSiteChrome } from '~/contexts/site-chrome/SiteChromeContext'
import { startHref } from '~/content/sections'

export const SiteNav: React.FC = () => {
  const pathname = usePathname()
  const header = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(64)
  const { docs } = useSiteChrome()
  const menu = useMenuDrawer()
  const { close } = menu
  const drawerItems = useMemo(
    () => withDrawerLabels(MENU, menu.visible),
    [menu.visible]
  )

  const toggle = () => {
    if (menu.visible) {
      close()
      return
    }
    if (header.current) {
      setOffset(Math.round(header.current.getBoundingClientRect().bottom))
    }
    menu.show()
  }

  return (
    <header
      ref={header}
      className={cn(
        'sticky top-0 z-40 bg-ds-elevation-surface',
        docs && 'border-b border-ds-default'
      )}
    >
      <div
        className={cn(
          'mx-auto flex h-(--site-header-height) items-center gap-space-sm lg:gap-space-xl',
          docs ? 'px-space-md lg:px-8' : 'max-w-6xl px-space-md'
        )}
      >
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
          fullWidth={!docs}
          variant="elevated"
          classNames={{
            container: docs
              ? 'px-space-md py-space-xs'
              : 'max-w-6xl px-space-md',
          }}
          className="hidden lg:block"
        />

        <div className="ml-auto flex items-center gap-1">
          {docs && <SiteSearch />}
          <a
            href={site.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(iconButton, 'max-lg:hidden')}
          >
            <FiGithub aria-hidden className="size-4" />
            <span className="sr-only">
              Clera on GitHub (opens in a new tab)
            </span>
          </a>
          <ThemeToggle />
          {startHref && !docs ? (
            <Button
              asChild
              variant="secondary"
              rounded="full"
              size="sm"
              className="ml-1 max-lg:hidden"
            >
              <Link href={startHref}>
                Get started
                <FiArrowRight aria-hidden className="size-4" />
              </Link>
            </Button>
          ) : null}
          <NavigationMenuToggle
            open={menu.visible}
            aria-controls="site-mobile-menu"
            onClick={toggle}
            className="-mr-2 lg:hidden"
          />
        </div>
      </div>

      <NavigationMenuDrawer
        open={menu.open}
        onClose={close}
        items={drawerItems}
        linkAs={Link}
        activeHref={pathname}
        isActive={section => isSectionActive(pathname, section)}
        depth="top"
        position="right"
        duration={600}
        blur={false}
        easing="cubic-bezier(0.5, 0, 0.15, 1)"
        offset={offset}
        size="100%"
        showCloseButton={false}
        aria-label="Menu"
        id="site-mobile-menu"
        footer={
          <>
            {startHref && !docs ? (
              <Button
                asChild
                variant="secondary"
                rounded="full"
                size="lg"
                data-closing={menu.closing || undefined}
                style={{ '--action-i': 0 } as React.CSSProperties}
                className="drawer-action w-full justify-center"
              >
                <Link href={startHref} onClick={close}>
                  Get started
                  <FiArrowRight aria-hidden className="size-4" />
                </Link>
              </Button>
            ) : null}
            <Button
              asChild
              variant="outlineSecondary"
              rounded="full"
              size="lg"
              data-closing={menu.closing || undefined}
              style={{ '--action-i': 1 } as React.CSSProperties}
              className="drawer-action w-full justify-center"
            >
              <a href={site.repoUrl} target="_blank" rel="noopener noreferrer">
                <FiGithub aria-hidden className="size-4" />
                Star Clera on GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Button>
          </>
        }
      />
    </header>
  )
}
