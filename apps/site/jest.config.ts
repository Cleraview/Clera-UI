import { baseConfig } from '@clera/config-jest'

export default {
  ...baseConfig,
  testEnvironment: 'node',
  setupFilesAfterEnv: [],
  testPathIgnorePatterns: ['/node_modules/', '/out/', '/.next/'],
  moduleNameMapper: {
    ...baseConfig.moduleNameMapper,
    '^~/(.*)$': '<rootDir>/src/$1',
  },
}
