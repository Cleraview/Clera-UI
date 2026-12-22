import { render, screen } from '@testing-library/react'
import { Pagination } from '@/components/navigation/pagination'
import { axe } from '@/test-utils/axe'

jest.setTimeout(20000)

describe('components/pagination accessibility', () => {
  it('has no violations with the default controls', async () => {
    const { container } = render(
      <Pagination totalCount={100} currentPage={3} onPageChange={() => {}} />
    )
    expect(
      screen.getByRole('navigation', { name: 'Pagination' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Go to previous page' })
    ).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('names text arrows by their custom label', async () => {
    const { container } = render(
      <Pagination
        totalCount={100}
        currentPage={3}
        onPageChange={() => {}}
        previousLabel="Back"
        nextLabel="Forward"
      />
    )
    expect(screen.getByRole('button', { name: 'Back' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Forward' })).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('keeps the descriptive name for icon arrows', () => {
    render(
      <Pagination
        totalCount={100}
        currentPage={3}
        onPageChange={() => {}}
        navigation="icon"
        previousLabel="Back"
      />
    )
    expect(
      screen.getByRole('button', { name: 'Go to previous page' })
    ).toBeInTheDocument()
  })
})
