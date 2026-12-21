import { fireEvent, render, screen } from '@testing-library/react'
import { Switch } from '..'

describe('components/Switch', () => {
  it('defaults to the md size and primary variant', () => {
    render(<Switch aria-label="Notifications" />)
    const control = screen.getByRole('switch', { name: 'Notifications' })
    expect(control).toHaveClass(
      'h-5',
      'data-[state=checked]:bg-ds-primary-bold'
    )
    expect(control).toHaveAttribute('aria-checked', 'false')
  })

  it('applies the size and variant', () => {
    render(<Switch aria-label="Alerts" size="sm" variant="destructive" />)
    expect(screen.getByRole('switch', { name: 'Alerts' })).toHaveClass(
      'h-4',
      'data-[state=checked]:bg-ds-destructive-bold'
    )
  })

  it('gives the light variant a dark thumb when on', () => {
    render(<Switch aria-label="Theme" variant="light" defaultChecked />)
    const control = screen.getByRole('switch', { name: 'Theme' })
    expect(control).toHaveClass('data-[state=checked]:bg-ds-neutral')
    expect(control.lastElementChild).toHaveClass(
      'data-[state=checked]:bg-ds-neutral-bold'
    )
  })

  it('toggles on its own with defaultChecked and reports changes', () => {
    const onChange = jest.fn()
    render(<Switch aria-label="Sync" defaultChecked onChange={onChange} />)
    const control = screen.getByRole('switch', { name: 'Sync' })
    expect(control).toHaveAttribute('data-state', 'checked')
    fireEvent.click(control)
    expect(control).toHaveAttribute('data-state', 'unchecked')
    expect(onChange).toHaveBeenCalledWith(false)
  })

  it('follows the checked prop when controlled', () => {
    const { rerender } = render(<Switch aria-label="Wifi" checked={false} />)
    const control = screen.getByRole('switch', { name: 'Wifi' })
    fireEvent.click(control)
    expect(control).toHaveAttribute('data-state', 'unchecked')
    rerender(<Switch aria-label="Wifi" checked />)
    expect(control).toHaveAttribute('data-state', 'checked')
  })

  it('renders both labels in one space and only when given', () => {
    const { rerender } = render(<Switch aria-label="Mode" />)
    expect(screen.getByRole('switch').childElementCount).toBe(1)
    rerender(
      <Switch aria-label="Mode" checkedChildren="On" unCheckedChildren="Off" />
    )
    expect(screen.getByText('On').parentElement).toBe(
      screen.getByText('Off').parentElement
    )
  })

  it('blocks changes while disabled', () => {
    const onChange = jest.fn()
    render(<Switch aria-label="Locked" disabled onChange={onChange} />)
    fireEvent.click(screen.getByRole('switch', { name: 'Locked' }))
    expect(onChange).not.toHaveBeenCalled()
  })

  it('names itself from a visible label and toggles when the label is clicked', () => {
    const onChange = jest.fn()
    render(<Switch label="Email me" onChange={onChange} />)
    const control = screen.getByRole('switch', { name: 'Email me' })
    fireEvent.click(screen.getByText('Email me'))
    expect(control).toHaveAttribute('aria-checked', 'true')
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it('keeps an id passed in and links the label to it', () => {
    render(<Switch id="sync" label="Sync" />)
    expect(screen.getByRole('switch', { name: 'Sync' })).toHaveAttribute(
      'id',
      'sync'
    )
    expect(screen.getByText('Sync')).toHaveAttribute('for', 'sync')
  })

  it('hides the track text from screen readers', () => {
    render(<Switch label="Sync" checkedChildren="On" unCheckedChildren="Off" />)
    const control = screen.getByRole('switch', { name: 'Sync' })
    expect(screen.getByText('On').parentElement).toHaveAttribute(
      'aria-hidden',
      'true'
    )
    expect(control).toHaveAccessibleName('Sync')
  })

  it('dims the label when disabled', () => {
    render(<Switch label="Sync" disabled />)
    expect(screen.getByText('Sync')).toHaveClass('text-ds-disabled')
  })
})
