import { createRef, useState } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Banner } from '@/components/banner'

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

const slot = (container: HTMLElement, name: string) =>
  container.querySelector(`[data-slot="${name}"]`) as HTMLElement

describe('components/Banner', () => {
  describe('alignment', () => {
    it('centers the icon, action and close button when only a title is set', () => {
      const { container } = render(
        <Banner title="Saved" action={<button>Undo</button>} closable />
      )
      expect(slot(container, 'icon')).toHaveClass('self-center')
      expect(slot(container, 'action')).toHaveClass('self-center')
      expect(slot(container, 'close')).toHaveClass('self-center')
    })

    it('centers the sides when only a description is set', () => {
      const { container } = render(
        <Banner title="" description="Only text" closable />
      )
      expect(slot(container, 'title')).toBeNull()
      expect(slot(container, 'icon')).toHaveClass('self-center')
      expect(slot(container, 'close')).toHaveClass('self-center')
    })

    it('aligns the sides to the start when title and description are set', () => {
      const { container } = render(
        <Banner
          title="Heads up"
          description="More detail"
          action={<button>Fix</button>}
          closable
        />
      )
      expect(slot(container, 'icon')).toHaveClass('self-start')
      expect(slot(container, 'action')).toHaveClass('self-start')
      expect(slot(container, 'close')).toHaveClass('self-start')
    })
  })

  describe('icon', () => {
    it('shows the icon for the variant when no icon is passed', () => {
      const { container } = render(<Banner variant="success" title="Saved" />)
      expect(slot(container, 'icon').querySelector('svg')).toBeInTheDocument()
    })

    it('shows no icon when icon is false', () => {
      const { container } = render(<Banner icon={false} title="Saved" />)
      expect(slot(container, 'icon')).toBeNull()
    })

    it('renders any element passed as the icon', () => {
      render(
        <Banner title="New comment" icon={<img alt="" src="/avatar.png" />} />
      )
      expect(screen.getByRole('status').querySelector('img')).toHaveAttribute(
        'src',
        '/avatar.png'
      )
    })

    it('hides the icon from screen readers unless it has a label', () => {
      const { container, rerender } = render(<Banner title="Saved" />)
      expect(slot(container, 'icon')).toHaveAttribute('aria-hidden', 'true')
      rerender(<Banner title="Saved" iconLabel="Success" />)
      expect(slot(container, 'icon')).not.toHaveAttribute('aria-hidden')
      expect(screen.getByRole('img', { name: 'Success' })).toBeInTheDocument()
    })
  })

  describe('actions', () => {
    it('lets a side action wrap below the text instead of squeezing it', () => {
      const { container } = render(
        <Banner
          title="Storage almost full"
          action={
            <>
              <button>Upgrade</button>
              <button>Manage files</button>
            </>
          }
        />
      )
      const action = slot(container, 'action')
      expect(action).toHaveClass('flex-wrap', 'min-w-0')
      expect(action).not.toHaveClass('shrink-0')
      expect(slot(container, 'content')).toHaveClass('grow', 'basis-40')
      expect(action?.parentElement).toBe(
        slot(container, 'content')?.parentElement
      )
      expect(action?.parentElement).toHaveClass('flex-wrap')
    })
  })

  describe('title', () => {
    it('wraps the title by default', () => {
      const { container } = render(<Banner title="A very long title" />)
      expect(slot(container, 'title')).not.toHaveClass('truncate')
      expect(slot(container, 'title')).not.toHaveAttribute('title')
    })

    it('cuts the title and exposes the full text when truncate is set', () => {
      const { container } = render(
        <Banner title="A very long title" description="Wraps" truncate />
      )
      expect(slot(container, 'title')).toHaveClass('truncate')
      expect(slot(container, 'title')).toHaveAttribute(
        'title',
        'A very long title'
      )
      expect(slot(container, 'description')).not.toHaveClass('truncate')
    })
  })

  describe('role', () => {
    it.each([
      ['destructive', 'alert'],
      ['warning', 'alert'],
      ['primary', 'status'],
      ['success', 'status'],
      ['light', 'status'],
    ] as const)('uses the %s variant to pick role %s', (variant, role) => {
      render(<Banner variant={variant} title="Message" />)
      expect(screen.getByRole(role)).toHaveTextContent('Message')
    })

    it('lets an explicit role win over the variant', () => {
      render(<Banner variant="destructive" role="note" title="Message" />)
      expect(screen.getByRole('note')).toBeInTheDocument()
      expect(screen.queryByRole('alert')).toBeNull()
    })
  })

  describe('closing', () => {
    it('hides itself and reports the change when closed', () => {
      const onOpenChange = jest.fn()
      render(<Banner title="Bye" closable onOpenChange={onOpenChange} />)
      fireEvent.click(screen.getByRole('button', { name: 'Close' }))
      expect(onOpenChange).toHaveBeenCalledWith(false)
      expect(screen.queryByRole('status')).toBeNull()
    })

    it('starts hidden with defaultOpen false', () => {
      render(<Banner title="Later" defaultOpen={false} />)
      expect(screen.queryByRole('status')).toBeNull()
    })

    it('stays open when controlled and the parent keeps it open', () => {
      const onOpenChange = jest.fn()
      render(<Banner title="Kept" closable open onOpenChange={onOpenChange} />)
      fireEvent.click(screen.getByRole('button', { name: 'Close' }))
      expect(onOpenChange).toHaveBeenCalledWith(false)
      expect(screen.getByRole('status')).toHaveTextContent('Kept')
    })

    it('uses the label and icon from the closable object', () => {
      render(
        <Banner
          title="Storage"
          closable={{
            label: 'Dismiss storage warning',
            icon: <svg data-testid="close-icon" />,
          }}
        />
      )
      expect(
        screen.getByRole('button', { name: 'Dismiss storage warning' })
      ).toContainElement(screen.getByTestId('close-icon'))
    })

    it('moves focus to the next focusable element after closing', () => {
      render(
        <>
          <button>Before</button>
          <Banner title="Bye" closable />
          <button>After</button>
        </>
      )
      const close = screen.getByRole('button', { name: 'Close' })
      act(() => close.focus())
      fireEvent.click(close)
      expect(screen.getByRole('button', { name: 'After' })).toHaveFocus()
    })

    it('moves focus to the previous focusable element when nothing follows', () => {
      render(
        <>
          <button>Before</button>
          <Banner title="Bye" closable />
        </>
      )
      const close = screen.getByRole('button', { name: 'Close' })
      act(() => close.focus())
      fireEvent.click(close)
      expect(screen.getByRole('button', { name: 'Before' })).toHaveFocus()
    })

    it('moves focus on when the parent removes a controlled banner', () => {
      const RemovableBanner = () => {
        const [isShown, setIsShown] = useState(true)
        return (
          <>
            {isShown && (
              <Banner
                title="Bye"
                closable
                open
                onOpenChange={() => setIsShown(false)}
              />
            )}
            <button>After</button>
          </>
        )
      }
      render(<RemovableBanner />)
      const close = screen.getByRole('button', { name: 'Close' })
      act(() => close.focus())
      fireEvent.click(close)
      expect(screen.getByRole('button', { name: 'After' })).toHaveFocus()
    })
  })

  describe('customizing', () => {
    it('adds classNames to each part', () => {
      const { container } = render(
        <Banner
          title="Styled"
          description="Detail"
          action={<button>Go</button>}
          closable
          classNames={{
            icon: 'custom-icon',
            content: 'custom-content',
            title: 'custom-title',
            description: 'custom-description',
            action: 'custom-action',
            close: 'custom-close',
          }}
        />
      )
      expect(slot(container, 'icon')).toHaveClass('custom-icon')
      expect(slot(container, 'content')).toHaveClass('custom-content')
      expect(slot(container, 'title')).toHaveClass('custom-title')
      expect(slot(container, 'description')).toHaveClass('custom-description')
      expect(slot(container, 'action')).toHaveClass('custom-action')
      expect(slot(container, 'close')).toHaveClass('custom-close')
    })

    it.each([
      'primary',
      'secondary',
      'success',
      'info',
      'warning',
      'destructive',
      'light',
    ] as const)(
      'lets classNames restyle every part of a %s banner',
      variant => {
        const parts = [
          ['icon', 'self-end text-3xl', ['self-start', 'text-lg']],
          ['main', 'gap-x-8', ['gap-x-2']],
          ['content', 'gap-6', ['gap-0.5']],
          ['title', 'font-normal', ['font-semibold']],
          [
            'description',
            'font-bold text-ds-link',
            ['font-normal', 'text-ds-inverse', 'text-ds-subtle'],
          ],
          ['action', 'gap-6 self-end', ['gap-2', 'self-start']],
          [
            'close',
            'text-ds-subtlest hover:bg-ds-neutral',
            ['text-current', 'hover:bg-current/10'],
          ],
        ] as const
        const { container } = render(
          <Banner
            variant={variant}
            title="Storage"
            description="Almost full"
            action={<button>Manage</button>}
            closable
            classNames={Object.fromEntries(
              parts.map(([name, className]) => [name, className])
            )}
          />
        )
        parts.forEach(([name, className, replacedClasses]) => {
          const part = slot(container, name)
          expect(part).toHaveClass(...className.split(' '))
          replacedClasses.forEach(replaced =>
            expect(part).not.toHaveClass(replaced)
          )
        })
      }
    )

    it('lets consumer classes replace the surface, spacing and corners', () => {
      const { container } = render(
        <Banner title="Storage" className="rounded-xl bg-ds-neutral p-6" />
      )
      const root = container.firstChild
      expect(root).toHaveClass('rounded-xl', 'bg-ds-neutral', 'p-6')
      expect(root).not.toHaveClass('bg-ds-primary-bold')
      expect(root).not.toHaveClass('p-2.5')
      expect(root).not.toHaveClass('rounded-none')
    })

    it('lets a text color class replace the close button color', () => {
      const { container } = render(
        <Banner
          title="Storage"
          closable
          classNames={{ close: 'text-ds-danger' }}
        />
      )
      const close = slot(container, 'close')
      expect(close).toHaveClass('text-ds-danger')
      expect(close).not.toHaveClass('text-current')
      expect(close).not.toHaveClass('text-current!')
    })

    it('forwards the ref and extra attributes to the root', () => {
      const ref = createRef<HTMLDivElement>()
      render(
        <Banner ref={ref} id="storage" data-testid="storage" title="Storage" />
      )
      expect(ref.current).toBe(screen.getByTestId('storage'))
      expect(ref.current).toHaveAttribute('id', 'storage')
    })
  })

  describe('layout', () => {
    it('fills the row with square corners', () => {
      render(<Banner title="Saved" />)
      expect(screen.getByRole('status')).toHaveClass('w-full', 'rounded-none')
    })
    it('lets a consumer width class win', () => {
      render(<Banner title="Saved" className="w-96" />)
      expect(screen.getByRole('status')).toHaveClass('w-96')
      expect(screen.getByRole('status')).not.toHaveClass('w-fit')
    })

    it('puts the title and description on one row with layout inline', () => {
      const { container } = render(
        <Banner title="Heads up" description="Read this" layout="inline" />
      )
      expect(slot(container, 'content')).toHaveClass('flex-row')
    })

    it('stacks the title and description by default', () => {
      const { container } = render(
        <Banner title="Heads up" description="Read this" />
      )
      expect(slot(container, 'content')).toHaveClass('flex-col')
    })

    it('centers the content with align center', () => {
      const { container } = render(<Banner title="Heads up" align="center" />)
      expect(container.firstChild).toHaveClass('justify-center')
      expect(slot(container, 'content')).toHaveClass('text-center')
    })
  })

  describe('tooltips', () => {
    it('shows the close label in a tooltip by default', async () => {
      render(<Banner title="Saved" closable />)
      await userEvent.hover(screen.getByRole('button', { name: 'Close' }))
      expect(await screen.findByRole('tooltip')).toHaveTextContent('Close')
    })

    it('shows a custom tooltip for the close button', async () => {
      render(
        <Banner
          title="Saved"
          closable={{ label: 'Dismiss notice', tooltip: 'Hide until tomorrow' }}
        />
      )
      await userEvent.hover(
        screen.getByRole('button', { name: 'Dismiss notice' })
      )
      expect(await screen.findByRole('tooltip')).toHaveTextContent(
        'Hide until tomorrow'
      )
    })

    it('leaves the tooltip out with tooltip false', async () => {
      render(<Banner title="Saved" closable={{ tooltip: false }} />)
      await userEvent.hover(screen.getByRole('button', { name: 'Close' }))
      expect(screen.queryByRole('tooltip')).toBeNull()
    })
  })
})
