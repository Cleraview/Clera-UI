import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ActionBar } from '@/components/action-bar'
import type { ActionBarAction } from '@/components/action-bar'
import { axe } from '@test-utils/axe'

const ACTIONS: ActionBarAction[] = [
  { label: 'Download', icon: <svg />, onSelect: () => {} },
  { label: 'Pin', icon: <svg />, hideLabel: true, onSelect: () => {} },
  { label: 'More actions', items: ['Archive'] },
  { type: 'separator' },
  { label: 'Delete', tone: 'destructive', onSelect: () => {} },
]

const renderBar = (
  props: { count?: number; busy?: boolean; variant?: 'inverse' } = {}
) => {
  const { count = 2, ...rest } = props
  return render(
    <ActionBar
      count={count}
      total={24}
      onClear={() => {}}
      onSelectAll={() => {}}
      actions={ACTIONS}
      {...rest}
    />
  )
}

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
})

const announcer = () => document.querySelector('[data-clera-announcer]')

describe('components/action-bar accessibility', () => {
  it.each([
    ['default', {}],
    ['inverse', { variant: 'inverse' }],
    ['busy', { busy: true }],
  ] as const)('has no violations when %s', async (_name, props) => {
    const { container } = renderBar(props)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('names every button, with or without a visible label', () => {
    renderBar()
    const names = [
      'Select all 24',
      'Clear selection',
      'Download',
      'Pin',
      'More actions',
      'Delete',
    ]
    names.forEach(name =>
      expect(screen.getByRole('button', { name })).toBeInTheDocument()
    )
  })

  it('hides icons from screen readers', () => {
    const { container } = renderBar()
    container
      .querySelectorAll('svg')
      .forEach(svg =>
        expect(svg.closest('[aria-hidden="true"]')).toBeInTheDocument()
      )
  })

  it('announces changes to the count without taking focus', async () => {
    const { rerender } = renderBar({ count: 0 })
    rerender(<ActionBar count={1} onClear={() => {}} actions={ACTIONS} />)
    await waitFor(() => expect(announcer()).toHaveTextContent('1 selected'))
    expect(document.body).toHaveFocus()
  })

  it('stays quiet when the page loads with a selection', () => {
    announcer()?.replaceChildren()
    renderBar({ count: 3 })
    expect(announcer()).toBeEmptyDOMElement()
  })

  it('is one tab stop with arrow keys between the buttons', async () => {
    renderBar()
    await userEvent.tab()
    expect(screen.getByRole('button', { name: 'Select all 24' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    expect(
      screen.getByRole('button', { name: 'Clear selection' })
    ).toHaveFocus()
    await userEvent.keyboard('{End}')
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveFocus()
  })

  it('keeps buttons focusable while busy', () => {
    renderBar({ busy: true })
    screen.getAllByRole('button').forEach(button => {
      expect(button).toBeEnabled()
      expect(button).toHaveAttribute('aria-disabled', 'true')
    })
    expect(screen.getByRole('toolbar')).toHaveAttribute('aria-busy', 'true')
  })
})
