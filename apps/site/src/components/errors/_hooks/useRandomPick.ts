'use client'

import { useEffect, useState } from 'react'

export const useRandomPick = <T>(items: T[]) => {
  const [index, setIndex] = useState<number | null>(null)

  useEffect(() => {
    setIndex(Math.floor(Math.random() * items.length))
  }, [items.length])

  return { item: items[index ?? 0], ready: index !== null }
}
