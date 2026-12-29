# @clera/config-jest

[![Private](https://img.shields.io/badge/package-private-64748b.svg)](#)
[![Jest 29](https://img.shields.io/badge/Jest-29-99424f?logo=jest&logoColor=white)](https://jestjs.io/)

Shared Jest base config for the Clera workspace packages.

Private, never published.

## What it sets

- `ts-jest` with ESM and the package's own `tsconfig.json`
- `jsdom` test environment and `<rootDir>/jest.setup.ts` after setup
- `@/` mapped to the package's `src`, CSS mapped to `identity-obj-proxy`
- Transforms for ESM-only dependencies (Radix, `react-icons`, `zod`, `@clera/*` and others)
- Coverage off by default (use `test:coverage`), with the `v8` provider

## Usage

```ts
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
```

Spread the base config, then add what the package needs, such as extra aliases or a `globalSetup`.

## Project structure

```
index.ts       exports baseConfig
package.json
```
