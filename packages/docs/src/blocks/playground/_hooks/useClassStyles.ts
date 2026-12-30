import { useEffect, useMemo, useState } from 'react'
import {
  collectClasses,
  compileClassStyles,
  injectClassStyles,
} from '@/blocks/playground/_utils/classStyles'

interface UseClassStylesOptions {
  args: Record<string, unknown>
  iframeRef: React.RefObject<HTMLIFrameElement | null>
  frameReadyCount: number
}

export const useClassStyles = ({
  args,
  iframeRef,
  frameReadyCount,
}: UseClassStylesOptions) => {
  const classKey = useMemo(() => collectClasses(args).join(' '), [args])
  const [css, setCss] = useState('')

  useEffect(() => {
    let isActive = true
    const classes = classKey ? classKey.split(' ') : []
    compileClassStyles(classes)
      .then(next => {
        if (isActive) setCss(next)
      })
      .catch(() => {
        if (isActive) setCss('')
      })
    return () => {
      isActive = false
    }
  }, [classKey])

  useEffect(() => {
    injectClassStyles(document, css)
    injectClassStyles(iframeRef.current?.contentDocument, css)
  }, [css, iframeRef, frameReadyCount])

  useEffect(
    () => () => {
      injectClassStyles(document, '')
      injectClassStyles(iframeRef.current?.contentDocument, '')
    },
    [iframeRef]
  )
}
