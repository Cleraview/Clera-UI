import { useCallback, useEffect, useRef } from 'react'
import type React from 'react'

const PROXY = ':scope > [aria-hidden="true"][tabindex="0"]'

export const useFocusProxyFix = <T extends HTMLElement>(
  forwarded: React.ForwardedRef<T>
) => {
  const node = useRef<T | null>(null)

  useEffect(() => {
    const item = node.current?.parentElement
    if (!item) return
    const reveal = () =>
      item
        .querySelectorAll(PROXY)
        .forEach(proxy => proxy.setAttribute('aria-hidden', 'false'))
    reveal()
    const observer = new MutationObserver(reveal)
    observer.observe(item, { childList: true })
    return () => observer.disconnect()
  }, [])

  return useCallback(
    (element: T | null) => {
      node.current = element
      if (typeof forwarded === 'function') forwarded(element)
      else if (forwarded) forwarded.current = element
    },
    [forwarded]
  )
}
