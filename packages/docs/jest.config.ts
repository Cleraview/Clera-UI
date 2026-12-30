import type { Config } from 'jest'
import { baseConfig } from '@clera/config-jest'

const config: Config = {
  ...baseConfig,
  testTimeout: 20000,
  globalSetup: '<rootDir>/../editor/jest.globalSetup.mjs',
  setupFilesAfterEnv: [
    ...(baseConfig.setupFilesAfterEnv ?? []),
    '<rootDir>/../editor/jest.playgroundData.ts',
  ],
  moduleNameMapper: {
    ...baseConfig.moduleNameMapper,
    '^@/(.*)$': ['<rootDir>/src/$1', '<rootDir>/../ui/src/$1'],
    '^@ui/(.*)$': '<rootDir>/../ui/src/$1',
    '^@tokens/(.*)$': '<rootDir>/../tokens/src/$1',
    '^@clera/assets/(.*)$': '<rootDir>/../assets/src/$1',
    '^@assets/(.*)$': '<rootDir>/../assets/src/$1',
    '^@clera/editor$': '<rootDir>/../editor/src/index.ts',
    '^@editor/(.*)$': '<rootDir>/../editor/src/$1',
  },
}

export default config
