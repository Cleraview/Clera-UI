'use client'

import type React from 'react'
import { Drawer } from '@/components/drawer'
import type { DrawerProps } from '@/components/drawer'
import { cn } from '@/utils/tailwind'
import { isItemActive, itemValue } from './utils'
import { styles } from './styles'
import { renderBadge } from './badge'
import type {
  NavigationMenuItemDef,
  NavigationMenuLinkComponent,
} from './types'

export interface NavigationMenuDrawerProps extends Omit<
  DrawerProps,
  'children'
> {
  items: NavigationMenuItemDef[]
  linkAs?: NavigationMenuLinkComponent
  activeHref?: string
  isActive?: (item: NavigationMenuItemDef) => boolean
  navLabel?: string
  id?: string
  onNavigate?: (href: string) => void
  depth?: 'full' | 'top'
  footer?: React.ReactNode
  className?: string
}

export const NavigationMenuDrawer: React.FC<NavigationMenuDrawerProps> = ({
  items,
  linkAs: LinkAs = 'a',
  activeHref,
  isActive,
  navLabel = 'Mobile',
  id,
  onNavigate,
  depth = 'full',
  footer,
  onClose,
  title,
  position = 'left',
  size = 320,
  className,
  ...drawerProps
}) => {
  const follow = (href: string) => () => {
    onNavigate?.(href)
    onClose()
  }
  const current = (href: string) =>
    href === activeHref ? ('page' as const) : undefined

  const entry = (
    href: string | undefined,
    label: React.ReactNode,
    icon?: React.ReactNode,
    badge?: React.ReactNode,
    className?: string
  ) => {
    const content = (
      <>
        {icon}
        {label}
        {renderBadge(badge)}
      </>
    )
    if (!href) return <span className={styles.drawerStatic}>{content}</span>
    return (
      <LinkAs
        href={href}
        onClick={follow(href)}
        aria-current={current(href)}
        className={cn(styles.drawerLink, className)}
      >
        {content}
      </LinkAs>
    )
  }

  return (
    <Drawer
      title={title ?? (drawerProps['aria-label'] ? undefined : 'Menu')}
      position={position}
      size={size}
      onClose={onClose}
      {...drawerProps}
    >
      <Drawer.Content>
        <nav
          id={id}
          aria-label={navLabel}
          className={cn(styles.drawerNav, className)}
        >
          <ul
            className={
              depth === 'top' ? styles.drawerTopList : styles.drawerList
            }
          >
            {items.map((item, index) => {
              const key = itemValue(item, index)
              const active = isActive
                ? isActive(item)
                : isItemActive(item, activeHref)

              if (depth === 'top') {
                const href = item.href ?? item.footer?.href
                if (!href) return null
                return (
                  <li key={key}>
                    <LinkAs
                      href={href}
                      onClick={follow(href)}
                      aria-current={active ? 'page' : undefined}
                      className={styles.drawerTopLink}
                    >
                      {item.icon}
                      {item.label}
                    </LinkAs>
                  </li>
                )
              }

              if (item.drawerContent)
                return <li key={key}>{item.drawerContent}</li>

              if (!item.items?.length && !item.groups?.length) {
                if (!item.href) return null
                return (
                  <li key={key}>
                    <LinkAs
                      href={item.href}
                      onClick={follow(item.href)}
                      aria-current={active ? 'page' : undefined}
                      className={styles.drawerSectionLink}
                    >
                      {item.icon}
                      {item.label}
                    </LinkAs>
                  </li>
                )
              }

              const headingId = `navigation-drawer-${key.replace(/\s+/g, '-').toLowerCase()}`
              return (
                <li key={key} className={styles.drawerSection}>
                  <p id={headingId} className={styles.drawerHeading}>
                    {item.icon}
                    {item.label}
                  </p>
                  <ul
                    aria-labelledby={headingId}
                    className={styles.drawerSubList}
                  >
                    {item.groups?.length
                      ? item.groups.map((group, groupIndex) => {
                          const groupId = `${headingId}-group-${groupIndex}`
                          return (
                            <li key={group.key ?? groupIndex}>
                              <p
                                id={groupId}
                                className={styles.drawerGroupTitle}
                              >
                                {group.title}
                              </p>
                              <ul
                                aria-labelledby={groupId}
                                className={styles.drawerSubList}
                              >
                                {group.items.map((link, linkIndex) => (
                                  <li key={link.key ?? link.href ?? linkIndex}>
                                    {entry(
                                      link.href,
                                      link.title,
                                      link.icon,
                                      link.badge
                                    )}
                                  </li>
                                ))}
                              </ul>
                            </li>
                          )
                        })
                      : item.items?.map((card, cardIndex) => (
                          <li key={card.key ?? card.href ?? cardIndex}>
                            {entry(
                              card.href,
                              card.title,
                              card.icon,
                              card.badge
                            )}
                          </li>
                        ))}
                    {item.footer ? (
                      <li>
                        {entry(
                          item.footer.href,
                          item.footer.label,
                          undefined,
                          item.footer.badge,
                          'text-ds-subtle'
                        )}
                      </li>
                    ) : null}
                  </ul>
                </li>
              )
            })}
          </ul>
        </nav>
        {footer ? <div className={styles.drawerFooter}>{footer}</div> : null}
      </Drawer.Content>
    </Drawer>
  )
}
