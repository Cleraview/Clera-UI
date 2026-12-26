import type { TaskId } from '../AiTaskFrames'

export const byTask = <T>(value: T) =>
  ({
    copy: value,
    hero: value,
    variants: value,
    analytics: value,
    a11y: value,
  }) as Record<TaskId, T>
