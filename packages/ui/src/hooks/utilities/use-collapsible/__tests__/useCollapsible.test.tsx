import { useState } from 'react'
import { act, render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useCollapsible, type UseCollapsibleOptions } from '..'

const Disclosure = (options: UseCollapsibleOptions) => {
  const { triggerProps, regionProps } = useCollapsible(options)
  return (
    <>
      <button type="button" {...triggerProps}>
        Details
      </button>
      <div {...regionProps}>Shipping takes two days.</div>
    </>
  )
}

const trigger = () => screen.getByRole('button', { name: 'Details' })
const region = () => screen.getByText('Shipping takes two days.')

describe('useCollapsible', () => {
  it('starts closed and links the trigger to the region', () => {
    render(<Disclosure />)
    expect(trigger()).toHaveAttribute('aria-expanded', 'false')
    expect(trigger()).toHaveAttribute('aria-controls', region().id)
    expect(region()).toHaveAttribute('inert')
    expect(region()).toHaveAttribute('data-state', 'closed')
    expect(trigger()).toHaveAttribute('data-collapsible-trigger')
  })

  it('opens and closes when the trigger is clicked', async () => {
    render(<Disclosure />)
    await userEvent.click(trigger())
    expect(trigger()).toHaveAttribute('aria-expanded', 'true')
    expect(region()).not.toHaveAttribute('inert')
    expect(region()).toHaveAttribute('data-state', 'open')
    await userEvent.click(trigger())
    expect(trigger()).toHaveAttribute('aria-expanded', 'false')
  })

  it('starts open with defaultOpen', () => {
    render(<Disclosure defaultOpen />)
    expect(trigger()).toHaveAttribute('aria-expanded', 'true')
  })

  it('follows open and reports changes with onOpenChange', async () => {
    const onOpenChange = jest.fn()
    const Controlled = () => {
      const [open, setOpen] = useState(false)
      return (
        <Disclosure
          open={open}
          onOpenChange={next => {
            onOpenChange(next)
            setOpen(next)
          }}
        />
      )
    }
    render(<Controlled />)
    await userEvent.click(trigger())
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(trigger()).toHaveAttribute('aria-expanded', 'true')
  })

  it('stays as it is when open is set and nothing updates it', async () => {
    render(<Disclosure open={false} />)
    await userEvent.click(trigger())
    expect(trigger()).toHaveAttribute('aria-expanded', 'false')
  })

  it('does not toggle when disabled', async () => {
    render(<Disclosure disabled />)
    expect(trigger()).toBeDisabled()
    await userEvent.click(trigger())
    expect(trigger()).toHaveAttribute('aria-expanded', 'false')
  })

  it('builds the ids from the id you pass', () => {
    const { result } = renderHook(() => useCollapsible({ id: 'shipping' }))
    expect(result.current.triggerId).toBe('shipping-trigger')
    expect(result.current.regionId).toBe('shipping-region')
    expect(result.current.regionProps.id).toBe('shipping-region')
  })

  it('lets setOpen open and close it from anywhere', () => {
    const { result } = renderHook(() => useCollapsible())
    act(() => result.current.setOpen(true))
    expect(result.current.isOpen).toBe(true)
    expect(result.current.state).toBe('open')
    act(() => result.current.setOpen(false))
    expect(result.current.isOpen).toBe(false)
  })

  it('toggles from code with toggle', () => {
    const { result } = renderHook(() => useCollapsible())
    act(() => result.current.toggle())
    expect(result.current.isOpen).toBe(true)
  })
})
