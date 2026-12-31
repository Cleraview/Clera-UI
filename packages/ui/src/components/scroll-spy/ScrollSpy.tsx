'use client'

import {
  forwardRef,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  type CSSProperties,
  type MouseEvent,
} from 'react'
import { ScrollSpyIndicator } from './ScrollSpyIndicator'
import { ScrollSpyItem } from './ScrollSpyItem'
import { ScrollSpyList } from './ScrollSpyList'
import { ScrollSpyProvider } from '@/contexts/scroll-spy/ScrollSpyContext'
import { useScrollSpy } from '@/hooks/layout/use-scroll-spy'
import { cn } from '@/utils/tailwind'
import { useActiveLink } from './_hooks/useActiveLink'
import { useScrollMarker } from './_hooks/useScrollMarker'
import { useTargets } from './_hooks/useTargets'
import { useTicksPanel } from './_hooks/useTicksPanel'
import { findItem, flattenIds, isPlainClick } from './_utils'
import type {
  ScrollSpyItem as ScrollSpyItemData,
  ScrollSpyProps,
} from './types'
import { scrollSpyStyles, scrollSpyTicksStyles } from './styles'

const NO_ITEMS: ScrollSpyItemData[] = []

const ScrollSpyRoot = forwardRef<HTMLElement, ScrollSpyProps>(
  (
    {
      items = NO_ITEMS,
      children,
      title,
      label = 'On this page',
      offset = 0,
      variant = children ? 'plain' : 'line',
      align = 'end',
      size = 'sm',
      onActiveChange,
      className,
      classNames,
      style,
      ...props
    },
    ref
  ) => {
    const isTicks = variant === 'ticks'
    const rootRef = useRef<HTMLElement>(null)
    const panelRef = useRef<HTMLDivElement>(null)
    useImperativeHandle(ref, () => rootRef.current as HTMLElement)
    const titleId = useId()
    const itemIds = useMemo(() => flattenIds(items), [items])
    const { targets, refreshTargets } = useTargets(rootRef)
    const ids = children ? targets : itemIds
    const { markerRef, markedIndex, draw } = useScrollMarker(rootRef, variant)
    const { activeId, scrollToSection } = useScrollSpy(ids, {
      offset,
      onActiveChange,
      onProgress: draw,
    })
    const activeBox = useActiveLink(
      isTicks ? panelRef : rootRef,
      activeId,
      variant === 'bar'
    )
    const followsScroll = variant === 'dots' || variant === 'progress'
    const slidesToLink =
      variant === 'line' || variant === 'pill' || variant === 'bar'
    const markedItem = findItem(
      items,
      variant === 'dots' ? ids[markedIndex] : activeId
    )
    const { isOpen, panelProps } = useTicksPanel(panelRef)
    const openState = isTicks && isOpen ? '' : undefined

    const handleLinkClick = (event: MouseEvent<HTMLElement>, id: string) => {
      if (!isPlainClick(event) || !document.getElementById(id)) return
      event.preventDefault()
      window.history.pushState(null, '', `#${encodeURIComponent(id)}`)
      scrollToSection(id)
    }

    const titleStyle = isTicks
      ? scrollSpyTicksStyles.title({ align })
      : scrollSpyStyles.title({ variant })

    const content = (
      <>
        {title && (
          <p
            id={titleId}
            data-slot="title"
            data-open={openState}
            className={cn(titleStyle, classNames?.title)}
          >
            {title}
          </p>
        )}
        {children ? (
          <ScrollSpyProvider
            value={{
              activeId,
              variant,
              classNames,
              onLinkClick: handleLinkClick,
              refreshTargets,
            }}
          >
            {children}
          </ScrollSpyProvider>
        ) : (
          <ScrollSpyList
            items={items}
            activeId={activeId}
            variant={variant}
            align={align}
            isOpen={isOpen}
            classNames={classNames}
            onLinkClick={handleLinkClick}
          />
        )}
      </>
    )

    return (
      <nav
        aria-label={title ? undefined : label}
        aria-labelledby={title ? titleId : undefined}
        data-open={openState}
        {...props}
        ref={rootRef}
        style={
          isTicks
            ? ({
                '--ds-scroll-spy-rows': ids.length,
                ...style,
              } as CSSProperties)
            : style
        }
        className={cn(
          scrollSpyStyles.root({ variant, align, size }),
          className
        )}
      >
        {isTicks ? (
          <div
            {...panelProps}
            ref={panelRef}
            data-slot="panel"
            data-open={openState}
            className={cn(
              scrollSpyTicksStyles.panel({ align }),
              classNames?.panel
            )}
          >
            {content}
            {!isOpen && (
              <span
                aria-hidden
                data-slot="tap-area"
                className={scrollSpyTicksStyles.tapArea}
              />
            )}
          </div>
        ) : (
          content
        )}
        {(followsScroll || (slidesToLink && activeBox)) && (
          <ScrollSpyIndicator
            ref={markerRef}
            variant={variant}
            box={slidesToLink ? activeBox : null}
            className={cn(
              classNames?.indicator,
              markedItem?.classNames?.indicator
            )}
          />
        )}
      </nav>
    )
  }
)

ScrollSpyRoot.displayName = 'ScrollSpy'

export const ScrollSpy = Object.assign(ScrollSpyRoot, { Item: ScrollSpyItem })
