import { render } from '@testing-library/react'
import {
  SearchDialog,
  type SearchDialogProps,
} from '@/components/search-dialog'
import {
  nestedGroups,
  popularGroups,
  sampleGroups,
} from '@/components/search-dialog/__stories__/searchDialogSample'
import { axe } from '@/test-utils/axe'

jest.setTimeout(20000)

beforeAll(() => {
  global.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
  Element.prototype.scrollIntoView = () => {}
})

const renderDialog = (props: Partial<SearchDialogProps>) =>
  render(
    <SearchDialog
      open
      onOpenChange={() => {}}
      query="button size"
      onQueryChange={() => {}}
      groups={sampleGroups}
      onSelect={() => {}}
      onShowAll={() => {}}
      {...props}
    />
  )

describe('components/search-dialog accessibility', () => {
  it.each([
    ['grouped results', {}],
    ['pages with nested sections', { groups: nestedGroups }],
    ['the popular list before typing', { query: '', groups: popularGroups }],
    ['no results', { query: 'xyzzy', groups: [] }],
    ['a partial index', { status: 'partial' as const }],
    [
      'a failed index with retry',
      { groups: [], status: 'error' as const, onRetry: () => {} },
    ],
  ])('has no violations with %s', async (_, props) => {
    renderDialog(props)
    expect(await axe(document.body)).toHaveNoViolations()
  })
})
