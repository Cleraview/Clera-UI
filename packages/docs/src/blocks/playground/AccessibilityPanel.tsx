import React, { useCallback, useEffect, useRef } from 'react'
import { FiCheckCircle, FiExternalLink, FiRefreshCw } from 'react-icons/fi'
import { Badge, type BadgeProps } from '@ui/components/badge'
import { Button } from '@ui/components/button'
import { cn } from '@ui/utils/tailwind'
import { focusRingClass } from '@/blocks/layout'
import type {
  AccessibilityImpact,
  AccessibilityReport,
  AccessibilityStatus,
} from './useAccessibilityCheck'

export interface AccessibilityPanelProps {
  status: AccessibilityStatus
  report?: AccessibilityReport
  error?: string
  onRerun: () => void
}

export const HIGHLIGHT_OUTLINE = '2px solid var(--border-color-ds-focused)'

const IMPACT_VARIANT: Record<AccessibilityImpact, BadgeProps['variant']> = {
  critical: 'destructive',
  serious: 'warning',
  moderate: 'info',
  minor: 'secondary',
}

const plural = (count: number, word: string, many = `${word}s`) =>
  `${count} ${count === 1 ? word : many}`

const summarize = (
  status: AccessibilityStatus,
  report?: AccessibilityReport
) => {
  if (status === 'error') return 'The check could not run'
  if (!report) return 'Checking the preview'
  const parts = [
    plural(report.violations.length, 'violation'),
    plural(report.passes, 'pass', 'passes'),
  ]
  if (report.incomplete > 0) parts.push(`${report.incomplete} to review`)
  return parts.join(', ')
}

const findElement = (selector: string) => {
  try {
    return document.querySelector<HTMLElement>(selector)
  } catch {
    return null
  }
}

const useHighlight = () => {
  const current = useRef<{
    element: HTMLElement
    outline: string
    offset: string
  } | null>(null)

  const clear = useCallback(() => {
    const active = current.current
    if (!active) return
    active.element.style.outline = active.outline
    active.element.style.outlineOffset = active.offset
    current.current = null
  }, [])

  const show = useCallback(
    (selector: string) => {
      clear()
      const element = findElement(selector)
      if (!element) return
      current.current = {
        element,
        outline: element.style.outline,
        offset: element.style.outlineOffset,
      }
      element.style.outline = HIGHLIGHT_OUTLINE
      element.style.outlineOffset = '2px'
    },
    [clear]
  )

  useEffect(() => clear, [clear])

  return { show, clear }
}

export const AccessibilityPanel: React.FC<AccessibilityPanelProps> = ({
  status,
  report,
  error,
  onRerun,
}) => {
  const highlight = useHighlight()
  const violations = report?.violations ?? []

  return (
    <div data-testid="playground-accessibility" className="flex flex-col">
      <div className="flex items-center justify-between pb-space-sm">
        <span
          role="status"
          aria-live="polite"
          className="text-label-sm! text-ds-subtle"
        >
          {summarize(status, report)}
        </span>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          icon={<FiRefreshCw />}
          disabled={status === 'running'}
          onClick={onRerun}
        >
          Run again
        </Button>
      </div>

      {status === 'error' && (
        <p className="m-0! text-label-sm! text-ds-destructive">{error}</p>
      )}

      {report && violations.length === 0 && (
        <div className="flex flex-col items-center gap-space-xs rounded-md border border-dashed border-ds-default px-space-md py-space-lg text-center">
          <FiCheckCircle className="size-5 text-ds-success" aria-hidden />
          <p className="m-0! text-label-sm! font-semibold text-ds-default">
            No violations found
          </p>
          <p className="m-0! text-label-xs! text-ds-subtle">
            Automated checks miss some issues. Try the component with a keyboard
            and a screen reader too.
          </p>
        </div>
      )}

      {violations.length > 0 && (
        <ul className="m-0! flex list-none! flex-col gap-space-xs p-0!">
          {violations.map(violation => (
            <li
              key={violation.id}
              className="m-0! rounded-md border border-ds-default"
            >
              <details className="group">
                <summary
                  className={cn(
                    'flex cursor-pointer list-none items-center gap-space-sm rounded-md px-space-sm py-space-xs [&::-webkit-details-marker]:hidden',
                    focusRingClass
                  )}
                >
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-label-sm! font-semibold text-ds-default">
                      {violation.help}
                    </span>
                    <code className="font-mono text-label-xs! text-ds-subtle">
                      {violation.id}
                    </code>
                  </span>
                  <Badge
                    variant={IMPACT_VARIANT[violation.impact]}
                    className="capitalize"
                  >
                    {violation.impact}
                  </Badge>
                  <span
                    aria-label={plural(violation.nodes.length, 'element')}
                    className="text-label-sm! text-ds-subtle tabular-nums"
                  >
                    {violation.nodes.length}
                  </span>
                </summary>
                <div className="flex flex-col gap-space-sm border-t border-ds-default px-space-sm py-space-sm">
                  <ul className="m-0! flex list-none! flex-col gap-space-sm p-0!">
                    {violation.nodes.map(node => (
                      <li
                        key={node.target}
                        className="m-0! flex flex-col gap-space-xs"
                      >
                        <button
                          type="button"
                          title={node.target}
                          onMouseEnter={() => highlight.show(node.target)}
                          onMouseLeave={highlight.clear}
                          onFocus={() => highlight.show(node.target)}
                          onBlur={highlight.clear}
                          onClick={() =>
                            findElement(node.target)?.scrollIntoView({
                              block: 'center',
                            })
                          }
                          className={cn(
                            'block w-full cursor-pointer truncate rounded-sm bg-ds-neutral px-space-xs py-0.5 text-left font-mono text-label-xs! text-ds-default hover:bg-ds-neutral-hovered',
                            focusRingClass
                          )}
                        >
                          {node.html}
                        </button>
                        {node.summary && (
                          <p className="m-0! whitespace-pre-line text-label-xs! text-ds-subtle">
                            {node.summary}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={violation.helpUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      'inline-flex items-center gap-1 self-start rounded-sm text-label-xs! text-ds-link',
                      focusRingClass
                    )}
                  >
                    Learn more about {violation.id}
                    <FiExternalLink aria-hidden />
                  </a>
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

AccessibilityPanel.displayName = 'AccessibilityPanel'
