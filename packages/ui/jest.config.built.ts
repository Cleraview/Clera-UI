import type { Config } from 'jest'
import baseConfig from './jest.config'

const COMPARES_FAKE_SVG = 'brand-logo/__tests__/BrandLogo\\.test\\.tsx$'

const config: Config = {
  ...baseConfig,
  resolver: '<rootDir>/scripts/jest-built-resolver.cjs',
  testPathIgnorePatterns: ['/node_modules/', COMPARES_FAKE_SVG],
  transform: {
    ...baseConfig.transform,
    '/dist/es/.+\\.js$': [
      'ts-jest',
      {
        diagnostics: false,
        tsconfig: { allowJs: true, module: 'commonjs', target: 'es2022' },
      },
    ],
  },
}

export default config
