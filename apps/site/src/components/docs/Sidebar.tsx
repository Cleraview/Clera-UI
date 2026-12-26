'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { FiSidebar } from 'react-icons/fi'
import { Drawer, Tooltip, TreeNav, useIsomorphicLayoutEffect } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { navSections } from '~/content/nav.generated'
import { findLabel, toTreeSections } from './_utils/navSections'
import {
  readSidebarCollapsed,
  subscribeWideTab,
  writeSidebarCollapsed,
} from './_utils/sidebarState'
import './sidebar.style.css'

const sections = toTreeSections(navSections)

const EASE = 'ease-[cubic-bezier(0.5,0,0.15,1)]'

const useCurrentPath = () => {
  const pathname = usePathname()
  return pathname.endsWith('/') ? pathname : `${pathname}/`
}

const DocsTree: React.FC<{ current: string; onNavigate?: () => void }> = ({
  current,
  onNavigate,
}) => (
  <TreeNav
    aria-label="Documentation"
    sections={sections}
    currentHref={current}
    renderLink={(_item, { onClick, ...props }) => (
      <Link
        {...props}
        onClick={() => {
          onClick?.()
          onNavigate?.()
        }}
      />
    )}
  />
)

const isEditable = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))

const isToggleShortcut = (event: KeyboardEvent) =>
  (event.metaKey || event.ctrlKey) &&
  !event.altKey &&
  !event.shiftKey &&
  event.key.toLowerCase() === 'b' &&
  !isEditable(event.target)

const revealCurrent = (container: HTMLElement | null) => {
  const link = container?.querySelector<HTMLElement>('[aria-current="page"]')
  if (!container || !link) return
  const box = container.getBoundingClientRect()
  const row = link.getBoundingClientRect()
  if (row.top >= box.top && row.bottom <= box.bottom - box.height / 4) return
  container.scrollTop += row.top - box.top - box.height / 3
}

export const Sidebar: React.FC = () => {
  const current = useCurrentPath()
  const panelId = React.useId()
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const [preferCollapsed, setPreferCollapsed] = React.useState(false)
  const [wideTab, setWideTab] = React.useState(false)
  const [openOnWide, setOpenOnWide] = React.useState(false)
  const [modifier, setModifier] = React.useState('Ctrl')

  useIsomorphicLayoutEffect(() => {
    setPreferCollapsed(readSidebarCollapsed())
  }, [])

  React.useEffect(
    () =>
      subscribeWideTab(wide => {
        setWideTab(wide)
        setOpenOnWide(false)
      }),
    []
  )

  const collapsed = wideTab ? !openOnWide : preferCollapsed

  React.useEffect(() => {
    if (!collapsed) revealCurrent(scrollRef.current)
  }, [current, collapsed])

  const toggle = () => {
    if (wideTab) {
      setOpenOnWide(value => !value)
      return
    }
    setPreferCollapsed(value => {
      writeSidebarCollapsed(!value)
      return !value
    })
  }

  const toggleRef = React.useRef(toggle)
  toggleRef.current = toggle

  React.useEffect(() => {
    setModifier(/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl')
    const onKeyDown = (event: KeyboardEvent) => {
      if (!isToggleShortcut(event)) return
      event.preventDefault()
      toggleRef.current()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const label = collapsed ? 'Show navigation' : 'Hide navigation'

  return (
    <div
      className={cn(
        'docs-sidebar-panel sticky top-(--site-header-height) z-30 hidden h-[calc(100dvh-var(--site-header-height))] shrink-0 transition-[width] duration-500 lg:block',
        EASE,
        collapsed ? 'w-0' : 'w-[350px]'
      )}
    >
      <div className="absolute inset-y-0 left-0 w-full overflow-hidden border-r border-ds-default">
        <div
          id={panelId}
          ref={scrollRef}
          inert={collapsed}
          className="docs-sidebar-scroll h-full w-[349px] overflow-y-auto overscroll-contain bg-ds-elevation-surface p-space-sm"
        >
          <DocsTree current={current} />
        </div>
      </div>
      <Tooltip
        content={
          <span className="inline-flex items-center gap-space-sm">
            {label}
            <kbd className="font-sans opacity-70">{modifier} B</kbd>
          </span>
        }
        side="right"
      >
        <button
          type="button"
          aria-label={label}
          aria-keyshortcuts="Meta+B Control+B"
          aria-expanded={!collapsed}
          aria-controls={panelId}
          onClick={toggle}
          className={cn(
            'docs-sidebar-handle absolute top-space-md left-full z-10 inline-flex size-7 cursor-pointer items-center justify-center rounded-full border border-ds-default bg-ds-elevation-surface text-ds-subtle shadow-sm transition-[translate,color,background-color] duration-500 hover:bg-ds-elevation-surface-hovered hover:text-ds-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
            EASE,
            collapsed ? 'translate-x-space-sm' : '-translate-x-1/2'
          )}
        >
          <FiSidebar aria-hidden className="size-3.5" />
        </button>
      </Tooltip>
    </div>
  )
}

export const MobileDocsNav: React.FC = () => {
  const current = useCurrentPath()
  const [open, setOpen] = React.useState(false)
  const label = navSections
    .map(section => findLabel(section.items, current))
    .find(Boolean)

  return (
    <div className="sticky top-(--site-header-height) z-20 border-b border-ds-default bg-ds-elevation-surface px-space-md py-space-xs lg:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="inline-flex min-h-10 items-center gap-space-xs rounded-md px-space-xs text-label-md font-semibold text-ds-default hover:bg-ds-neutral-subtle-hovered focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused)"
      >
        <FiSidebar aria-hidden className="size-4" />
        Documentation
        {label && <span className="font-normal text-ds-subtle">/ {label}</span>}
      </button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        position="left"
        size="min(320px, 88vw)"
        title="Documentation"
        duration={500}
        easing="cubic-bezier(0.5, 0, 0.15, 1)"
      >
        <Drawer.Content className="px-space-sm pb-space-xl">
          <DocsTree current={current} onNavigate={() => setOpen(false)} />
        </Drawer.Content>
      </Drawer>
    </div>
  )
}
