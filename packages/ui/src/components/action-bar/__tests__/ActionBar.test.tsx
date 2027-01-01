import { createRef, useState } from 'react'
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ActionBar } from '@/components/action-bar'
import { AlertDialog } from '@/components/alert-dialog'
import type {
  ActionBarAction,
  ActionBarProps,
  ActionBarSlot,
} from '@/components/action-bar'

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
  Element.prototype.hasPointerCapture = () => false
  Element.prototype.scrollIntoView = () => {}
})

const createActions = (
  overrides: Partial<Record<'download' | 'archive' | 'remove', jest.Mock>> = {}
): ActionBarAction[] => [
  {
    label: 'Download',
    icon: <svg data-testid="download-icon" />,
    onSelect: overrides.download ?? jest.fn(),
  },
  {
    label: 'More actions',
    items: ['Archive', 'Duplicate'],
    onSelect: overrides.archive ?? jest.fn(),
  },
  { type: 'separator' },
  {
    label: 'Delete',
    tone: 'destructive',
    onSelect: overrides.remove ?? jest.fn(),
  },
]

type BarProps = Partial<Omit<ActionBarProps, 'children' | 'actions'>> & {
  actions?: ActionBarAction[]
}

const renderBar = ({ actions = createActions(), ...props }: BarProps = {}) =>
  render(
    <ActionBar count={2} onClear={jest.fn()} actions={actions} {...props} />
  )

const slot = (name: ActionBarSlot) =>
  document.querySelector<HTMLElement>(`[data-slot="${name}"]`)

const NAMES = ['Ada', 'Grace', 'Linus']

const SelectableList = ({ clearOnEscape }: { clearOnEscape?: boolean }) => {
  const [selected, setSelected] = useState<string[]>([])
  const toggle = (name: string) =>
    setSelected(current =>
      current.includes(name)
        ? current.filter(entry => entry !== name)
        : [...current, name]
    )
  return (
    <>
      {NAMES.map(name => (
        <label key={name}>
          <input
            type="checkbox"
            checked={selected.includes(name)}
            onChange={() => toggle(name)}
          />
          {name}
        </label>
      ))}
      <input aria-label="Search" />
      <ActionBar
        count={selected.length}
        total={NAMES.length}
        onClear={() => setSelected([])}
        onSelectAll={() => setSelected(NAMES)}
        clearOnEscape={clearOnEscape}
        actions={createActions()}
      />
    </>
  )
}

describe('components/action-bar', () => {
  it('shows nothing until something is selected', () => {
    renderBar({ count: 0 })
    expect(screen.queryByRole('toolbar')).not.toBeInTheDocument()
  })

  it('shows the count, the actions and a clear button', () => {
    renderBar()
    expect(screen.getByRole('toolbar')).toHaveAccessibleName(
      'Actions for the selection'
    )
    expect(screen.getByText('2 selected')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Download' })).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Clear selection' })
    ).toBeInTheDocument()
  })

  it('runs the action that is pressed', async () => {
    const download = jest.fn()
    renderBar({ actions: createActions({ download }) })
    await userEvent.click(screen.getByRole('button', { name: 'Download' }))
    expect(download).toHaveBeenCalledTimes(1)
    expect(download).toHaveBeenCalledWith()
  })

  it('opens a menu and passes on the chosen value', async () => {
    const archive = jest.fn()
    renderBar({ actions: createActions({ archive }) })
    await userEvent.click(screen.getByRole('button', { name: 'More actions' }))
    await userEvent.click(screen.getByRole('menuitem', { name: 'Archive' }))
    expect(archive).toHaveBeenCalledWith('Archive')
  })

  it('takes its own parts as children', async () => {
    const onShare = jest.fn()
    render(
      <ActionBar count={1} onClear={jest.fn()}>
        <ActionBar.Button label="Share" onClick={onShare} />
        <ActionBar.Separator />
        <ActionBar.Menu label="More" items={['Print']} />
      </ActionBar>
    )
    await userEvent.click(screen.getByRole('button', { name: 'Share' }))
    expect(onShare).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: 'More' })).toBeInTheDocument()
  })

  it('throws when a part is used on its own', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation()
    expect(() => render(<ActionBar.Button label="Share" />)).toThrow(
      'ActionBar.Button must be used inside ActionBar'
    )
    consoleError.mockRestore()
  })

  it('leaves out select all without a handler', () => {
    renderBar({ total: 24 })
    expect(
      screen.queryByRole('button', { name: /Select all/ })
    ).not.toBeInTheDocument()
  })

  it('selects all and moves focus to clear when select all goes away', async () => {
    render(<SelectableList />)
    await userEvent.click(screen.getByLabelText('Ada'))
    await userEvent.click(screen.getByRole('button', { name: 'Select all 3' }))
    expect(slot('count')).toHaveTextContent('All 3 selected')
    expect(
      screen.queryByRole('button', { name: /Select all/ })
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Clear selection' })
    ).toHaveFocus()
  })

  it('returns focus to where it came from when it closes', async () => {
    render(<SelectableList />)
    const checkbox = screen.getByLabelText('Grace')
    await userEvent.click(checkbox)
    act(() => screen.getByRole('button', { name: 'Download' }).focus())
    await userEvent.click(
      screen.getByRole('button', { name: 'Clear selection' })
    )
    expect(checkbox).toHaveFocus()
    await waitFor(() =>
      expect(screen.queryByRole('toolbar')).not.toBeInTheDocument()
    )
    expect(checkbox).toHaveFocus()
  })

  it('returns focus after an action from the menu clears the selection', async () => {
    const MenuClears = () => {
      const [count, setCount] = useState(1)
      return (
        <>
          <button type="button">Row</button>
          <ActionBar
            count={count}
            onClear={() => setCount(0)}
            actions={[
              {
                label: 'More actions',
                items: ['Archive'],
                onSelect: () => setCount(0),
              },
            ]}
          />
        </>
      )
    }
    render(<MenuClears />)
    const row = screen.getByRole('button', { name: 'Row' })
    act(() => row.focus())
    act(() => screen.getByRole('button', { name: 'More actions' }).focus())
    await userEvent.keyboard('{Enter}')
    await userEvent.click(screen.getByRole('menuitem', { name: 'Archive' }))
    await waitFor(() =>
      expect(document.querySelector('[role="toolbar"]')).toBeNull()
    )
    await waitFor(() => expect(row).toHaveFocus())
  })

  it('moves focus to what is left after a dialog deleted the selection', async () => {
    const ConfirmedDelete = () => {
      const [names, setNames] = useState(NAMES)
      const [count, setCount] = useState(1)
      const remove = () => {
        setNames(['Ada', 'Grace'])
        setCount(0)
      }
      return (
        <>
          {names.map(name => (
            <button key={name} type="button">
              {name}
            </button>
          ))}
          <ActionBar count={count} onClear={() => setCount(0)}>
            <AlertDialog
              title="Delete?"
              message="You cannot undo this."
              okText="Yes"
              onOk={remove}
              trigger={<ActionBar.Button label="Delete" />}
            />
          </ActionBar>
        </>
      )
    }
    render(<ConfirmedDelete />)
    act(() => screen.getByRole('button', { name: 'Linus' }).focus())
    act(() => screen.getByRole('button', { name: 'Delete' }).focus())
    await userEvent.keyboard('{Enter}')
    await userEvent.click(await screen.findByRole('button', { name: 'Yes' }))
    await waitFor(() =>
      expect(document.querySelector('[role="toolbar"]')).toBeNull()
    )
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Grace' })).toHaveFocus()
    )
  })

  it('keeps the last count while it slides away', () => {
    const { rerender } = renderBar()
    rerender(<ActionBar count={0} onClear={jest.fn()} actions={[]} />)
    expect(screen.getByText('2 selected')).toBeInTheDocument()
    expect(screen.getByRole('toolbar')).toHaveAttribute('data-state', 'exiting')
  })

  describe('escape', () => {
    it('clears from anywhere on the page', async () => {
      render(<SelectableList />)
      const checkbox = screen.getByLabelText('Ada')
      await userEvent.click(checkbox)
      await userEvent.keyboard('{Escape}')
      expect(checkbox).not.toBeChecked()
    })

    it('leaves text fields alone', async () => {
      render(<SelectableList />)
      await userEvent.click(screen.getByLabelText('Ada'))
      await userEvent.click(screen.getByLabelText('Search'))
      await userEvent.keyboard('{Escape}')
      expect(screen.getByLabelText('Ada')).toBeChecked()
    })

    it('leaves the selection alone when something else used the key', () => {
      const onClear = jest.fn()
      renderBar({ onClear })
      const event = new KeyboardEvent('keydown', {
        key: 'Escape',
        cancelable: true,
        bubbles: true,
      })
      event.preventDefault()
      document.body.dispatchEvent(event)
      expect(onClear).not.toHaveBeenCalled()
    })

    it('clears in one press while the tooltip of a button is open', async () => {
      render(<SelectableList />)
      await userEvent.click(screen.getByLabelText('Ada'))
      act(() => screen.getByRole('button', { name: 'Clear selection' }).focus())
      await screen.findByRole('tooltip')
      await userEvent.keyboard('{Escape}')
      expect(screen.getByLabelText('Ada')).not.toBeChecked()
    })

    it('closes an open menu and keeps the selection', async () => {
      render(<SelectableList />)
      await userEvent.click(screen.getByLabelText('Ada'))
      await userEvent.click(
        screen.getByRole('button', { name: 'More actions' })
      )
      await userEvent.keyboard('{Escape}')
      await waitFor(() =>
        expect(screen.queryByRole('menu')).not.toBeInTheDocument()
      )
      expect(screen.getByLabelText('Ada')).toBeChecked()
    })

    it('can be turned off', async () => {
      render(<SelectableList clearOnEscape={false} />)
      await userEvent.click(screen.getByLabelText('Ada'))
      await userEvent.keyboard('{Escape}')
      expect(screen.getByLabelText('Ada')).toBeChecked()
    })
  })

  describe('busy', () => {
    const createBusyActions = (onSelect: jest.Mock): ActionBarAction[] => [
      { label: 'Download', loading: true, onSelect },
      { label: 'Archive', onSelect },
      { label: 'More actions', items: ['Print'], onSelect },
    ]

    it('blocks every button while one action is loading', async () => {
      const onSelect = jest.fn()
      const onClear = jest.fn()
      renderBar({
        actions: createBusyActions(onSelect),
        onClear,
        onSelectAll: onSelect,
        total: 5,
      })
      for (const button of screen.getAllByRole('button')) {
        expect(button).toHaveAttribute('aria-disabled', 'true')
        await userEvent.click(button)
      }
      await userEvent.keyboard('{Escape}')
      expect(onSelect).not.toHaveBeenCalled()
      expect(onClear).not.toHaveBeenCalled()
      expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    })

    it('does not open the menu with the keyboard', () => {
      renderBar({ actions: createBusyActions(jest.fn()) })
      const menu = screen.getByRole('button', { name: 'More actions' })
      fireEvent.keyDown(menu, { key: 'ArrowDown' })
      expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    })

    it('blocks parts passed as children with the busy prop', async () => {
      const onShare = jest.fn()
      render(
        <ActionBar count={1} onClear={jest.fn()} busy>
          <ActionBar.Button label="Share" onClick={onShare} />
        </ActionBar>
      )
      await userEvent.click(screen.getByRole('button', { name: 'Share' }))
      expect(onShare).not.toHaveBeenCalled()
    })
  })

  describe('styling', () => {
    const CLASS_NAMES: Record<ActionBarSlot, string> = {
      position: 'bottom-10',
      selection: 'gap-3',
      count: 'text-ds-primary',
      selectAll: 'underline',
      clear: 'rounded-full',
      actions: 'gap-4',
      action: 'px-5',
      icon: 'text-ds-success',
      label: 'italic',
      separator: 'h-8',
      menu: 'rounded-none',
    }

    it('puts every class name on its part', async () => {
      renderBar({
        classNames: CLASS_NAMES,
        className: 'rounded-full',
        onSelectAll: jest.fn(),
      })
      await userEvent.click(
        screen.getByRole('button', { name: 'More actions' })
      )
      ;(Object.keys(CLASS_NAMES) as ActionBarSlot[]).forEach(name =>
        expect(slot(name)).toHaveClass(CLASS_NAMES[name])
      )
      expect(document.querySelector('[role="toolbar"]')).toHaveClass(
        'rounded-full'
      )
    })

    it('lets the consumer replace the built-in state classes', () => {
      renderBar({
        variant: 'inverse',
        className: 'bg-ds-info-bold data-[state=entering]:animate-none',
        classNames: {
          action: 'hover:bg-ds-info-bold aria-disabled:text-ds-default',
          separator: 'bg-ds-info-bold',
        },
      })
      expect(screen.getByRole('toolbar')).not.toHaveClass('bg-ds-neutral-bold')
      expect(screen.getByRole('toolbar')).not.toHaveClass(
        'data-[state=entering]:animate-ds-slide-in'
      )
      const action = screen.getByRole('button', { name: 'Download' })
      expect(action).toHaveClass('hover:bg-ds-info-bold')
      expect(action).not.toHaveClass('hover:bg-ds-neutral-bold-hovered')
      expect(action).not.toHaveClass('aria-disabled:text-ds-inverse/50')
      expect(slot('separator')).not.toHaveClass('bg-current')
    })

    it('puts the class of one action on that action only', () => {
      renderBar({
        actions: [
          { label: 'Share', className: 'uppercase', onSelect: jest.fn() },
          { label: 'Print', onSelect: jest.fn() },
        ],
      })
      expect(screen.getByRole('button', { name: 'Share' })).toHaveClass(
        'uppercase'
      )
      expect(screen.getByRole('button', { name: 'Print' })).not.toHaveClass(
        'uppercase'
      )
    })

    it.each([
      ['floating', 'fixed'],
      ['container', 'absolute'],
      ['inline', 'w-full'],
    ] as const)('places %s with %s', (placement, className) => {
      renderBar({ placement })
      expect(slot('position')).toHaveClass(className)
    })
  })

  it('uses custom texts', () => {
    renderBar({
      label: 'Aksi',
      total: 9,
      onSelectAll: jest.fn(),
      countLabel: count => `${count} dipilih`,
      selectAllLabel: total => `Pilih semua ${total}`,
      clearLabel: 'Hapus pilihan',
    })
    expect(screen.getByRole('toolbar', { name: 'Aksi' })).toBeInTheDocument()
    expect(screen.getByText('2 dipilih')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Pilih semua 9' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Hapus pilihan' })
    ).toBeInTheDocument()
  })

  it('passes the ref and other attributes to the bar', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <ActionBar
        ref={ref}
        id="bulk"
        count={1}
        onClear={jest.fn()}
        actions={[]}
      />
    )
    expect(ref.current).toBe(screen.getByRole('toolbar'))
    expect(ref.current).toHaveAttribute('id', 'bulk')
  })
})
