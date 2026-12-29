import { baseConfig } from '@clera/config-jest'

export default {
  ...baseConfig,
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      { useESM: true, tsconfig: 'tsconfig.jest.json' },
    ],
  },
  testPathIgnorePatterns: ['/node_modules/', '/out/', '/.next/'],
  moduleNameMapper: {
    ...baseConfig.moduleNameMapper,
    '^~/(.*)$': '<rootDir>/src/$1',
    '^@clera/assets/(.*)$': '<rootDir>/../../packages/assets/src/$1',
    '^@assets/(.*)$': '<rootDir>/../../packages/assets/src/$1',
    '^@clera/editor$': '<rootDir>/../../packages/editor/src/index.ts',
    '^@editor/(.*)$': '<rootDir>/../../packages/editor/src/$1',
  },
}
