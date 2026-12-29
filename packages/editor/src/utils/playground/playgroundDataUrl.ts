export type PlaygroundDataFile = 'classCatalog.json' | 'tailwindSource.json'

export const playgroundDataUrl = (file: PlaygroundDataFile) => `./${file}`
