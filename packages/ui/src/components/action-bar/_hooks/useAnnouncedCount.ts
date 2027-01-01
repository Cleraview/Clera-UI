'use client'

import { useEffect, useRef } from 'react'
import { announce, prepareAnnouncer } from '@/utils/announce'

export const useAnnouncedCount = (message: string | null) => {
  const lastMessage = useRef(message)

  useEffect(() => {
    prepareAnnouncer()
  }, [])

  useEffect(() => {
    if (message && message !== lastMessage.current) announce(message)
    lastMessage.current = message
  }, [message])
}
