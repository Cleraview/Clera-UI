import { type RefObject, useEffect, useState } from 'react'
import { readLinkBox } from '@/components/scroll-spy/_utils'

export type ActiveLinkBox = ReturnType<typeof readLinkBox>

const findActiveLink = (root: HTMLElement) =>
  root.querySelector<HTMLElement>('[data-scroll-spy-target][aria-current]')

const isSameBox = (current: ActiveLinkBox | null, next: ActiveLinkBox | null) =>
  current?.top === next?.top &&
  current?.left === next?.left &&
  current?.height === next?.height &&
  current?.width === next?.width

const revealVertically = (
  root: HTMLElement,
  { top, height }: ActiveLinkBox
) => {
  if (root.scrollHeight <= root.clientHeight) return
  const isVisible =
    top >= root.scrollTop + height &&
    top + height * 2 <= root.scrollTop + root.clientHeight
  if (isVisible) return
  root.scrollTo({ top: Math.max(0, top - root.clientHeight / 2 + height / 2) })
}

const revealHorizontally = (
  root: HTMLElement,
  { left, width }: ActiveLinkBox
) => {
  if (root.scrollWidth <= root.clientWidth) return
  root.scrollTo({ left: left - root.clientWidth / 2 + width / 2 })
}

export const useActiveLink = (
  rootRef: RefObject<HTMLElement | null>,
  activeId: string | null,
  isHorizontal: boolean
) => {
  const [box, setBox] = useState<ActiveLinkBox | null>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const measure = () => {
      const link = findActiveLink(root)
      const next = link ? readLinkBox(root, link) : null
      setBox(current => (isSameBox(current, next) ? current : next))
      return next
    }
    const initialBox = measure()
    if (initialBox && isHorizontal) revealHorizontally(root, initialBox)
    if (initialBox && !isHorizontal) revealVertically(root, initialBox)
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => measure())
    observer.observe(root)
    return () => observer.disconnect()
  }, [rootRef, activeId, isHorizontal])

  return box
}
