# @clera/playground-next

A Next.js app used only as a fixture for end to end tests of `@clera/ui`. It is never deployed and there is no need to run it by hand. Storybook stays the place for docs and demos.

## Run the tests

```sh
pnpm test:e2e
```

Playwright builds the app, starts it on port 3100, runs the tests in `e2e/` and stops it.

- Locally the tests run in your installed Google Chrome. Set `PLAYWRIGHT_CHANNEL` to use another browser channel.
- In CI they run in the Chromium that ships with Playwright (`pnpm --filter @clera/playground-next exec playwright install --with-deps chromium`).

## Debugging

```sh
pnpm --filter @clera/playground-next debug
```

Starts `next dev` on port 3100. While it runs, `pnpm test:e2e` reuses it instead of building.

## What is inside

- `app/`: App Router pages. `/slow` waits 1.5 seconds on the server, `/fast` is static, `/push` navigates with `router.push`, `/stuck` has a link that never navigates.
- `pages/legacy/`: Pages Router pages with the same slow, link and push cases.
- `@clera/ui` is used from source through `transpilePackages`, with the same per package `@/` alias rewrite as Storybook. The build uses webpack (`--webpack`) because that rewrite is a webpack plugin.
