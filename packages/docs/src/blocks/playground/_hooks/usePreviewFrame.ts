import { useCallback, useEffect, useRef, useState } from 'react'
import { STORY_EVENTS } from '@/blocks/playground/_hooks/usePlaygroundStory'
import type { PlaygroundChannel } from '@/blocks/playground/_hooks/usePlaygroundStory'
import { toFrameArgs } from '@/blocks/playground/_utils/frameArgs'
import { isSameArgs } from '@/blocks/playground/_utils/isSameArgs'
import {
  PREVIEW_READY_EVENT,
  previewApiOf,
  type PreviewAppearance,
} from '@/blocks/playground/preview/previewBridge'

interface UsePreviewFrameOptions {
  isEnabled: boolean
  frameKey: number
  args: Record<string, unknown>
  appearance: PreviewAppearance
  channel: PlaygroundChannel
  onArgs: (args: Record<string, unknown>) => void
}

export const usePreviewFrame = (
  iframeRef: React.RefObject<HTMLIFrameElement | null>,
  {
    isEnabled,
    frameKey,
    args,
    appearance,
    channel,
    onArgs,
  }: UsePreviewFrameOptions
) => {
  const [readyCount, setReadyCount] = useState(0)
  const sentArgs = useRef<Record<string, unknown> | null>(null)
  const isReady = readyCount > 0

  useEffect(() => {
    const iframe = iframeRef.current
    if (!isEnabled || !iframe) return
    const onReady = () => {
      sentArgs.current = null
      setReadyCount(count => count + 1)
    }
    iframe.addEventListener(PREVIEW_READY_EVENT, onReady)
    return () => iframe.removeEventListener(PREVIEW_READY_EVENT, onReady)
  }, [frameKey, iframeRef, isEnabled])

  const api = useCallback(
    () => previewApiOf(iframeRef.current?.contentWindow),
    [iframeRef]
  )

  useEffect(() => {
    const preview = api()
    if (!isReady || !preview) return
    preview.host = {
      onAction: event => channel.emit(STORY_EVENTS.action, event),
      onArgs,
    }
  }, [api, channel, isReady, onArgs, readyCount])

  useEffect(() => {
    const preview = api()
    if (!isReady || !preview) return
    if (sentArgs.current && isSameArgs(sentArgs.current, args)) return
    sentArgs.current = args
    preview.setArgs(toFrameArgs(args))
  }, [api, args, isReady, readyCount])

  const { theme, direction, background, outlines } = appearance
  useEffect(() => {
    if (!isReady) return
    api()?.setAppearance({ theme, direction, background, outlines })
  }, [api, background, direction, isReady, outlines, readyCount, theme])

  const runCheck = useCallback(() => {
    const preview = api()
    if (!preview) return Promise.reject(new Error('Preview is not ready'))
    return preview.runCheck()
  }, [api])

  return { isReady, readyCount, runCheck }
}
