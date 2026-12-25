import { baseConfig } from '@clera/config-jest'

export default {
  ...baseConfig,
  setupFilesAfterEnv: [],
  moduleNameMapper: {
    ...baseConfig.moduleNameMapper,
    '^@assets/(.*)$': '<rootDir>/src/$1',
  },
}
