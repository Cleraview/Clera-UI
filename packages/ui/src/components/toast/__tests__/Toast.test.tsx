import { fireEvent, render, screen } from '@testing-library/react'
import { FaInfoCircle } from 'react-icons/fa'
import { Toast, type ToastProps } from '..'

describe('components/Toast', () => {
  it('renders title and description correctly', () => {
    const element = render(
      <Toast title="Heads up" description="Something happened." />
    )

    expect(screen.getByText('Heads up')).toBeInTheDocument()
    expect(screen.getByText('Something happened.')).toBeInTheDocument()
    expect(element).toMatchSnapshot()
  })

  it('renders with default props', () => {
    render(<Toast title="Notification" />)
    const toast = screen.getByRole('status')
    expect(toast).toBeInTheDocument()
    expect(toast).toHaveTextContent('Notification')
  })

  it.each([
    ['primary'],
    ['secondary'],
    ['destructive'],
    ['success'],
    ['info'],
    ['warning'],
    ['light'],
    ['outlinePrimary'],
    ['outlineSecondary'],
    ['outlineDestructive'],
    ['ghost'],
  ])('renders with variant %s', variant => {
    render(<Toast title="Variant" variant={variant as ToastProps['variant']} />)
    const toast = screen.getByRole('status')
    expect(toast).toBeInTheDocument()
    expect(toast).toHaveTextContent('Variant')
  })

  it.each([['none'], ['sm'], ['md'], ['full']])(
    'applies rounded %s',
    rounded => {
      render(
        <Toast title="Rounded" rounded={rounded as ToastProps['rounded']} />
      )
      const toast = screen.getByRole('status')
      expect(toast).toBeInTheDocument()
    }
  )

  it('renders with icon', () => {
    render(<Toast title="Heads up" icon={<FaInfoCircle />} />)
    const toast = screen.getByRole('status')
    expect(toast.querySelector('svg')).toBeInTheDocument()
  })

  it('renders with action', () => {
    render(
      <Toast
        title="Update available"
        action={<button type="button">Restart</button>}
      />
    )
    expect(screen.getByText('Restart')).toBeInTheDocument()
  })

  it('does not render close button by default', () => {
    render(<Toast title="Not closable" />)
    expect(screen.queryByLabelText('Close')).not.toBeInTheDocument()
  })

  it('renders close button when closable is true', () => {
    render(<Toast title="Closable" closable />)
    expect(screen.getByLabelText('Close')).toBeInTheDocument()
  })

  it('hides close button when closable is false', () => {
    render(<Toast title="Not closable" closable={false} />)
    expect(screen.queryByLabelText('Close')).not.toBeInTheDocument()
  })

  it('calls onClose when close button is clicked', () => {
    const onClose = jest.fn()
    render(<Toast title="Closable" closable onClose={onClose} />)
    fireEvent.click(screen.getByLabelText('Close').closest('button')!)
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('unmounts toast content after close is clicked', () => {
    render(<Toast title="Goodbye" closable />)
    fireEvent.click(screen.getByLabelText('Close').closest('button')!)
    expect(screen.queryByText('Goodbye')).not.toBeInTheDocument()
  })

  it('calls afterClose after the close transition', () => {
    jest.useFakeTimers()
    const afterClose = jest.fn()
    render(<Toast title="Bye" closable afterClose={afterClose} />)
    fireEvent.click(screen.getByLabelText('Close').closest('button')!)
    expect(afterClose).not.toHaveBeenCalled()
    jest.advanceTimersByTime(150)
    expect(afterClose).toHaveBeenCalledTimes(1)
    jest.useRealTimers()
  })

  it('applies custom className to root', () => {
    render(<Toast title="Styled" className="custom-class" />)
    expect(screen.getByRole('status').className).toMatch(/custom-class/)
  })

  it('does not render title section when title is not provided', () => {
    render(<Toast description="Only description" />)
    expect(screen.getByText('Only description')).toBeInTheDocument()
  })
})

describe('Toast.show', () => {
  it('is the customToast helper', () => {
    const { customToast } = jest.requireActual('../customToast')
    expect((Toast as unknown as { show?: unknown }).show).toBe(customToast)
  })
})

describe('Toast customization', () => {
  it('renders the button prop and runs its click', () => {
    const onClick = jest.fn()
    render(<Toast title="Saved" button={{ label: 'Undo', onClick }} />)
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('shows action and button side by side', () => {
    render(
      <Toast
        title="Saved"
        action={<a href="#details">Details</a>}
        button={{ label: 'Undo' }}
        actionPlacement="right"
      />
    )
    expect(screen.getByRole('link', { name: 'Details' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Undo' })).toBeInTheDocument()
  })

  it('names the close button and lets it be customized', () => {
    const { rerender } = render(<Toast title="Saved" closable />)
    const close = screen.getByRole('button', { name: 'Close' })
    expect(close).toHaveAttribute('type', 'button')

    rerender(
      <Toast
        title="Saved"
        closable={{ label: 'Dismiss message', icon: <svg data-testid="x" /> }}
      />
    )
    expect(
      screen.getByRole('button', { name: 'Dismiss message' })
    ).toContainElement(screen.getByTestId('x'))
  })

  it('adds classes to each part', () => {
    render(
      <Toast
        title="Saved"
        description="All good"
        icon={<FaInfoCircle />}
        action={<span>More</span>}
        closable
        classNames={{
          icon: 'icon-x',
          content: 'content-x',
          title: 'title-x',
          description: 'description-x',
          action: 'action-x',
          close: 'close-x',
        }}
      />
    )
    expect(screen.getByText('Saved')).toHaveClass('title-x')
    expect(screen.getByText('All good')).toHaveClass('description-x')
    expect(screen.getByText('More').parentElement).toHaveClass('action-x')
    expect(screen.getByRole('button', { name: 'Close' })).toHaveClass('close-x')
    expect(screen.getByText('Saved').parentElement).toHaveClass('content-x')
    expect(document.querySelector('.icon-x')).toBeInTheDocument()
  })
})
