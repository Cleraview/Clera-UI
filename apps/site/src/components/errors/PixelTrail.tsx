'use client'

import { useEffect, useRef } from 'react'
import type React from 'react'

const PITCH = 18
const CELL = 12
const LIMIT = 180
const COLORS = [
  'blue',
  'green',
  'orange',
  'violet',
  'magenta',
  'teal',
  'lime',
  'yellow',
]

const line = (from: [number, number], to: [number, number]) => {
  const cells: [number, number][] = []
  let [x, y] = from
  const [tx, ty] = to
  const dx = Math.abs(tx - x)
  const dy = -Math.abs(ty - y)
  const sx = x < tx ? 1 : -1
  const sy = y < ty ? 1 : -1
  let error = dx + dy
  while (x !== tx || y !== ty) {
    const double = 2 * error
    if (double >= dy) {
      error += dy
      x += sx
    }
    if (double <= dx) {
      error += dx
      y += sy
    }
    cells.push([x, y])
  }
  return cells
}

export const PixelTrail: React.FC = () => {
  const layer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = layer.current
    const area = root?.parentElement
    if (!root || !area) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let last: [number, number] | null = null
    let tone = 0

    const drop = ([col, row]: [number, number]) => {
      const cell = document.createElement('span')
      cell.className = 'pixel-trail absolute rounded-[3px]'
      cell.style.width = `${CELL}px`
      cell.style.height = `${CELL}px`
      cell.style.left = `${col * PITCH + (PITCH - CELL) / 2}px`
      cell.style.top = `${row * PITCH + (PITCH - CELL) / 2}px`
      cell.style.backgroundColor = `var(--background-color-ds-${COLORS[tone % COLORS.length]}-bold)`
      tone += 1
      cell.addEventListener('animationend', () => cell.remove(), { once: true })
      root.appendChild(cell)
      while (root.childElementCount > LIMIT) root.firstElementChild?.remove()
    }

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const box = area.getBoundingClientRect()
      const next: [number, number] = [
        Math.floor((event.clientX - box.left) / PITCH),
        Math.floor((event.clientY - box.top) / PITCH),
      ]
      if (last && last[0] === next[0] && last[1] === next[1]) return
      const path = last ? line(last, next) : [next]
      path.forEach(drop)
      last = next
    }
    const leave = () => {
      last = null
    }

    area.addEventListener('pointermove', move)
    area.addEventListener('pointerleave', leave)
    return () => {
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerleave', leave)
      root.replaceChildren()
    }
  }, [])

  return (
    <div
      ref={layer}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  )
}
