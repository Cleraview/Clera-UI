import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import { FiCheckCircle, FiExternalLink, FiHelpCircle } from 'react-icons/fi'
import { MdRefresh } from 'react-icons/md'
import { Animate } from '@ui/components/animate'
import { Badge, type BadgeProps } from '@ui/components/badge'
import { Button } from '@ui/components/button'
import { cn } from '@ui/utils/tailwind'
import { focusRingClass } from '@/blocks/layout'
import type {
  AccessibilityImpact,
  AccessibilityReport,
  AccessibilityRule,
  AccessibilityStatus,
} from '@/blocks/playground/_hooks/useAccessibilityCheck'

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

type ResultTab = keyof AccessibilityReport

const RESULT_TABS: {
  id: ResultTab
  label: string
  empty: string
  hint: string
  icon: React.ReactNode
}[] = [
  {
    id: 'violations',
    label: 'Violations',
    empty: 'No violations found',
    hint: 'Automated checks miss some issues. Try the component with a keyboard and a screen reader too.',
    icon: <FiCheckCircle className="size-5 text-ds-success" aria-hidden />,
  },
  {
    id: 'passes',
    label: 'Passes',
    empty: 'No passing checks',
    hint: 'None of the checked rules apply to this preview yet.',
    icon: <FiHelpCircle className="size-5 text-ds-subtle" aria-hidden />,
  },
  {
    id: 'incomplete',
    label: 'Inconclusive',
    empty: 'Nothing to review',
    hint: 'axe could decide every rule on its own for this preview.',
    icon: <FiCheckCircle className="size-5 text-ds-success" aria-hidden />,
  },
]

const summarize = (
  status: AccessibilityStatus,
  report?: AccessibilityReport
) => {
  if (status === 'error') return 'The check could not run'
  if (status === 'running' || !report) return 'Checking the preview'
  const parts = [
    plural(report.violations.length, 'violation'),
    plural(report.passes.length, 'pass', 'passes'),
  ]
  if (report.incomplete.length > 0)
    parts.push(`${report.incomplete.length} to review`)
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

const RuleList = ({
  rules,
  highlight,
}: {
  rules: AccessibilityRule[]
  highlight: ReturnType<typeof useHighlight>
}) => (
  <ul className="m-0! flex list-none! flex-col gap-space-xs p-0!">
    {rules.map(rule => (
      <li key={rule.id} className="m-0! rounded-md border border-ds-default">
        <details className="group">
          <summary
            className={cn(
              'flex cursor-pointer list-none items-center gap-space-sm rounded-md px-space-sm py-space-xs [&::-webkit-details-marker]:hidden',
              focusRingClass
            )}
          >
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-label-sm! font-semibold text-ds-default">
                {rule.help}
              </span>
              <code className="font-mono text-label-xs! text-ds-subtle">
                {rule.id}
              </code>
            </span>
            {rule.impact && (
              <Badge
                variant={IMPACT_VARIANT[rule.impact]}
                className="capitalize"
              >
                {rule.impact}
              </Badge>
            )}
            <span
              aria-label={plural(rule.nodes.length, 'element')}
              className="text-label-sm! text-ds-subtle tabular-nums"
            >
              {rule.nodes.length}
            </span>
          </summary>
          <div className="flex flex-col gap-space-sm border-t border-ds-default px-space-sm py-space-sm">
            <ul className="m-0! flex list-none! flex-col gap-space-sm p-0!">
              {rule.nodes.map(node => (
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
              href={rule.helpUrl}
              target="_blank"
              rel="noreferrer"
              className={cn(
                'inline-flex items-center gap-1 self-start rounded-sm text-label-xs! text-ds-link',
                focusRingClass
              )}
            >
              Learn more about {rule.id}
              <FiExternalLink aria-hidden className="size-3.5" />
            </a>
          </div>
        </details>
      </li>
    ))}
  </ul>
)

export const AccessibilityPanel: React.FC<AccessibilityPanelProps> = ({
  status,
  report,
  error,
  onRerun,
}) => {
  const highlight = useHighlight()
  const running = status === 'running'
  const [tab, setTab] = useState<ResultTab>('violations')
  const baseId = useId()
  const tabListRef = useRef<HTMLDivElement>(null)
  const active = RESULT_TABS.find(item => item.id === tab) ?? RESULT_TABS[0]
  const rules = report?.[tab] ?? []

  const onTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = RESULT_TABS.length - 1
    const keys: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    const next = keys[event.key]
    if (next === undefined) return
    event.preventDefault()
    setTab(RESULT_TABS[next].id)
    tabListRef.current
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus()
  }

  return (
    <div data-testid="playground-accessibility" className="flex flex-col">
      <span role="status" aria-live="polite" className="sr-only">
        {summarize(status, report)}
      </span>
      <div className="flex items-center justify-between gap-space-sm pb-space-sm">
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Accessibility results"
          className="flex gap-0.5 rounded-md bg-ds-neutral p-0.5"
        >
          {RESULT_TABS.map((item, index) => {
            const selected = item.id === tab
            const count = report?.[item.id].length
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`${baseId}-tab-${item.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setTab(item.id)}
                onKeyDown={event => onTabKeyDown(event, index)}
                className={cn(
                  'flex min-h-6 cursor-pointer items-center gap-1 rounded-sm px-space-sm text-label-sm! font-semibold text-ds-subtle hover:text-ds-default',
                  focusRingClass,
                  selected &&
                    'bg-ds-elevation-surface text-ds-default shadow-ds-elevation-raised'
                )}
              >
                {item.label}
                {count !== undefined && (
                  <span
                    className={cn(
                      'tabular-nums',
                      item.id === 'violations' && count > 0
                        ? 'text-ds-destructive'
                        : 'text-ds-subtle'
                    )}
                  >
                    {count}
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          icon={
            running ? (
              <Animate
                asChild
                preset="spin"
                data-testid="accessibility-spinner"
              >
                <MdRefresh aria-hidden className="size-4" />
              </Animate>
            ) : (
              <MdRefresh aria-hidden className="size-4" />
            )
          }
          aria-disabled={running}
          onClick={running ? undefined : onRerun}
        >
          {running ? 'Checking' : 'Run again'}
        </Button>
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${tab}`}
        aria-busy={running}
        className={cn(
          'flex flex-col transition-opacity',
          running && report && 'opacity-60'
        )}
      >
        {status === 'error' && (
          <p className="m-0! text-label-sm! text-ds-destructive">{error}</p>
        )}
        {!report && status !== 'error' && (
          <p className="m-0! text-label-sm! text-ds-subtle">
            Checking the preview
          </p>
        )}
        {report && rules.length === 0 && (
          <div className="flex flex-col items-center gap-space-xs rounded-md border border-dashed border-ds-default px-space-md py-space-lg text-center">
            {active.icon}
            <p className="m-0! text-label-sm! font-semibold text-ds-default">
              {active.empty}
            </p>
            <p className="m-0! text-label-xs! text-ds-subtle">{active.hint}</p>
          </div>
        )}
        {rules.length > 0 && <RuleList rules={rules} highlight={highlight} />}
      </div>
    </div>
  )
}

AccessibilityPanel.displayName = 'AccessibilityPanel'
