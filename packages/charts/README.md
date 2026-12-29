# @clera/charts

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/Cleraview/Clera-UI/blob/main/LICENSE)
[![Apache ECharts 6](https://img.shields.io/badge/Apache_ECharts-6-aa344d?logo=apacheecharts&logoColor=white)](https://echarts.apache.org/)
[![React 19](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

Chart components for the Clera design system, built on tree-shaken Apache ECharts. Charts follow the light and dark theme, read their colors from design tokens and come with accessible names.

> Not released yet. The package has no build step so far and is used from source inside the monorepo.

## Charts

Bar, Combo, Line, Line Matrix, Line Panels, Multi X Line, Pie, Polar Bar, Radar and Scatter, plus a shared loading overlay.

## Usage

```tsx
import type { FC } from 'react'
import { Bar } from '@clera/charts'

const data = [
  { label: 'Jan', value: 120 },
  { label: 'Feb', value: 180 },
  { label: 'Mar', value: 150 },
]

const MonthlySignups: FC = () => {
  return (
    <Bar
      aria-label="Monthly sign-ups"
      data={data}
      height={320}
      showValueAxis
    />
  )
}

export default MonthlySignups
```

Every chart takes `height`, `loading`, `emptyMessage`, `className`, `style`, `aria-label` and `onReady`. Colors resolve from `color`, then `variant` (`primary`, `success`, `info`, `warning`, `destructive`, `neutral`), then the `brand` or `categorical` palette.

Needs `@clera/ui` styles and `ThemeProvider` in the app, see [@clera/ui](../ui).

## Project structure

```
src/
  components/<name>/        one folder per chart (no Chart suffix)
    <Name>.tsx              registers its ECharts modules, renders ChartShell
    buildOption.ts          pure option builder, or a buildOption/ folder
    types.ts
    __tests__/
    __stories__/
  components/shell/         ChartShell wrapper every chart renders (internal)
  hooks/useEChart.ts        ECharts lifecycle: init, resize, theme, events
  utils/                    theme, tooltip, colors, axes, zoom, series helpers
```

Builder files are capped at 300 lines by ESLint. Larger builders split into `params.ts`, `context.ts`, one file per option section and an `index.ts`.

## Development

From the repo root:

```sh
pnpm --filter @clera/storybook dev               # charts are under Charts/ on :6006
pnpm --filter @clera/charts test
pnpm --filter @clera/charts exec jest src/components/radar
pnpm --filter @clera/charts type-check
```

Tests mock `echarts/*` and `ResizeObserver`, then assert on the option passed to `setOption` or call `buildOption` directly.

## License

MIT
