import { act, fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import Drawer from '@/components/drawer'
import { axe } from '@/test-utils/axe'

jest.setTimeout(20000)

const nextFrames = () =>
  act(
    () =>
      new Promise(resolve =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve(null)))
      )
  )

const Harness = ({ modal = true }: { modal?: boolean }) => {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Open filters
      </button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Filters"
        modal={modal}
        duration={0}
      >
        <input aria-label="Search" />
        <button type="button">Apply</button>
      </Drawer>
    </>
  )
}

describe('components/drawer accessibility', () => {
  it('has no violations for an open drawer', async () => {
    render(
      <Drawer open onClose={jest.fn()} title="Invoice details">
        Invoice details
      </Drawer>
    )
    expect(await axe(document.body)).toHaveNoViolations()
  })

  it('names the drawer by its title heading', () => {
    render(
      <Drawer open onClose={jest.fn()} title="Invoice details">
        Body
      </Drawer>
    )
    expect(
      screen.getByRole('dialog', { name: 'Invoice details' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Invoice details' })
    ).toBeInTheDocument()
  })

  it('takes a name from aria-label when there is no title', async () => {
    render(
      <Drawer
        open
        onClose={jest.fn()}
        showCloseButton={false}
        aria-label="Cart"
      >
        Body
      </Drawer>
    )
    expect(screen.getByRole('dialog', { name: 'Cart' })).toBeInTheDocument()
    expect(await axe(document.body)).toHaveNoViolations()
  })

  it('moves focus in, keeps Tab inside and returns focus on close', async () => {
    render(<Harness />)
    const trigger = screen.getByRole('button', { name: 'Open filters' })
    trigger.focus()
    fireEvent.click(trigger)
    await nextFrames()
    const close = screen.getByRole('button', { name: 'Close drawer' })
    expect(close).toHaveFocus()

    const apply = screen.getByRole('button', { name: 'Apply' })
    apply.focus()
    fireEvent.keyDown(apply, { key: 'Tab' })
    expect(close).toHaveFocus()
    fireEvent.keyDown(close, { key: 'Tab', shiftKey: true })
    expect(apply).toHaveFocus()

    fireEvent.keyDown(document, { key: 'Escape' })
    await nextFrames()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('leaves focus alone for a drawer that is not modal', async () => {
    render(<Harness modal={false} />)
    const trigger = screen.getByRole('button', { name: 'Open filters' })
    trigger.focus()
    fireEvent.click(trigger)
    await nextFrames()
    expect(trigger).toHaveFocus()
  })

  it('ignores Escape while closed', () => {
    const onClose = jest.fn()
    render(
      <Drawer open={false} onClose={onClose} title="Filters">
        Body
      </Drawer>
    )
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onClose).not.toHaveBeenCalled()
  })
})
