'use client'

import { useEffect, useRef } from 'react'
import type React from 'react'
import { cn } from '@clera/ui/utils'

interface CursorAreaProps extends React.HTMLAttributes<HTMLElement> {
  label: string
}

const TARGET = '[data-cursor-target]'

export const CursorArea: React.FC<CursorAreaProps> = ({
  label,
  className,
  children,
  ...props
}) => {
  const area = useRef<HTMLElement>(null)
  const cursor = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = area.current
    const dot = cursor.current
    if (!el || !dot) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let x = 0
    let y = 0
    let cx = 0
    let cy = 0
    let frame = 0
    let inside = false

    const place = () => {
      dot.style.translate = `${cx}px ${cy}px`
    }
    const render = () => {
      cx += (x - cx) * 0.22
      cy += (y - cy) * 0.22
      if (Math.abs(x - cx) < 0.1 && Math.abs(y - cy) < 0.1) {
        cx = x
        cy = y
        frame = 0
      } else {
        frame = requestAnimationFrame(render)
      }
      place()
    }
    const setActive = (target: Element | null) => {
      dot.dataset.active = String(Boolean(target?.closest(TARGET)))
    }
    const show = (visible: boolean) => {
      inside = visible
      dot.dataset.visible = String(visible)
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x = event.clientX
      y = event.clientY
      if (!inside || reduced) {
        cx = x
        cy = y
        place()
      }
      show(true)
      setActive(event.target as Element)
      if (!reduced && !frame) frame = requestAnimationFrame(render)
    }
    const leave = () => show(false)
    const scroll = () => {
      if (!inside) return
      const box = el.getBoundingClientRect()
      if (y < box.top || y > box.bottom || x < box.left || x > box.right) {
        show(false)
        return
      }
      setActive(document.elementFromPoint(x, y))
    }

    el.dataset.cursor = 'custom'
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      delete el.dataset.cursor
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', scroll)
    }
  }, [])

  return (
    <section
      {...props}
      ref={area}
      className={cn(
        'data-[cursor=custom]:cursor-none data-[cursor=custom]:**:cursor-none',
        className
      )}
    >
      {children}
      <div
        ref={cursor}
        aria-hidden
        data-visible="false"
        data-active="false"
        className="group/cursor pointer-events-none fixed top-0 left-0 z-50 opacity-0 transition-opacity duration-200 data-[visible=true]:opacity-100 motion-reduce:transition-none"
      >
        <div className="origin-top-left transition-[scale] duration-200 ease-out group-data-[active=true]/cursor:scale-110 motion-reduce:transition-none">
          <svg
            width="22"
            height="24"
            viewBox="0 0 22 24"
            className="drop-shadow-md"
          >
            <path
              d="M2 2 L19 11.5 L11 13.5 L7.5 21 Z"
              fill="var(--background-color-ds-primary-bold)"
              stroke="var(--background-color-ds-elevation-surface)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <span className="absolute top-5 left-4 rounded-full bg-(--background-color-ds-primary-bold) px-2 py-0.5 text-label-sm whitespace-nowrap text-ds-inverse shadow-sm">
            {label}
          </span>
        </div>
      </div>
    </section>
  )
}
