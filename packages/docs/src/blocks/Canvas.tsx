import React, { isValidElement, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  RiFileCopyLine,
  RiCheckLine,
  RiArrowDownSLine,
  RiArrowUpSLine,
} from 'react-icons/ri'
import { Button } from '@ui/components/button'
import { useTheme } from '@ui/theme'
import { cn } from '@ui/utils/tailwind'
import { dedent } from '@ui/utils/dedent'
import { useCopyToClipboard } from '@ui/hooks/clipboard/use-copy-to-clipboard'
import { useCanvasPreferences } from '@/contexts/canvas-preferences/CanvasPreferencesContext'
import { CanvasPreferences } from '@/blocks/canvas/CanvasPreferences'
import { CANVAS_BACKGROUNDS } from '@/blocks/canvas/_utils/canvasBackground'
import { scopedCanvasTheme } from '@/blocks/canvas/_utils/scopedCanvasTheme'
import { canvasOutlines, canvasPadding } from '@/blocks/canvas/styles'

export const COLLAPSED_HEIGHT = 230
export const COLLAPSE_TOLERANCE = 48
export const COPY_RESET_MS = 2000

type CanvasProps = {
  children: React.ReactNode
}

type ComponentWithDisplayName = {
  displayName?: string
}

export const Canvas = ({ children }: CanvasProps) => {
  const { theme } = useTheme()
  const { preferences } = useCanvasPreferences()
  const { copy, copied: isCopied } = useCopyToClipboard({
    timeout: COPY_RESET_MS,
    copiedLabel: 'Copied!',
  })

  const [isExpanded, setIsExpanded] = useState(false)
  const [isOverflowing, setIsOverflowing] = useState<boolean | null>(null)
  const sourceContentRef = useRef<HTMLDivElement>(null)

  const story = React.Children.toArray(children).find(
    (child: ReactNode) =>
      isValidElement(child) &&
      (child.type as ComponentWithDisplayName).displayName === 'Canvas.Story'
  )
  const source = React.Children.toArray(children).find(
    (child: ReactNode) =>
      isValidElement(child) &&
      (child.type as ComponentWithDisplayName).displayName === 'Canvas.Source'
  )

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
    const sourceElement = source as React.ReactElement<
      Record<string, Record<string, Record<string, string>>>
    >
    const rawCode = sourceElement?.props?.children?.props?.code
    if (!rawCode) return

    await copy(dedent(rawCode))
  }

  const scopedTheme = scopedCanvasTheme(preferences.theme)

  return (
    <div className="my-space-sm border border-ds-default rounded-lg overflow-hidden">
      {story && (
        <div
          data-theme={scopedTheme}
          data-canvas-preview=""
          dir={preferences.direction}
          style={CANVAS_BACKGROUNDS[preferences.background]}
          className={cn(
            'flex items-center justify-center overflow-x-auto text-ds-default',
            canvasPadding[preferences.padding]
          )}
        >
          <div className={cn('w-full', preferences.outlines && canvasOutlines)}>
            {story}
          </div>
        </div>
      )}

      <div
        className={cn(
          'flex justify-between items-center px-space-sm py-space-xs bg-ds-elevation-surface-sunken! text-ds-default! border-ds-default',
          story ? 'border-y' : 'border-b'
        )}
      >
        {story ? <CanvasPreferences pageTheme={theme} /> : <span />}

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
              innerClassName="py-space-xs [&>*]:text-body-md!"
              onClick={() => setIsExpanded(!isExpanded)}
              variant="ghost"
              icon={
                isExpanded ? (
                  <RiArrowUpSLine className="text-body-xl" />
                ) : (
                  <RiArrowDownSLine className="text-body-xl" />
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

const StoryWrapper = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
)
StoryWrapper.displayName = 'Canvas.Story'

const SourceWrapper = ({ children }: { children: React.ReactNode }) => (
  <>{children}</>
)
SourceWrapper.displayName = 'Canvas.Source'

Canvas.Story = StoryWrapper
Canvas.Source = SourceWrapper
