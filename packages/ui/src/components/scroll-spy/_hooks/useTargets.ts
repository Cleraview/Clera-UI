import { type RefObject, useCallback, useState } from 'react'
import { useIsomorphicLayoutEffect } from '@/hooks/utilities/use-isomorphic-layout-effect'

const readTargets = (root: HTMLElement) =>
  Array.from(
    root.querySelectorAll<HTMLElement>('[data-scroll-spy-target]')
  ).map(link => link.dataset.scrollSpyTarget ?? '')

const isSameList = (current: string[], next: string[]) =>
  current.length === next.length &&
  current.every((target, index) => target === next[index])

export const useTargets = (rootRef: RefObject<HTMLElement | null>) => {
  const [targets, setTargets] = useState<string[]>([])

  const refreshTargets = useCallback(() => {
    if (!rootRef.current) return
    const next = readTargets(rootRef.current)
    setTargets(current => (isSameList(current, next) ? current : next))
  }, [rootRef])

  useIsomorphicLayoutEffect(refreshTargets)

  return { targets, refreshTargets }
}
