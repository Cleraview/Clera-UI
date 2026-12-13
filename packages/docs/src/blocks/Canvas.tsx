import React, { isValidElement, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  RiListSettingsLine,
  RiFileCopyLine,
  RiArrowDownSLine,
  RiArrowUpSLine,
} from 'react-icons/ri'
import { GoChevronDown } from 'react-icons/go'
import { Dropdown } from '@ui/components/dropdown-menu'
import { Button } from '@ui/components/button'
import { Tooltip } from '@ui/components/tooltip'
import { useTheme } from '@ui/theme'
import { cn } from '@ui/utils/tailwind'

export const COLLAPSED_HEIGHT = 230
export const COLLAPSE_TOLERANCE = 48

type CanvasProps = {
  children: React.ReactNode
}

type ComponentWithDisplayName = {
  displayName?: string
}

const removeLeadingIndent = (text: string) => {
  if (!text) return text
  const lines = text.split('\n')

  const minIndent = lines.reduce((min, line) => {
    if (line.trim().length === 0) return min
    const match = line.match(/^(\s+)/)
    const indent = match ? match[1].length : 0
    return Math.min(min, indent)
  }, Infinity)

  if (minIndent === Infinity) return text

  return lines
    .map(line => (line.length >= minIndent ? line.slice(minIndent) : line))
    .join('\n')
    .trim()
}

export const Canvas = ({ children }: CanvasProps) => {
  const { theme } = useTheme()
  const [canvasTheme, setCanvasTheme] = useState<
    'dark' | 'light' | 'system' | null
  >(null)
  const [isCopied, setIsCopied] = useState(false)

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

  const handleCopy = () => {
    const sourceElement = source as React.ReactElement<
      Record<string, Record<string, Record<string, string>>>
    >
    let rawCode = sourceElement?.props?.children?.props?.code

    if (rawCode) {
      const cleanCode = removeLeadingIndent(rawCode)
      navigator.clipboard.writeText(cleanCode)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    }
  }

  const themeSelectionItem = (
    <div key="theme-selector" className="min-w-[230px] p-space-sm">
      <h2 className="text-body-md text-ds-default font-semibold">
        Color Theme
      </h2>

      <div className="flex items-center justify-stretch gap-space-xs mt-space-sm">
        <Button
          onClick={() => setCanvasTheme('light')}
          variant={
            (theme === 'light' && !canvasTheme) || canvasTheme === 'light'
              ? 'primary'
              : 'outlineLight'
          }
          size="sm"
          fullWidth
          asChild
        >
          <span className="text-ds-default">Light</span>
        </Button>

        <Button
          onClick={() => setCanvasTheme('dark')}
          variant={
            (theme === 'dark' && !canvasTheme) || canvasTheme === 'dark'
              ? 'primary'
              : 'outlineLight'
          }
          size="sm"
          fullWidth
          asChild
        >
          <span className="text-ds-default">Dark</span>
        </Button>
        <Button
          onClick={() => setCanvasTheme('system')}
          variant={
            (theme === 'system' && !canvasTheme) || canvasTheme === 'system'
              ? 'primary'
              : 'outlineLight'
          }
          size="sm"
          fullWidth
          asChild
        >
          <span className="text-ds-default">System</span>
        </Button>
      </div>
    </div>
  )

  const prefersDark = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches

  const effectiveDark =
    canvasTheme == null
      ? theme === 'dark'
      : canvasTheme === 'system'
        ? prefersDark()
        : canvasTheme === 'dark'

  // Default: inherit the root theme. Once the user picks a theme, scope it to
  // this canvas only via a nested data-theme attribute.
  const scopedTheme =
    canvasTheme == null ? undefined : effectiveDark ? 'dark' : 'light'

  return (
    <div className="my-space-sm border border-ds-default rounded-lg overflow-hidden">
      {story && (
        <div
          data-theme={scopedTheme}
          className={cn(
            'flex justify-center items-center p-space-sm overflow-x-auto',
            effectiveDark
              ? 'bg-[linear-gradient(45deg,#18191a_25%,transparent_25%),linear-gradient(-45deg,#18191a_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#18191a_75%),linear-gradient(-45deg,transparent_75%,#18191a_75%)]'
              : 'bg-[linear-gradient(45deg,#f8f8f8_25%,transparent_25%),linear-gradient(-45deg,#f8f8f8_25%,transparent_25%),linear-gradient(45deg,#ffffff_75%,#f8f8f8_75%),linear-gradient(-45deg,#ffffff_75%,#f8f8f8_75%)]',
            'bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0]',
            effectiveDark && 'bg-[#232323] text-ds-default'
          )}
        >
          <div className="w-full">{story}</div>
        </div>
      )}

      <div
        className={cn(
          'flex justify-between items-center px-space-sm py-space-xs bg-ds-elevation-surface-sunken! text-ds-default! border-ds-default',
          story ? 'border-y' : 'border-b'
        )}
      >
        {story && (
          <Dropdown
            align="start"
            className="min-w-[400px] bg-ds-elevation-surface! shadow-ds-elevation-overflow border-0!"
            trigger={
              <button
                className={cn(
                  'px-space-sm py-space-xs bg-ds-transparent outline-none rounded cursor-pointer flex items-center gap-space-xs font-semibold',
                  'hover:bg-ds-neutral-hovered data-[state=open]:bg-ds-selected-pressed/40 text-ds-default data-[state=open]:text-ds-accent-violet border border-transparent data-[state=open]:border-selected'
                )}
              >
                <RiListSettingsLine />
                Preferences
                {GoChevronDown && <GoChevronDown className="ml-space-sm" />}
              </button>
            }
            items={[themeSelectionItem]}
          />
        )}

        <Tooltip
          open={isCopied ? true : undefined}
          content={isCopied ? 'Copied!' : 'Copy to clipboard'}
        >
          <button
            onClick={handleCopy}
            className={cn(
              'px-space-sm py-space-xs bg-ds-transparent outline-none rounded cursor-pointer flex items-center gap-space-xs font-semibold',
              'hover:bg-ds-neutral-hovered text-ds-default border border-transparent transition-colors'
            )}
            aria-label="Copy code"
          >
            Copy code
            {RiFileCopyLine && <RiFileCopyLine />}
          </button>
        </Tooltip>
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
