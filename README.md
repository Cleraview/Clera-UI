# Clera

[![test & coverage](https://github.com/Cleraview/Clera-UI/actions/workflows/wc-test.yaml/badge.svg)](https://github.com/Cleraview/Clera-UI/actions/workflows/wc-test.yaml)
[![CodeQL](https://github.com/Cleraview/Clera-UI/actions/workflows/codeql.yaml/badge.svg)](https://github.com/Cleraview/Clera-UI/actions/workflows/codeql.yaml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-0d9488.svg)](./DESIGN.md)
[![React 19](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)](https://react.dev/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![pnpm](https://img.shields.io/badge/pnpm-10-f69220?logo=pnpm&logoColor=white)](https://pnpm.io/)
[![Turborepo](https://img.shields.io/badge/Turborepo-ef4444?logo=turborepo&logoColor=white)](https://turbo.build/)

Monorepo for the Clera design system: accessible React components, charts and design tokens that work in light and dark, plus the Storybook and the Next.js site that document them.

The published packages (`@clera/ui`, `@clera/charts`, `@clera/tokens`) have not had their first release yet.

## Packages and apps

| Name | Location | Published | What it is |
| --- | --- | --- | --- |
| [`@clera/ui`](./packages/ui) | `packages/ui` | yes | React components built on Radix, styled with Tailwind v4 and `cva` |
| [`@clera/charts`](./packages/charts) | `packages/charts` | yes | Chart components on tree-shaken Apache ECharts |
| [`@clera/tokens`](./packages/tokens) | `packages/tokens` | yes | Design tokens as JSON sources and generated CSS |
| [`@clera/docs`](./packages/docs) | `packages/docs` | no | MDX building blocks and the documentation pages |
| [`@clera/editor`](./packages/editor) | `packages/editor` | no | Class name autocomplete and JSON editor for the docs playground |
| [`@clera/assets`](./packages/assets) | `packages/assets` | no | Illustrations shared by the docs and the site |
| [`@clera/config-jest`](./packages/configs/jest) | `packages/configs/jest` | no | Shared Jest base config |
| [`@clera/bundle-size`](./packages/configs/bundle-size) | `packages/configs/bundle-size` | no | Measures every component and chart for the bundle size comment on PRs |
| [`@clera/package-check`](./packages/configs/package-check) | `packages/configs/package-check` | no | Packs `@clera/ui` like npm would and checks that it installs and works |
| [`@clera/storybook`](./apps/storybook) | `apps/storybook` | no | One Storybook for every package, plus a11y and visual tests |
| [`@clera/site`](./apps/site) | `apps/site` | no | Public docs site on Next.js, built from the same MDX |
| [`@clera/playground-next`](./apps/playground-next) | `apps/playground-next` | no | Next.js fixture for Playwright end to end tests |

Packages depend on each other with `workspace:*`. The private packages are consumed from source, so they have no build step.

An arrow points from a package to the packages and apps that use it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/diagrams/packages-dark.png">
  <img src="./.github/diagrams/packages-light.png" width="534" alt="Package diagram. @clera/tokens is used by @clera/ui and @clera/charts. @clera/ui is used by @clera/charts, @clera/editor, @clera/docs and apps/playground-next. @clera/editor and @clera/assets are used by @clera/docs. @clera/docs and @clera/charts are used by apps/storybook and apps/site.">
</picture>

## Project structure

```
.
├── apps/
│   ├── playground-next/   Next.js fixture for e2e tests of @clera/ui
│   ├── site/              public docs site (Next.js)
│   └── storybook/         Storybook, a11y baseline and visual tests
├── packages/
│   ├── assets/            shared illustrations
│   ├── charts/            @clera/charts
│   ├── configs/
│   │   ├── bundle-size/   bundle size report and limits
│   │   ├── jest/          shared Jest config
│   │   └── package-check/ checks of the packed @clera/ui
│   ├── docs/              MDX blocks and docs pages
│   ├── editor/            playground editors and data scripts
│   ├── tokens/            @clera/tokens
│   └── ui/                @clera/ui
├── .changeset/            release notes and changelog tooling
├── .github/               workflows, labels and ci.md
├── CLAUDE.md              conventions for code and docs
├── DESIGN.md              accessibility rules and checklist
└── turbo.json
```

## Requirements

- Node 22 or newer
- pnpm 10. Run `corepack enable` and it uses the version pinned in `package.json`

The repo is pnpm only, so `npm install` and `yarn` are blocked.

## Getting started

```sh
pnpm install
pnpm --filter @clera/storybook dev   # Storybook on http://localhost:6006
pnpm --filter @clera/site dev        # docs site on http://localhost:3000
```

`@clera/tokens` keeps its generated CSS in `dist/`, so nothing needs building first.

## Commands

Tasks run through Turborepo from the root, across every package, with caching.

```sh
pnpm lint             # eslint
pnpm test             # jest
pnpm type-check       # tsc --noEmit
pnpm build
pnpm test:coverage    # jest with coverage
pnpm test:e2e         # Playwright against apps/playground-next
pnpm test:e2e:packed  # the same tests against the packed @clera/ui tarball
pnpm test:a11y        # axe on every story in light and dark
pnpm test:visual      # screenshots every story against main
pnpm test:all         # lint, type-check, test and test:a11y
```

Scope anything to one package with `--filter`:

```sh
pnpm --filter @clera/charts test
pnpm --filter @clera/ui exec jest src/components/button
```

## Editing tokens

Token sources live in `packages/tokens/tokens/*.json`. After changing them, regenerate the CSS and commit it with the JSON:

```sh
pnpm --filter @clera/tokens build
```

## Releasing

Versioning goes through Changesets. [.changeset/README.md](./.changeset/README.md) explains how to write one.

```sh
pnpm changeset          # describe your change
pnpm changeset:version  # apply the bumps and update changelogs
```

Changesets are not required until the first release.

## Contributing

- Commits and PR titles follow Conventional Commits, checked by commitlint.
- Pre-commit runs lint-staged on staged files: type-check and related tests for touched sources, eslint for touched files.
- Every new or changed component meets WCAG 2.2 AA in light and dark. See [DESIGN.md](./DESIGN.md).
- [CLAUDE.md](./CLAUDE.md) holds the code conventions (folders, imports, naming, customization).
- [.github/ci.md](./.github/ci.md) explains every CI workflow and what runs on a PR.

## License

MIT. See [LICENSE](./LICENSE).
