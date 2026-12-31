# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Clera is a pnpm + Turborepo monorepo for a React design system. Workspaces (`pnpm-workspace.yaml`): `packages/*`, `packages/configs/*`, `apps/*`.

- `@clera/ui` (`packages/ui`): React components (Radix based, Tailwind v4, `cva` variants in each component's `styles.ts`).
- `@clera/charts` (`packages/charts`): chart components built on tree-shaken Apache ECharts.
- `@clera/tokens` (`packages/tokens`): design tokens. JSON sources in `tokens/`, generated CSS in `dist/` (committed on purpose).
- `@clera/assets` (`packages/assets`): private package with the illustrations shared by docs and the site (`src/illustrations/landing`, `src/illustrations/menu`, shared `_parts`) and the sample photos, images and emoji used by stories (`src/photos`, `src/images`, `src/emoji`). `packages/ui/src/assets` keeps only what ships, the brand logo and the fonts. Consumed from source, imported as `@clera/assets/...`.
- `@clera/editor` (`packages/editor`): private package with the docs playground editors (class name autocomplete in `src/components/class-input`, JSON editor in `src/components/json-editor`, their contexts and field helpers) plus the scripts that generate the playground data. Consumed from source. Docs imports it only through `@clera/editor` (`src/index.ts`), which exports just what docs uses.
- `@clera/docs` (`packages/docs`): all Storybook documentation. Exported MDX building blocks (`DocsLayout`, `Canvas`, `DocInfo`, `PropsTable`, `TableOfContents`) plus the site pages (Overview, Components, Getting Started, Changelog, Foundations).
- `@clera/config-jest` (`packages/configs/jest`): shared Jest base config.
- `@clera/bundle-size` (`packages/configs/bundle-size`): private tool for the bundle size PR comment. It measures every exported component and chart. Limits are in `limits.json`, and a size over its limit or without one blocks the merge. A new component needs `pnpm --filter @clera/bundle-size limits` after `pnpm --filter @clera/ui bundle`.
- `@clera/package-check` (`packages/configs/package-check`): private tool that packs `@clera/ui` like npm would and checks its exports, types, publish dry run, Node loading, a Vite app and the umd file. Its workflow also runs the UI tests against `dist/es` and `dist/lib` (`test:built`). Runs on PRs that change ui or tokens. Fixture apps live in `fixtures/`.
- `@clera/storybook` (`apps/storybook`): one Storybook that loads `packages/*/src/**/*.mdx` and `*.stories.*` from every package.
- `@clera/playground-next` (`apps/playground-next`): Next.js fixture for Playwright end to end tests of `@clera/ui` (App Router and Pages Router). Not a docs site and never run by hand. It has no `build`, `dev`, `test` or `lint` scripts on purpose so root Turbo tasks skip it.

Requires Node 22+ and pnpm 10 (`npm`/`yarn` are blocked by `only-allow`).

## Commands

From the root (Turborepo, all packages):

```sh
pnpm install
pnpm lint            # eslint
pnpm test            # jest
pnpm type-check      # tsc --noEmit
pnpm build
pnpm test:e2e        # playwright against apps/playground-next, builds and starts the app itself
pnpm test:e2e:packed # same tests against the packed @clera/ui tarball installed outside the workspace
pnpm test:a11y      # builds Storybook, then axe on every story in light and dark against the baseline
pnpm test:a11y:update # rewrites apps/storybook/e2e/a11y-baseline.json after fixing violations
pnpm test:coverage   # jest with coverage
pnpm test:all        # lint, type-check, test and test:a11y in one go
pnpm test:visual     # local visual regression: screenshots every story vs main, see .github/ci.md
```

Scope to one package with `--filter`:

```sh
pnpm --filter @clera/charts test
pnpm --filter @clera/charts exec jest src/components/radar          # one folder
pnpm --filter @clera/charts exec jest -t "renders legend"          # by test name
pnpm --filter @clera/storybook dev                                  # Storybook on :6006
pnpm --filter @clera/tokens build                                   # regenerate token CSS after editing tokens/*.json
pnpm --filter @clera/ui bundle                                      # full UI library build (es, cjs, types, css, umd)
pnpm --filter @clera/ui test:unit                                   # ui tests without the *.a11y.test files
pnpm --filter @clera/ui test:changed                                # only tests related to uncommitted changes
pnpm --filter @clera/docs generate                                  # rebuild docs data in packages/docs/.generated (landing, changelog)
pnpm --filter @clera/editor generate                                # rebuild playground data in packages/editor/.generated (class catalog, tailwind source)
pnpm test:visual --story Components/Card --skip-build              # visual check for some stories only
```

Coverage is off by default (`collectCoverage: false` in `@clera/config-jest`). Use `test:coverage` when you need it.

Releases use Changesets (`pnpm changeset`, `pnpm changeset:version`). `versioning.yaml` opens the Version Packages PR on `main`, and `publish.yaml` is started by hand after it merges. `.changeset/README.md` is the guide for writing changesets (template, verbs, bump rules). `pnpm changeset:version` runs `changeset version` with the custom writer `.changeset/changelog.cjs` (emoji, PR link and `@author` resolved from the commit that added the changeset, GitHub token needed for usernames) and then `.changeset/format-changelog.mjs` (date line and component groups for the newest release). The docs changelog pages are built from each package's `CHANGELOG.md` plus pending changesets by `packages/docs/scripts/build-changelog.mjs`.

## Git hooks and CI

- Commits must follow Conventional Commits (commitlint). PR titles are checked too.
- Pre-commit lint-staged works on staged files only: staged `packages/*/src/**/*.{ts,tsx}` runs incremental `type-check` for that package and its dependents plus `jest --findRelatedTests`, and staged files under `src/` run `eslint --cache`.
- `.github/ci.md` documents every workflow with diagrams. Keep it in sync when workflows change.
- Workflow files are named by how they start: `push-*` on pushes to work branches, `pr-*` on pull requests, `wc-*` when another workflow can call them.
- PRs to `main` run `pr-merge-checks.yaml`: a `changes` job picks the needed jobs by path, Storybook is built once and shared with a11y and Chromatic, and `done` is the single gate result. a11y, e2e and visual regression are reusable workflows (`workflow_call`) that also run on push to `main`.
- PRs that change published code in `packages/ui/src`, `packages/charts/src` or `packages/tokens` must add a changeset written per `.changeset/README.md`: one user-facing change, first line starts with a verb (Fix, Add, Improve, Deprecate), component and prop names in backticks.
- `wc-test.yaml` runs type-check, lint, coverage per package, `ui` and `charts` on the newest React 19, server rendering of every UI story (`test:server`), the other packages' tests and a Windows run. PRs, pushes to `main` and `push-checks.yaml` all use it, and only PRs and `main` send coverage to Codecov. `push-checks.yaml` runs it with `wc-package-check.yaml` on every other branch and stops when the branch has an open PR. A new package with coverage needs an entry in its matrix and a higher `after_n_builds` in `codecov.yml`.

## Architecture

### `@/` import alias (per package)

Every package imports its own source via `@/` (e.g. `@/utils`), and it must resolve to *that package's* `src`:

- tsc: `paths` `@/* -> ./src/*` in each package tsconfig.
- Jest: `moduleNameMapper` `^@/(.*)$ -> <rootDir>/src/$1` in `@clera/config-jest`.
- UI bundle: `babel-plugin-module-resolver` in `packages/ui/babel.config.cjs`.
- Storybook (`apps/storybook/.storybook/main.ts`): a `NormalModuleReplacementPlugin` walks up from the importing file to the nearest dir with `package.json` + `src/` and rewrites `@/` there. Static aliases `@ui -> packages/ui/src` and `@clera/docs -> packages/docs/src` exist for cross-package reach.

Do not use `@/` to reach into another package. Chart MDX imports doc components from `@clera/docs`.

Like `@clera/charts` below, `@clera/assets` uses its own `@assets/` alias instead of `@/` (tsconfig, its `jest.config.ts`, and `@assets` plus `@clera/assets` aliases in Storybook, the site and the docs and site Jest configs). `@clera/editor` does the same with `@editor/` (tsconfig and `jest.config.ts`, `@editor` plus `@clera/editor` aliases in Storybook, the site `next.config.mjs`, and the docs and site tsconfig and Jest configs). It reaches UI source through `@ui/`, and its `@/` points at `packages/ui/src` only so UI internals resolve.

Exception: `@clera/charts` uses `@charts/` instead of `@/` (tsconfig, its `jest.config.ts`, and static `@charts` aliases in Storybook and the site), so apps that type-check charts source next to docs and ui do not mix up their `@/` paths. Source files under `packages/ui/src/hooks/` import each other and `src/utils` with relative paths for the same reason, because charts type-checks `@clera/ui/hooks` from source.

### Theming and tokens

Tokens compile to CSS custom properties in `packages/tokens/dist` (e.g. `--text-color-ds-default`, `--chart-ds-*`). `packages/ui/src/styles/clera.css` holds our theme, tokens, custom utilities, animations and base styles, without Tailwind itself. `globals.css` imports Tailwind plus `clera.css` and scans only `packages/ui/src`. Storybook (`apps/storybook/.storybook/preview.css`) and the site (`apps/site/src/styles/globals.css`) import it and add an `@source` for charts, docs, editor and assets, so `ds-*` utility classes (`bg-ds-primary-bold`, `text-ds-subtle`) work in any package. A new package with classes needs an `@source` line in both. `package.css` is the entry for the published CSS and leaves out stories, tests, mocks and config. The published CSS is minified in `packages/ui/postcss.config.mjs`. Custom classes and `@keyframes` we write ourselves start with `ds-` (`ds-scrollbar`, `ds-progress-trace`) so they never clash with a consumer's own. Text styles are `text-ds-*` (prefix set in `packages/tokens/config/token-gen.json`). `src/styles/__tests__/classPrefix.test.ts` fails on a name without it, and on an old unprefixed text style (`text-body-md`) used in any package or app. Apps with their own Tailwind v4 import `@clera/ui/tailwind.css` instead of `styles.css`, built from `clera.css` by `scripts/bundle-tailwind.ts`, so add shared styles to `clera.css` or a file it imports, never to `globals.css`. Dark mode is `[data-theme="dark"]` (or `.dark`) on `<html>`, toggled by `ThemeContext` in `packages/ui/src/theme`.

### Charts (`packages/charts`)

Layered design: every chart is a thin component on a shared runtime.

- `src/hooks/useEChart.ts`: owns the whole ECharts lifecycle (init, ResizeObserver, dispose, theme re-apply via MutationObserver on `<html>` plus `matchMedia`, loading overlay, event binding, `setOption` on option change, re-layout after `document.fonts.ready`). Takes `{ buildOption, events, onReady, loading, ... }` and returns `{ containerRef, chartRef }`.
- `src/utils/`: shared helpers. Builders use these instead of hand-rolling the same blocks:
  - `theme.ts`: `readThemeColors()` returns `{ text, subtle, border, surface, sunken, neutral, inverse }` from CSS variables (via the `readCssColor` probe in `css.ts`), and `buildEmptyOption(message, theme)` is the shared "no data" option.
  - `tooltip.ts`: `buildTooltipChrome(theme, 'item' | 'axis')`, `buildAxisPointerLabel`, `buildCrossAxisPointer`, and `formatAxisTooltip(head, rows, formatRow)` for axis-trigger tooltips.
  - `colors.ts`: variants, palettes, `lighten`/`withAlpha`, plus `resolveSeriesColor(item, fallback)` and `paletteColorAt(palette, categorical, i)`.
  - `valueAxes.ts`: multiple value axes for Line and Combo (`normalizeValueAxes`, `computeAxisOffsets`, `createSeriesAxisResolver`, `placeValueAxisNames`, `createMultiAxisReserve`).
  - `axis.ts`: `resolveAxisName` plus `axisNameProps` and `largestReserveOnSide`. `zoom.ts`: `INSIDE_ZOOM_BEHAVIOR` for inside dataZoom.
  - `series.ts` (`curveProps`, `gradientFill`, `valueOf`, `toArray`), `events.ts` (`resolveLabeledDatum` for label-keyed click payloads), `props.ts` (`BaseChartProps`), plus `legend`, `highlight`, `loading`.
- `src/components/shell/ChartShell.tsx`: internal wrapper every chart renders (`role="img"` root with label and test id, sizing, chart surface div, loading overlay). Not exported from the package.
- `src/components/<name>/`: `<Name>.tsx` (registers its own ECharts modules at module top level via `echarts.use([...])` for tree-shaking, memoizes `buildOption`, renders `<ChartShell>`), `buildOption` (pure option builder holding most logic), `types.ts` (props interface extends `BaseChartProps`, and `BaseLegendProps` when it has a legend), `index.ts`, `__tests__/`, `__stories__/` (`*.stories.tsx` + `*.mdx`).
- Every component is re-exported from `src/index.ts`.
- Builder files are capped at 300 lines by an ESLint `max-lines` rule in `packages/charts/eslint.config.mjs`. Small builders stay a single `buildOption.ts`. Larger ones are a `buildOption/` folder: `params.ts` (the `Build*OptionParams` interface), `context.ts` (`create*Context(params, theme)` resolving colors, axes and flags into one object whose type is `ReturnType` of it), one file per option section (`series.ts`, `axes.ts`, `interaction.ts` for zoom/brush/tooltip, plus chart-specific ones like `marks.ts`, `labels.ts`, `calendar.ts`, `timeline.ts`), and `index.ts` that runs the empty check, builds the context and assembles the final option. Imports of `./buildOption` resolve to the folder's `index.ts`, so components and tests never change when a builder is split.

Chart conventions:

- Names have no `Chart` suffix (`Bar`, `Line`, `Pie`, `Radar`, folder `bar/`).
- Colors resolve as `color` then `variant` (`primary`, `success`, `info`, `warning`, `destructive`, `neutral`) then palette token (`brand` or `categorical` via `--chart-ds-categorical-1..8`), implemented by `resolveSeriesColor`. Never hardcode theme colors, get them from `readThemeColors()` so light/dark switching works.
- Some ECharts features must be registered explicitly or they are silently ignored (e.g. axis breaks need `AxisBreak` from `echarts/features`, graphic buttons need `GraphicComponent`).
- `onReady` fires before the initial `setOption`, so options set inside it get overwritten on mount. Apply imperative overrides from a parent `useEffect` instead.
- Tests mock `echarts/core`, `echarts/charts`, `echarts/components`, `echarts/renderers` (and `echarts/features` when used), plus `ResizeObserver`. Assert on the option passed to `setOption` or test `buildOption` directly.

### UI components (`packages/ui`)

The package is published from `dist/`. `scripts/generate-package.ts` writes its `package.json` (`exports` for `es` ESM and `lib` CommonJS, runtime-only peers) and `scripts/babel-plugin-fully-specified.cjs` adds `.js` extensions to the ESM build. Keep CSS imports out of component JS so Node can load the package. Style third party parts with Tailwind classes in the component's `styles.ts` (see Calendar) instead of importing their stylesheet in `globals.css`. The root index exports only components, hooks and theme, and `@clera/ui/utils` exports only `cn`.

Each component lives in `src/components/<name>/` with `styles.ts` (`cva` variants composed with `@/utils/tailwind`), `index.ts`, `__tests__`, `__stories__`. Shared sizing and padding scales live in `src/components/_core/`. Docs pages do not live here, they belong in `packages/docs`.

### Stories and docs

`packages/docs/src` layout:

- `blocks/`: building blocks re-exported from `index.ts` for component MDX pages.
- `components/`: internal pieces used by the pages (`CodeBlock`, `ComponentIndex`, ...).
- `utils/`: pure logic with tests (`storyIndex.ts` turns Storybook's `index.json` into the auto-generated component list).
- `pages/`: top-level MDX pages, with `pages/foundations/{colors,spacing,typography}`.
- `assets/`: images used by the docs pages, served by Storybook at `/assets`.

Docs code reaches UI source through `@ui/` (its tsconfig also falls back `@/` to `../ui/src` so UI internals type-check).

Storybook uses `@storybook/nextjs` (`Meta`, `StoryObj`). Each component has an MDX page built from `@clera/docs` components and a stories file where every prop has a full `argTypes` entry (`description`, `table.type.summary`, `table.defaultValue.summary`). Use `parameters.docs.description` for explanatory text instead of JSDoc. Stories with random or animated data set `chromatic: { disableSnapshot: true }`.

Page statuses and notices are data, never hand-written Alerts in MDX. A `status:new|updated|beta|experimental|deprecated` tag on the stories meta drives the sidebar badge, the title badge and a default notice. `@clera/ui` and `@clera/charts` have not been released yet, so do not use `status:new` or `status:updated`, and do not show "New" badges or "new" counts anywhere in docs or the site until the first release. `parameters.notices` adds notices placed on the page, after the subtitle, at the top of a tab or under a `##` heading (see `packages/docs/src/utils/notices/notices.ts`).

## Accessibility

Everything targets WCAG 2.2 AA in light and dark. `DESIGN.md` holds the rules (contrast targets, token pairs, focus, target size, names, forms, motion) and the checklist for new or changed components. Components also have `*.a11y.test.tsx` jest-axe tests, and `pnpm test:a11y` runs axe on every story with a checked-in baseline of known violations that should only shrink.

Accessibility is a requirement, not a follow-up. Every new component or feature, and every change to an existing one (new props, refactors, restyles), is only done when:

- it passes the `DESIGN.md` checklist in light and dark,
- its `*.a11y.test.tsx` covers the new parts and states (names, roles, error and disabled states),
- its stories add nothing to `a11y-baseline.json`, and violations already listed for a component you touch get fixed in the same change,
- its stories and MDX show accessible usage (real labels, named icon-only buttons) and the docs say what the consumer must provide.

## Customization

Every component in `@clera/ui` can be restyled by the consumer, part by part and in every state. Like accessibility, this is a requirement for new components and for changes to existing ones.

- The root takes `className`. Every other visible part gets a `data-slot` and a key in a `classNames` prop typed `Partial<Record<<Name>Slot, string>>`.
- Put a part's class on the element that draws the whole part, padding included, never on an inner wrapper.
- Merge the consumer's class last with `cn` from `@/utils/tailwind`, so tailwind-merge drops the built-in class it replaces.
- Never use `!important` (the `!` suffix) in component classes, it cannot be overridden.
- Set inherited defaults such as text color and font once on the root and let parts inherit them. A part sets its own value only when it differs on purpose, like a subtle description or a disabled state.
- Built-in state styles with compound selectors (`has-[…]`, `group-*`, `peer-*`, `[&…]`) go inside `:where()`, for example `[&:where(:has([data-slot=x]:hover))]:bg-…`, so a consumer's `hover:`, `focus-visible:` or `active:` class beats them. Plain variants like `hover:bg-…` need nothing, tailwind-merge replaces them.
- Separators between repeated parts come from the parent (`divide-y`, `gap`), not from `first:` or `last:` on the part, so a border set on the part wins.
- A component is only done when a test checks that every `classNames` key lands on its `data-slot` element, and that a consumer class wins over each built-in state style it adds.

The docs playground compiles typed classes in the browser, so any Tailwind or token class works there. It fetches two generated files at runtime: `classCatalog.json` (autocomplete list) and `tailwindSource.json` (compiler input). They are never committed. The scripts live in `packages/editor/scripts`. Storybook writes the files to `packages/editor/.generated` through `@clera/editor generate`, the site writes them to `apps/site/public/playground` in its content build, and the editor and docs Jest runs rebuild them (`packages/editor/jest.globalSetup.mjs`) when `globals.css`, tokens or the scripts change.

## Code structure and readability

Code must stay easy to read, maintain and find. These rules apply to every package and app, and to changes in existing files.

### Where things go

```
src/
  components/<feature>/          one folder per feature
    <Feature>.tsx                components at the folder root
    styles.ts                    cva or class constants for this feature
    _hooks/use<Thing>.ts         hooks used only by this feature
    _utils/<thing>.ts            pure helpers used only by this feature
    _utils/__tests__/            their tests
    __tests__/                   component tests
  contexts/<group>/              every React context, never inside components/ or blocks/
    <Name>Context.tsx            context, provider and use<Name> hook
  hooks/                         hooks shared across the whole package
  utils/                         pure logic shared across the whole package
```

- One concern per file. Do not grow catch-all `utils.ts` or `helpers.ts` files.
- No hook file (`use*.ts`) and no helper file sits loose next to components. Hooks go in `_hooks/`, helpers in `_utils/`.
- Contexts and providers live in `src/contexts/<group>/` (`~/contexts/...` in the site, `@/contexts/...` in packages). A module that only stands in for a third party API (for example `apps/site/src/shims/storybook/blocks.tsx`) may re-export a context but does not define it.
- Illustrations and image assets shared by the site and docs live in `@clera/assets` (`packages/assets`), not in `apps/site` or `packages/docs`. Live component previews and animated page scenes are page content and stay with their page.
- Generic UI built for the site or docs goes in `@clera/ui`. The site keeps only content and site wiring.
- Import a package's own files through its alias (`@/`, `~/` in the site, `@charts/` in charts), never with `../` chains. Files in the same folder or its subfolders use `./` (`./styles`, `./_utils`, `./BannerIcon`), not the alias.
- Import a folder through its `index.ts`, not the file inside it (`@/utils/tailwind`, not `@/utils/tailwind/tailwind`). `_utils/` folders get an `index.ts` that re-exports every helper, so they import in one line.

### Import order

Group imports in this order, one group after another:

1. Packages: `react`, third party libraries, icons.
2. Configs: shared config and constants, like `@/components/_core/element-config` or a feature's `./config`.
3. Components: `@/components/...` and same-folder components like `./BannerIcon`.
4. Hooks, utils and libs: `@/hooks/...`, `@/utils/...`, `./_hooks/...`, `./_utils`.
5. Types: `import type { ... } from './types'`.
6. Styles: `./styles` and any other styles module, always the very last import.

```ts
import { forwardRef } from 'react'
import { RiCloseLine } from 'react-icons/ri'
import { elementVariants } from '@/components/_core/element-config'
import { Button } from '@/components/button'
import { BannerIcon } from './BannerIcon'
import { cn } from '@/utils/tailwind'
import { resolveBannerRole } from './_utils'
import type { BannerProps } from './types'
import { bannerStyles } from './styles'
```

### Naming

- No one letter names for variables, parameters or callbacks: `event`, `index`, `rect`, `entry`, `left`/`right`, `previous`/`next`, never `e`, `i`, `r`, `a`, `b`. The only exception is `x` and `y` for coordinates in SVG or geometry math.
- Names say what the value is (`visibleSections`, not `list` or `data2`). Booleans read as questions (`isOpen`, `hasError`, `canSubmit`).
- Components and contexts are PascalCase, hooks start with `use`, files are named after their main export.

### Writing

- No inline code comments in TS/TSX source, tests or stories. Make the code explain itself through names and small functions instead.
- Prefer small functions with early returns over nested conditionals. Extract a named helper instead of a long inline expression.
- Format `.ts` and `.tsx` files with Prettier by explicit path. Never run Prettier on folders that contain MDX or CSS.

## Writing conventions
- Badges and alerts added to docs or site pages use solid variants (for example `variant="info"`, not `outlineInfo`), unless a solid one fails contrast on its surface.
- `Banner` is for a message about the whole app or page, `Callout` for a message about one section, form or card. Both are built on `packages/ui/src/components/_core/message`. Docs notices follow the same split: page wide ones are a `Banner`, the rest a tinted `Callout`.
- Prose in MDX docs and story descriptions must not use em dashes or semicolons.
