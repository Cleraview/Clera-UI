'use client'

import { useCallback, useEffect, useState } from 'react'
import { useReducedMotion } from '../use-reduced-motion'
import {
  DEFAULT_PRESENCE_TIMEOUT,
  type PresenceProps,
  type PresenceState,
} from './usePresence'

export interface PresenceEntry<T> {
  key: string
  item: T
  state: PresenceState
}

export interface PresenceListEntry<T> extends PresenceEntry<T> {
  props: PresenceProps
}

export interface UsePresenceListOptions {
  appear?: boolean
  timeout?: number
}

const shallowEqual = (a: unknown, b: unknown) => {
  if (Object.is(a, b)) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false
  const left = a as Record<string, unknown>
  const right = b as Record<string, unknown>
  const keys = Object.keys(left)
  return (
    keys.length === Object.keys(right).length &&
    keys.every(key => Object.is(left[key], right[key]))
  )
}

export const sameItems = <T>(a: T[], b: T[]) =>
  a.length === b.length &&
  a.every((item, index) => shallowEqual(item, b[index]))

export const mergePresence = <T>(
  previous: PresenceEntry<T>[],
  items: T[],
  getKey: (item: T) => string
): PresenceEntry<T>[] => {
  const keys = items.map(getKey)
  const nextKeys = new Set(keys)
  const before = new Map(previous.map(entry => [entry.key, entry]))
  const placed = new Set<string>()
  const result: PresenceEntry<T>[] = []
  let cursor = 0

  const placeUntil = (stop?: string) => {
    while (cursor < items.length) {
      const key = keys[cursor]
      const item = items[cursor]
      cursor += 1
      if (placed.has(key)) continue
      placed.add(key)
      const old = before.get(key)
      result.push({
        key,
        item,
        state: !old || old.state === 'exiting' ? 'entering' : old.state,
      })
      if (key === stop) return
    }
  }

  previous.forEach(entry => {
    if (nextKeys.has(entry.key)) {
      if (!placed.has(entry.key)) placeUntil(entry.key)
    } else {
      result.push(
        entry.state === 'exiting' ? entry : { ...entry, state: 'exiting' }
      )
    }
  })
  placeUntil()
  return result
}

export const usePresenceList = <T>(
  items: T[],
  getKey: (item: T) => string,
  {
    appear = false,
    timeout = DEFAULT_PRESENCE_TIMEOUT,
  }: UsePresenceListOptions = {}
): PresenceListEntry<T>[] => {
  const reduced = useReducedMotion()
  const [entries, setEntries] = useState<PresenceEntry<T>[]>(() =>
    items.map(item => ({
      key: getKey(item),
      item,
      state: appear ? 'entering' : 'entered',
    }))
  )
  const [last, setLast] = useState(items)

  if (!sameItems(items, last)) {
    setLast(items)
    setEntries(previous => mergePresence(previous, items, getKey))
  }

  const settle = useCallback((key: string, from: PresenceState) => {
    setEntries(previous =>
      from === 'exiting'
        ? previous.filter(
            entry => !(entry.key === key && entry.state === 'exiting')
          )
        : previous.map(entry =>
            entry.key === key && entry.state === 'entering'
              ? { ...entry, state: 'entered' }
              : entry
          )
    )
  }, [])

  const pending = entries.some(entry => entry.state !== 'entered')
  const wait = reduced ? 0 : timeout

  useEffect(() => {
    if (!pending) return
    const id = setTimeout(() => {
      setEntries(previous =>
        previous
          .filter(entry => entry.state !== 'exiting')
          .map(entry =>
            entry.state === 'entering' ? { ...entry, state: 'entered' } : entry
          )
      )
    }, wait)
    return () => clearTimeout(id)
  }, [pending, entries, wait])

  return entries.map(entry => ({
    ...entry,
    props: {
      'data-state': entry.state,
      onAnimationEnd: (event: React.AnimationEvent<HTMLElement>) => {
        if (event.target !== event.currentTarget) return
        settle(entry.key, entry.state)
      },
    },
  }))
}
