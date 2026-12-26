import { useEffect, useRef, useState } from 'react'

export type PlaybackPhase = 'idle' | 'reset' | 'play'

export const usePlayback = () => {
  const [phase, setPhase] = useState<PlaybackPhase>('idle')
  const frame = useRef<number>(undefined)

  useEffect(() => () => cancelAnimationFrame(frame.current ?? 0), [])

  const play = () => {
    cancelAnimationFrame(frame.current ?? 0)
    setPhase('reset')
    frame.current = requestAnimationFrame(() => {
      frame.current = requestAnimationFrame(() => setPhase('play'))
    })
  }

  return { phase, play }
}
