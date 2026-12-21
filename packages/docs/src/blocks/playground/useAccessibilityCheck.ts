import { useEffect, useState, type RefObject } from 'react'
import axe, { type AxeResults, type ImpactValue } from 'axe-core'

export const ACCESSIBILITY_TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
]

export const ACCESSIBILITY_DELAY_MS = 300

export const ACCESSIBILITY_MIN_RUN_MS = 600

export type AccessibilityImpact = NonNullable<ImpactValue>

export interface AccessibilityNode {
  target: string
  html: string
  summary: string
}

export interface AccessibilityRule {
  id: string
  help: string
  helpUrl: string
  impact?: AccessibilityImpact
  nodes: AccessibilityNode[]
}

export interface AccessibilityReport {
  violations: AccessibilityRule[]
  passes: AccessibilityRule[]
  incomplete: AccessibilityRule[]
}

export type AccessibilityStatus = 'idle' | 'running' | 'done' | 'error'

export interface AccessibilityCheck {
  status: AccessibilityStatus
  report?: AccessibilityReport
  error?: string
  rerun: () => void
}

const IMPACT_ORDER: AccessibilityImpact[] = [
  'critical',
  'serious',
  'moderate',
  'minor',
]

const impactRank = (impact?: AccessibilityImpact) =>
  impact ? IMPACT_ORDER.indexOf(impact) : IMPACT_ORDER.length

const toRules = (results: AxeResults['violations']): AccessibilityRule[] =>
  results
    .map(result => ({
      id: result.id,
      help: result.help,
      helpUrl: result.helpUrl,
      impact: result.impact ?? undefined,
      nodes: result.nodes.map(node => ({
        target: node.target.map(String).join(' '),
        html: node.html,
        summary: node.failureSummary ?? '',
      })),
    }))
    .sort((a, b) => impactRank(a.impact) - impactRank(b.impact))

export const toReport = (results: AxeResults): AccessibilityReport => ({
  violations: toRules(results.violations),
  passes: toRules(results.passes),
  incomplete: toRules(results.incomplete),
})

let queue: Promise<unknown> = Promise.resolve()

const runAxe = (element: HTMLElement) => {
  const next = queue.then(() =>
    axe.run(element, {
      runOnly: { type: 'tag', values: ACCESSIBILITY_TAGS },
    })
  )
  queue = next.catch(() => undefined)
  return next
}

export const useAccessibilityCheck = (
  target: RefObject<HTMLElement | null>,
  enabled: boolean,
  trigger: unknown
): AccessibilityCheck => {
  const [state, setState] = useState<Omit<AccessibilityCheck, 'rerun'>>({
    status: 'idle',
  })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!enabled) return
    let cancelled = false
    let settle: ReturnType<typeof setTimeout> | undefined
    const startedAt = Date.now()
    const finish = (next: Omit<AccessibilityCheck, 'rerun'>) => {
      if (cancelled) return
      const wait = ACCESSIBILITY_MIN_RUN_MS - (Date.now() - startedAt)
      settle = setTimeout(() => setState(next), Math.max(0, wait))
    }
    const mark = setTimeout(() =>
      setState(current => ({ ...current, status: 'running' }))
    )
    const timer = setTimeout(() => {
      const element = target.current
      if (!element) {
        setState(current => ({
          ...current,
          status: current.report ? 'done' : 'idle',
        }))
        return
      }
      runAxe(element).then(
        results => finish({ status: 'done', report: toReport(results) }),
        error => finish({ status: 'error', error: String(error) })
      )
    }, ACCESSIBILITY_DELAY_MS)
    return () => {
      cancelled = true
      clearTimeout(mark)
      clearTimeout(timer)
      clearTimeout(settle)
    }
  }, [enabled, target, trigger, attempt])

  return { ...state, rerun: () => setAttempt(value => value + 1) }
}
