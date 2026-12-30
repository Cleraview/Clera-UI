import {
  playgroundDataUrl,
  type PlaygroundDataFile,
} from '@editor/utils/playground/playgroundDataUrl'

export type { PlaygroundDataFile }

export const loadPlaygroundData = async <T>(
  file: PlaygroundDataFile
): Promise<T> => {
  const response = await fetch(playgroundDataUrl(file))
  if (!response.ok) throw new Error(`Could not load ${file}`)
  return (await response.json()) as T
}
