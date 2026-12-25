'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import type React from 'react'
import { FiFileText, FiFolder, FiSearch } from 'react-icons/fi'
import {
  Badge,
  SearchDialog,
  withNavigationProgress,
  type SearchDialogGroup,
  type SearchDialogResult,
} from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { MENU } from '~/components/layout/menu/menu'
import { iconButton } from '~/components/layout/styles'
import { popularGroups } from '~/components/search/_utils/popularGroups'
import { useDocsSearch } from '~/components/search/_hooks/useDocsSearch'
import { handOffHighlight, warmSearch } from '~/utils/search/searchClient'

const SHORTCUT = '/'

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    Boolean(target.closest('input, textarea, select, [role="textbox"]')))

export const SiteSearch: React.FC = () => {
  const router = withNavigationProgress(useRouter())
  const [open, setOpen] = useState(false)
  const search = useDocsSearch()
  const popular = useMemo<SearchDialogGroup[]>(
    () =>
      popularGroups(MENU, 'Popular').map(group => ({
        ...group,
        results: group.results.map(({ tag, section, ...result }) => ({
          ...result,
          icon: section ? <FiFolder aria-hidden /> : <FiFileText aria-hidden />,
          badge: tag ? (
            <Badge variant="info" size="xs">
              {tag}
            </Badge>
          ) : undefined,
        })),
      })),
    []
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key !== SHORTCUT ||
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        isTyping(event.target)
      )
        return
      event.preventDefault()
      setOpen(true)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (open) warmSearch()
  }, [open])

  const select = (result: SearchDialogResult) => {
    const target = search.resolve(result.id)
    setOpen(false)
    if (target?.terms.length) handOffHighlight(target.href, target.terms)
    router.push(target?.href ?? result.id)
  }

  const typed = Boolean(search.query.trim())

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-keyshortcuts={SHORTCUT}
        onClick={() => setOpen(true)}
        onPointerEnter={warmSearch}
        onFocus={warmSearch}
        className={cn(
          iconButton,
          'lg:w-56 lg:justify-start lg:gap-space-xs lg:rounded-full lg:border lg:border-ds-default lg:px-space-sm lg:text-body-md'
        )}
      >
        <FiSearch aria-hidden className="size-4 shrink-0" />
        <span className="max-lg:sr-only">Search docs</span>
        <kbd
          aria-hidden
          className="ml-auto rounded border border-ds-default px-1.5 font-sans text-label-sm text-ds-subtle max-lg:hidden"
        >
          {SHORTCUT}
        </kbd>
      </button>
      <SearchDialog
        open={open}
        onOpenChange={setOpen}
        query={search.query}
        onQueryChange={search.setQuery}
        groups={typed ? search.groups : popular}
        status={typed ? search.status : 'ready'}
        onSelect={select}
        onShowAll={search.showAll}
        onRetry={search.retry}
        label="Search docs"
        placeholder="Search components, hooks, charts and tokens"
      />
    </>
  )
}
