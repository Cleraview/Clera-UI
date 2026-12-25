import type { Channel, Listener } from './types'

let activeChannel: Channel | undefined

export const getActiveChannel = () => activeChannel

export const setActiveChannel = (channel: Channel | undefined) => {
  activeChannel = channel
}

export const createChannel = (): Channel => {
  const listeners = new Map<string, Set<Listener>>()
  return {
    on: (event, listener) => {
      const eventListeners = listeners.get(event) ?? new Set()
      eventListeners.add(listener)
      listeners.set(event, eventListeners)
    },
    off: (event, listener) => listeners.get(event)?.delete(listener),
    emit: (event, payload) =>
      listeners
        .get(event)
        ?.forEach(listener => (listener as (value: unknown) => void)(payload)),
  }
}
