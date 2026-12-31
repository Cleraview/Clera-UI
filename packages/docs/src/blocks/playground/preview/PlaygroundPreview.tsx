'use client'

import React, { useEffect, useRef, useState } from 'react'
import { cn } from '@ui/utils/tailwind'
import { CANVAS_BACKGROUNDS } from '@/blocks/canvas/_utils/canvasBackground'
import { canvasOutlines } from '@/blocks/canvas/styles'
import {
  runAxe,
  toReport,
} from '@/blocks/playground/_hooks/useAccessibilityCheck'
import { INSPECT_ROOT_ATTRIBUTE } from '@/blocks/playground/_hooks/useInspector'
import {
  registerPreviewApi,
  type PreviewActionEvent,
  type PreviewApi,
  type PreviewAppearance,
} from '@/blocks/playground/preview/previewBridge'

export interface PlaygroundPreviewProps {
  fill: boolean
  fullBleed?: boolean
  onArgs: (args: Record<string, unknown>) => void
  subscribeActions: (
    listener: (event: PreviewActionEvent) => void
  ) => () => void
  subscribeArgs: (
    listener: (args: Record<string, unknown>) => void
  ) => () => void
  children: React.ReactNode
}

const DEFAULT_APPEARANCE: PreviewAppearance = {
  theme: 'light',
  direction: 'ltr',
  background: 'surface',
  outlines: false,
}

const applyTheme = (theme: PreviewAppearance['theme']) => {
  const root = document.documentElement
  if (theme === 'dark') root.setAttribute('data-theme', 'dark')
  else root.removeAttribute('data-theme')
}

export const PlaygroundPreview: React.FC<PlaygroundPreviewProps> = ({
  fill,
  fullBleed = false,
  onArgs,
  subscribeActions,
  subscribeArgs,
  children,
}) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const [appearance, setAppearance] = useState(DEFAULT_APPEARANCE)
  const latest = useRef({ onArgs })
  const isApplyingHostArgs = useRef(false)

  useEffect(() => {
    latest.current = { onArgs }
  })

  useEffect(() => {
    const api: PreviewApi = {
      setArgs: args => {
        isApplyingHostArgs.current = true
        try {
          latest.current.onArgs(args)
        } finally {
          isApplyingHostArgs.current = false
        }
      },
      setAppearance: next => {
        applyTheme(next.theme)
        setAppearance(next)
      },
      runCheck: () => {
        const root = rootRef.current
        if (!root) return Promise.reject(new Error('Preview is not ready'))
        return runAxe(root).then(toReport)
      },
    }
    const unregister = registerPreviewApi(api)
    const unsubscribeActions = subscribeActions(event =>
      api.host?.onAction(event)
    )
    const unsubscribeArgs = subscribeArgs(args => {
      if (!isApplyingHostArgs.current) api.host?.onArgs(args)
    })
    return () => {
      unsubscribeActions()
      unsubscribeArgs()
      unregister()
    }
  }, [subscribeActions, subscribeArgs])

  return (
    <div
      ref={rootRef}
      {...{ [INSPECT_ROOT_ATTRIBUTE]: '' }}
      dir={appearance.direction}
      className={cn(
        'flex min-h-dvh flex-col items-center justify-center text-ds-default',
        !fullBleed && 'p-space-md',
        appearance.outlines && canvasOutlines
      )}
      style={CANVAS_BACKGROUNDS[appearance.background]}
    >
      <div className={cn(fill && 'w-full')}>{children}</div>
    </div>
  )
}
