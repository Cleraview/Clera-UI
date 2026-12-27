import { findStoryOf } from '@/blocks/canvas/_utils/storyOf'

const Story = (_props: { of: unknown }) => null
const Wrapper = ({ children }: { children: React.ReactNode }) => <>{children}</>

describe('findStoryOf', () => {
  it('finds the story passed to a nested Story block', () => {
    const story = { id: 'components-banner--solid' }
    expect(
      findStoryOf(
        <Wrapper>
          <Story of={story} />
        </Wrapper>
      )
    ).toBe(story)
  })

  it('returns undefined when no Story block is inside', () => {
    expect(findStoryOf(<p>Plain preview</p>)).toBeUndefined()
  })
})
