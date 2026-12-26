export interface Playback {
  track: (animation: Animation) => Promise<void>
  setRunning: (running: boolean) => void
  gate: () => Promise<void>
  dispose: () => void
}

export class PlaybackCancelled extends Error {}

export const createPlayback = (): Playback => {
  let running = true
  let disposed = false
  let waiters: Array<() => void> = []
  const animations = new Set<Animation>()

  const release = () => {
    waiters.forEach(resolve => resolve())
    waiters = []
  }

  return {
    track: async animation => {
      if (disposed) {
        animation.cancel()
        throw new PlaybackCancelled()
      }
      animations.add(animation)
      if (!running) animation.pause()
      try {
        await animation.finished
      } catch {
        throw new PlaybackCancelled()
      } finally {
        animations.delete(animation)
      }
      if (disposed) throw new PlaybackCancelled()
    },
    setRunning: next => {
      running = next
      animations.forEach(animation =>
        next ? animation.play() : animation.pause()
      )
      if (next) release()
    },
    gate: () => {
      if (disposed) return Promise.reject(new PlaybackCancelled())
      if (running) return Promise.resolve()
      return new Promise<void>(resolve => waiters.push(resolve)).then(() => {
        if (disposed) throw new PlaybackCancelled()
      })
    },
    dispose: () => {
      disposed = true
      animations.forEach(animation => animation.cancel())
      animations.clear()
      release()
    },
  }
}
