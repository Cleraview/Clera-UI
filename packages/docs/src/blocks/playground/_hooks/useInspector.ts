import { useCallback, useEffect, useRef, useState } from 'react'
import {
  distanceLines,
  gapRegions,
  marginRegions,
  paddingRegions,
  readEdges,
  type Box,
  type DistanceLine,
} from '@/blocks/playground/_utils/inspectGeometry'
import type { InspectSurface } from '@/blocks/playground/_utils/inspectSurface'

export { INSPECT_ROOT_ATTRIBUTE } from '@/blocks/playground/_utils/inspectSurface'

export interface Inspection {
  box: Box
  padding: Box[]
  margin: Box[]
  gaps: Box[]
}

export interface InspectorState {
  hovered: Inspection | null
  selected: Box | null
  distances: DistanceLine[]
  frameSize: { width: number; height: number }
}

interface UseInspectorOptions {
  getSurface: () => InspectSurface | null
  isMeasuring: boolean
  trigger: unknown
  surfaceKey: unknown
}

const EMPTY_STATE: InspectorState = {
  hovered: null,
  selected: null,
  distances: [],
  frameSize: { width: 0, height: 0 },
}

const isLayoutContainer = (display: string) =>
  display.includes('flex') || display.includes('grid')

const hasGap = (style: CSSStyleDeclaration) =>
  (parseFloat(style.columnGap) || 0) > 0 || (parseFloat(style.rowGap) || 0) > 0

const isElementNode = (target: EventTarget | null): target is Element =>
  !!target && (target as Node).nodeType === Node.ELEMENT_NODE

const isVisibleBox = (box: Box) => box.width > 0 && box.height > 0

const containsPoint = (rect: DOMRect, x: number, y: number) =>
  rect.width > 0 &&
  rect.height > 0 &&
  x >= rect.left &&
  x <= rect.right &&
  y >= rect.top &&
  y <= rect.bottom

const elementUnder = (surface: InspectSurface, x: number, y: number) => {
  const point = surface.clientPoint(x, y)
  let smallest: Element | null = null
  let smallestArea = Infinity
  surface.root.querySelectorAll('*').forEach(element => {
    const rect = element.getBoundingClientRect()
    if (!containsPoint(rect, point.x, point.y)) return
    const area = rect.width * rect.height
    if (area >= smallestArea) return
    smallest = element
    smallestArea = area
  })
  return smallest
}

const inspect = (surface: InspectSurface, element: Element): Inspection => {
  const box = surface.boxOf(element)
  const style = surface.ownerWindow.getComputedStyle(element)
  const styleRecord = style as unknown as Record<string, string>
  const childBoxes =
    isLayoutContainer(style.display) && hasGap(style)
      ? Array.from(element.children)
          .map(child => surface.boxOf(child))
          .filter(isVisibleBox)
      : []
  return {
    box,
    padding: paddingRegions(box, readEdges(styleRecord, 'padding')),
    margin: marginRegions(box, readEdges(styleRecord, 'margin')),
    gaps: gapRegions(childBoxes),
  }
}

export const useInspector = (
  frameRef: React.RefObject<HTMLDivElement | null>,
  captureRef: React.RefObject<HTMLDivElement | null>,
  { getSurface, isMeasuring, trigger, surfaceKey }: UseInspectorOptions
): InspectorState => {
  const [state, setState] = useState<InspectorState>(EMPTY_STATE)
  const hoveredElement = useRef<Element | null>(null)
  const selectedElement = useRef<Element | null>(null)
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const frameRequest = useRef<number | null>(null)
  const latestSurface = useRef(getSurface)

  useEffect(() => {
    latestSurface.current = getSurface
  })

  const refresh = useCallback(() => {
    if (frameRequest.current !== null) return
    frameRequest.current = window.requestAnimationFrame(() => {
      frameRequest.current = null
      const frame = frameRef.current
      if (!frame) return
      const surface = latestSurface.current()
      if (surface && pointer.current) {
        hoveredElement.current = elementUnder(
          surface,
          pointer.current.x,
          pointer.current.y
        )
      }
      const hovered =
        surface && hoveredElement.current?.isConnected
          ? inspect(surface, hoveredElement.current)
          : null
      const selected =
        surface && selectedElement.current?.isConnected
          ? surface.boxOf(selectedElement.current)
          : null
      const isSameElement = hoveredElement.current === selectedElement.current
      setState({
        hovered,
        selected,
        distances:
          hovered && selected && !isSameElement
            ? distanceLines(selected, hovered.box)
            : [],
        frameSize: { width: frame.clientWidth, height: frame.clientHeight },
      })
    })
  }, [frameRef])

  useEffect(() => {
    refresh()
  }, [refresh, trigger])

  useEffect(() => {
    const frame = frameRef.current
    if (!frame || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(refresh)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [frameRef, refresh])

  useEffect(() => {
    const capture = captureRef.current
    const surface = latestSurface.current()
    if (!capture || !isMeasuring) return
    const onPointerMove = (event: PointerEvent) => {
      pointer.current = { x: event.clientX, y: event.clientY }
      refresh()
    }
    const onPointerLeave = () => {
      pointer.current = null
      hoveredElement.current = null
      refresh()
    }
    const onClick = (event: MouseEvent) => {
      const current = latestSurface.current()
      const target = current
        ? elementUnder(current, event.clientX, event.clientY)
        : null
      selectedElement.current =
        !target || selectedElement.current === target ? null : target
      refresh()
    }
    const onFocusIn = (event: FocusEvent) => {
      const current = latestSurface.current()
      const target = event.target
      pointer.current = null
      hoveredElement.current =
        current &&
        isElementNode(target) &&
        target !== current.root &&
        current.root.contains(target)
          ? target
          : null
      refresh()
    }
    capture.addEventListener('pointermove', onPointerMove)
    capture.addEventListener('pointerleave', onPointerLeave)
    capture.addEventListener('click', onClick)
    surface?.ownerDocument.addEventListener('focusin', onFocusIn)
    surface?.ownerWindow.addEventListener('scroll', refresh, true)
    return () => {
      capture.removeEventListener('pointermove', onPointerMove)
      capture.removeEventListener('pointerleave', onPointerLeave)
      capture.removeEventListener('click', onClick)
      surface?.ownerDocument.removeEventListener('focusin', onFocusIn)
      surface?.ownerWindow.removeEventListener('scroll', refresh, true)
      pointer.current = null
      hoveredElement.current = null
      selectedElement.current = null
      refresh()
    }
  }, [captureRef, isMeasuring, refresh, surfaceKey])

  useEffect(
    () => () => {
      if (frameRequest.current !== null)
        window.cancelAnimationFrame(frameRequest.current)
    },
    []
  )

  return state
}
