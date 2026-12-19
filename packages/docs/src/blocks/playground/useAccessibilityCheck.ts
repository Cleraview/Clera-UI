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

export type AccessibilityImpact = NonNullable<ImpactValue>

export interface AccessibilityNode {
  target: string
  html: string
  summary: string
}

export interface AccessibilityViolation {
  id: string
  help: string
  helpUrl: string
  impact: AccessibilityImpact
  nodes: AccessibilityNode[]
}

export interface AccessibilityReport {
  violations: AccessibilityViolation[]
  passes: number
  incomplete: number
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

export const toReport = (results: AxeResults): AccessibilityReport => ({
  violations: results.violations
    .map(violation => ({
      id: violation.id,
      help: violation.help,
      helpUrl: violation.helpUrl,
      impact: violation.impact ?? 'minor',
      nodes: violation.nodes.map(node => ({
        target: node.target.map(String).join(' '),
        html: node.html,
        summary: node.failureSummary ?? '',
      })),
    }))
    .sort(
      (a, b) => IMPACT_ORDER.indexOf(a.impact) - IMPACT_ORDER.indexOf(b.impact)
    ),
  passes: results.passes.length,
  incomplete: results.incomplete.length,
})

let queue: Promise<unknown> = Promise.resolve()

const runAxe = (element: HTMLElement) => {
  const next = queue.then(() =>
    axe.run(element, {
      runOnly: { type: 'tag', values: ACCESSIBILITY_TAGS },
      resultTypes: ['violations'],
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
    const timer = setTimeout(() => {
      const element = target.current
      if (!element) return
      setState(current => ({ ...current, status: 'running' }))
      runAxe(element).then(
        results => {
          if (!cancelled)
            setState({ status: 'done', report: toReport(results) })
        },
        error => {
          if (!cancelled) setState({ status: 'error', error: String(error) })
        }
      )
    }, ACCESSIBILITY_DELAY_MS)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [enabled, target, trigger, attempt])

  return { ...state, rerun: () => setAttempt(value => value + 1) }
}
