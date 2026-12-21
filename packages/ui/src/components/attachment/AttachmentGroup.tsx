'use client'

import {
  Children,
  Fragment,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { observeResize } from '@/hooks'
import {
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
} from 'react-icons/fi'
import { cn } from '@/utils/tailwind/tailwind'
import { styles } from './styles'
import { AttachmentGroupContext } from './groupContext'
import { Attachment, type AttachmentProps } from './Attachment'

export type AttachmentGroupOrientation = 'horizontal' | 'vertical'
export type AttachmentGroupNavigation = 'scroll' | 'buttons'

export type AttachmentGroupItem = AttachmentProps & { id: string }

export type AttachmentItemSettings = Pick<
  AttachmentProps,
  | 'layout'
  | 'shape'
  | 'rounded'
  | 'size'
  | 'cardOrientation'
  | 'progressDisplay'
  | 'confirmRemove'
  | 'confirmRetry'
  | 'disabled'
  | 'removeLabel'
  | 'cancelLabel'
  | 'retryLabel'
>

export interface AttachmentGroupProps
  extends React.HTMLAttributes<HTMLDivElement>, AttachmentItemSettings {
  orientation?: AttachmentGroupOrientation
  navigation?: AttachmentGroupNavigation
  maxHeight?: number | string
  itemsPerView?: number
  scrollPrevLabel?: string
  scrollNextLabel?: string
  items?: AttachmentGroupItem[]
  renderItem?: (
    item: AttachmentGroupItem,
    props: AttachmentProps
  ) => React.ReactNode
  children?: React.ReactNode
}

const withSettings = (
  settings: AttachmentItemSettings,
  item: AttachmentGroupItem
): AttachmentProps => {
  const props: Record<string, unknown> = {}
  Object.entries(settings).forEach(([key, value]) => {
    if (value !== undefined) props[key] = value
  })
  Object.entries(item).forEach(([key, value]) => {
    if (key !== 'id' && value !== undefined) props[key] = value
  })
  return props as unknown as AttachmentProps
}

const AXIS = {
  horizontal: {
    position: 'scrollLeft',
    total: 'scrollWidth',
    visible: 'clientWidth',
    itemSize: 'offsetWidth',
    offset: 'offsetLeft',
    scrollKey: 'left',
    direction: 'to right',
    icons: [FiChevronLeft, FiChevronRight],
  },
  vertical: {
    position: 'scrollTop',
    total: 'scrollHeight',
    visible: 'clientHeight',
    itemSize: 'offsetHeight',
    offset: 'offsetTop',
    scrollKey: 'top',
    direction: 'to bottom',
    icons: [FiChevronUp, FiChevronDown],
  },
} as const

const FALLBACK_FADE = 24
const LEAD_INSET = 24
const FILL_PARENT = '100%'
const NAV_CENTER = '--attachment-nav-center'

const perViewVars = (itemsPerView: number) =>
  ({
    '--attachment-per-view': String(itemsPerView),
    '--attachment-gaps': String(Math.ceil(itemsPerView) - 1),
  }) as React.CSSProperties
const MAX_FADE_SHARE = 0.4

type Edges = { start: boolean; end: boolean }

const edgeMask = (
  direction: string,
  fades: { start: number; end: number },
  { start, end }: Edges
) => {
  if (!start && !end) return ''
  const head = start ? `transparent, black ${fades.start}px` : 'black'
  const tail = end ? `black calc(100% - ${fades.end}px), transparent` : 'black'
  return `linear-gradient(${direction}, ${head}, ${tail})`
}

export const AttachmentGroup = forwardRef<HTMLDivElement, AttachmentGroupProps>(
  (
    {
      orientation = 'horizontal',
      navigation = 'scroll',
      maxHeight = 320,
      itemsPerView,
      scrollPrevLabel = 'Scroll to previous files',
      scrollNextLabel = 'Scroll to next files',
      items,
      renderItem,
      layout,
      shape,
      rounded,
      size,
      cardOrientation,
      progressDisplay,
      confirmRemove,
      confirmRetry,
      disabled,
      removeLabel,
      cancelLabel,
      retryLabel,
      className,
      children,
      'aria-label': ariaLabel = 'Attachments',
      ...props
    },
    ref
  ) => {
    const groupRef = useRef<HTMLDivElement>(null)
    const viewportRef = useRef<HTMLDivElement>(null)
    useImperativeHandle(ref, () => groupRef.current as HTMLDivElement)
    const scrollerRef = useRef<HTMLUListElement>(null)
    const frame = useRef<number | null>(null)
    const [edges, setEdges] = useState<Edges>({ start: false, end: false })
    const axis = AXIS[orientation]
    const [PrevIcon, NextIcon] = axis.icons
    const buttons = navigation === 'buttons'
    const perView =
      orientation === 'horizontal' && itemsPerView && itemsPerView > 0
        ? itemsPerView
        : undefined
    const context = useMemo(() => ({ fluid: Boolean(perView) }), [perView])
    const settings: AttachmentItemSettings = {
      layout,
      shape,
      rounded,
      size,
      cardOrientation,
      progressDisplay,
      confirmRemove,
      confirmRetry,
      disabled,
      removeLabel,
      cancelLabel,
      retryLabel,
    }
    const content = items
      ? items.map(item => {
          const itemProps = withSettings(settings, item)
          return renderItem ? (
            <Fragment key={item.id}>{renderItem(item, itemProps)}</Fragment>
          ) : (
            <Attachment key={item.id} {...itemProps} />
          )
        })
      : children

    const measure = useCallback(() => {
      frame.current = null
      const el = scrollerRef.current
      const viewport = viewportRef.current
      if (!el || !viewport) return
      const position = el[axis.position]
      const max = el[axis.total] - el[axis.visible]
      const next = { start: position > 1, end: max - position > 1 }
      const item = el.querySelector<HTMLElement>('[data-attachment-item]')
      const half = item ? Math.round(item[axis.itemSize] / 2) : 0
      const cap = Math.round(el[axis.visible] * MAX_FADE_SHARE)
      const fade = half > 0 ? Math.min(half, cap || half) : FALLBACK_FADE
      const mask = edgeMask(
        axis.direction,
        { start: buttons ? LEAD_INSET : fade, end: fade },
        next
      )

      const group = groupRef.current
      const content = item?.firstElementChild as HTMLElement | null
      if (group && item && content && orientation === 'vertical') {
        const center = `${el.offsetLeft + item.offsetLeft + content.offsetWidth / 2}px`
        if (group.style.getPropertyValue(NAV_CENTER) !== center)
          group.style.setProperty(NAV_CENTER, center)
      }

      if (viewport.dataset.mask !== mask) {
        viewport.dataset.mask = mask
        viewport.style.maskImage = mask
        viewport.style.webkitMaskImage = mask
      }

      setEdges(prev =>
        prev.start === next.start && prev.end === next.end ? prev : next
      )
    }, [axis, buttons, orientation])

    const scheduleMeasure = useCallback(() => {
      if (frame.current !== null) return
      frame.current = requestAnimationFrame(measure)
    }, [measure])

    useEffect(() => {
      const el = scrollerRef.current
      if (!el) return
      measure()
      let active = true
      el.addEventListener('scroll', scheduleMeasure, { passive: true })
      const stopObserving = observeResize(el, scheduleMeasure)
      const item = el.querySelector('[data-attachment-item]')
      const stopObservingItem = item
        ? observeResize(item, scheduleMeasure)
        : () => {}
      document.fonts?.ready.then(() => {
        if (active) scheduleMeasure()
      })
      return () => {
        active = false
        el.removeEventListener('scroll', scheduleMeasure)
        stopObserving()
        stopObservingItem()
        if (frame.current !== null) cancelAnimationFrame(frame.current)
        frame.current = null
      }
    }, [measure, scheduleMeasure, children, items])

    const scrollToNeighbor = (direction: 1 | -1) => {
      const el = scrollerRef.current
      if (!el) return
      const items = Array.from(
        el.querySelectorAll<HTMLElement>('[data-attachment-item]')
      )
      if (items.length === 0) return
      const position = el[axis.position]
      const max = Math.max(el[axis.total] - el[axis.visible], 0)
      const leadEdge = position + (position > 1 ? LEAD_INSET : 0) - 1
      const lead = items.findIndex(item => item[axis.offset] >= leadEdge)
      const current = lead === -1 ? items.length - 1 : lead
      const target = Math.min(
        Math.max(current + direction, 0),
        items.length - 1
      )
      const aligned = target === 0 ? 0 : items[target][axis.offset] - LEAD_INSET
      el.scrollTo({
        [axis.scrollKey]: Math.min(Math.max(aligned, 0), max),
        behavior: 'smooth',
      })
    }

    return (
      <div
        ref={groupRef}
        role="group"
        aria-label={ariaLabel}
        data-orientation={orientation}
        data-navigation={navigation}
        data-items-per-view={perView}
        data-scroll-start={edges.start || undefined}
        data-scroll-end={edges.end || undefined}
        className={cn(styles.group({ orientation }), className)}
        {...props}
      >
        <div ref={viewportRef} className={styles.viewport({ orientation })}>
          <ul
            ref={scrollerRef}
            className={styles.scroller({ orientation, navigation })}
            style={
              orientation === 'vertical' && maxHeight !== FILL_PARENT
                ? { maxHeight }
                : perView
                  ? perViewVars(perView)
                  : undefined
            }
            tabIndex={buttons ? undefined : 0}
          >
            <AttachmentGroupContext.Provider value={context}>
              {Children.toArray(content)
                .filter(isValidElement)
                .map((child, i) => (
                  <li
                    key={child.key ?? i}
                    data-attachment-item
                    className={styles.groupItem({
                      orientation,
                      fluid: Boolean(perView),
                    })}
                  >
                    {child}
                  </li>
                ))}
            </AttachmentGroupContext.Provider>
          </ul>
        </div>

        {buttons && edges.start && (
          <button
            type="button"
            className={styles.nav({ side: 'start', orientation })}
            aria-label={scrollPrevLabel}
            onClick={() => scrollToNeighbor(-1)}
          >
            <PrevIcon aria-hidden="true" />
          </button>
        )}
        {buttons && edges.end && (
          <button
            type="button"
            className={styles.nav({ side: 'end', orientation })}
            aria-label={scrollNextLabel}
            onClick={() => scrollToNeighbor(1)}
          >
            <NextIcon aria-hidden="true" />
          </button>
        )}
      </div>
    )
  }
)

AttachmentGroup.displayName = 'AttachmentGroup'
