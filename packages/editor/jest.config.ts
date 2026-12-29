import type { Config } from 'jest'
import { baseConfig } from '@clera/config-jest'

const config: Config = {
  ...baseConfig,
  testTimeout: 20000,
  globalSetup: '<rootDir>/jest.globalSetup.mjs',
  setupFilesAfterEnv: [
    ...(baseConfig.setupFilesAfterEnv ?? []),
    '<rootDir>/jest.playgroundData.ts',
  ],
  moduleNameMapper: {
    ...baseConfig.moduleNameMapper,
    '^@editor/(.*)$': '<rootDir>/src/$1',
    '^@ui/(.*)$': '<rootDir>/../ui/src/$1',
    '^@/(.*)$': '<rootDir>/../ui/src/$1',
    '^@tokens/(.*)$': '<rootDir>/../tokens/src/$1',
  },
}

export default config
