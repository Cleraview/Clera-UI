# CI and checks

How Clera checks a change, from your machine to a published release. Each layer has one job, so nothing slow runs twice for the same commit.

| When | What runs | Goal |
| --- | --- | --- |
| Commit | pre-commit hook on staged files | Catch mistakes in seconds |
| Before you push | `pnpm test:all`, `pnpm test:visual` (optional) | Full check on your machine, free |
| Push to `feat/**`, `fix/**`, `hotfix/**` | `test.yaml` | Fast feedback while you work |
| Pull request to `main` | `merge checks` plus a few side checks | The gate. One required result |
| Push to `main` | test, a11y, e2e, Chromatic, CodeQL, versioning | Confirm `main` and set new baselines |
| Manual | `publish.yaml` | Publish to npm and tag a release |
| Site changes (PR or push to `main`) | `site.yaml` | Lighthouse gate for `apps/site`, then deploy to Vercel from `main` |

## Overview

```mermaid
flowchart LR
  commit[git commit] --> hook[pre-commit hook]
  hook --> push{push}
  push -->|feat/ fix/ hotfix/| test[test.yaml]
  push -->|other branches| none[nothing runs]
  push --> pr[PR to main]
  pr --> merge[merge checks]
  merge --> ready{ready to merge}
  ready -->|merged| main[push to main]
  main --> version[versioning opens Version Packages PR]
  version -->|merged| publish[publish, started by hand]
```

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

`test.yaml` runs on every push to `main`, `feat/**`, `fix/**` and `hotfix/**`. It calls the shared ci-toolbox test workflow (`v1.2.0`) with `codecov-upload: always`, so coverage reaches Codecov from every branch push, not only from `main`. `codecov.yml` splits that one upload into a component per package (ui, charts, docs, editor) by path, so the PR comment shows coverage for each package. The per-package checks are informational and never block a merge.

```mermaid
flowchart TD
  push[push to feat/ fix/ hotfix/] --> pre[pre-test: type-check and lint]
  pre --> matrix[unit tests]
  matrix --> u22[ubuntu, node 22]
  matrix --> u23[ubuntu, node 23]
  matrix --> w22[windows, node 22]
  matrix --> w23[windows, node 23]
  u22 & u23 & w22 & w23 --> done[done]
```

Each push runs to the end, because the concurrency group includes the commit SHA. Other branch prefixes (`chore/`, `docs/` and so on) run nothing on push. Their checks start when the PR opens.

## Pull request to main

Every PR to `main` runs `merge checks` (`merge-checks.yaml`). It decides which jobs the PR needs, builds Storybook once and shares that build, then reports one result: `ready to merge`.

```mermaid
flowchart TD
  pr[open or update PR] --> changes[changes: which jobs are needed]
  pr --> test[test: type-check, lint, jest]
  pr --> changeset[changeset: required for published code]

  changes -->|Storybook needed| storybook[storybook build, uploaded once]
  changes -->|e2e needed| e2e[e2e: playground-next, source and packed]
  changes -->|ui or charts changed| bundle[bundle size: compare with main, PR comment]

  storybook --> a11y[a11y: axe on every story, light and dark]
  storybook --> chromatic[chromatic: snapshots and PR comment]
  changes -->|Storybook not needed| skip[chromatic: marked as passing, no snapshots]

  test & changeset & storybook & a11y & chromatic & skip & e2e & bundle --> ready{ready to merge}
```

`ready to merge` passes when every job above either passed or was skipped on purpose. A newer push to the PR cancels the older run.

These run next to `merge checks` as separate workflows:

| Workflow | Role |
| --- | --- |
| `check-pr-title.yaml` | PR title must follow Conventional Commits |
| `codeql.yaml` | Security analysis |
| `pr-labeler.yaml` | Adds labels from the changed paths. Informational |

### Which jobs a PR needs

The `changes` job reads the files the PR changes compared with its base.

| The PR changes | test | Storybook, a11y, Chromatic | e2e | bundle size | changeset |
| --- | --- | --- | --- | --- | --- |
| `packages/ui/src` source | runs | runs | runs | runs | required |
| `packages/ui` stories, MDX or tests only | runs | runs | skipped | skipped | not required |
| `packages/charts` | runs | runs | skipped | runs | required for `src` |
| `packages/docs` | runs | runs | skipped | skipped | not required |
| `packages/editor` | runs | runs | skipped | skipped | not required |
| `packages/tokens` | runs | runs | runs | skipped | required |
| `apps/playground-next` | runs | runs | runs | skipped | not required |
| Root `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `turbo.json` | runs | runs | runs | skipped | not required |
| `.github/workflows` | runs | runs | runs | skipped | not required |
| Only `.md` files, `.changeset` or other `.github` files | runs | skipped | skipped | skipped | not required |
| The Version Packages PR (`changeset-release/main`) | runs | skipped | skipped | skipped | skipped |

When Storybook is skipped, the Chromatic job still runs with `skip: true`. Chromatic then marks the commit as passing, so its required status never blocks a PR that cannot change any story.

### Bundle size

Runs only when a PR changes `packages/ui` or `packages/charts`. Tests, stories and docs do not count. It builds the PR and `main`, measures every component and chart in both with [size-limit](https://github.com/ai/size-limit) and writes one PR comment, which later pushes update.

| Color | When | Merge |
| --- | --- | --- |
| Green | It got smaller, or nothing grew noticeably | Allowed |
| Yellow | It grew more than 2% and 500 B, and still fits its limit | Allowed, with a warning |
| Red | It is over its limit, or has no limit yet | Blocked, the job fails and so does `ready to merge` |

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

```mermaid
flowchart TD
  merge[PR merged] --> main[push to main]
  main --> test[test.yaml: full matrix]
  main --> a11y[a11y.yaml]
  main --> e2e[e2e.yaml]
  main --> chromatic[visual-regression.yaml: accepts new baseline]
  main --> codeql[codeql.yaml]
  main --> versioning[versioning.yaml]
  versioning -->|changesets found| vpr[opens or updates the Version Packages PR]
  vpr -->|merged, then started by hand| publish[publish.yaml: npm and GitHub release]
```

Runs on `main` are never cancelled. Their concurrency groups include the commit SHA, so two quick merges each get a full result and Chromatic gets a baseline for every commit.

## Docs site (apps/site)

`site.yaml` is separate from `merge checks` and only runs when a change can affect the docs site: `apps/site`, the source of `ui`, `charts`, `docs` and `editor` (plus the editor scripts), the built tokens, the lockfile or the workflow itself. Other packages never wait on it.

```mermaid
flowchart LR
  change[site change] --> build[build apps/site]
  build --> mobile[Lighthouse mobile]
  mobile --> desktop[Lighthouse desktop]
  desktop -->|PR| done[report only]
  desktop -->|push to main, all scores pass| deploy[vercel build and deploy --prod]
```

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

- `merge checks / ready to merge`
- `UI Tests` (Chromatic)
- `CodeQL`
- `check-pr-title`

Leave the labeler informational. Bundle size needs no entry of its own, because `ready to merge` waits for it. `test.yaml` does not need to be required, because `merge checks` runs the tests on every PR.

## Workflow files

| File | Triggers | Called by |
| --- | --- | --- |
| `merge-checks.yaml` | PR to `main` | |
| `test.yaml` | push to `main`, `feat/**`, `fix/**`, `hotfix/**` | |
| `a11y.yaml` | push to `main` | `merge checks`, with the shared Storybook build |
| `e2e.yaml` | push to `main` | `merge checks` |
| `visual-regression.yaml` | push to `main` | `merge checks`, with the shared Storybook build or `skip` |
| `codeql.yaml` | push and PR to `main`, weekly | |
| `check-pr-title.yaml` | PR | |
| `bundle-size.yaml` | | `merge checks`, when ui or charts changed |
| `pr-labeler.yaml` | PR to `main` | |
| `versioning.yaml` | push to `main` | |
| `publish.yaml` | manual | |
| `site.yaml` | push and PR to `main` touching the site, manual | |

`a11y.yaml` and `visual-regression.yaml` take a `storybook-artifact` input. With it they download the build from `merge checks`. Without it, as on a push to `main`, they build Storybook themselves.

## Changing the rules

- To make a path skip or run a job, edit the `Pick the jobs this PR needs` step in `merge-checks.yaml` and update the table above.
- To add a job to the gate, add it to the `needs` list of `ready to merge`. It passes when the job passes or is skipped.
- Inside a called workflow, `github.workflow` is the caller's name. Give every concurrency group its own prefix (`a11y-`, `e2e-`, `visual-regression-`) so they do not collide.
