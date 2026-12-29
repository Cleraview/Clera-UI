import {
  useCallback,
  useLayoutEffect,
  useState,
  type CSSProperties,
} from 'react'

const MIRRORED_PROPERTIES = [
  'font',
  'letterSpacing',
  'paddingLeft',
  'paddingRight',
  'textIndent',
] as const

const readMirrorStyle = (
  input: HTMLInputElement,
  container: HTMLElement
): CSSProperties => {
  const computed = window.getComputedStyle(input)
  const inputRect = input.getBoundingClientRect()
  const containerRect = container.getBoundingClientRect()
  const borderLeft = parseFloat(computed.borderLeftWidth) || 0
  const borderTop = parseFloat(computed.borderTopWidth) || 0
  const borderRight = parseFloat(computed.borderRightWidth) || 0
  const borderBottom = parseFloat(computed.borderBottomWidth) || 0
  const mirrored = Object.fromEntries(
    MIRRORED_PROPERTIES.map(property => [property, computed[property]])
  )
  return {
    ...mirrored,
    left: inputRect.left - containerRect.left + borderLeft,
    top: inputRect.top - containerRect.top + borderTop,
    width: inputRect.width - borderLeft - borderRight,
    height: inputRect.height - borderTop - borderBottom,
  }
}

export const useInputMirror = (
  getInput: () => HTMLInputElement | null,
  container: HTMLElement | null,
  value: string
) => {
  const [style, setStyle] = useState<CSSProperties>()
  const [scrollLeft, setScrollLeft] = useState(0)

  const measure = useCallback(() => {
    const input = getInput()
    if (!input || !container) return
    setStyle(readMirrorStyle(input, container))
    setScrollLeft(input.scrollLeft)
  }, [getInput, container])

  useLayoutEffect(measure, [measure, value])

  useLayoutEffect(() => {
    const input = getInput()
    if (!input) return
    const syncScroll = () => setScrollLeft(input.scrollLeft)
    const events = ['scroll', 'input', 'keyup', 'select', 'pointerup', 'focus']
    events.forEach(name => input.addEventListener(name, syncScroll))
    const observer =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(measure)
    observer?.observe(input)
    return () => {
      events.forEach(name => input.removeEventListener(name, syncScroll))
      observer?.disconnect()
    }
  }, [getInput, measure])

  return { style, scrollLeft }
}
