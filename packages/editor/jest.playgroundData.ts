import { readFile } from 'node:fs/promises'
import path from 'node:path'

const GENERATED_DIR = path.join(__dirname, '.generated')

jest.mock('@editor/utils/playground/playgroundData', () => ({
  ...jest.requireActual('@editor/utils/playground/playgroundData'),
  loadPlaygroundData: async (file: string) =>
    JSON.parse(await readFile(path.join(GENERATED_DIR, file), 'utf8')),
}))
