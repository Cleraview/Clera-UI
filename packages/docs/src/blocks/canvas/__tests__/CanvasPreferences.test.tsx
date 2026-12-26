import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { CanvasPreferences } from '@/blocks/canvas/CanvasPreferences'
import {
  CanvasPreferencesProvider,
  useCanvasPreferences,
} from '@/contexts/canvas-preferences/CanvasPreferencesContext'

const Snapshot = () => {
  const { preferences } = useCanvasPreferences()
  return <output>{JSON.stringify(preferences)}</output>
}

const renderPreferences = () =>
  render(
    <CanvasPreferencesProvider>
      <CanvasPreferences />
      <Snapshot />
    </CanvasPreferencesProvider>
  )

const openPanel = async () => {
  const user = userEvent.setup()
  await user.click(screen.getByRole('button', { name: 'Preferences' }))
  return {
    user,
    panel: await screen.findByRole('dialog', { name: 'Preferences' }),
  }
}

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
  jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
})

describe('blocks/canvas/CanvasPreferences', () => {
  it('opens a named panel with a group for each preference', async () => {
    renderPreferences()
    const { panel } = await openPanel()
    for (const name of ['Color theme', 'Background', 'Padding', 'Direction']) {
      expect(
        within(panel).getByRole('radiogroup', { name })
      ).toBeInTheDocument()
    }
    expect(
      within(panel).getByRole('switch', { name: 'Outline elements' })
    ).toBeInTheDocument()
  })

  it('offers four backgrounds with surface selected', async () => {
    renderPreferences()
    const { panel } = await openPanel()
    const backgrounds = within(panel).getByRole('radiogroup', {
      name: 'Background',
    })
    expect(
      within(backgrounds)
        .getAllByRole('radio')
        .map(radio => radio.textContent)
    ).toEqual(['Surface', 'Checker', 'Grid', 'Dots'])
    expect(
      within(backgrounds).getByRole('radio', { name: 'Surface' })
    ).toHaveAttribute('aria-checked', 'true')
  })

  it('writes each choice to the page preferences', async () => {
    renderPreferences()
    const { user, panel } = await openPanel()
    await user.click(within(panel).getByRole('radio', { name: 'Grid' }))
    await user.click(within(panel).getByRole('radio', { name: 'Dark' }))
    await user.click(within(panel).getByRole('radio', { name: 'RTL' }))
    await user.click(within(panel).getByRole('radio', { name: 'Comfortable' }))
    await user.click(
      within(panel).getByRole('switch', { name: 'Outline elements' })
    )
    expect(JSON.parse(screen.getByRole('status').textContent ?? '')).toEqual({
      theme: 'dark',
      background: 'grid',
      padding: 'comfortable',
      direction: 'rtl',
      outlines: true,
    })
  })

  it('shows the page theme as selected until one is picked', async () => {
    render(<CanvasPreferences pageTheme="dark" />)
    const { panel } = await openPanel()
    expect(within(panel).getByRole('radio', { name: 'Dark' })).toHaveAttribute(
      'aria-checked',
      'true'
    )
  })

  it('has no axe violations when open', async () => {
    renderPreferences()
    const { panel } = await openPanel()
    const results = await axe.run(panel, {
      rules: { region: { enabled: false } },
    })
    expect(results.violations.map(violation => violation.id)).toEqual([])
  })
})
