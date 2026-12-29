import type { PlaygroundDataFile } from '@clera/editor/utils/playground/playgroundDataUrl'

export type * from '@clera/editor/utils/playground/playgroundDataUrl'

export const playgroundDataUrl = (file: PlaygroundDataFile) =>
  `/playground/${file}`
