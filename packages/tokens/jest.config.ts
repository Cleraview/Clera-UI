import type { Config } from 'jest'
import baseConfig from '@clera/config-jest'

const config: Config = {
  ...baseConfig,
  testEnvironment: 'node',
  setupFilesAfterEnv: [],
  collectCoverageFrom: ['src/**/*.ts', '!src/**/__tests__/**'],
}

export default config
