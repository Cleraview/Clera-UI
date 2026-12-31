import React, { useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  RiFileCopyLine,
  RiCheckLine,
  RiArrowDownSLine,
  RiArrowUpSLine,
} from 'react-icons/ri'
import { Button } from '@ui/components/button'
import { cn } from '@ui/utils/tailwind'
import { dedent } from '@ui/utils/dedent'
import { useCopyToClipboard } from '@ui/hooks/clipboard/use-copy-to-clipboard'

export const COLLAPSED_HEIGHT = 230
export const COLLAPSE_TOLERANCE = 48
export const COPY_RESET_MS = 2000

interface CanvasShellProps {
  preview?: ReactNode
  toolbarStart?: ReactNode
  source?: ReactNode
}

type SourceElement = React.ReactElement<{
  children?: React.ReactElement<{ code?: string }>
}>

const readSourceCode = (source: ReactNode) =>
  (source as SourceElement | undefined)?.props?.children?.props?.code

export const CanvasShell: React.FC<CanvasShellProps> = ({
  preview,
  toolbarStart,
  source,
}) => {
  const { copy, copied: isCopied } = useCopyToClipboard({
    timeout: COPY_RESET_MS,
    copiedLabel: 'Copied!',
  })
  const [isExpanded, setIsExpanded] = useState(false)
  const [isOverflowing, setIsOverflowing] = useState<boolean | null>(null)
  const sourceContentRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const content = sourceContentRef.current
    if (!content) return
    const measure = () =>
      setIsOverflowing(
        content.scrollHeight > COLLAPSED_HEIGHT + COLLAPSE_TOLERANCE
      )
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(content)
    return () => observer.disconnect()
  }, [])

  const isCollapsed = !isExpanded && isOverflowing !== false

  const handleCopy = async () => {
    const rawCode = readSourceCode(source)
    if (!rawCode) return
    await copy(dedent(rawCode))
  }

  return (
    <div className="my-space-sm border border-ds-default rounded-lg overflow-hidden">
      {preview}

      <div
        className={cn(
          'flex justify-between items-center px-space-sm py-space-xs bg-ds-elevation-surface-sunken! text-ds-default! border-ds-default',
          preview ? 'border-y' : 'border-b'
        )}
      >
        {toolbarStart ?? <span />}

        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          data-copied={isCopied || undefined}
          icon={isCopied ? <RiCheckLine /> : <RiFileCopyLine />}
          iconPosition="right"
          className={cn(
            'font-semibold hover:bg-ds-neutral-hovered',
            isCopied ? 'text-ds-success' : 'text-ds-default'
          )}
        >
          {isCopied ? 'Copied!' : 'Copy code'}
        </Button>
      </div>

      <div className="bg-ds-elevation-surface-sunken">
        <div
          data-testid="canvas-source"
          className={cn(
            'relative overflow-hidden',
            isCollapsed ? 'max-h-[230px]' : 'h-auto'
          )}
        >
          <div ref={sourceContentRef}>{source}</div>
          {isCollapsed && isOverflowing && (
            <div className="absolute -bottom-10 left-0 w-full h-18 blur-lg bg-ds-elevation-surface-sunken"></div>
          )}
        </div>
        {isOverflowing && (
          <div className="relative">
            <Button
              className="hover:bg-ds-neutral-hovered/30! border-2 border-transparent focus:border-ds-selected rounded-tl-none rounded-tr-none"
              innerClassName="py-space-xs [&>*]:text-ds-body-md!"
              onClick={() => setIsExpanded(!isExpanded)}
              variant="ghost"
              icon={
                isExpanded ? (
                  <RiArrowUpSLine className="text-ds-body-xl" />
                ) : (
                  <RiArrowDownSLine className="text-ds-body-xl" />
                )
              }
              iconPosition="right"
              fullWidth
            >
              SHOW {isExpanded ? 'LESS' : 'MORE'}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
