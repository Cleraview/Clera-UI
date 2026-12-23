'use client'

import { ReactNode, useEffect, useId, useRef, useState } from 'react'
import * as Portal from '@radix-ui/react-portal'
import { FiX } from 'react-icons/fi'
import { getPositionStyles, getTransformStyles } from './_utils/transform'
import { cn } from '@/utils/tailwind'
import { useReducedMotion } from '@/hooks/motion/use-reduced-motion'
import { styles } from './styles'

export type DrawerProps = {
  open: boolean
  onClose: () => void
  children: React.ReactNode
  position?: 'left' | 'right' | 'bottom' | 'top'
  size?: string | number
  duration?: number
  easing?: string
  overlayOpacity?: number
  blur?: boolean
  title?: string
  showCloseButton?: boolean
  closeIcon?: ReactNode
  fullScreen?: boolean
  modal?: boolean
  offset?: number | string
  'aria-label'?: string
  'aria-labelledby'?: string
}

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(',')

const focusableIn = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    el => !el.closest('[inert],[aria-hidden="true"]')
  )

type DrawerSubcomponents = {
  Head: React.FC<{ children: React.ReactNode }>
  Content: React.FC<{
    children: React.ReactNode
    className?: string
    position?: 'left' | 'right' | 'bottom' | 'top'
  }>
}

const Drawer: React.FC<DrawerProps> & DrawerSubcomponents = ({
  open,
  onClose,
  children,
  position = 'right',
  size,
  duration = 300,
  easing = 'cubic-bezier(0.32, 0.72, 0, 1)',
  overlayOpacity = 0.5,
  blur = true,
  title,
  showCloseButton = true,
  closeIcon,
  fullScreen = false,
  modal = true,
  offset,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
}) => {
  const titleId = useId()
  const reduced = useReducedMotion()
  const instant = reduced || duration <= 0
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const [isMounted, setIsMounted] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }

    if (open) {
      setIsMounted(true)
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = requestAnimationFrame(() => {
          setIsVisible(true)
          rafRef.current = null
        })
      })
    } else {
      setIsVisible(false)
      if (instant) setIsMounted(false)
    }

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [open, instant])

  useEffect(() => {
    if (!open || !isVisible || !modal) return
    const drawer = drawerRef.current
    if (!drawer) return
    const active = document.activeElement
    returnFocusRef.current =
      active instanceof HTMLElement && !drawer.contains(active) ? active : null
    if (!drawer.contains(document.activeElement)) {
      const [first] = focusableIn(drawer)
      ;(first ?? drawer).focus({ preventScroll: true })
    }
  }, [open, isVisible, modal])

  useEffect(() => {
    if (open || !modal) return
    const target = returnFocusRef.current
    returnFocusRef.current = null
    if (target?.isConnected) target.focus({ preventScroll: true })
  }, [open, modal])

  const handleTransitionEnd = () => {
    if (!open && isMounted) {
      setIsMounted(false)
    }
  }

  useEffect(() => {
    if (!open) return
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [open, onClose])

  const trapTab = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!modal || event.key !== 'Tab') return
    const drawer = drawerRef.current
    if (!drawer) return
    const items = focusableIn(drawer)
    if (items.length === 0) {
      event.preventDefault()
      return
    }
    const first = items[0]
    const last = items[items.length - 1]
    const active = document.activeElement
    if (event.shiftKey && (active === first || active === drawer)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const transitionMs = instant ? 0 : duration

  useEffect(() => {
    if (!modal) return
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open, modal])

  if (!isMounted) return null

  return (
    <Portal.Root
      className={cn(styles.portal, !modal && styles.portalModeless)}
      style={offset === undefined ? undefined : { top: offset }}
    >
      {modal && (
        <div
          data-testid="drawer-overlay"
          className={cn(styles.overlay, blur && styles.overlayBlur)}
          style={{
            opacity: isVisible ? 1 : 0,
            transition: `opacity ${transitionMs}ms ease-out`,
            pointerEvents: isVisible ? 'auto' : 'none',
          }}
          onClick={onClose}
        >
          <div
            className={styles.overlayTint}
            style={{ opacity: overlayOpacity }}
          />
        </div>
      )}

      <div
        ref={drawerRef}
        role="dialog"
        aria-modal={modal}
        tabIndex={-1}
        aria-labelledby={ariaLabelledby ?? (title ? titleId : undefined)}
        aria-label={ariaLabelledby || title ? undefined : ariaLabel}
        className={cn(styles.drawer, !modal && styles.drawerModeless)}
        style={{
          ...getPositionStyles(position, fullScreen, size),
          ...getTransformStyles(position, isVisible),
          transition: `transform ${transitionMs}ms ${easing}`,
          willChange: 'transform',
          overflow: 'hidden',
        }}
        onKeyDown={trapTab}
        onTransitionEnd={handleTransitionEnd}
      >
        {(title || showCloseButton) && (
          <div className={styles.header}>
            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                className={styles.closeButton}
                aria-label="Close drawer"
              >
                {closeIcon
                  ? closeIcon
                  : FiX && <FiX aria-hidden className={styles.closeIcon} />}
              </button>
            )}
            {title && (
              <h2 id={titleId} className={styles.title}>
                {title}
              </h2>
            )}
          </div>
        )}

        {children}
      </div>
    </Portal.Root>
  )
}

const DrawerHead: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className={styles.head}>{children}</div>
)

const DrawerContent: React.FC<{
  children: React.ReactNode
  className?: string
  position?: 'left' | 'right' | 'bottom' | 'top'
}> = ({ children, className, position }) => {
  const widthClasses = cn(
    styles.contentBase,
    className,
    position === 'left' || position === 'right' ? 'w-[80%] md:w-[378px]' : ''
  )

  return <div className={widthClasses}>{children}</div>
}

Drawer.Head = DrawerHead
Drawer.Content = DrawerContent

export default Drawer
