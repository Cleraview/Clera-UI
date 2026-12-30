# CI and checks

How Clera checks a change, from your machine to a published release. Each layer has one job, so a branch and its PR do not run the same tests twice.

| When | What runs | Goal |
| --- | --- | --- |
| Commit | pre-commit hook on staged files | Catch mistakes in seconds |
| Before you push | `pnpm test:all`, `pnpm test:visual` (optional) | Full check on your machine, free |
| Push to a branch without a PR | `push-checks.yaml` | Every test and the package check while you work |
| Pull request to `main` | `PR merge checks` plus a few side checks | The gate. One required result |
| Push to `main` | every test, package check, a11y, e2e, Chromatic, CodeQL, versioning | Confirm `main` and set new baselines |
| Manual | `publish.yaml` | Publish to npm and tag a release |
| Site changes in a PR | `site.yaml` | Lighthouse report for `apps/site` |
| Manual, from `main` | `site.yaml` | Lighthouse gate, then deploy the site to Vercel preview or production |

File names say how a workflow starts. `push-*` runs on pushes to work branches, `pr-*` runs on pull requests, and `wc-*` can be called by another workflow.

## Overview

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./diagrams/ci-overview-dark.png">
  <img src="./diagrams/ci-overview-light.png" width="525" alt="A git commit runs the pre-commit hook, then you push. A branch without a PR runs push checks. A PR to main runs PR merge checks, which end in done. Merging pushes to main, where versioning opens the Version Packages PR. After that one is merged, publish is started by hand.">
</picture>

## Local checks

The pre-commit hook (`.lintstagedrc.cjs`) only looks at staged files.

- Staged `packages/*/src/**/*.{ts,tsx}` runs `type-check` for that package and every package that depends on it (through Turbo, with incremental `tsc`), then `jest --findRelatedTests` for the staged files.
- Staged JS and TS files under a `src/` folder run `eslint --cache` in their own workspace.

Before you push, these cover what CI will check:

```sh
pnpm test:all       # lint, type-check, unit tests, axe on every story
pnpm test:visual    # screenshots of every story, compared with main
```

`pnpm test:visual` builds `main` in a temporary worktree, screenshots every story in light and dark on both builds, and opens an HTML report of what changed. Results live in `apps/storybook/.visual`, which git ignores. Useful flags:

| Flag | Use |
| --- | --- |
| `--story <text>` | Only stories whose title, name or id contains the text. Repeatable |
| `--base <ref>` | Compare with another branch, tag or commit |
| `--skip-build` | Reuse the last Storybook build of your working tree |
| `--no-open` | Do not open the report |

## Push to a work branch

`push-checks.yaml` runs on a push to every branch except `main` and `changeset-release/**`. A push that only changes `.md` files is skipped. It first looks for an open PR from that branch to `main`. When there is one it stops, because the PR already runs every test.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./diagrams/push-to-branch-dark.png">
  <img src="./diagrams/push-to-branch-light.png" width="567" alt="A push to a branch looks for an open PR to main. If there is one it stops, because the PR runs everything. If not, it runs wc-test.yaml and wc-package-check.yaml.">
</picture>

It calls the same files as the PR, so a branch gets the same tests. Coverage is measured but not sent to Codecov. Bundle size, e2e, a11y and Chromatic wait for the PR. A newer push cancels the older run. When you push and open the PR right after, both can run once, because the PR did not exist yet when the push started.

## Pull request to main

Every PR to `main` runs `PR merge checks` (`pr-merge-checks.yaml`). It decides which jobs the PR needs, builds Storybook once and shares that build, then reports one result: `done`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./diagrams/pr-merge-checks-dark.png">
  <img src="./diagrams/pr-merge-checks-light.png" width="1128" alt="Opening or updating a PR starts test, changeset and changes. The changes job decides what else runs: the storybook build when Storybook is needed, e2e when e2e is needed, bundle size when ui, charts or the size tool changed, and package check when ui or tokens changed. The storybook build feeds a11y and chromatic. When Storybook is not needed, chromatic is marked as passing. Every job leads to done.">
</picture>

`done` passes when every job above either passed or was skipped on purpose. A newer push to the PR cancels the older run.

These run next to `PR merge checks` as separate workflows:

| Workflow | Role |
| --- | --- |
| `pr-check-title.yaml` | PR title must follow Conventional Commits |
| `codeql.yaml` | Security analysis |
| `pr-labeler.yaml` | Adds one label for the kind of change, from the PR title, and `ui`, `charts` or `tokens` when that package changes. Informational |

### Tests and coverage

`wc-test.yaml` runs these jobs at the same time, on PRs, on `main` and on branches without a PR:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./diagrams/tests-dark.png">
  <img src="./diagrams/tests-light.png" width="654" alt="A PR, main or a branch without a PR starts six jobs at once: type-check and lint, coverage for ui, charts, docs and editor, newest React for ui and charts, server rendering of every UI story, tests of the other packages, and every test on Windows. Coverage goes to Codecov on PRs and main only.">
</picture>

| Job | What it runs |
| --- | --- |
| type-check and lint | Every package |
| coverage | Jest with coverage for `ui`, `charts`, `docs` and `editor`, one job each |
| newest react | Jest without coverage for `ui` and `charts` on the newest React 19, because the lockfile holds an older one |
| server rendering | Renders every UI story in Node, without a browser, like Next.js does on the server |
| tests (other packages) | Jest without coverage for every other package |
| tests (windows) | Every test on Windows, without coverage |

On PRs and `main`, each coverage job uploads its own report to Codecov. `codecov.yml` waits for all four before it comments or reports a status (`after_n_builds`), and splits coverage into a component per package. The per-package checks are informational and never block a merge. The run on `main` gives Codecov the numbers a PR is compared with.

A new package runs in the other packages job by itself. To collect its coverage, add it to the `coverage` matrix, exclude it from the other packages job, and raise both `after_n_builds` values.

### Which jobs a PR needs

The `changes` job reads the files the PR changes compared with its base.

| The PR changes | test | Storybook, a11y, Chromatic | e2e | bundle size | package check | changeset |
| --- | --- | --- | --- | --- | --- | --- |
| `packages/ui/src` source | runs | runs | runs | runs | runs | required |
| `packages/ui` stories, MDX or tests only | runs | runs | skipped | skipped | skipped | not required |
| `packages/charts` | runs | runs | skipped | runs | skipped | required for `src` |
| `packages/docs` | runs | runs | skipped | skipped | skipped | not required |
| `packages/editor` | runs | runs | skipped | skipped | skipped | not required |
| `packages/tokens` | runs | runs | runs | skipped | runs | required |
| `apps/playground-next` | runs | runs | runs | skipped | skipped | not required |
| Root `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `turbo.json` | runs | runs | runs | skipped | runs for the lockfile or `pnpm-workspace.yaml` | not required |
| `packages/configs/bundle-size` | runs | runs | runs | runs | skipped | not required |
| `packages/configs/package-check` | runs | runs | runs | skipped | runs | not required |
| `.github/workflows` | runs | runs | runs | runs for `wc-bundle-size.yaml` | runs for `wc-package-check.yaml` | not required |
| Only `.md` files, `.changeset` or other `.github` files | runs | skipped | skipped | skipped | skipped | not required |
| The Version Packages PR (`changeset-release/main`) | runs | skipped | skipped | skipped | skipped | skipped |

When Storybook is skipped, the Chromatic job still runs with `skip: true`. Chromatic then marks the commit as passing, so its required status never blocks a PR that cannot change any story.

### Visual changes with TurboSnap

Chromatic counts every snapshot against a monthly limit, so `wc-visual-regression.yaml` turns on TurboSnap. It takes new snapshots only of the stories a change can affect, and reuses the rest at a lower cost.

- Storybook is built with `--stats-json`, which writes the file TurboSnap reads to follow imports.
- The Storybook build and Chromatic check out the last commit of the PR, not the temporary merge commit GitHub creates, because TurboSnap compares real commits.
- CSS, tokens, fonts and static images are not in that file. They are listed under `externals`, and changing one of them takes every snapshot again.
- Components that the docs blocks use, such as `Button`, `Badge` and `Tabs`, also take every snapshot again, because the Storybook preview loads those blocks for every story.

To see what a change affects, build Storybook with `--stats-json` and run `npx chromatic trace <file> --storybook-base-dir apps/storybook --storybook-config-dir apps/storybook/.storybook --stats-file <path to preview-stats.json>` from the root.

### Package check

`wc-package-check.yaml` builds `@clera/ui` once and shares the build with these jobs:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./diagrams/package-check-dark.png">
  <img src="./diagrams/package-check-light.png" width="537" alt="@clera/ui is built once. The build feeds the ui tests on the es files, the ui tests on the lib files, and a pack step like npm would do. The packed package is then checked for exports and types, publish dry run, Node, Vite and umd.">
</picture>

The UI tests run against `dist/es` and `dist/lib` instead of the source, through `packages/ui/jest.config.built.ts`. The brand logo test is left out because its snapshot expects the fake SVG used in source tests. The packed checks use the package the way a consumer gets it:

| Script | What it catches |
| --- | --- |
| `check:exports` | Wrong `exports`, missing files and types that do not resolve, with `publint` and `are-the-types-wrong` |
| `check:publish` | A package npm would refuse, or workspace versions left in it. Nothing is published, and the npm login is not tested |
| `check:node` | Entries that do not load with `import` or `require`, or export different names |
| `check:vite` | An app without Next.js that does not build, render, get styles or open a dialog, and a umd file that does not load in a browser or exports different names |

The Next.js app is covered by the packed run of `wc-e2e.yaml`. `@clera/charts` is not checked because it has no build yet. To run the checks locally:

```sh
pnpm --filter @clera/ui bundle
BUILT_FORMAT=es pnpm --filter @clera/ui test:built
pnpm --filter @clera/package-check run pack
pnpm --filter @clera/package-check check:exports
pnpm --filter @clera/package-check check:publish
pnpm --filter @clera/package-check check:node
pnpm --filter @clera/package-check check:vite
```

### Bundle size

Runs only when a PR changes `packages/ui`, `packages/charts` or the size tool itself. Tests, stories and docs do not count. It builds the PR and `main`, measures every component and chart in both with [size-limit](https://github.com/ai/size-limit) and writes one PR comment, which later pushes update.

| Color | When | Merge |
| --- | --- | --- |
| Green | It got smaller, or nothing grew noticeably | Allowed |
| Yellow | It grew more than 2% and 500 B, and still fits its limit | Allowed, with a warning |
| Red | It is over its limit, or has no limit yet | Blocked, the job fails and so does `done` |

The comment shows what changed by at least 1% first, then the totals, then a folded list of every component and chart. The list comes from what the packages export, so a new component is found by itself. Sizes are minified and gzipped, without React and Next.js. `@clera/charts` is measured from source because it has no build yet.

Limits live in `packages/configs/bundle-size/limits.json`, about 10% above the size at the time. The thresholds are in `bundle-size.config.mjs` next to it. Build first, then:

```sh
pnpm --filter @clera/ui bundle
pnpm --filter @clera/bundle-size measure        # print every size
pnpm --filter @clera/bundle-size limits         # add limits for new components, drop removed ones
pnpm --filter @clera/bundle-size limits Button  # recalculate the limit of Button
```

When growth is worth it, raise the limit in the same PR so reviewers see it.

### The changeset rule

A PR that changes published code in `packages/ui/src`, `packages/charts/src` or `packages/tokens` must add a file under `.changeset/`. Tests, stories and MDX do not count as published code. Run `pnpm changeset` to add one, or `pnpm changeset --empty` when the change needs no release.

Until the first release there is no `v*` tag, so the check passes without a changeset. It turns on by itself once `publish.yaml` pushes the first release tag.

## Push to main

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./diagrams/push-to-main-dark.png">
  <img src="./diagrams/push-to-main-light.png" width="948" alt="A merged PR pushes to main and starts wc-test with coverage to Codecov, wc-package-check, wc-a11y, wc-e2e, wc-visual-regression which accepts the new baseline, codeql and versioning. When versioning finds changesets it opens or updates the Version Packages PR. After that is merged, publish is started by hand and releases to npm and GitHub.">
</picture>

Runs on `main` are never cancelled. Their concurrency groups include the commit SHA, so two quick merges each get a full result and Chromatic gets a baseline for every commit.

## Docs site (apps/site)

`site.yaml` is separate from `PR merge checks`. On a PR it only runs when a change can affect the docs site: `apps/site`, the source of `ui`, `charts`, `docs` and `editor` (plus the editor scripts), the built tokens, the lockfile or the workflow itself. Other packages never wait on it. A push to `main` does not start it. To deploy, open Actions, pick `site`, choose Run workflow on `main` and select `preview` or `production`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./diagrams/docs-site-dark.png">
  <img src="./diagrams/docs-site-light.png" width="412" alt="A site change in a PR, or a run started by hand, builds apps/site and runs Lighthouse for mobile, then desktop. On a PR it only reports. When started by hand on main and all scores pass, it deploys to the chosen environment, Vercel preview or Vercel production.">
</picture>

Lighthouse audits the home page and a doc page three times each and checks the median against these scores:

| Category | Minimum |
| --- | --- |
| Performance | 90 |
| Accessibility | 100 |
| Best practices | 95 |
| SEO | 100 |

The reports are uploaded as the `lighthouse-reports` artifact. Run the same check locally with `pnpm --filter @clera/site build` and then `pnpm --filter @clera/site lighthouse`. The thresholds live in `apps/site/lighthouserc.cjs`.

The site deploys only from this workflow. `apps/site/vercel.json` turns off Vercel Git deployments, so a push never reaches production without passing Lighthouse first. The deploy job needs these repository secrets:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

The Vercel project leaves its root directory empty, like the Storybook project, and the deploy job runs the Vercel CLI from `apps/site`. To deploy by hand, run `pnpm --filter @clera/site doc:deploy` after linking the project once with `vercel link` inside `apps/site`. The site is a static export, and `next.config.mjs` aliases `next/link` to `src/shims/next/link.tsx` so links do not prefetch by default. A static export prefetch fetches the first bytes of each page with an HTTP range request, Vercel caches that partial page in Chrome, and Chrome crashes ("Aw, Snap!") when you reload a page reached that way. Production variables such as `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_SITE_URL` live in the Vercel project, and `vercel pull` brings them into the build. For the Lighthouse build, set the same values as the repository variables `GA_ID` and `SITE_URL`. See `apps/site/.env.example` for every variable.

## Required checks

Set these as required in the `main` ruleset:

- `done`
- `UI Tests` (Chromatic)
- `CodeQL`
- `check-pr-title`

Leave the labeler informational. Tests, bundle size and the package check need no entry of their own, because `done` waits for them.

## Workflow files

| File | Triggers | Called by |
| --- | --- | --- |
| `push-checks.yaml` | push to every branch except `main` and `changeset-release/**`, stops when the branch has a PR | |
| `pr-merge-checks.yaml` | PR to `main` | |
| `wc-test.yaml` | push to `main` | `PR merge checks`, `push checks` |
| `wc-a11y.yaml` | push to `main` | `PR merge checks`, with the shared Storybook build |
| `wc-e2e.yaml` | push to `main` | `PR merge checks` |
| `wc-visual-regression.yaml` | push to `main` | `PR merge checks`, with the shared Storybook build or `skip` |
| `wc-bundle-size.yaml` | | `PR merge checks`, when ui, charts or the size tool changed |
| `wc-package-check.yaml` | push to `main` | `PR merge checks`, when ui or tokens changed, and `push checks` |
| `codeql.yaml` | push and PR to `main`, weekly | |
| `pr-check-title.yaml` | PR | |
| `pr-labeler.yaml` | PR to `main` | |
| `versioning.yaml` | push to `main` | |
| `publish.yaml` | manual | |
| `site.yaml` | PR to `main` touching the site, manual for deploys | |

`wc-a11y.yaml` and `wc-visual-regression.yaml` take a `storybook-artifact` input. With it they download the build from `PR merge checks`. Without it, as on a push to `main`, they build Storybook themselves.

## Changing the rules

- To make a path skip or run a job, edit the `Pick the jobs this PR needs` step in `pr-merge-checks.yaml` and update the table above.
- To add a job to the gate, add it to the `needs` list of `done`. It passes when the job passes or is skipped.
- Inside a called workflow, `github.workflow` is the caller's name. Give every concurrency group its own prefix (`test-`, `package-check-`, `a11y-`, `e2e-`) so they do not collide.
- To change a diagram, edit its source in `.github/diagrams/*.eraser`, paste it into Eraser as a flowchart, and export the light and dark PNG at 2x without a background over the old files. Update the alt text in this file too.
