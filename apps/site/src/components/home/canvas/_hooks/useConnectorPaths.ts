import { useEffect, useState } from 'react'
import type React from 'react'

export interface Connector {
  id: string
  path: string
  start: { x: number; y: number }
  end: { x: number; y: number }
}

const offsetIn = (el: HTMLElement, root: HTMLElement) => {
  let x = 0
  let y = 0
  let node: HTMLElement | null = el
  while (node && node !== root) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { x, y, width: el.offsetWidth, height: el.offsetHeight }
}

const measure = (root: HTMLElement, edges: Array<[string, string]>) => {
  const card = (id: string) => {
    const el = root.querySelector<HTMLElement>(
      `[data-demo-frame="${id}"] > div`
    )
    return el ? offsetIn(el, root) : null
  }

  return edges.flatMap<Connector>(([from, to]) => {
    const fromCard = card(from)
    const toCard = card(to)
    if (!fromCard || !toCard) return []
    const start = {
      x: fromCard.x + fromCard.width,
      y: fromCard.y + fromCard.height / 2,
    }
    const end = { x: toCard.x, y: toCard.y + toCard.height / 2 }
    const bend = Math.max(40, (end.x - start.x) / 2)
    return [
      {
        id: `${from}-${to}`,
        start,
        end,
        path: `M ${start.x} ${start.y} C ${start.x + bend} ${start.y}, ${end.x - bend} ${end.y}, ${end.x} ${end.y}`,
      },
    ]
  })
}

export const useConnectorPaths = (
  root: React.RefObject<HTMLDivElement | null>,
  edges: Array<[string, string]>
) => {
  const [connectors, setConnectors] = useState<Connector[]>([])

  useEffect(() => {
    const el = root.current
    if (!el) return
    const update = () => setConnectors(measure(el, edges))
    const observer = new ResizeObserver(update)
    observer.observe(el)
    el.querySelectorAll('[data-demo-frame] > div').forEach(card =>
      observer.observe(card)
    )
    return () => observer.disconnect()
  }, [root, edges])

  return connectors
}
