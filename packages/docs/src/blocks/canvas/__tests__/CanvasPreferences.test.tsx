import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { CanvasPreferences } from '@/blocks/canvas/CanvasPreferences'
import { useCanvasPreferences } from '@/contexts/canvas-preferences/CanvasPreferencesContext'
import type { CanvasOptionGroup } from '@/blocks/canvas/_utils/storyOptions'
import type { CanvasOptionValues } from '@/utils/canvas-preferences/types'

const OPTION_GROUPS: CanvasOptionGroup[] = [
  {
    title: 'Content',
    items: [
      {
        key: 'longText',
        label: 'Long text',
        type: 'switch',
        args: isOn => (isOn ? { description: 'Long' } : {}),
      },
    ],
  },
  {
    title: 'Density',
    items: [
      {
        key: 'size',
        label: 'Size',
        type: 'select',
        choices: [
          { value: 'sm', label: 'Small' },
          { value: 'md', label: 'Medium' },
        ],
        args: size => ({ size }),
      },
    ],
  },
]

const Harness = ({
  pageTheme,
  optionGroups,
  optionValues,
  onOptionChange,
}: {
  pageTheme?: string
  optionGroups?: CanvasOptionGroup[]
  optionValues?: CanvasOptionValues
  onOptionChange?: (key: string, value: boolean | string) => void
}) => {
  const scope = useCanvasPreferences('canvas')
  return (
    <>
      <CanvasPreferences
        pageTheme={pageTheme}
        scope={scope}
        optionGroups={optionGroups}
        optionValues={optionValues}
        onOptionChange={onOptionChange}
      />
      <output>{JSON.stringify(scope.preferences)}</output>
    </>
  )
}

const renderPreferences = () => render(<Harness />)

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

  it('writes each choice to the canvas preferences', async () => {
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
    render(<Harness pageTheme="dark" />)
    const { panel } = await openPanel()
    expect(within(panel).getByRole('radio', { name: 'Dark' })).toHaveAttribute(
      'aria-checked',
      'true'
    )
  })

  it('offers to apply the preferences to every component', async () => {
    renderPreferences()
    const { user, panel } = await openPanel()
    const applyToAll = within(panel).getByRole('switch', {
      name: 'Apply to all components',
    })
    expect(applyToAll).toHaveAttribute('aria-checked', 'false')
    expect(
      within(panel).getByText('Saved in this browser for this example only.')
    ).toBeInTheDocument()
    await user.click(applyToAll)
    expect(applyToAll).toHaveAttribute('aria-checked', 'true')
    expect(
      within(panel).getByText(
        'Saved in this browser and used by every example.'
      )
    ).toBeInTheDocument()
  })

  it('resets the preferences', async () => {
    renderPreferences()
    const { user, panel } = await openPanel()
    await user.click(within(panel).getByRole('radio', { name: 'Grid' }))
    await user.click(within(panel).getByRole('button', { name: 'Reset' }))
    expect(JSON.parse(screen.getByRole('status').textContent ?? '')).toEqual({
      background: 'surface',
      padding: 'compact',
      direction: 'ltr',
      outlines: false,
    })
  })

  it('shows the component options in their own named groups', async () => {
    const onOptionChange = jest.fn()
    render(
      <Harness
        optionGroups={OPTION_GROUPS}
        optionValues={{ longText: false, size: 'sm' }}
        onOptionChange={onOptionChange}
      />
    )
    const { user, panel } = await openPanel()
    const content = within(panel).getByRole('group', { name: 'Content' })
    await user.click(within(content).getByRole('switch', { name: 'Long text' }))
    expect(onOptionChange).toHaveBeenCalledWith('longText', true)
    const density = within(panel).getByRole('group', { name: 'Density' })
    await user.click(within(density).getByRole('radio', { name: 'Medium' }))
    expect(onOptionChange).toHaveBeenCalledWith('size', 'md')
  })

  it('shows no component options when the story has none', async () => {
    renderPreferences()
    const { panel } = await openPanel()
    expect(within(panel).queryByRole('group')).not.toBeInTheDocument()
  })

  it('has no axe violations when open', async () => {
    render(
      <Harness
        optionGroups={OPTION_GROUPS}
        optionValues={{ longText: false, size: 'sm' }}
        onOptionChange={jest.fn()}
      />
    )
    const { panel } = await openPanel()
    const results = await axe.run(panel, {
      rules: { region: { enabled: false } },
    })
    expect(results.violations.map(violation => violation.id)).toEqual([])
  })
})
