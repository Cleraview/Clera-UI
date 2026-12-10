'use client'

import { createContext, useContext } from 'react'

export interface AttachmentGroupContextValue {
  fluid: boolean
}

export const AttachmentGroupContext =
  createContext<AttachmentGroupContextValue>({ fluid: false })

export const useAttachmentGroup = () => useContext(AttachmentGroupContext)
