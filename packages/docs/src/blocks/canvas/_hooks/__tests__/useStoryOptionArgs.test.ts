import { renderHook } from '@testing-library/react'
import {
  STORY_ARG_EVENTS,
  useStoryOptionArgs,
} from '@/blocks/canvas/_hooks/useStoryOptionArgs'

const createChannel = () => ({ on: jest.fn(), off: jest.fn(), emit: jest.fn() })

describe('useStoryOptionArgs', () => {
  it('sends nothing while every option is at its default', () => {
    const channel = createChannel()
    renderHook(() =>
      useStoryOptionArgs({
        storyId: 'story',
        channel,
        args: {},
        signature: '{}',
      })
    )
    expect(channel.emit).not.toHaveBeenCalled()
  })

  it('updates the story args and resets the ones that are no longer set', () => {
    const channel = createChannel()
    const { rerender } = renderHook(
      ({ args, signature }) =>
        useStoryOptionArgs({ storyId: 'story', channel, args, signature }),
      {
        initialProps: {
          args: { description: 'Long', closable: true } as Record<
            string,
            unknown
          >,
          signature: 'a',
        },
      }
    )
    expect(channel.emit).toHaveBeenLastCalledWith(STORY_ARG_EVENTS.update, {
      storyId: 'story',
      updatedArgs: { description: 'Long', closable: true },
    })
    rerender({ args: { closable: true }, signature: 'b' })
    expect(channel.emit).toHaveBeenCalledWith(STORY_ARG_EVENTS.reset, {
      storyId: 'story',
      argNames: ['description'],
    })
  })

  it('resets every applied arg on unmount', () => {
    const channel = createChannel()
    const { unmount } = renderHook(() =>
      useStoryOptionArgs({
        storyId: 'story',
        channel,
        args: { closable: false },
        signature: 'a',
      })
    )
    unmount()
    expect(channel.emit).toHaveBeenLastCalledWith(STORY_ARG_EVENTS.reset, {
      storyId: 'story',
      argNames: ['closable'],
    })
  })
})
