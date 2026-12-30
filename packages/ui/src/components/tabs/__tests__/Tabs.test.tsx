import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { Tabs } from '@/components/tabs'

const SectionTabs = (props: React.ComponentProps<typeof Tabs>) => (
  <Tabs defaultValue="usage" {...props}>
    <Tabs.List aria-label="Page sections">
      <Tabs.Tab value="usage">Usage</Tabs.Tab>
      <Tabs.Tab value="code">Code</Tabs.Tab>
      <Tabs.Tab value="changelog" disabled>
        Changelog
      </Tabs.Tab>
    </Tabs.List>
    <Tabs.Panel value="usage">Usage content</Tabs.Panel>
    <Tabs.Panel value="code">Code content</Tabs.Panel>
    <Tabs.Panel value="changelog">Changelog content</Tabs.Panel>
  </Tabs>
)

const ThemePicker = ({
  onValueChange,
}: {
  onValueChange?: (value: string) => void
}) => (
  <Tabs.List
    aria-label="Color theme"
    variant="segmented"
    defaultValue="light"
    onValueChange={onValueChange}
  >
    <Tabs.Tab value="light">Light</Tabs.Tab>
    <Tabs.Tab value="dark">Dark</Tabs.Tab>
    <Tabs.Tab value="system">System</Tabs.Tab>
  </Tabs.List>
)

describe('components/Tabs with panels', () => {
  it('renders a named tablist with the selected panel', () => {
    render(<SectionTabs />)
    expect(
      screen.getByRole('tablist', { name: 'Page sections' })
    ).toBeInTheDocument()
    const usage = screen.getByRole('tab', { name: 'Usage' })
    expect(usage).toHaveAttribute('aria-selected', 'true')
    expect(usage).toHaveAttribute('data-selected')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Usage content')
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName('Usage')
  })

  it('switches panels on click', async () => {
    const user = userEvent.setup()
    const onValueChange = jest.fn()
    render(<SectionTabs onValueChange={onValueChange} />)
    await user.click(screen.getByRole('tab', { name: 'Code' }))
    expect(onValueChange).toHaveBeenCalledWith('code')
    expect(screen.getByRole('tab', { name: 'Code' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Code content')
  })

  it('moves with the arrow keys and skips disabled tabs', async () => {
    const user = userEvent.setup()
    render(<SectionTabs />)
    await user.tab()
    expect(screen.getByRole('tab', { name: 'Usage' })).toHaveFocus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Code' })).toHaveFocus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Usage' })).toHaveFocus()
    expect(screen.getByRole('tab', { name: 'Changelog' })).toBeDisabled()
  })

  it('follows a controlled value', async () => {
    const user = userEvent.setup()
    const Controlled = () => {
      const [value, setValue] = useState('code')
      return (
        <>
          <SectionTabs value={value} onValueChange={setValue} />
          <output>{value}</output>
        </>
      )
    }
    render(<Controlled />)
    expect(screen.getByRole('tab', { name: 'Code' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    await user.click(screen.getByRole('tab', { name: 'Usage' }))
    expect(screen.getByRole('status')).toHaveTextContent('usage')
  })

  it('applies the root variant, size and full width to every tab', () => {
    render(<SectionTabs variant="segmented" size="sm" fullWidth />)
    expect(screen.getByRole('tablist')).toHaveClass(
      'rounded-lg',
      'bg-ds-neutral',
      'flex',
      'w-full'
    )
    expect(screen.getByRole('tab', { name: 'Usage' })).toHaveClass(
      'h-7',
      'flex-1'
    )
  })

  it('uses the underline look by default', () => {
    render(<SectionTabs />)
    expect(screen.getByRole('tablist')).toHaveClass('border-b')
    expect(screen.getByRole('tab', { name: 'Usage' })).toHaveClass(
      'border-b-2',
      'text-ds-label-lg'
    )
  })
})

describe('components/Tabs list only', () => {
  it('renders a named radio group when the list owns its value', () => {
    render(<ThemePicker />)
    expect(
      screen.getByRole('radiogroup', { name: 'Color theme' })
    ).toBeInTheDocument()
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Light' })).toHaveAttribute(
      'aria-checked',
      'true'
    )
  })

  it('selects on click and reports the value', async () => {
    const user = userEvent.setup()
    const onValueChange = jest.fn()
    render(<ThemePicker onValueChange={onValueChange} />)
    await user.click(screen.getByRole('radio', { name: 'Dark' }))
    expect(onValueChange).toHaveBeenCalledWith('dark')
    expect(screen.getByRole('radio', { name: 'Dark' })).toHaveAttribute(
      'data-selected'
    )
  })

  it('selects with the arrow keys', async () => {
    const user = userEvent.setup()
    const onValueChange = jest.fn()
    render(<ThemePicker onValueChange={onValueChange} />)
    await user.tab()
    expect(screen.getByRole('radio', { name: 'Light' })).toHaveFocus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('radio', { name: 'Dark' })).toHaveFocus()
    expect(onValueChange).toHaveBeenLastCalledWith('dark')
  })

  it('stays a radio group inside a Tabs panel', () => {
    render(
      <Tabs defaultValue="preview">
        <Tabs.List aria-label="Views">
          <Tabs.Tab value="preview">Preview</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="preview">
          <ThemePicker />
        </Tabs.Panel>
      </Tabs>
    )
    expect(screen.getByRole('tablist', { name: 'Views' })).toBeInTheDocument()
    expect(
      screen.getByRole('radiogroup', { name: 'Color theme' })
    ).toBeInTheDocument()
  })

  it('hides tab icons from screen readers', () => {
    render(
      <Tabs.List aria-label="Layout" defaultValue="grid">
        <Tabs.Tab value="grid" icon={<svg data-testid="grid-icon" />}>
          Grid
        </Tabs.Tab>
      </Tabs.List>
    )
    expect(screen.getByTestId('grid-icon').parentElement).toHaveAttribute(
      'aria-hidden',
      'true'
    )
    expect(screen.getByRole('radio', { name: 'Grid' })).toBeInTheDocument()
  })

  it('throws a clear error when a tab sits outside a list', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<Tabs.Tab value="lonely">Lonely</Tabs.Tab>)).toThrow(
      'Tabs.Tab must be used inside Tabs.List'
    )
    jest.restoreAllMocks()
  })
})
