'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent, ReactElement } from 'react'
import { RiCheckLine, RiErrorWarningLine, RiFileCopyLine } from 'react-icons/ri'
import { announce, prepareAnnouncer } from '../../../utils/announce'
import { writeClipboard } from '../../../utils/clipboard'
import { useIsomorphicLayoutEffect } from '../../utilities/use-isomorphic-layout-effect'
import { styles } from './styles'

export type CopyStatus = 'idle' | 'copied' | 'error'

export interface UseCopyToClipboardOptions {
  timeout?: number
  copiedLabel?: string
  errorLabel?: string
  onCopy?: (text: string) => void
  onError?: (text: string) => void
}

export interface CopyButtonPropsOptions {
  value: string | (() => string)
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  icon?: boolean
}

export interface CopyButtonProps {
  type: 'button'
  'data-status': CopyStatus
  onClick: (event: MouseEvent<HTMLButtonElement>) => void
  icon?: ReactElement
}

export interface UseCopyToClipboardResult {
  copy: (text: string) => Promise<boolean>
  status: CopyStatus
  copied: boolean
  failed: boolean
  reset: () => void
  getButtonProps: (options: CopyButtonPropsOptions) => CopyButtonProps
}

const icons = {
  idle: RiFileCopyLine,
  copied: RiCheckLine,
  error: RiErrorWarningLine,
}

export const useCopyToClipboard = ({
  timeout = 2000,
  copiedLabel = 'Copied',
  errorLabel = 'Copy failed',
  onCopy,
  onError,
}: UseCopyToClipboardOptions = {}): UseCopyToClipboardResult => {
  const [status, setStatus] = useState<CopyStatus>('idle')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const latest = useRef({ copiedLabel, errorLabel, onCopy, onError })

  useIsomorphicLayoutEffect(() => {
    latest.current = { copiedLabel, errorLabel, onCopy, onError }
  }, [copiedLabel, errorLabel, onCopy, onError])

  useEffect(() => {
    prepareAnnouncer()
    return () => clearTimeout(timer.current)
  }, [])

  const reset = useCallback(() => {
    clearTimeout(timer.current)
    setStatus('idle')
  }, [])

  const copy = useCallback(
    async (text: string) => {
      const ok = await writeClipboard(text)
      const current = latest.current
      clearTimeout(timer.current)
      setStatus(ok ? 'copied' : 'error')
      announce(ok ? current.copiedLabel : current.errorLabel)
      if (ok) current.onCopy?.(text)
      else current.onError?.(text)
      if (timeout > 0) {
        timer.current = setTimeout(() => setStatus('idle'), timeout)
      }
      return ok
    },
    [timeout]
  )

  const getButtonProps = useCallback(
    ({ value, onClick, icon = true }: CopyButtonPropsOptions) => {
      const Icon = icons[status]
      const props: CopyButtonProps = {
        type: 'button',
        'data-status': status,
        onClick: event => {
          onClick?.(event)
          if (event.defaultPrevented) return
          void copy(typeof value === 'function' ? value() : value)
        },
      }
      if (icon) {
        props.icon = <Icon aria-hidden className={styles.icon({ status })} />
      }
      return props
    },
    [copy, status]
  )

  return {
    copy,
    status,
    copied: status === 'copied',
    failed: status === 'error',
    reset,
    getButtonProps,
  }
}
