import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Breadcrumb, type BreadcrumbItem } from '..'

const items: BreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Clera', href: '/projects/clera' },
  { label: 'Settings', href: '/projects/clera/settings' },
  { label: 'Members' },
]

describe('components/Breadcrumb', () => {
  it('renders links in a labelled list with the last item as the current page', () => {
    render(<Breadcrumb items={items} />)
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' })
    const list = within(nav).getByRole('list')
    expect(within(list).getAllByRole('listitem')).toHaveLength(5)
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'href',
      '/projects'
    )
    const current = screen.getByText('Members').closest('[aria-current]')
    expect(current).toHaveAttribute('aria-current', 'page')
    expect(
      screen.queryByRole('link', { name: 'Members' })
    ).not.toBeInTheDocument()
  })

  it('renders buttons for items with only onClick', () => {
    const onClick = jest.fn()
    render(
      <Breadcrumb items={[{ label: 'Drive', onClick }, { label: 'Report' }]} />
    )
    fireEvent.click(screen.getByRole('button', { name: 'Drive' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('collapses the middle items into a menu', async () => {
    const user = userEvent.setup()
    render(<Breadcrumb items={items} maxItems={3} itemsAfterCollapse={2} />)
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: 'Projects' })
    ).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Settings' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Show hidden pages' }))
    const menu = await screen.findByRole('menu')
    expect(
      within(menu).getByRole('menuitem', { name: 'Projects' })
    ).toHaveAttribute('href', '/projects')
    expect(
      within(menu).getByRole('menuitem', { name: 'Clera' })
    ).toBeInTheDocument()
  })

  it('uses renderLink and a custom separator', () => {
    render(
      <Breadcrumb
        items={items.slice(0, 2)}
        separator="/"
        renderLink={(item, props) => <a {...props} data-router="next" />}
      />
    )
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'data-router',
      'next'
    )
    expect(screen.getByText('/')).toHaveAttribute('aria-hidden', 'true')
  })
})
