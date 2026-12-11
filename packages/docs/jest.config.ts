import type { Config } from 'jest'
import { baseConfig } from '@clera/config-jest'

const config: Config = {
  ...baseConfig,
  moduleNameMapper: {
    ...baseConfig.moduleNameMapper,
    '^@ui/(.*)$': '<rootDir>/../ui/src/$1',
  },
}

export default config
