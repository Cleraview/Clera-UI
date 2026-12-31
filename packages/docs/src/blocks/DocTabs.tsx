import React, {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import { cn } from '@ui/utils/tailwind'
import { useIsomorphicLayoutEffect } from '@ui/hooks/utilities/use-isomorphic-layout-effect'
import {
  collectHeadingIds,
  hostWindow,
  resolveTab,
  writeHash,
} from '@/utils/tabs/docTabs'
import { docsColumns } from './layout'
import { NoticeSlot } from './notices/NoticeSlot'
import { useComponentChangelog } from './changelog/_hooks/useComponentChangelog'
import { ComponentChangelog } from './changelog/ComponentChangelog'
import { ComponentChangeSummary } from './changelog/ComponentChangeSummary'
import { DocTabActiveProvider } from '@/contexts/doc-tabs/DocTabActiveContext'
import { DocPageNav } from '@/blocks/doc-footer/DocPageNav'
import { DocRelated } from '@/blocks/doc-footer/DocRelated'
import { subscribeDesktop, readDesktop } from '@/blocks/_utils/desktopQuery'

export { useDocTabActive } from '@/contexts/doc-tabs/DocTabActiveContext'

export interface DocTabProps {
  id: string
  label: React.ReactNode
  children: React.ReactNode
  desktopOnly?: boolean
  wide?: boolean
}

const headerBand = cn(
  'relative mb-space-sm! bg-ds-elevation-surface-sunken pt-space-4xl',
  'shadow-[0_0_0_100vmax_var(--background-color-ds-elevation-surface-sunken)]',
  '[clip-path:inset(-1rem_-100vmax_0_-100vmax)]',
  'after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-(--border-color-ds-default)',
  'after:shadow-[0_0_0_100vmax_var(--border-color-ds-default)] after:[clip-path:inset(0_-100vmax)]'
)

const headerText = cn(
  '[&>p]:text-ds-body-xl! [&>p]:font-medium!',
  '[&_h1]:text-4xl! md:[&_h1]:text-[2.75rem]! [&_h1]:font-black! [&_h1]:leading-[1.1]! [&_h1]:tracking-tight!'
)

const headerIntro =
  'has-[[data-notice-slot]]:w-fit has-[[data-notice-slot]]:min-w-[min(100%,24rem)] has-[[data-notice-slot]]:max-w-full'

export const DocTab: React.FC<DocTabProps> = ({ children }) => <>{children}</>

DocTab.displayName = 'DocTab'

const isTab = (
  child: React.ReactNode
): child is React.ReactElement<DocTabProps> =>
  React.isValidElement(child) && child.type === DocTab

export interface DocTabsProps {
  children: React.ReactNode
  defaultTab?: string
  syncHash?: boolean
  className?: string
}

const useDesktop = () =>
  useSyncExternalStore(subscribeDesktop, readDesktop, () => true)

const TabNotices: React.FC<{ id: string; wide: boolean }> = ({ id, wide }) => (
  <div className={docsColumns.row}>
    <div className={wide ? docsColumns.wide : docsColumns.main}>
      <NoticeSlot placement={{ tab: id }} className="mt-space-md" />
    </div>
    {!wide && <div aria-hidden className={docsColumns.side} />}
  </div>
)

export const CHANGELOG_TAB = 'changelog'
const USAGE_TAB = 'usage'
const CODE_TAB = 'code'

export const DocTabs: React.FC<DocTabsProps> = ({
  children,
  defaultTab,
  syncHash = true,
  className,
}) => {
  const desktop = useDesktop()
  const { id: pageId, changelog } = useComponentChangelog()
  const { tabs, header, entries, single } = useMemo(() => {
    const parts = React.Children.toArray(children)
    const authored = parts.filter(isTab)
    const withChangelog =
      pageId &&
      authored.length > 1 &&
      !authored.some(tab => tab.props.id === CHANGELOG_TAB)
    const declared = withChangelog
      ? [
          ...authored,
          <DocTab key={CHANGELOG_TAB} id={CHANGELOG_TAB} label="Changelog">
            <ComponentChangelog id={pageId} changelog={changelog} />
          </DocTab>,
        ]
      : authored
    const tabs = declared.filter(tab => desktop || !tab.props.desktopOnly)
    return {
      tabs,
      single: declared.length < 2,
      header: parts.filter(child => !isTab(child)),
      entries: tabs.map(tab => ({
        id: tab.props.id,
        headingIds: collectHeadingIds(tab.props.children),
      })),
    }
  }, [children, desktop, pageId, changelog])
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.props.id)
  const [pendingHeading, setPendingHeading] = useState<string | null>(null)
  const [visited, setVisited] = useState<ReadonlySet<string>>(
    () => new Set(active ? [active] : [])
  )
  const baseId = useId()
  const listRef = useRef<HTMLDivElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  useIsomorphicLayoutEffect(() => {
    if (!syncHash) return
    const host = hostWindow()
    const apply = () => {
      const match = resolveTab(host.location.hash, entries)
      if (!match) return
      setActive(match.tab)
      setPendingHeading(match.heading ?? null)
    }
    apply()
    host.addEventListener('hashchange', apply)
    return () => host.removeEventListener('hashchange', apply)
  }, [entries, syncHash])

  useEffect(() => {
    if (!pendingHeading) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(pendingHeading)?.scrollIntoView()
      setPendingHeading(null)
    })
    return () => cancelAnimationFrame(frame)
  }, [pendingHeading, active])

  useEffect(() => {
    const root = rootRef.current
    if (!root || !syncHash) return
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]'
      )
      if (!link || link.closest('nav[aria-label="Table of contents"]')) return
      const match = resolveTab(link.getAttribute('href') ?? '', entries)
      if (!match?.heading || match.tab === active) return
      event.preventDefault()
      setActive(match.tab)
      setPendingHeading(match.heading)
      writeHash(match.heading)
    }
    root.addEventListener('click', onClick)
    return () => root.removeEventListener('click', onClick)
  }, [entries, active, syncHash])

  const select = (id: string) => {
    setActive(id)
    if (syncHash) writeHash(id)
    if ((listRef.current?.getBoundingClientRect().top ?? 0) < 0)
      listRef.current?.scrollIntoView({ block: 'start' })
  }

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = tabs.length - 1
    const keys: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    const next = keys[event.key]
    if (next === undefined) return
    event.preventDefault()
    select(tabs[next].props.id)
    listRef.current
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus()
  }

  const current = tabs.find(tab => tab.props.id === active) ?? tabs[0]
  const currentId = current?.props.id
  const wide = Boolean(current?.props.wide)

  useIsomorphicLayoutEffect(() => {
    if (!currentId) return
    setVisited(previous =>
      previous.has(currentId) ? previous : new Set(previous).add(currentId)
    )
  }, [currentId])

  return (
    <div
      ref={rootRef}
      data-doc-tabs=""
      data-wide={wide || undefined}
      className={className}
    >
      <div
        data-doc-header=""
        className={cn(headerBand, single && 'pb-space-3xl')}
      >
        <div className={docsColumns.row}>
          <div className={wide ? docsColumns.wide : docsColumns.main}>
            <div data-doc-intro="" className={headerIntro}>
              <div className={headerText}>{header}</div>
              <NoticeSlot
                placement="subtitle"
                fullWidth
                className="mt-space-lg w-0 min-w-full"
              />
            </div>
            {pageId && changelog && !single && (
              <ComponentChangeSummary
                id={pageId}
                changelog={changelog}
                onOpen={() => select(CHANGELOG_TAB)}
              />
            )}
            {!single && (
              <div
                ref={listRef}
                role="tablist"
                aria-orientation="horizontal"
                className="relative z-10 mt-space-4xl! flex scroll-mt-space-md gap-space-lg border-b border-transparent"
              >
                {tabs.map((tab, index) => {
                  const selected = tab === current
                  return (
                    <button
                      key={tab.props.id}
                      type="button"
                      role="tab"
                      id={`${baseId}-tab-${tab.props.id}`}
                      aria-selected={selected}
                      aria-controls={`${baseId}-panel-${tab.props.id}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => select(tab.props.id)}
                      onKeyDown={event => onKeyDown(event, index)}
                      className={cn(
                        '-mb-px cursor-pointer border-b-2 border-transparent px-0 pb-space-sm text-ds-label-md font-semibold text-ds-subtle transition-colors hover:text-ds-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
                        selected && 'border-ds-selected text-ds-default'
                      )}
                    >
                      {tab.props.label}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
          {!wide && <div aria-hidden className={docsColumns.side} />}
        </div>
      </div>

      <div>
        {tabs.map(tab => {
          const { id } = tab.props
          const selected = tab === current
          if (!selected && !visited.has(id)) return null
          return (
            <div
              key={id}
              role={single ? undefined : 'tabpanel'}
              id={`${baseId}-panel-${id}`}
              aria-labelledby={single ? undefined : `${baseId}-tab-${id}`}
              hidden={!selected}
              className="[&_h2:first-child:not([data-flush])]:mt-space-md!"
            >
              <DocTabActiveProvider value={selected}>
                <TabNotices id={id} wide={Boolean(tab.props.wide)} />
                {tab}
                {id === USAGE_TAB && <DocRelated />}
                {id === CODE_TAB && <DocPageNav />}
              </DocTabActiveProvider>
            </div>
          )
        })}
      </div>
    </div>
  )
}

DocTabs.displayName = 'DocTabs'
