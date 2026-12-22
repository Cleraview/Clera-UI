'use client'

import { Fragment, forwardRef } from 'react'
import { FiChevronRight, FiMoreHorizontal } from 'react-icons/fi'
import { cn } from '@/utils/tailwind/tailwind'
import {
  Dropdown,
  DropdownMenuItem,
  type DropdownItemDef,
} from '@/components/dropdown-menu'
import { styles } from './styles'

export type BreadcrumbSize = 'sm' | 'md'

export interface BreadcrumbItem {
  id?: string
  label: React.ReactNode
  href?: string
  icon?: React.ReactNode
  onClick?: (event: React.MouseEvent<HTMLElement>) => void
}

export interface BreadcrumbLinkProps {
  href: string
  className: string
  children: React.ReactNode
  onClick?: (event: React.MouseEvent<HTMLElement>) => void
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[]
  size?: BreadcrumbSize
  separator?: React.ReactNode
  maxItems?: number
  itemsBeforeCollapse?: number
  itemsAfterCollapse?: number
  collapsedLabel?: string
  renderLink?: (
    item: BreadcrumbItem,
    props: BreadcrumbLinkProps
  ) => React.ReactNode
}

type Entry =
  | { kind: 'item'; item: BreadcrumbItem; index: number }
  | { kind: 'collapsed'; items: BreadcrumbItem[] }

const keyOf = (item: BreadcrumbItem, index: number) =>
  item.id ?? item.href ?? String(index)

const defaultLink = (_item: BreadcrumbItem, props: BreadcrumbLinkProps) => (
  <a {...props} />
)

export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
  (
    {
      items,
      size = 'md',
      separator,
      maxItems,
      itemsBeforeCollapse = 1,
      itemsAfterCollapse = 1,
      collapsedLabel = 'Show hidden pages',
      renderLink = defaultLink,
      className,
      'aria-label': ariaLabel = 'Breadcrumb',
      ...props
    },
    ref
  ) => {
    const before = Math.max(itemsBeforeCollapse, 0)
    const after = Math.max(itemsAfterCollapse, 1)
    const collapse =
      maxItems !== undefined &&
      items.length > maxItems &&
      items.length > before + after

    const entries: Entry[] = collapse
      ? [
          ...items
            .slice(0, before)
            .map((item, index) => ({ kind: 'item' as const, item, index })),
          {
            kind: 'collapsed' as const,
            items: items.slice(before, items.length - after),
          },
          ...items.slice(items.length - after).map((item, offset) => ({
            kind: 'item' as const,
            item,
            index: items.length - after + offset,
          })),
        ]
      : items.map((item, index) => ({ kind: 'item' as const, item, index }))

    const lastIndex = items.length - 1
    const separatorNode = separator ?? (
      <FiChevronRight className={styles.icon({ size })} />
    )

    const content = (item: BreadcrumbItem) => (
      <>
        {item.icon && (
          <span aria-hidden="true" className={styles.icon({ size })}>
            {item.icon}
          </span>
        )}
        <span className={styles.label}>{item.label}</span>
      </>
    )

    const renderItem = (item: BreadcrumbItem, index: number) => {
      if (index === lastIndex)
        return (
          <span aria-current="page" className={styles.current}>
            {content(item)}
          </span>
        )
      if (item.href)
        return renderLink(item, {
          href: item.href,
          className: styles.link,
          onClick: item.onClick,
          children: content(item),
        })
      if (item.onClick)
        return (
          <button
            type="button"
            className={cn(styles.link, 'cursor-pointer')}
            onClick={item.onClick}
          >
            {content(item)}
          </button>
        )
      return <span className={styles.current}>{content(item)}</span>
    }

    const renderCollapsed = (hidden: BreadcrumbItem[]) => {
      const menuItems: DropdownItemDef[] = hidden.map((item, index) =>
        item.href ? (
          <DropdownMenuItem key={keyOf(item, index)} asChild>
            {renderLink(item, {
              href: item.href,
              className: styles.menuLink,
              onClick: item.onClick,
              children: content(item),
            })}
          </DropdownMenuItem>
        ) : (
          {
            id: String(keyOf(item, index)),
            label: content(item),
            onClick: item.onClick
              ? (event: React.MouseEvent<HTMLDivElement> | Event) =>
                  item.onClick?.(event as React.MouseEvent<HTMLElement>)
              : undefined,
          }
        )
      )
      return (
        <Dropdown
          align="start"
          width="auto"
          items={menuItems}
          trigger={
            <button
              type="button"
              aria-label={collapsedLabel}
              className={styles.collapse}
            >
              <FiMoreHorizontal
                aria-hidden="true"
                className={styles.icon({ size })}
              />
            </button>
          }
        />
      )
    }

    return (
      <nav ref={ref} aria-label={ariaLabel} className={className} {...props}>
        <ol className={styles.list({ size })}>
          {entries.map((entry, position) => {
            const key =
              entry.kind === 'item'
                ? keyOf(entry.item, entry.index)
                : 'collapsed'
            return (
              <Fragment key={key}>
                {position > 0 && (
                  <li
                    role="presentation"
                    aria-hidden="true"
                    className={styles.separator}
                  >
                    {separatorNode}
                  </li>
                )}
                <li className={styles.item}>
                  {entry.kind === 'item'
                    ? renderItem(entry.item, entry.index)
                    : renderCollapsed(entry.items)}
                </li>
              </Fragment>
            )
          })}
        </ol>
      </nav>
    )
  }
)

Breadcrumb.displayName = 'Breadcrumb'
