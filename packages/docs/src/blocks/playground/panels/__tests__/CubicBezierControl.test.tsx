import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { COMPACT_QUERY } from '@/blocks/canvas/CanvasPreferences'
import { CubicBezierControl } from '@/blocks/playground/panels/CubicBezierControl'

const mockScreen = (isCompact: boolean) => {
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    matches: query === COMPACT_QUERY ? isCompact : false,
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  })) as never
}

const flushFrames = () =>
  act(
    () =>
      new Promise<void>(resolve =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      )
  )

const renderControl = () => {
  const onChange = jest.fn()
  render(
    <CubicBezierControl
      name="easing"
      value="cubic-bezier(0.32, 0.72, 0, 1)"
      onChange={onChange}
    />
  )
  return { onChange }
}

describe('blocks/playground/CubicBezierControl', () => {
  beforeAll(() => {
    jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
    global.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver
  })

  afterAll(() => {
    delete (global as { ResizeObserver?: unknown }).ResizeObserver
  })

  afterEach(() => {
    delete (window as { matchMedia?: unknown }).matchMedia
  })

  it('shows the value in a read only field', () => {
    mockScreen(false)
    renderControl()
    const field = screen.getByDisplayValue('cubic-bezier(0.32, 0.72, 0, 1)')
    expect(field).toHaveAttribute('readonly')
  })

  it('opens the editor in a popover and applies a preset', async () => {
    mockScreen(false)
    const user = userEvent.setup()
    const { onChange } = renderControl()
    await user.click(screen.getByRole('button', { name: 'Edit easing curve' }))
    await flushFrames()
    const dialog = screen.getByRole('dialog', { name: 'Edit easing' })
    expect(dialog).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Linear' }))
    expect(onChange).toHaveBeenCalledWith('linear')
    const results = await axe.run(dialog, {
      rules: { region: { enabled: false } },
    })
    expect(results.violations.map(violation => violation.id)).toEqual([])
  }, 15000)

  it('opens the editor in a bottom sheet on small screens', async () => {
    mockScreen(true)
    const user = userEvent.setup()
    renderControl()
    await user.click(screen.getByDisplayValue('cubic-bezier(0.32, 0.72, 0, 1)'))
    await flushFrames()
    expect(screen.getByRole('dialog', { name: 'Edit easing' })).toBeVisible()
    expect(screen.getByRole('slider', { name: 'Start handle' })).toBeVisible()
  })
})
