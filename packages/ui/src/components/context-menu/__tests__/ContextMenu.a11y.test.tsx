import { fireEvent, render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { ContextMenu } from '@/components/context-menu'

const emptyRect = { x: 0, y: 0, top: 0, right: 0, bottom: 0, left: 0 }
const originalDOMRect = globalThis.DOMRect

beforeAll(() => {
  Object.defineProperty(globalThis, 'DOMRect', {
    configurable: true,
    value: { fromRect: () => ({ ...emptyRect, width: 0, height: 0 }) },
  })
})

afterAll(() => {
  Object.defineProperty(globalThis, 'DOMRect', {
    configurable: true,
    value: originalDOMRect,
  })
})

const openMenu = async () => {
  render(
    <ContextMenu
      trigger={<div>Canvas</div>}
      items={[
        { label: 'Back', shortcut: '⌘[', value: 'back' },
        { label: 'Forward', shortcut: '⌘]', disabled: true, value: 'forward' },
      ]}
    />
  )
  fireEvent.contextMenu(screen.getByText('Canvas'))
  return screen.findByRole('menu')
}

describe('components/context-menu accessibility', () => {
  it('has no violations with shortcuts and a disabled item', async () => {
    const menu = await openMenu()
    expect(await axe(menu)).toHaveNoViolations()
    expect(screen.getByRole('menuitem', { name: /Forward/ })).toHaveAttribute(
      'aria-disabled',
      'true'
    )
  })

  it('colors shortcuts with the subtle text token instead of opacity', async () => {
    await openMenu()
    const shortcut = screen.getByText('⌘[')
    expect(shortcut).toHaveClass('text-ds-subtle')
    expect(shortcut.className).not.toMatch(/opacity-/)
  })
})
