import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FiBold, FiItalic, FiMaximize, FiMinus, FiPlus } from 'react-icons/fi'
import { Toolbar } from '@/components/toolbar'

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

const ZoomToolbar = (props: Partial<React.ComponentProps<typeof Toolbar>>) => (
  <Toolbar aria-label="Canvas" {...props}>
    <Toolbar.Button icon={<FiMinus />} label="Zoom out" shortcut="-" />
    <Toolbar.Button>100%</Toolbar.Button>
    <Toolbar.Button icon={<FiPlus />} label="Zoom in" shortcut="=" />
    <Toolbar.Separator />
    <Toolbar.Toggle icon={<FiMaximize />} label="Fullscreen" shortcut="F" />
  </Toolbar>
)

describe('components/toolbar', () => {
  it('renders a named toolbar with icon only buttons named by their label', () => {
    render(<ZoomToolbar />)
    expect(screen.getByRole('toolbar', { name: 'Canvas' })).toHaveAttribute(
      'aria-orientation',
      'horizontal'
    )
    expect(screen.getByRole('button', { name: 'Zoom out' })).toHaveAttribute(
      'aria-keyshortcuts',
      '-'
    )
    expect(screen.getByRole('button', { name: '100%' })).toBeInTheDocument()
    expect(screen.getByRole('separator')).toHaveAttribute(
      'aria-orientation',
      'vertical'
    )
  })

  it('keeps one tab stop and moves focus with the arrow keys', async () => {
    const user = userEvent.setup()
    render(<ZoomToolbar />)
    await user.tab()
    expect(screen.getByRole('button', { name: 'Zoom out' })).toHaveFocus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('button', { name: '100%' })).toHaveFocus()
    await user.keyboard('{End}')
    expect(screen.getByRole('button', { name: 'Fullscreen' })).toHaveFocus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('button', { name: 'Zoom out' })).toHaveFocus()
    await user.tab()
    expect(document.body).toHaveFocus()
  })

  it('toggles pressed state and reports it', async () => {
    const user = userEvent.setup()
    const onPressedChange = jest.fn()
    render(
      <Toolbar aria-label="Canvas">
        <Toolbar.Toggle label="Rulers" onPressedChange={onPressedChange}>
          Rulers
        </Toolbar.Toggle>
      </Toolbar>
    )
    const toggle = screen.getByRole('button', { name: 'Rulers' })
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
    expect(toggle).toHaveAttribute('data-state', 'on')
    expect(onPressedChange).toHaveBeenCalledWith(true)
  })

  it('follows a controlled pressed value', () => {
    const { rerender } = render(
      <Toolbar aria-label="Canvas">
        <Toolbar.Toggle label="Rulers" pressed={false} />
      </Toolbar>
    )
    rerender(
      <Toolbar aria-label="Canvas">
        <Toolbar.Toggle label="Rulers" pressed />
      </Toolbar>
    )
    expect(screen.getByRole('button', { name: 'Rulers' })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  })

  it('selects one item in a single toggle group', async () => {
    const user = userEvent.setup()
    const onValueChange = jest.fn()
    render(
      <Toolbar aria-label="Formatting">
        <Toolbar.ToggleGroup
          type="single"
          aria-label="Text style"
          defaultValue="bold"
          onValueChange={onValueChange}
        >
          <Toolbar.ToggleItem value="bold" icon={<FiBold />} label="Bold" />
          <Toolbar.ToggleItem
            value="italic"
            icon={<FiItalic />}
            label="Italic"
          />
        </Toolbar.ToggleGroup>
      </Toolbar>
    )
    const italic = screen.getByRole('radio', { name: 'Italic' })
    await user.click(italic)
    expect(italic).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('radio', { name: 'Bold' })).toHaveAttribute(
      'aria-checked',
      'false'
    )
    expect(onValueChange).toHaveBeenCalledWith('italic')
    expect(italic).toHaveClass('aria-checked:bg-ds-selected')
  })

  it('opens a menu from the toolbar and reports the picked item', async () => {
    const user = userEvent.setup()
    const onSelect = jest.fn()
    render(
      <Toolbar aria-label="Design tools">
        <Toolbar.Menu
          label="Shape tools"
          items={[
            { value: 'rectangle', label: 'Rectangle' },
            { value: 'ellipse', label: 'Ellipse' },
          ]}
          onSelect={onSelect}
        />
      </Toolbar>
    )
    const trigger = screen.getByRole('button', { name: 'Shape tools' })
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu')
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await user.click(await screen.findByRole('menuitem', { name: 'Ellipse' }))
    expect(onSelect).toHaveBeenCalledWith('ellipse')
  })

  it('names a menu with text by its text', () => {
    render(
      <Toolbar aria-label="Canvas">
        <Toolbar.Menu label="Zoom" items={[{ value: 'fit', label: 'Fit' }]}>
          100%
        </Toolbar.Menu>
      </Toolbar>
    )
    expect(screen.getByRole('button', { name: '100%' })).toBeInTheDocument()
  })

  it('renders links inside the toolbar', () => {
    render(
      <Toolbar aria-label="Page">
        <Toolbar.Link href="/docs">Docs</Toolbar.Link>
      </Toolbar>
    )
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute(
      'href',
      '/docs'
    )
  })

  it('turns vertical when placed on a side edge', () => {
    render(<ZoomToolbar placement="left" orientation="horizontal" />)
    const toolbar = screen.getByRole('toolbar', { name: 'Canvas' })
    expect(toolbar).toHaveAttribute('aria-orientation', 'vertical')
    expect(toolbar).toHaveClass('absolute', 'flex-col')
    expect(screen.getByRole('separator')).not.toHaveAttribute(
      'aria-orientation',
      'vertical'
    )
  })

  it.each([
    ['none', 'rounded-none'],
    ['md', 'rounded-lg'],
    ['full', 'rounded-full'],
  ] as const)('applies the %s radius to the container', (radius, className) => {
    render(<ZoomToolbar radius={radius} />)
    expect(screen.getByRole('toolbar')).toHaveClass(className)
  })

  it('shows the label and shortcut in a tooltip on focus', async () => {
    const user = userEvent.setup()
    render(<ZoomToolbar />)
    await user.tab()
    await user.keyboard('{ArrowRight}{ArrowRight}')
    const tooltip = await screen.findByRole('tooltip')
    expect(tooltip).toHaveTextContent('Zoom in')
    expect(tooltip).toHaveTextContent('=')
  })

  it('throws when an item is used outside a toolbar', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<Toolbar.Button label="Lonely" />)).toThrow(
      'Toolbar.Button must be used inside Toolbar'
    )
    jest.restoreAllMocks()
  })
})
