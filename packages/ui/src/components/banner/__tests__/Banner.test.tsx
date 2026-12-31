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

    it('places the action below the text and aligns the sides to the start', () => {
      const { container } = render(
        <Banner
          title="Update ready"
          action={<button>Restart</button>}
          actionPlacement="bottom"
          closable
        />
      )
      expect(slot(container, 'content')).toContainElement(
        screen.getByRole('button', { name: 'Restart' })
      )
      expect(slot(container, 'icon')).toHaveClass('self-start')
      expect(slot(container, 'close')).toHaveClass('self-start')
    })

    it('stacks side actions vertically and aligns the sides to the start', () => {
      const { container } = render(
        <Banner
          title="Payment failed"
          action={<button>Update</button>}
          actionDirection="vertical"
        />
      )
      expect(slot(container, 'action')).toHaveClass('flex-col')
      expect(slot(container, 'icon')).toHaveClass('self-start')
    })

    it('stacks bottom actions vertically', () => {
      const { container } = render(
        <Banner
          title="Invite"
          action={<button>Send</button>}
          actionPlacement="bottom"
          actionDirection="vertical"
        />
      )
      expect(slot(container, 'action')).toHaveClass('flex-col')
      expect(slot(container, 'content')).toContainElement(
        slot(container, 'action')
      )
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
      ['outlineDestructive', 'alert'],
      ['warning', 'alert'],
      ['outlineWarning', 'alert'],
      ['primary', 'status'],
      ['success', 'status'],
      ['outlineInfo', 'status'],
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

    it('lets a token class override the default description color', () => {
      const { container } = render(
        <Banner
          variant="outlineInfo"
          description="Detail"
          classNames={{ description: 'text-ds-default' }}
        />
      )
      expect(slot(container, 'description')).toHaveClass('text-ds-default')
      expect(slot(container, 'description')).not.toHaveClass('text-ds-subtle')
    })

    it.each([
      'primary',
      'success',
      'warning',
      'info',
      'destructive',
      'outlineWarning',
      'light',
    ] as const)(
      'colors the close and collapse icons like the text in %s',
      variant => {
        const { container } = render(
          <Banner
            variant={variant}
            title="Storage"
            description="Almost full"
            closable
            collapsible
          />
        )
        const buttons = [slot(container, 'close'), slot(container, 'toggle')]
        buttons.forEach(button => {
          expect(button).toHaveClass('text-current')
          expect(button).not.toHaveClass('text-ds-default')
        })
      }
    )

    it.each([
      ['subtleSuccess', 'bg-ds-success', 'text-(--fill-ds-icon-success)'],
      ['subtleInfo', 'bg-ds-info', 'text-(--fill-ds-icon-info)'],
      ['subtleWarning', 'bg-ds-warning', 'text-(--fill-ds-icon-warning)'],
      [
        'subtleDestructive',
        'bg-ds-destructive',
        'text-(--fill-ds-icon-destructive)',
      ],
    ] as const)(
      'gives %s a tinted surface, a colored icon and default text',
      (variant, surface, iconColor) => {
        const { container } = render(
          <Banner variant={variant} title="Storage" description="Almost full" />
        )
        expect(container.firstChild).toHaveClass(surface, 'text-ds-default')
        expect(slot(container, 'icon')).toHaveClass(iconColor)
        expect(slot(container, 'description')).toHaveClass('text-ds-default')
      }
    )

    it.each([
      'primary',
      'outlineInfo',
      'subtlePrimary',
      'subtleSuccess',
      'subtleInfo',
      'subtleWarning',
      'subtleDestructive',
    ] as const)(
      'lets classNames restyle every part of a %s banner',
      variant => {
        const parts = [
          ['icon', 'self-end text-3xl', ['self-start', 'text-lg']],
          ['main', 'gap-x-8', ['gap-x-2']],
          ['content', 'gap-6', ['gap-0.5']],
          ['title', 'font-normal', ['font-semibold']],
          ['description', 'font-bold', ['font-normal']],
          ['details', 'p-6 gap-4', ['pt-2', 'gap-0.5']],
          ['action', 'gap-6 self-end', ['gap-2', 'self-start']],
          [
            'toggle',
            'text-ds-subtlest hover:bg-ds-neutral',
            ['text-current', 'hover:bg-current/10'],
          ],
          [
            'close',
            'text-ds-subtlest hover:bg-ds-neutral',
            ['text-current', 'hover:bg-current/10'],
          ],
        ] as const
        const classNames = Object.fromEntries(
          parts.map(([name, className]) => [name, className])
        )
        const { container } = render(
          <Banner
            variant={variant}
            title="Storage"
            description="Almost full"
            details="Files"
            action={<button>Manage</button>}
            collapsible
            closable
            classNames={classNames}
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

    it('lets consumer classes replace the subtle surface, spacing and icon color', () => {
      const { container } = render(
        <Banner
          variant="subtlePrimary"
          title="Storage"
          className="bg-ds-neutral p-2"
          classNames={{ icon: 'text-ds-subtle' }}
        />
      )
      const root = container.firstChild as HTMLElement
      expect(root).toHaveClass('bg-ds-neutral', 'p-2')
      expect(root.className).not.toMatch(/color-mix|p-4/)
      expect(slot(container, 'icon')).toHaveClass('text-ds-subtle')
      expect(slot(container, 'icon')?.className).not.toMatch(/fill-ds-icon/)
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
    it('sets a min width unless fullWidth is set', () => {
      const { rerender } = render(<Banner title="Saved" />)
      expect(screen.getByRole('status')).toHaveClass('min-w-64')
      rerender(<Banner title="Saved" fullWidth />)
      expect(screen.getByRole('status')).toHaveClass('w-full')
      expect(screen.getByRole('status')).not.toHaveClass('min-w-64')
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
      const { container } = render(
        <Banner title="Heads up" align="center" fullWidth />
      )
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

  describe('collapsing', () => {
    const details = (container: HTMLElement) => slot(container, 'details')
    const foldRegion = (container: HTMLElement) =>
      details(container).closest('[id]') as HTMLElement

    it('adds a toggle that hides and shows the details', async () => {
      const { container } = render(
        <Banner title="3 uploads failed" description="Retry" collapsible />
      )
      const toggle = screen.getByRole('button', { name: 'Hide details' })
      expect(toggle).toHaveAttribute('aria-expanded', 'true')
      expect(toggle).toHaveAttribute('aria-controls', foldRegion(container).id)
      expect(foldRegion(container)).toHaveClass('grid-rows-[1fr]')

      await userEvent.click(toggle)

      const collapsedToggle = screen.getByRole('button', {
        name: 'Show details',
      })
      expect(collapsedToggle).toHaveAttribute('aria-expanded', 'false')
      expect(collapsedToggle).toHaveFocus()
      expect(foldRegion(container)).toHaveClass('grid-rows-[0fr]')
      expect(foldRegion(container)).toHaveAttribute('inert')
      expect(foldRegion(container)).toHaveAttribute('aria-hidden', 'true')
    })

    it('starts collapsed with defaultExpanded false', () => {
      const { container } = render(
        <Banner
          title="Update"
          description="Notes"
          collapsible
          defaultExpanded={false}
        />
      )
      expect(screen.getByRole('button', { name: 'Show details' })).toBeVisible()
      expect(foldRegion(container)).toHaveAttribute('inert')
      expect(slot(container, 'icon')).toHaveClass('self-start')
    })

    it('folds the bottom actions with the description', () => {
      const { container } = render(
        <Banner
          title="Update"
          description="Notes"
          action={<button>Retry</button>}
          actionPlacement="bottom"
          collapsible
        />
      )
      expect(details(container)).toContainElement(slot(container, 'action'))
    })

    it('reports changes and follows the expanded prop', async () => {
      const onExpandedChange = jest.fn()
      const { container } = render(
        <Banner
          title="Update"
          description="Notes"
          collapsible
          expanded
          onExpandedChange={onExpandedChange}
        />
      )
      await userEvent.click(
        screen.getByRole('button', { name: 'Hide details' })
      )
      expect(onExpandedChange).toHaveBeenCalledWith(false)
      expect(foldRegion(container)).not.toHaveAttribute('inert')
    })

    it('uses labels, icon and tooltip setting from the collapsible object', async () => {
      render(
        <Banner
          title="Update"
          description="Notes"
          collapsible={{
            expandLabel: 'Show errors',
            collapseLabel: 'Hide errors',
            icon: <span data-testid="chevron" />,
            tooltip: false,
          }}
        />
      )
      const toggle = screen.getByRole('button', { name: 'Hide errors' })
      expect(screen.getByTestId('chevron')).toBeInTheDocument()
      await userEvent.hover(toggle)
      expect(screen.queryByRole('tooltip')).toBeNull()
    })

    it.each([
      ['there is no description', { title: 'Saved' }],
      [
        'the layout is inline',
        { title: 'Saved', description: 'Now', layout: 'inline' as const },
      ],
      ['there is no title', { description: 'Only text' }],
    ])('shows no toggle when %s', (_case, props) => {
      const { container } = render(<Banner {...props} collapsible />)
      expect(slot(container, 'toggle')).toBeNull()
      expect(slot(container, 'details')).toBeNull()
    })

    it('folds only the details and keeps the description visible', async () => {
      const { container } = render(
        <Banner
          title="Configuration changes detected"
          description="Review the changes before they take effect."
          details={
            <ul>
              <li>Rate limits modified</li>
            </ul>
          }
          action={<button>Review</button>}
          actionPlacement="bottom"
          collapsible
        />
      )
      const region = details(container)
      expect(region).toHaveTextContent('Rate limits modified')
      expect(region).not.toContainElement(slot(container, 'description'))
      expect(region).not.toContainElement(slot(container, 'action'))

      await userEvent.click(
        screen.getByRole('button', { name: 'Hide details' })
      )

      expect(foldRegion(container)).toHaveAttribute('inert')
      expect(slot(container, 'description')).toBeVisible()
      expect(screen.getByRole('button', { name: 'Review' })).toBeVisible()
      expect(slot(container, 'icon')).toHaveClass('self-start')
    })

    it('shows the details without a toggle when not collapsible', () => {
      const { container } = render(
        <Banner title="Changes" details="Rate limits modified" />
      )
      expect(details(container)).toHaveTextContent('Rate limits modified')
      expect(foldRegion(container)).not.toHaveAttribute('inert')
      expect(slot(container, 'toggle')).toBeNull()
    })

    it('can fold details under a banner with only a description', () => {
      const { container } = render(
        <Banner
          description="Two settings changed."
          details="Rate limits"
          collapsible
        />
      )
      expect(slot(container, 'toggle')).toBeInTheDocument()
    })

    it('adds classNames to the toggle and details', () => {
      const { container } = render(
        <Banner
          title="Update"
          description="Notes"
          collapsible
          classNames={{ toggle: 'custom-toggle', details: 'custom-details' }}
        />
      )
      expect(slot(container, 'toggle')).toHaveClass('custom-toggle')
      expect(details(container)).toHaveClass('custom-details')
    })
  })
})
