'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type React from 'react'
import { cn } from '@clera/ui/utils'
import { pages } from '~/content/index.generated'

type Group = { name: string; items: { label: string; href: string }[] }

const groups = pages.reduce<Group[]>((list, page) => {
  const parts = page.title.split('/')
  const name = parts.length > 1 ? parts[0] : 'Guides'
  const item = {
    label: parts.slice(1).join(' / ') || parts[0],
    href: `/${page.slug}/`,
  }
  const group = list.find(entry => entry.name === name)
  if (group) group.items.push(item)
  else list.push({ name, items: [item] })
  return list
}, [])

export const Sidebar: React.FC = () => {
  const pathname = usePathname()
  const current = pathname.endsWith('/') ? pathname : `${pathname}/`

  return (
    <nav
      aria-label="Documentation"
      className="sticky top-(--site-header-height) z-10 hidden bg-ds-elevation-surface h-[calc(100vh-var(--site-header-height))] w-64 shrink-0 overflow-y-auto border-r border-ds-default px-space-md py-space-xl md:block"
    >
      {groups.map(group => (
        <div key={group.name} className="mb-space-xl">
          <h2 className="mb-space-sm px-space-sm text-label-sm text-ds-subtle">
            {group.name}
          </h2>
          <ul>
            {group.items.map(item => {
              const active = current === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'block rounded-md px-space-sm py-space-xs text-body-md text-ds-default hover:bg-ds-neutral-subtle-hovered focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused)',
                      active && 'bg-ds-selected text-ds-selected font-semibold'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
