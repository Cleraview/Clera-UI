'use client'

import { useEffect, useRef } from 'react'
import type React from 'react'
import { useMediaQuery, useReducedMotion } from '@clera/ui'
import { cn } from '@clera/ui/utils'
import { CursorGlyph } from '~/components/cursor/CursorGlyph'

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
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduced = useReducedMotion()
  const cursor = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = area.current
    const dot = cursor.current
    if (!el || !dot) return
    if (!fine) return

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
  }, [fine, reduced])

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
          <CursorGlyph name={label} />
        </div>
      </div>
    </section>
  )
}
