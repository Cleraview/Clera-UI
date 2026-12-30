import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import {
  CanvasPreferences,
  COMPACT_QUERY,
} from '@/blocks/canvas/CanvasPreferences'
import {
  CanvasPreferencesProvider,
  useCanvasPreferences,
} from '@/contexts/canvas-preferences/CanvasPreferencesContext'

const Harness = () => {
  const scope = useCanvasPreferences('canvas')
  return <CanvasPreferences scope={scope} />
}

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

const renderPreferences = () =>
  render(
    <CanvasPreferencesProvider>
      <Harness />
    </CanvasPreferencesProvider>
  )

describe('blocks/canvas/CanvasPreferences on small screens', () => {
  beforeAll(() => {
    jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  })

  afterEach(() => {
    delete (window as { matchMedia?: unknown }).matchMedia
  })

  it('opens the preferences in a bottom sheet', async () => {
    mockScreen(true)
    const user = userEvent.setup()
    renderPreferences()
    const trigger = screen.getByRole('button', { name: 'Preferences' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await user.click(trigger)
    const sheet = await screen.findByRole('dialog', { name: 'Preferences' })
    await flushFrames()
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(
      within(sheet).getByRole('radiogroup', { name: 'Background' })
    ).toBeInTheDocument()
  })

  it('closes with the close button', async () => {
    mockScreen(true)
    const user = userEvent.setup()
    renderPreferences()
    await user.click(screen.getByRole('button', { name: 'Preferences' }))
    const sheet = await screen.findByRole('dialog', { name: 'Preferences' })
    await flushFrames()
    await user.click(
      within(sheet).getByRole('button', { name: 'Close drawer' })
    )
    expect(screen.getByRole('button', { name: 'Preferences' })).toHaveAttribute(
      'aria-expanded',
      'false'
    )
  })

  it('has no axe violations in the sheet', async () => {
    mockScreen(true)
    const user = userEvent.setup()
    renderPreferences()
    await user.click(screen.getByRole('button', { name: 'Preferences' }))
    const sheet = await screen.findByRole('dialog', { name: 'Preferences' })
    await flushFrames()
    const results = await axe.run(sheet, {
      rules: { region: { enabled: false } },
    })
    expect(results.violations.map(violation => violation.id)).toEqual([])
  })
})
