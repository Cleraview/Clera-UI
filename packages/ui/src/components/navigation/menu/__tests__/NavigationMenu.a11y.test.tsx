import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import {
  NavigationMenu,
  NavigationMenuDrawer,
  NavigationMenuToggle,
} from '@/components/navigation/menu'
import { axe } from '@test-utils/axe'
import {
  items,
  megaItems,
  soonItems,
} from '@/components/navigation/menu/__stories__/navigationMenuItems'
import { stubResizeObserver } from '@test-utils/resizeObserver'

stubResizeObserver()

jest.setTimeout(20000)

const settleDrawer = () =>
  act(
    () =>
      new Promise(resolve =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      )
  )

describe('components/navigation-menu accessibility', () => {
  it('has no violations when closed', async () => {
    const { container } = render(
      <NavigationMenu
        aria-label="Main"
        items={items}
        activeHref="/foundations/"
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations with a section open', async () => {
    const { container } = render(
      <NavigationMenu aria-label="Main" items={items} />
    )
    const trigger = screen.getByRole('button', { name: /Components/ })
    fireEvent.click(trigger)
    await waitFor(() =>
      expect(
        trigger.parentElement?.querySelector('[tabindex="0"]')
      ).toHaveAttribute('aria-hidden', 'false')
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('exposes triggers as buttons that control their panel', () => {
    render(<NavigationMenu aria-label="Main" items={items} />)
    const trigger = screen.getByRole('button', { name: /Components/ })
    fireEvent.click(trigger)
    const panel = document.getElementById(
      trigger.getAttribute('aria-controls') ?? ''
    )
    expect(panel).toBeInTheDocument()
  })

  it('does not hide the tab stop after an open trigger', async () => {
    render(<NavigationMenu aria-label="Main" items={items} />)
    const trigger = screen.getByRole('button', { name: /Components/ })
    fireEvent.click(trigger)
    const proxy = trigger.parentElement?.querySelector('[tabindex="0"]')
    expect(proxy).toBeInTheDocument()
    await waitFor(() => expect(proxy).toHaveAttribute('aria-hidden', 'false'))
  })

  it('names cards by their title and description', () => {
    render(<NavigationMenu aria-label="Main" items={items} />)
    fireEvent.click(screen.getByRole('button', { name: /Components/ }))
    expect(
      screen.getByRole('link', { name: 'Button Trigger an action.' })
    ).toBeInTheDocument()
  })

  it('has no violations with a mega section open', async () => {
    const { container } = render(
      <NavigationMenu aria-label="Main" items={megaItems} layout="mega" />
    )
    const trigger = screen.getByRole('button', { name: /Components/ })
    fireEvent.click(trigger)
    await waitFor(() =>
      expect(
        trigger.parentElement?.querySelector('[tabindex="0"]')
      ).toHaveAttribute('aria-hidden', 'false')
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations with a contained mega section open', async () => {
    const { container } = render(
      <NavigationMenu
        aria-label="Main"
        items={megaItems}
        layout="mega"
        fullWidth={false}
      />
    )
    const trigger = screen.getByRole('button', { name: /Components/ })
    fireEvent.click(trigger)
    await waitFor(() =>
      expect(
        trigger.parentElement?.querySelector('[tabindex="0"]')
      ).toHaveAttribute('aria-hidden', 'false')
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations with entries that have no page', async () => {
    const { container } = render(
      <NavigationMenu aria-label="Main" items={soonItems} layout="mega" />
    )
    const trigger = screen.getByRole('button', { name: /Clera AI/ })
    fireEvent.click(trigger)
    await waitFor(() =>
      expect(
        trigger.parentElement?.querySelector('[tabindex="0"]')
      ).toHaveAttribute('aria-hidden', 'false')
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations for a drawer with entries that have no page', async () => {
    render(
      <NavigationMenuDrawer
        open
        onClose={jest.fn()}
        items={soonItems}
        duration={0}
      />
    )
    await settleDrawer()
    expect(await axe(document.body)).toHaveNoViolations()
  })

  it('has no violations for the open drawer', async () => {
    render(
      <NavigationMenuDrawer
        open
        onClose={jest.fn()}
        items={items}
        duration={0}
      />
    )
    await settleDrawer()
    expect(await axe(document.body)).toHaveNoViolations()
  })

  it('has no violations for the top level drawer with a footer', async () => {
    render(
      <NavigationMenuDrawer
        open
        onClose={jest.fn()}
        items={megaItems}
        depth="top"
        duration={0}
        footer={<a href="/start/">Get started</a>}
      />
    )
    await settleDrawer()
    expect(await axe(document.body)).toHaveNoViolations()
  })

  it('has no violations for the toggle open and closed', async () => {
    const view = (open: boolean) => (
      <>
        <NavigationMenuToggle open={open} aria-controls="menu" />
        <nav id="menu" aria-label="Mobile" hidden={!open} />
      </>
    )
    const { container, rerender } = render(view(false))
    expect(await axe(container)).toHaveNoViolations()
    rerender(view(true))
    expect(await axe(container)).toHaveNoViolations()
  })
})
