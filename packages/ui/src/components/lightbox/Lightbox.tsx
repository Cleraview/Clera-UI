'use client'

import { useEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi'
import { cn } from '@/utils/tailwind/tailwind'
import Dialog from '@/components/dialog'
import { Button } from '@/components/button'
import { useControllableState } from '@/hooks/utilities/use-controllable-state'
import { styles } from './styles'

export interface LightboxImage {
  src: string
  alt: string
  caption?: React.ReactNode
  thumbnail?: string
}

export type LightboxActions =
  | React.ReactNode
  | ((image: LightboxImage, index: number) => React.ReactNode)

export interface LightboxProps {
  images: LightboxImage[]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  index?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  loop?: boolean
  counter?: boolean
  thumbnails?: boolean
  swipe?: boolean
  actions?: LightboxActions
  label?: string
  closeLabel?: string
  previousLabel?: string
  nextLabel?: string
  counterLabel?: (index: number, total: number) => string
  thumbnailsLabel?: string
  className?: string
}

const SWIPE_THRESHOLD = 48

const defaultCounterLabel = (index: number, total: number) =>
  `${index + 1} / ${total}`

const clampIndex = (index: number, total: number) =>
  Math.min(Math.max(index, 0), Math.max(total - 1, 0))

export const Lightbox = ({
  images,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  index: indexProp,
  defaultIndex = 0,
  onIndexChange,
  loop = false,
  counter = true,
  thumbnails = true,
  swipe = true,
  actions,
  label = 'Image viewer',
  closeLabel = 'Close',
  previousLabel = 'Previous image',
  nextLabel = 'Next image',
  counterLabel = defaultCounterLabel,
  thumbnailsLabel = 'All images',
  className,
}: LightboxProps) => {
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const [rawIndex, setIndex] = useControllableState({
    value: indexProp,
    defaultValue: defaultIndex,
    onChange: onIndexChange,
  })
  const total = images.length
  const index = clampIndex(rawIndex, total)
  const image = images[index]
  const multiple = total > 1
  const hasPrevious = multiple && (loop || index > 0)
  const hasNext = multiple && (loop || index < total - 1)
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const activeThumb = useRef<HTMLButtonElement | null>(null)

  const go = (step: number) => {
    if (!multiple) return
    const next = index + step
    if (loop) setIndex((next + total) % total)
    else if (next >= 0 && next < total) setIndex(next)
  }

  useEffect(() => {
    if (open)
      activeThumb.current?.scrollIntoView?.({
        block: 'nearest',
        inline: 'center',
      })
  }, [open, index])

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const rtl =
      event.currentTarget.closest('[dir="rtl"]') !== null ||
      document.dir === 'rtl'
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight'
    const backward = rtl ? 'ArrowRight' : 'ArrowLeft'
    if (event.key === forward) go(1)
    else if (event.key === backward) go(-1)
    else if (event.key === 'Home' && multiple) setIndex(0)
    else if (event.key === 'End' && multiple) setIndex(total - 1)
    else return
    event.preventDefault()
  }

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!swipe || !multiple) return
    swipeStart.current = { x: event.clientX, y: event.clientY }
  }

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current
    swipeStart.current = null
    if (!start) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return
    go(dx < 0 ? 1 : -1)
  }

  const actionNode =
    image && (typeof actions === 'function' ? actions(image, index) : actions)

  return (
    <Dialog
      open={open && total > 0}
      onOpenChange={setOpen}
      title={label}
      hideTitle
      showCloseButton={false}
      size="full"
      blur={false}
      className={cn(styles.content, className)}
      overlayClassName={styles.overlay}
      onKeyDown={onKeyDown}
    >
      <div className={styles.toolbar}>
        {counter && multiple && (
          <span
            aria-live="polite"
            data-testid="lightbox-counter"
            className={styles.counter}
          >
            {counterLabel(index, total)}
          </span>
        )}
        <div className={styles.toolbarEnd}>
          {actionNode}
          <Button
            variant="ghost"
            size="xl"
            rounded="full"
            aria-label={closeLabel}
            icon={<FiX aria-hidden="true" />}
            className={styles.control}
            onClick={() => setOpen(false)}
          />
        </div>
      </div>

      <div
        data-testid="lightbox-stage"
        className={styles.stage}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          swipeStart.current = null
        }}
      >
        {hasPrevious && (
          <Button
            variant="ghost"
            size="xl"
            rounded="full"
            aria-label={previousLabel}
            icon={
              <FiChevronLeft aria-hidden="true" className={styles.navIcon} />
            }
            className={cn(
              styles.control,
              styles.nav({ direction: 'previous' })
            )}
            onClick={() => go(-1)}
          />
        )}
        {image && (
          <figure className={styles.figure}>
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              draggable={false}
              data-testid="lightbox-image"
              className={styles.image({ loaded: loadedSrc === image.src })}
              onLoad={() => setLoadedSrc(image.src)}
              onError={() => setLoadedSrc(image.src)}
            />
            {image.caption !== undefined && (
              <figcaption className={styles.caption}>
                {image.caption}
              </figcaption>
            )}
          </figure>
        )}
        {hasNext && (
          <Button
            variant="ghost"
            size="xl"
            rounded="full"
            aria-label={nextLabel}
            icon={
              <FiChevronRight aria-hidden="true" className={styles.navIcon} />
            }
            className={cn(styles.control, styles.nav({ direction: 'next' }))}
            onClick={() => go(1)}
          />
        )}
      </div>

      {thumbnails && multiple && (
        <div
          role="group"
          aria-label={thumbnailsLabel}
          data-testid="lightbox-thumbnails"
          className={styles.thumbnails}
        >
          {images.map((item, itemIndex) => {
            const active = itemIndex === index
            return (
              <button
                key={`${item.src}-${itemIndex}`}
                ref={active ? activeThumb : undefined}
                type="button"
                aria-label={item.alt}
                aria-current={active || undefined}
                className={styles.thumbnail({ active })}
                onClick={() => setIndex(itemIndex)}
              >
                <img
                  src={item.thumbnail ?? item.src}
                  alt=""
                  draggable={false}
                  className={styles.thumbnailImage}
                />
              </button>
            )
          })}
        </div>
      )}
    </Dialog>
  )
}

Lightbox.displayName = 'Lightbox'
