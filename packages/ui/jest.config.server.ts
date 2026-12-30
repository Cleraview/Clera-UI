import type { Config } from 'jest'
import baseConfig from './jest.config'

const config: Config = {
  ...baseConfig,
  testEnvironment: 'node',
  setupFilesAfterEnv: [],
  testMatch: ['<rootDir>/server-tests/**/*.server.tsx'],
  moduleNameMapper: {
    '\\.(png|jpe?g|webp|gif)$': '<rootDir>/__mocks__/image.ts',
    '^@clera/ui$': '<rootDir>/src/index.ts',
    ...baseConfig.moduleNameMapper,
  },
}

export default config
