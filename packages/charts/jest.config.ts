import { baseConfig } from '@clera/config-jest'

export default {
  ...baseConfig,
  moduleNameMapper: {
    ...baseConfig.moduleNameMapper,
    '^@charts/(.*)$': '<rootDir>/src/$1',
  },
}
