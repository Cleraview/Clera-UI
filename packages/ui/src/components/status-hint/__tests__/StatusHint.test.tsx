import { createRef, useState } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { StatusHint } from '@/components/status-hint'
import type {
  StatusHintProps,
  StatusHintSlot,
  StatusHintVariant,
} from '@/components/status-hint'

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

const VARIANTS: StatusHintVariant[] = [
  'primary',
  'success',
  'info',
  'warning',
  'destructive',
  'neutral',
]

const slot = (name: StatusHintSlot) =>
  document.querySelector<HTMLElement>(`[data-slot="${name}"]`)

const mouseEvent = (type: string, init: MouseEventInit) =>
  Object.assign(new MouseEvent(type, init), { pointerType: 'mouse' })

const renderHint = (props: Partial<StatusHintProps> = {}) =>
  render(
    <StatusHint
      label="Out of date"
      description="Updated 65 days ago"
      title="This page may be out of date"
      {...props}
    >
      Check the history before you rely on it.
    </StatusHint>
  )

describe('components/StatusHint', () => {
  describe('without more to show', () => {
    it('renders plain text and not a button', () => {
      render(<StatusHint label="Synced" description="Just now" />)
      expect(screen.queryByRole('button')).not.toBeInTheDocument()
      expect(slot('text')).toHaveTextContent('Synced Just now')
      expect(slot('indicator')).toBeNull()
    })

    it('has no hover or focus styles', () => {
      render(<StatusHint label="Synced" data-testid="hint" />)
      expect(screen.getByTestId('hint').className).not.toMatch(
        /hover:|active:|cursor-pointer|focus-visible/
      )
    })

    it('leaves the description out when there is none', () => {
      render(<StatusHint label="Synced" />)
      expect(slot('description')).toBeNull()
    })
  })

  describe('opening', () => {
    it('opens and closes the popover on click', async () => {
      const onOpenChange = jest.fn()
      renderHint({ onOpenChange })
      const trigger = screen.getByRole('button')
      expect(trigger).toHaveAttribute('type', 'button')
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

      await userEvent.click(trigger)
      expect(screen.getByRole('dialog')).toHaveTextContent(
        'Check the history before you rely on it.'
      )
      expect(slot('indicator')).toHaveClass('rotate-180')

      await userEvent.click(trigger)
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(slot('indicator')).not.toHaveClass('rotate-180')
      expect(onOpenChange.mock.calls).toEqual([[true], [false]])
    })

    it('starts open with defaultOpen', () => {
      renderHint({ defaultOpen: true })
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('opens with only a title', () => {
      render(<StatusHint label="Beta" title="Still changing" defaultOpen />)
      expect(screen.getByRole('dialog')).toHaveTextContent('Still changing')
      expect(slot('content')).toBeNull()
    })

    it('stays closed when controlled and the parent keeps it closed', async () => {
      const onOpenChange = jest.fn()
      renderHint({ open: false, onOpenChange })
      await userEvent.click(screen.getByRole('button'))
      expect(onOpenChange).toHaveBeenCalledWith(true)
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    it('follows the open prop', async () => {
      const Controlled = () => {
        const [isOpen, setIsOpen] = useState(false)
        return (
          <StatusHint label="Beta" open={isOpen} onOpenChange={setIsOpen}>
            Still changing
          </StatusHint>
        )
      }
      render(<Controlled />)
      await userEvent.click(screen.getByRole('button'))
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('keeps an onClick of its own', async () => {
      const onClick = jest.fn()
      renderHint({ onClick })
      await userEvent.click(screen.getByRole('button'))
      expect(onClick).toHaveBeenCalledTimes(1)
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it.each([
      ['hover', true],
      ['click', false],
    ] as const)(
      'with openOn %s, resting the mouse on it opens the popover: %s',
      (openOn, isOpened) => {
        jest.useFakeTimers()
        renderHint({ openOn })
        fireEvent(
          screen.getByRole('button'),
          mouseEvent('pointerover', { bubbles: true })
        )
        act(() => {
          jest.runOnlyPendingTimers()
        })
        expect(screen.queryAllByRole('dialog')).toHaveLength(isOpened ? 1 : 0)
        jest.useRealTimers()
      }
    )
  })

  describe('icon', () => {
    it.each(VARIANTS)('shows an icon for %s', variant => {
      render(<StatusHint label="Status" variant={variant} />)
      expect(slot('icon')?.querySelector('svg')).toBeInTheDocument()
    })

    it('uses a custom icon', () => {
      render(<StatusHint label="Beta" icon={<i data-testid="flask" />} />)
      expect(slot('icon')).toContainElement(screen.getByTestId('flask'))
    })

    it('hides the icon with false', () => {
      render(<StatusHint label="Beta" icon={false} />)
      expect(slot('icon')).toBeNull()
    })
  })

  describe('customizing', () => {
    const SLOTS: StatusHintSlot[] = [
      'icon',
      'text',
      'label',
      'description',
      'indicator',
      'popover',
      'title',
      'content',
    ]

    it.each(SLOTS)('puts classNames.%s on its part', name => {
      renderHint({ defaultOpen: true, classNames: { [name]: 'custom-part' } })
      expect(slot(name)).toHaveClass('custom-part')
      expect(document.querySelectorAll('.custom-part')).toHaveLength(1)
    })

    it.each([
      ['icon', 'text-ds-info', 'text-(--fill-ds-icon-warning)'],
      ['text', 'gap-x-3', 'gap-x-1.5'],
      ['label', 'font-normal', 'font-semibold'],
      ['description', 'font-bold', 'font-normal'],
      ['indicator', 'rotate-90', 'rotate-180'],
      ['popover', 'w-96', 'w-80'],
      ['popover', 'bg-ds-warning', 'bg-ds-elevation-surface'],
      ['popover', 'rounded-none', 'rounded-xl'],
      ['title', 'text-ds-heading-sm', 'text-ds-label-md'],
      ['content', 'break-all', 'wrap-break-word'],
    ] as const)(
      'lets classNames.%s %s replace %s',
      (name, className, replaced) => {
        renderHint({
          variant: 'warning',
          defaultOpen: true,
          classNames: { [name]: className },
        })
        expect(slot(name)).toHaveClass(className)
        if (name !== 'content') expect(slot(name)).not.toHaveClass(replaced)
      }
    )

    it.each(VARIANTS)(
      'lets className replace the surface and every state of %s',
      variant => {
        const className =
          'bg-ds-neutral-bold text-ds-inverse rounded-full p-3 hover:bg-ds-info active:bg-ds-info focus-visible:outline-4'
        renderHint({ variant, className })
        const backgrounds = Array.from(
          screen.getByRole('button').classList
        ).filter(name => /(^|:)bg-/.test(name))
        expect(backgrounds.sort()).toEqual([
          'active:bg-ds-info',
          'bg-ds-neutral-bold',
          'hover:bg-ds-info',
        ])
        expect(screen.getByRole('button')).toHaveClass(...className.split(' '))
        expect(screen.getByRole('button')).not.toHaveClass(
          'text-ds-default',
          'rounded-md',
          'focus-visible:outline-2'
        )
      }
    )

    it('lets parts inherit a text color set on the root', () => {
      renderHint({ className: 'text-ds-info' })
      const inherited: StatusHintSlot[] = ['label', 'description', 'indicator']
      inherited.forEach(name =>
        expect(slot(name)?.className).not.toMatch(/text-ds-(default|subtle)/)
      )
    })

    it('forwards the ref and extra attributes to the button', () => {
      const ref = createRef<HTMLElement>()
      renderHint({ ref, id: 'freshness' } as Partial<StatusHintProps>)
      expect(ref.current).toBe(screen.getByRole('button'))
      expect(ref.current).toHaveAttribute('id', 'freshness')
    })

    it('forwards the ref and extra attributes to the text', () => {
      const ref = createRef<HTMLElement>()
      render(<StatusHint ref={ref} id="sync" label="Synced" />)
      expect(ref.current).toBe(document.getElementById('sync'))
    })
  })

  describe('popover size', () => {
    it.each([
      [undefined, 'w-80'],
      ['sm', 'w-60'],
      ['md', 'w-80'],
      ['lg', 'w-96'],
    ] as const)('with popoverSize %s it uses %s', (popoverSize, width) => {
      renderHint({ popoverSize, defaultOpen: true })
      expect(slot('popover')).toHaveClass(width)
    })

    it('lets a width class win over popoverSize', () => {
      renderHint({
        popoverSize: 'lg',
        defaultOpen: true,
        classNames: { popover: 'w-40' },
      })
      expect(slot('popover')).toHaveClass('w-40')
      expect(slot('popover')).not.toHaveClass('w-96')
    })
  })

  describe('appearance', () => {
    it('has no surface when plain', () => {
      renderHint({ appearance: 'plain', variant: 'warning' })
      const trigger = screen.getByRole('button')
      expect(trigger).not.toHaveClass('bg-ds-warning')
      expect(trigger).toHaveClass('px-1', 'hover:bg-ds-neutral-subtle-hovered')
      expect(slot('description')).toHaveClass('text-ds-subtle')
    })
  })
})
