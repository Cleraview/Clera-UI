import { useEffect, useRef } from 'react'

export const COMMIT_DELAY_MS = 150

export const useDebouncedCommit = <T>(commit: (value: T) => void) => {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const pending = useRef<{ value: T } | null>(null)
  const latestCommit = useRef(commit)

  useEffect(() => {
    latestCommit.current = commit
  })

  useEffect(
    () => () => {
      clearTimeout(timer.current)
      if (pending.current) latestCommit.current(pending.current.value)
    },
    []
  )

  const schedule = (value: T) => {
    clearTimeout(timer.current)
    pending.current = { value }
    timer.current = setTimeout(() => {
      pending.current = null
      latestCommit.current(value)
    }, COMMIT_DELAY_MS)
  }

  const cancel = () => {
    clearTimeout(timer.current)
    pending.current = null
  }

  return { schedule, cancel }
}
