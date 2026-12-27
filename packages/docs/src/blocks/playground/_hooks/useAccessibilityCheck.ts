import { useEffect, useState, type RefObject } from 'react'
import type { AxeResults, ImpactValue } from 'axe-core'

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
    .sort((left, right) => impactRank(left.impact) - impactRank(right.impact))

export const toReport = (results: AxeResults): AccessibilityReport => ({
  violations: toRules(results.violations),
  passes: toRules(results.passes),
  incomplete: toRules(results.incomplete),
})

const INTERACTION_EVENTS = [
  'pointerdown',
  'keydown',
  'wheel',
  'touchstart',
  'scroll',
] as const

const interaction: Promise<void> =
  typeof window === 'undefined'
    ? Promise.resolve()
    : new Promise(resolve => {
        const done = () => {
          INTERACTION_EVENTS.forEach(type =>
            window.removeEventListener(type, done, true)
          )
          resolve()
        }
        INTERACTION_EVENTS.forEach(type =>
          window.addEventListener(type, done, { capture: true, passive: true })
        )
      })

export const whenInteracted = () => interaction

let queue: Promise<unknown> = Promise.resolve()

export const runAxe = (element: HTMLElement) => {
  const next = queue.then(async () => {
    const { default: axe } = await import('axe-core')
    return axe.run(element, {
      runOnly: { type: 'tag', values: ACCESSIBILITY_TAGS },
    })
  })
  queue = next.catch(() => undefined)
  return next
}

export type AccessibilityTarget =
  | RefObject<HTMLElement | null>
  | (() => Promise<AccessibilityReport>)

const checkOf = (target: AccessibilityTarget) => {
  if (typeof target === 'function') return target
  const element = target.current
  if (!element) return null
  return () => runAxe(element).then(toReport)
}

export const useAccessibilityCheck = (
  target: AccessibilityTarget,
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
    let mark: ReturnType<typeof setTimeout> | undefined
    let timer: ReturnType<typeof setTimeout> | undefined
    let settle: ReturnType<typeof setTimeout> | undefined
    const start = () => {
      const startedAt = Date.now()
      const finish = (next: Omit<AccessibilityCheck, 'rerun'>) => {
        if (cancelled) return
        const wait = ACCESSIBILITY_MIN_RUN_MS - (Date.now() - startedAt)
        settle = setTimeout(() => setState(next), Math.max(0, wait))
      }
      mark = setTimeout(() =>
        setState(current => ({ ...current, status: 'running' }))
      )
      timer = setTimeout(() => {
        const check = checkOf(target)
        if (!check) {
          setState(current => ({
            ...current,
            status: current.report ? 'done' : 'idle',
          }))
          return
        }
        check().then(
          report => finish({ status: 'done', report }),
          error => finish({ status: 'error', error: String(error) })
        )
      }, ACCESSIBILITY_DELAY_MS)
    }
    if (attempt > 0) start()
    else
      whenInteracted().then(() => {
        if (!cancelled) start()
      })
    return () => {
      cancelled = true
      clearTimeout(mark)
      clearTimeout(timer)
      clearTimeout(settle)
    }
  }, [enabled, target, trigger, attempt])

  return { ...state, rerun: () => setAttempt(value => value + 1) }
}
