import type { PlaygroundDataFile } from '@clera/docs/utils/playground/playgroundDataUrl'

export type * from '@clera/docs/utils/playground/playgroundDataUrl'

export const playgroundDataUrl = (file: PlaygroundDataFile) =>
  `/playground/${file}`
