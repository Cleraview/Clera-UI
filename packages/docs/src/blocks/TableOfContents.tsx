import React, { useEffect, useRef, useState } from 'react'
import { cn } from '@ui/utils/tailwind'

export interface TOCItem {
  id: string
  label: string
  children?: TOCItem[]
}

interface TableOfContentsProps {
  items: TOCItem[]
  className?: string
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  items,
  className,
}) => {
  const [activeId, setActiveId] = useState<string>('')
  const [indicatorY, setIndicatorY] = useState(0)
  const [indicatorHeight, setIndicatorHeight] = useState(0)
  const tocRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const flattenIds = (nodes: TOCItem[]): string[] =>
      nodes.flatMap(node => [
        node.id,
        ...(node.children ? flattenIds(node.children) : []),
      ])

    const ids = flattenIds(items)
    const headings = ids
      .map(id => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]

    const TOP_OFFSET = 120

    let ticking = false
    const compute = () => {
      ticking = false
      if (!headings.length) return

      let current = headings[0].id
      for (const heading of headings) {
        const top = heading.getBoundingClientRect().top
        if (top - TOP_OFFSET <= 0) current = heading.id
        else break
      }

      const atBottom =
        Math.ceil(window.innerHeight + window.scrollY) >=
        document.documentElement.scrollHeight - 2
      if (atBottom) current = headings[headings.length - 1].id

      setActiveId(current)
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(compute)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    compute()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [items])

  useEffect(() => {
    const nav = tocRef.current
    if (!nav) return

    const updateIndicator = () => {
      const activeLink = nav.querySelector<HTMLAnchorElement>(
        `a[href="#${activeId}"]`
      )
      if (!activeLink) return

      const linkRect = activeLink.getBoundingClientRect()
      const navRect = nav.getBoundingClientRect()

      setIndicatorY(linkRect.top - navRect.top + nav.scrollTop)
      setIndicatorHeight(linkRect.height)
    }

    const revealActive = () => {
      const activeLink = nav.querySelector<HTMLAnchorElement>(
        `a[href="#${activeId}"]`
      )
      if (!activeLink || nav.scrollHeight <= nav.clientHeight) return

      const linkRect = activeLink.getBoundingClientRect()
      const navRect = nav.getBoundingClientRect()
      const top = linkRect.top - navRect.top + nav.scrollTop
      const margin = linkRect.height * 2
      const visibleTop = nav.scrollTop + margin
      const visibleBottom = nav.scrollTop + nav.clientHeight - margin
      if (top >= visibleTop && top + linkRect.height <= visibleBottom) return

      const reduceMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      nav.scrollTo({
        top: Math.max(0, top - nav.clientHeight / 2 + linkRect.height / 2),
        behavior: reduceMotion ? 'auto' : 'smooth',
      })
    }

    updateIndicator()
    revealActive()
    nav.addEventListener('scroll', updateIndicator, { passive: true })
    window.addEventListener('resize', updateIndicator)

    return () => {
      nav.removeEventListener('scroll', updateIndicator)
      window.removeEventListener('resize', updateIndicator)
    }
  }, [activeId])

  const renderItems = (items: TOCItem[], level = 0) => (
    <ul
      className={cn(
        'list-none! space-y-gap-xs',
        level > 0 ? 'pl-space-sm!' : 'pl-0!'
      )}
    >
      {items.map(item => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            target="_self"
            className={cn(
              'block py-1 text-ds-body-sm! leading-5! font-semibold transition-[opacity,color] duration-150 motion-reduce:transition-none',
              item.id === activeId && 'text-ds-selected! font-semibold',
              level === 0 && item.id !== activeId && 'hover:opacity-70',
              level > 0 &&
                item.id !== activeId &&
                'text-ds-subtlest! hover:text-ds-subtle!'
            )}
            onClick={event => {
              event.preventDefault()
              document
                .getElementById(item.id)
                ?.scrollIntoView({ behavior: 'smooth' })
              window.parent.location.hash = item.id
            }}
          >
            {item.label}
          </a>
          {item.children && renderItems(item.children, level + 1)}
        </li>
      ))}
    </ul>
  )

  return (
    <nav
      ref={tocRef}
      role="navigation"
      aria-label="Table of contents"
      className={cn(
        'sb-unstyled relative w-full max-h-[calc(100vh-5rem)] overflow-y-auto overscroll-contain ps-space-md pe-0 py-space-xs border-l border-ds-default bg-ds-surface rounded-none',
        'ds-scrollbar-thin',
        className
      )}
    >
      <span
        className="absolute left-[-2px] w-[4px] bg-ds-selected-bold transition-all duration-200"
        style={{ top: indicatorY, height: indicatorHeight }}
      />
      <h2 className="mb-space-sm border-0! pb-0! font-(family-name:--font-code)! text-ds-body-sm! leading-5! font-bold">
        Contents
      </h2>
      {renderItems(items)}
    </nav>
  )
}
