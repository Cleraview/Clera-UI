# @clera/playground-next

[![Private](https://img.shields.io/badge/app-private-64748b.svg)](#)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)

A Next.js app used only as a fixture for end to end tests of `@clera/ui`. It is never deployed and there is no need to run it by hand. Storybook stays the place for docs and demos.

## Run the tests

```sh
pnpm test:e2e
```

Playwright builds the app, starts it on port 3100, runs the tests in `e2e/` and stops it.

- Locally the tests run in your installed Google Chrome. Set `PLAYWRIGHT_CHANNEL` to use another browser channel.
- In CI they run in the Chromium that ships with Playwright (`pnpm --filter @clera/playground-next exec playwright install --with-deps chromium`).

## Test the published package

```sh
pnpm test:e2e:packed
```

Builds `@clera/ui` with `bundle`, packs `packages/ui/dist` with `npm pack` exactly as it would be published, installs the tarball into a temporary copy of this app outside the workspace and runs the same tests with `CLERA_UI_PACKED=1`. This catches problems only real consumers see, like broken `exports`, a missing `'use client'` or CSS imported from JavaScript.

In this mode the App Router uses `@clera/ui/tailwind.css` through `app/tailwind.css`, like an app with its own Tailwind, and the Pages Router uses the compiled styles. `e2e/tailwind-entry.spec.ts` runs only here.

- `SKIP_BUNDLE=1` reuses the current `packages/ui/dist`.
- `KEEP_PACKED=1` keeps the temporary app and prints its path.
- Arguments are passed to Playwright, for example `pnpm test:e2e:packed -g "Pages Router"`.

## Debugging

```sh
pnpm --filter @clera/playground-next debug
```

Starts `next dev` on port 3100. While it runs, `pnpm test:e2e` reuses it instead of building.

## Project structure

```
app/            App Router pages: slow, fast, push and stuck cases
pages/legacy/   Pages Router pages with the same cases
e2e/            Playwright tests
```

## What is inside

- `app/`: App Router pages. `/slow` waits 1.5 seconds on the server, `/fast` is static, `/push` navigates with `router.push`, `/stuck` has a link that never navigates, `/tailwind` mixes the app's own classes with ours, `/images` puts `next/image` inside `AspectRatio`.
- `pages/legacy/`: Pages Router pages with the same slow, link and push cases.
- `@clera/ui` is used from source through `transpilePackages`, with the same per package `@/` alias rewrite as Storybook. The build uses webpack (`--webpack`) because that rewrite is a webpack plugin.
