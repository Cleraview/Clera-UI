import { act, render, screen } from '@testing-library/react'
import userEventLib from '@testing-library/user-event'
import { Dropdown } from '..'

jest.setTimeout(20000)

const userEvent = userEventLib.setup({ delay: null })

const renderMenu = (onCheckedChange: jest.Mock, checked = false) =>
  render(
    <Dropdown
      trigger={<button type="button">Open</button>}
      items={[
        { type: 'checkbox', label: 'Show grid', checked, onCheckedChange },
      ]}
    />
  )

describe('components/Dropdown', () => {
  it('calls onCheckedChange once per click on a checkbox item', async () => {
    const onCheckedChange = jest.fn()
    renderMenu(onCheckedChange)
    await userEvent.click(screen.getByRole('button', { name: 'Open' }))
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Show grid' })
    )
    expect(onCheckedChange).toHaveBeenCalledTimes(1)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
  })

  it('calls onCheckedChange once when a checkbox item is picked with the keyboard', async () => {
    const onCheckedChange = jest.fn()
    renderMenu(onCheckedChange, true)
    await userEvent.click(screen.getByRole('button', { name: 'Open' }))
    const item = await screen.findByRole('menuitemcheckbox', {
      name: 'Show grid',
    })
    act(() => item.focus())
    await userEvent.keyboard('{Enter}')
    expect(onCheckedChange).toHaveBeenCalledTimes(1)
    expect(onCheckedChange).toHaveBeenCalledWith(false)
  })

  it('still reports checkbox picks through onSelect when there is no onCheckedChange', async () => {
    const onSelect = jest.fn()
    render(
      <Dropdown
        trigger={<button type="button">Open</button>}
        onSelect={onSelect}
        items={[{ type: 'checkbox', label: 'Show grid', value: 'grid' }]}
      />
    )
    await userEvent.click(screen.getByRole('button', { name: 'Open' }))
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Show grid' })
    )
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenCalledWith('grid', expect.anything())
  })

  it('toggles a checkbox and keeps the menu open when closeOnSelect is off', async () => {
    const onCheckedChange = jest.fn()
    render(
      <Dropdown
        closeOnSelect={false}
        trigger={<button type="button">Open</button>}
        items={[
          {
            type: 'checkbox',
            label: 'Show grid',
            checked: false,
            onCheckedChange,
          },
        ]}
      />
    )
    await userEvent.click(screen.getByRole('button', { name: 'Open' }))
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Show grid' })
    )
    expect(onCheckedChange).toHaveBeenCalledTimes(1)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole('menu')).toBeInTheDocument()
  })

  it('goes back from a submenu with a named back menu item', async () => {
    render(
      <Dropdown
        trigger={<button type="button">Open</button>}
        items={[
          { label: 'Settings', children: [{ label: 'Profile' }] },
          { label: 'Help' },
        ]}
      />
    )
    await userEvent.click(screen.getByRole('button', { name: 'Open' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Settings' })
    )
    expect(
      await screen.findByRole('menuitem', { name: 'Profile' })
    ).toBeInTheDocument()
    await userEvent.click(screen.getByRole('menuitem', { name: 'Back' }))
    expect(
      await screen.findByRole('menuitem', { name: 'Help' })
    ).toBeInTheDocument()
    expect(screen.getByRole('menu')).toBeInTheDocument()
  })

  it('colors shortcuts with the subtle text token instead of opacity', async () => {
    render(
      <Dropdown
        trigger={<button type="button">Open</button>}
        items={[{ label: 'Save', shortcut: '⌘S' }]}
      />
    )
    await userEvent.click(screen.getByRole('button', { name: 'Open' }))
    const shortcut = await screen.findByText('⌘S')
    expect(shortcut).toHaveClass('text-ds-subtle')
    expect(shortcut.className).not.toMatch(/opacity-/)
  })
})
