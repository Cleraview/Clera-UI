import { useEffect, useState } from 'react'
import type React from 'react'

export interface Connector {
  id: string
  d: string
  start: { x: number; y: number }
  end: { x: number; y: number }
}

const measure = (stage: HTMLElement, edges: Array<[string, string]>) => {
  const box = stage.getBoundingClientRect()
  const card = (id: string) =>
    stage
      .querySelector(`[data-demo-frame="${id}"] > div`)
      ?.getBoundingClientRect()

  return edges.flatMap<Connector>(([from, to]) => {
    const a = card(from)
    const b = card(to)
    if (!a || !b) return []
    const start = { x: a.right - box.left, y: a.top + a.height / 2 - box.top }
    const end = { x: b.left - box.left, y: b.top + b.height / 2 - box.top }
    const bend = Math.max(40, (end.x - start.x) / 2)
    return [
      {
        id: `${from}-${to}`,
        start,
        end,
        d: `M ${start.x} ${start.y} C ${start.x + bend} ${start.y}, ${end.x - bend} ${end.y}, ${end.x} ${end.y}`,
      },
    ]
  })
}

export const useConnectorPaths = (
  stage: React.RefObject<HTMLDivElement | null>,
  edges: Array<[string, string]>
) => {
  const [connectors, setConnectors] = useState<Connector[]>([])

  useEffect(() => {
    const el = stage.current
    if (!el) return
    const update = () => setConnectors(measure(el, edges))
    const observer = new ResizeObserver(update)
    observer.observe(el)
    el.querySelectorAll('[data-demo-frame]').forEach(frame =>
      observer.observe(frame)
    )
    return () => observer.disconnect()
  }, [stage, edges])

  return connectors
}
