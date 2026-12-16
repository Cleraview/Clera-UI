import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import {
  Pagination,
  PaginationInfo,
  PaginationJump,
  PaginationNav,
  PaginationPages,
  PaginationProvider,
  getPaginationRange,
  usePaginationState,
} from '..'

const Controlled = (props: Partial<Parameters<typeof Pagination>[0]>) => {
  const [page, setPage] = useState(1)
  return (
    <Pagination
      totalCount={100}
      currentPage={page}
      onPageChange={setPage}
      {...props}
    />
  )
}

describe('getPaginationRange', () => {
  it('lists every page when they fit', () => {
    expect(getPaginationRange(5, 1)).toEqual([1, 2, 3, 4, 5])
  })

  it('adds ellipsis on both sides in the middle', () => {
    expect(getPaginationRange(50, 25)).toEqual([
      1,
      'ellipsis',
      24,
      25,
      26,
      'ellipsis',
      50,
    ])
  })
})

describe('Pagination', () => {
  it('moves between pages with the page and step buttons', () => {
    render(<Controlled />)
    fireEvent.click(screen.getByRole('button', { name: 'Page 3' }))
    expect(screen.getByRole('button', { name: 'Page 3' })).toHaveAttribute(
      'aria-current',
      'page'
    )
    fireEvent.click(screen.getByRole('button', { name: 'Go to next page' }))
    expect(screen.getByRole('button', { name: 'Page 4' })).toHaveAttribute(
      'aria-current',
      'page'
    )
  })

  it('disables previous on the first page and every control when disabled', () => {
    const { rerender } = render(<Controlled />)
    expect(
      screen.getByRole('button', { name: 'Go to previous page' })
    ).toBeDisabled()
    rerender(<Controlled disabled />)
    expect(screen.getByRole('button', { name: 'Page 2' })).toBeDisabled()
  })

  it('renders nothing for a single page unless asked', () => {
    const { container, rerender } = render(<Pagination totalCount={5} />)
    expect(container).toBeEmptyDOMElement()
    rerender(<Pagination totalCount={5} hideOnSinglePage={false} />)
    expect(screen.getByRole('navigation')).toBeInTheDocument()
  })

  it('shows first and last buttons and icon only navigation', () => {
    render(<Controlled navigation="icon" showFirstLast />)
    expect(
      screen.getByRole('button', { name: 'Go to last page' })
    ).toBeInTheDocument()
    expect(screen.queryByText('Next')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Go to last page' }))
    expect(screen.getByRole('button', { name: 'Page 10' })).toHaveAttribute(
      'aria-current',
      'page'
    )
  })

  it('applies the shape, variant and color options', () => {
    render(<Controlled shape="underline" variant="outline" color="success" />)
    const nav = screen.getByRole('navigation')
    expect(nav.className).toContain('success-bold')
    expect(screen.getByRole('button', { name: 'Page 1' }).className).toContain(
      'shadow-[inset_0_-2px_0_var(--pagination-accent)]'
    )
  })

  it('accepts a custom accent color', () => {
    render(<Controlled accentColor="rgb(1, 2, 3)" />)
    expect(
      screen
        .getByRole('navigation')
        .style.getPropertyValue('--pagination-accent')
    ).toBe('rgb(1, 2, 3)')
  })

  it('renders links with getPageHref and custom page content', () => {
    render(
      <Controlled
        getPageHref={page => `/posts?page=${page}`}
        renderPage={(page, { active }) => (active ? `[${page}]` : page)}
      />
    )
    const link = screen.getByRole('link', { name: 'Page 2' })
    expect(link).toHaveAttribute('href', '/posts?page=2')
    expect(screen.getByText('[1]')).toBeInTheDocument()
  })
})

describe('Pagination parts', () => {
  const PageSizeButton = () => {
    const { setPageSize } = usePaginationState('PageSizeButton')
    return <button onClick={() => setPageSize(50)}>fifty</button>
  }

  it('shares state between parts and keeps the first row on page size change', () => {
    render(
      <PaginationProvider totalCount={250} defaultPage={3}>
        <PaginationInfo />
        <PaginationInfo format="page" />
        <PaginationPages />
        <PageSizeButton />
      </PaginationProvider>
    )
    expect(screen.getAllByRole('status')[0]).toHaveTextContent(
      'Showing 21–30 of 250'
    )
    expect(screen.getAllByRole('status')[1]).toHaveTextContent('Page 3 of 25')
    fireEvent.click(screen.getByText('fifty'))
    expect(screen.getAllByRole('status')[1]).toHaveTextContent('Page 1 of 5')
  })

  it('renders arrows only with PaginationNav', () => {
    render(
      <PaginationProvider totalCount={100}>
        <PaginationNav />
      </PaginationProvider>
    )
    expect(
      screen.queryByRole('button', { name: 'Page 1' })
    ).not.toBeInTheDocument()
    expect(screen.getAllByRole('button')).toHaveLength(4)
  })

  it('jumps to a typed page and clamps it to the range', () => {
    render(
      <PaginationProvider totalCount={100}>
        <PaginationInfo format="page" />
        <PaginationJump />
      </PaginationProvider>
    )
    fireEvent.change(screen.getByLabelText('Go to page'), {
      target: { value: '99' },
    })
    fireEvent.submit(
      screen.getByRole('button', { name: 'Go' }).closest('form')!
    )
    expect(screen.getByRole('status')).toHaveTextContent('Page 10 of 10')
  })

  it('keeps only digits in the go to page field', () => {
    render(
      <PaginationProvider totalCount={100}>
        <PaginationJump />
      </PaginationProvider>
    )
    const field = screen.getByLabelText('Go to page')
    expect(field).toHaveAttribute('type', 'text')
    expect(field).toHaveAttribute('inputmode', 'numeric')
    fireEvent.change(field, { target: { value: '4a-2' } })
    expect(field).toHaveValue('42')
  })

  it('throws a clear error outside the provider', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<PaginationInfo />)).toThrow(
      'PaginationInfo must be used inside a PaginationProvider'
    )
    spy.mockRestore()
  })
})
