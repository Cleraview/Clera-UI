# @clera/storybook

[![Private](https://img.shields.io/badge/app-private-64748b.svg)](#)
[![Storybook 10](https://img.shields.io/badge/Storybook-10-FF4785?logo=storybook&logoColor=white)](https://storybook.js.org/)
[![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![axe](https://img.shields.io/badge/a11y-axe-663399.svg)](https://github.com/dequelabs/axe-core)
[![Chromatic](https://img.shields.io/badge/Chromatic-fc521f?logo=chromatic&logoColor=white)](https://www.chromatic.com/)

One Storybook for every Clera package. It loads `packages/*/src/**/*.mdx` and `*.stories.*`, so docs and stories live next to the code they document. It also runs the accessibility and visual regression checks.

## Run it

From the repo root:

```sh
pnpm --filter @clera/storybook dev            # http://localhost:6006
pnpm --filter @clera/storybook build:static   # into storybook-static/
```

Both run `generate` in `@clera/docs` and `@clera/editor` first, to build the landing, changelog and playground data.

## Checks

```sh
pnpm test:a11y          # builds Storybook, then axe on every story in light and dark
pnpm test:a11y:update   # rewrite e2e/a11y-baseline.json after fixing violations
pnpm test:visual        # screenshot every story and compare with main
pnpm test:visual --story Components/Card --skip-build
```

The a11y baseline lists known violations and should only shrink. It is empty today.

## Project structure

```
.storybook/
  main.ts          stories glob, static dirs, aliases and the @/ rewrite
  preview.tsx      global decorators and parameters
  manager.tsx      sidebar, theme and manager UI
  addons/          custom sidebar and docs grouping
  decorator/       theme provider and playground preview decorators
e2e/               axe tests, the a11y baseline and a static server
visual/            screenshot, compare and run scripts for visual regression
```

## How imports resolve

Every package imports its own source with `@/`. A webpack `NormalModuleReplacementPlugin` in `main.ts` walks up from the importing file to the nearest folder with a `package.json` and `src/`, and rewrites `@/` there. Static aliases cover cross-package reach: `@ui`, `@charts`, `@tokens`, `@clera/docs`, `@clera/assets`, `@assets`, `@clera/editor` and `@editor`.
