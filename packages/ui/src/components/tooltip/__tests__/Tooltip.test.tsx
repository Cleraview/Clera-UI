import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Popover } from '@/components/popover'
import { Tooltip } from '../Tooltip'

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

const content = () =>
  document.querySelector('[data-radix-popper-content-wrapper] > div')

describe('Tooltip', () => {
  it('shows its content on hover', async () => {
    render(
      <Tooltip content="Saved">
        <button type="button">Save</button>
      </Tooltip>
    )
    await userEvent.hover(screen.getByRole('button', { name: 'Save' }))
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Saved')
  })

  it('uses inverted colors that flip with the page theme', async () => {
    const { rerender } = render(
      <Tooltip content="Saved" open>
        <button type="button">Save</button>
      </Tooltip>
    )
    expect(content()).toHaveClass('bg-ds-neutral-bold', 'text-ds-inverse')
    expect(content().className).not.toMatch(/dark:/)
    rerender(
      <Tooltip content="Saved" open theme="light">
        <button type="button">Save</button>
      </Tooltip>
    )
    expect(content()).toHaveClass('bg-ds-neutral', 'text-ds-default')
  })

  it('passes extra props and its ref to the trigger', () => {
    const ref = createRef<HTMLElement>()
    render(
      <Tooltip content="Saved" ref={ref} data-testid="trigger" aria-haspopup>
        <button type="button">Save</button>
      </Tooltip>
    )
    const button = screen.getByRole('button', { name: 'Save' })
    expect(ref.current).toBe(button)
    expect(button).toHaveAttribute('data-testid', 'trigger')
    expect(button).toHaveAttribute('aria-haspopup', 'true')
  })

  it('can be the trigger of a popover', async () => {
    render(
      <Popover
        aria-label="Details"
        trigger={
          <Tooltip content="More info">
            <button type="button">Info</button>
          </Tooltip>
        }
      >
        Details
      </Popover>
    )
    const button = screen.getByRole('button', { name: 'Info' })
    await userEvent.hover(button)
    expect(await screen.findByRole('tooltip')).toHaveTextContent('More info')
    await userEvent.click(button)
    expect(
      await screen.findByRole('dialog', { name: 'Details' })
    ).toBeInTheDocument()
    expect(button).toHaveAttribute('aria-expanded', 'true')
  })
})
