import { getActiveChannel, STORY_EVENTS } from './docsPage'

let counter = 0

export const action =
  (name: string) =>
  (...args: unknown[]) => {
    counter += 1
    getActiveChannel()?.emit(STORY_EVENTS.action, {
      id: `${name}-${counter}`,
      data: { name, args },
    })
  }
