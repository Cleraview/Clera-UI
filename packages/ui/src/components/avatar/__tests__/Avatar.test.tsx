import { fireEvent, render, screen } from '@testing-library/react'
import { Avatar, AvatarGroup, colorFromName, getInitials } from '..'

describe('components/Avatar', () => {
  it('shows initials with a color picked from the name', () => {
    render(<Avatar name="Dana Lee" />)
    const avatar = screen.getByRole('img', { name: 'Dana Lee' })
    expect(avatar).toHaveTextContent('DL')
    expect(avatar).toHaveAttribute('data-size', 'md')
    expect(avatar.className).toContain(
      `bg-ds-accent-${colorFromName('Dana Lee')}`
    )
  })

  it('shows the image and falls back to initials when it fails', () => {
    const { container } = render(
      <Avatar name="Dana Lee" src="/dana.png" alt="Dana Lee, designer" />
    )
    expect(
      screen.getByRole('img', { name: 'Dana Lee, designer' })
    ).toBeInTheDocument()
    const image = container.querySelector('img') as HTMLImageElement
    expect(image).toHaveAttribute('src', '/dana.png')
    fireEvent.error(image)
    expect(container.querySelector('img')).not.toBeInTheDocument()
    expect(screen.getByText('DL')).toBeInTheDocument()
  })

  it('uses a custom icon, then a person icon when there is no name', () => {
    const { rerender } = render(
      <Avatar name="Assistant" icon={<span data-testid="bot" />} />
    )
    expect(screen.getByTestId('bot')).toBeInTheDocument()
    rerender(<Avatar aria-label="Guest" />)
    expect(
      screen.getByRole('img', { name: 'Guest' }).querySelector('svg')
    ).toBeInTheDocument()
  })

  it('applies size, shape and color and announces the status', () => {
    render(
      <Avatar name="Sam" size="xl" shape="square" color="teal" status="busy" />
    )
    const avatar = screen.getByRole('img', { name: 'Sam, Busy' })
    expect(avatar).toHaveClass(
      'size-12',
      'rounded-lg',
      'bg-ds-accent-teal-subtler'
    )
    expect(screen.getByTestId('avatar-status')).toHaveClass(
      'bg-ds-destructive-bold'
    )
  })
})

describe('components/AvatarGroup', () => {
  it('shares size and shape and counts the hidden people', () => {
    render(
      <AvatarGroup size="sm" shape="square" max={2}>
        <Avatar name="Ana Diaz" />
        <Avatar name="Ben Ito" />
        <Avatar name="Cy Moe" />
        <Avatar name="Di Ng" />
      </AvatarGroup>
    )
    const group = screen.getByRole('group', { name: 'People' })
    expect(group).toHaveClass('-space-x-1.5')
    expect(screen.getByRole('img', { name: 'Ana Diaz' })).toHaveAttribute(
      'data-size',
      'sm'
    )
    expect(screen.getByRole('img', { name: 'Ana Diaz' })).toHaveAttribute(
      'data-shape',
      'square'
    )
    expect(
      screen.queryByRole('img', { name: 'Cy Moe' })
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: '2 more people' })
    ).toHaveTextContent('+2')
  })

  it('renders items and uses total for the overflow count', () => {
    render(
      <AvatarGroup
        items={[
          { id: '1', name: 'Ana Diaz' },
          { id: '2', name: 'Ben Ito' },
        ]}
        total={12}
        overflowLabel={count => `${count} others`}
      />
    )
    expect(screen.getAllByRole('img')).toHaveLength(3)
    expect(screen.getByRole('img', { name: '10 others' })).toHaveTextContent(
      '+10'
    )
  })
})

describe('components/Avatar utils', () => {
  it('builds initials from the first and last word', () => {
    expect(getInitials('ada')).toBe('A')
    expect(getInitials('  maria del  carmen ')).toBe('MC')
    expect(getInitials('')).toBe('')
  })

  it('picks the same color for the same name', () => {
    expect(colorFromName('Dana Lee')).toBe(colorFromName('Dana Lee'))
    expect(colorFromName()).toBe('gray')
  })

  it('renders a custom badge in the chosen corner with its own classes', () => {
    render(
      <Avatar
        name="Sam"
        status="online"
        badge={<svg data-testid="badge-icon" />}
        badgeLabel="Verified"
        badgePlacement="top-left"
        badgeClassName="bg-ds-selected-bold"
      />
    )
    expect(
      screen.getByRole('img', { name: 'Sam, Online, Verified' })
    ).toHaveAttribute('data-badge-placement', 'top-left')
    const badge = screen.getByTestId('avatar-badge')
    expect(badge).toContainElement(screen.getByTestId('badge-icon'))
    expect(badge).toHaveClass('left-0', 'top-0', 'bg-ds-selected-bold')
    expect(screen.queryByTestId('avatar-status')).not.toBeInTheDocument()
  })

  it('moves the status dot and merges its classes', () => {
    render(
      <Avatar
        name="Sam"
        status="away"
        badgePlacement="top-right"
        badgeClassName="size-4"
      />
    )
    const dot = screen.getByTestId('avatar-status')
    expect(dot).toHaveClass('right-0', 'top-0', 'size-4')
    expect(dot).not.toHaveClass('size-2')
  })
})
