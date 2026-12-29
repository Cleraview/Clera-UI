import { useEffect } from 'react'

const LINE_HEIGHT_PX = 16

const wheelDistance = (event: WheelEvent, list: HTMLElement) => {
  if (event.deltaMode === 1) return event.deltaY * LINE_HEIGHT_PX
  if (event.deltaMode === 2) return event.deltaY * list.clientHeight
  return event.deltaY
}

const listAt = (target: EventTarget | null, listId: string) =>
  target instanceof Element
    ? target.closest<HTMLElement>(`[id="${CSS.escape(listId)}"]`)
    : null

const touchY = (event: TouchEvent) => event.touches[0]?.clientY

export const useScrollThroughLock = (listId: string, isOpen: boolean) => {
  useEffect(() => {
    if (!isOpen) return
    let lastTouchY: number | undefined

    const onWheel = (event: WheelEvent) => {
      const list = listAt(event.target, listId)
      if (!list || !event.defaultPrevented) return
      list.scrollTop += wheelDistance(event, list)
    }

    const onTouchStart = (event: TouchEvent) => {
      lastTouchY = listAt(event.target, listId) ? touchY(event) : undefined
    }

    const onTouchMove = (event: TouchEvent) => {
      const list = listAt(event.target, listId)
      const currentY = touchY(event)
      if (!list || currentY === undefined || lastTouchY === undefined) return
      const distance = lastTouchY - currentY
      lastTouchY = currentY
      if (event.defaultPrevented) list.scrollTop += distance
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [listId, isOpen])
}
