import { act, renderHook } from '@testing-library/react'
import type { AxeResults } from 'axe-core'
import {
  ACCESSIBILITY_DELAY_MS,
  ACCESSIBILITY_MIN_RUN_MS,
  toReport,
  useAccessibilityCheck,
} from '@/blocks/playground/_hooks/useAccessibilityCheck'

const mockRun = jest.fn()
jest.mock('axe-core', () => ({
  __esModule: true,
  default: { run: (...args: unknown[]) => mockRun(...args) },
}))

const results = (violations: Partial<AxeResults['violations'][number]>[]) =>
  ({
    violations,
    passes: [
      violation('pass-a', null),
      violation('pass-b', null),
      violation('pass-c', null),
    ],
    incomplete: [violation('color-contrast', 'serious')],
  }) as unknown as AxeResults

const violation = (id: string, impact: string | null) => ({
  id,
  impact,
  help: `${id} help`,
  helpUrl: `https://example.com/${id}`,
  nodes: [
    {
      target: ['#root', 'button'],
      html: '<button></button>',
      failureSummary: 'Fix this',
    },
  ],
})

const settleMicrotasks = () =>
  act(async () => {
    for (let tick = 0; tick < 10; tick += 1) await Promise.resolve()
  })

const flush = async () => {
  await settleMicrotasks()
  await act(async () => {
    jest.advanceTimersByTime(ACCESSIBILITY_DELAY_MS)
  })
  await settleMicrotasks()
  await act(async () => {
    jest.advanceTimersByTime(ACCESSIBILITY_MIN_RUN_MS)
  })
}

describe('toReport', () => {
  it('sorts violations by impact and flattens node targets', () => {
    const report = toReport(
      results([
        violation('minor-rule', 'minor'),
        violation('critical-rule', 'critical'),
        violation('serious-rule', 'serious'),
      ] as never)
    )
    expect(report.violations.map(item => item.id)).toEqual([
      'critical-rule',
      'serious-rule',
      'minor-rule',
    ])
    expect(report.violations[0].nodes[0]).toEqual({
      target: '#root button',
      html: '<button></button>',
      summary: 'Fix this',
    })
    expect(report.passes.map(item => item.id)).toEqual([
      'pass-a',
      'pass-b',
      'pass-c',
    ])
    expect(report.passes[0].impact).toBeUndefined()
    expect(report.incomplete[0].id).toBe('color-contrast')
  })
})

describe('useAccessibilityCheck', () => {
  const element = document.createElement('div')
  const target = { current: element }

  beforeEach(() => {
    jest.useFakeTimers()
    mockRun.mockReset()
    mockRun.mockResolvedValue(
      results([violation('button-name', 'critical')] as never)
    )
  })

  afterEach(() => jest.useRealTimers())

  it('waits for the first page interaction before the first run', async () => {
    const { result } = renderHook(() => useAccessibilityCheck(target, true, 0))
    await flush()
    expect(mockRun).not.toHaveBeenCalled()
    expect(result.current.status).toBe('idle')
    act(() => {
      window.dispatchEvent(new Event('pointerdown'))
    })
    await flush()
    expect(mockRun).toHaveBeenCalledTimes(1)
    expect(result.current.status).toBe('done')
  })

  it('runs axe on the target after a short delay', async () => {
    const { result } = renderHook(() => useAccessibilityCheck(target, true, 0))
    expect(result.current.status).toBe('idle')
    await settleMicrotasks()
    act(() => {
      jest.advanceTimersByTime(0)
    })
    expect(result.current.status).toBe('running')
    expect(mockRun).not.toHaveBeenCalled()
    await flush()
    expect(mockRun).toHaveBeenCalledWith(
      element,
      expect.objectContaining({
        runOnly: expect.objectContaining({ type: 'tag' }),
      })
    )
    expect(result.current.status).toBe('done')
    expect(result.current.report?.violations).toHaveLength(1)
  })

  it('stays running long enough to be noticed', async () => {
    const { result } = renderHook(() => useAccessibilityCheck(target, true, 0))
    await settleMicrotasks()
    await act(async () => {
      jest.advanceTimersByTime(ACCESSIBILITY_DELAY_MS)
    })
    await settleMicrotasks()
    expect(mockRun).toHaveBeenCalled()
    expect(result.current.status).toBe('running')
    await act(async () => {
      jest.advanceTimersByTime(ACCESSIBILITY_MIN_RUN_MS)
    })
    expect(result.current.status).toBe('done')
  })

  it('goes back to idle when there is nothing to check', async () => {
    const { result } = renderHook(() =>
      useAccessibilityCheck({ current: null }, true, 0)
    )
    await flush()
    expect(mockRun).not.toHaveBeenCalled()
    expect(result.current.status).toBe('idle')
  })

  it('does not run while disabled', async () => {
    renderHook(() => useAccessibilityCheck(target, false, 0))
    await flush()
    expect(mockRun).not.toHaveBeenCalled()
  })

  it('runs again when the trigger changes or on rerun', async () => {
    const { result, rerender } = renderHook(
      ({ trigger }) => useAccessibilityCheck(target, true, trigger),
      { initialProps: { trigger: 0 } }
    )
    await flush()
    rerender({ trigger: 1 })
    await flush()
    act(() => result.current.rerun())
    await flush()
    expect(mockRun).toHaveBeenCalledTimes(3)
  })

  it('reports an error when axe fails', async () => {
    mockRun.mockRejectedValue(new Error('boom'))
    const { result } = renderHook(() => useAccessibilityCheck(target, true, 0))
    await flush()
    expect(result.current.status).toBe('error')
    expect(result.current.error).toContain('boom')
  })
})
