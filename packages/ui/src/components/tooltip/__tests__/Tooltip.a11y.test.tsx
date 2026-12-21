import { act, render } from '@testing-library/react'
import { Tooltip } from '@/components/tooltip/Tooltip'
import { axe } from '@/test-utils/axe'

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
})

afterAll(() => {
  delete (global as { ResizeObserver?: unknown }).ResizeObserver
})

describe('components/tooltip accessibility', () => {
  it('has no violations for an open tooltip', async () => {
    render(
      <Tooltip content="Download invoice" open>
        <button type="button">Download</button>
      </Tooltip>
    )
    await act(async () => {})
    expect(await axe(document.body)).toHaveNoViolations()
  })
})
