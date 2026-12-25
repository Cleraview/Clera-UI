import { render } from '@testing-library/react'
import axe from 'axe-core'
import { DocPageNav } from '@/blocks/doc-footer/DocPageNav'
import { DocRelated } from '@/blocks/doc-footer/DocRelated'
import { DocPageProvider } from '@/contexts/doc-page/DocPageContext'

jest.mock('@/blocks/landing/_hooks/useDocsIndex', () => ({
  useDocsIndex: () => ({
    index: jest.requireActual('@/utils/stories/__fixtures__/storyIndex')
      .FIXTURE_INDEX,
    failed: false,
  }),
}))

const violationsIn = async (container: HTMLElement) => {
  const results = await axe.run(container, {
    rules: { region: { enabled: false } },
  })
  return results.violations.map(violation => violation.id)
}

describe('blocks/doc-footer accessibility', () => {
  beforeAll(() => {
    jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  })

  it('has no axe violations in the related section', async () => {
    const { container } = render(
      <DocPageProvider
        title="Components/Popover"
        related={[
          {
            title: 'Components/Tooltip',
            text: 'For a short text hint, use a {tooltip}.',
          },
        ]}
      >
        <DocRelated />
      </DocPageProvider>
    )
    expect(await violationsIn(container)).toEqual([])
  })

  it('has no axe violations in the previous and next links', async () => {
    const { container } = render(
      <DocPageProvider title="Components/Popover">
        <DocPageNav />
      </DocPageProvider>
    )
    expect(await violationsIn(container)).toEqual([])
  })
})
