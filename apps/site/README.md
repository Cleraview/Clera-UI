# @clera/site

[![Private](https://img.shields.io/badge/app-private-64748b.svg)](#)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![MDX](https://img.shields.io/badge/MDX-1b1f24?logo=mdx&logoColor=white)](https://mdxjs.com/)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-gated-f44b21?logo=lighthouse&logoColor=white)](https://github.com/GoogleChrome/lighthouse-ci)
[![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com/)

The public Clera documentation site at [clera-ui.com](https://clera-ui.com). It renders the same MDX pages and stories as Storybook, with Next.js, as a static export.

## Run it

From the repo root:

```sh
pnpm --filter @clera/site dev      # http://localhost:3000
pnpm --filter @clera/site build    # static export into out/
pnpm --filter @clera/site start
```

`dev`, `build`, `test` and `type-check` run the content build first (`pnpm --filter @clera/site content` runs it alone). It generates the docs routes in `src/app/(docs)/(pages)` and `src/app/preview`, the page index, navigation, Storybook links and changelog in `src/content/*.generated.*`, and the search index and playground data in `public/`. None of these are committed.

## Checks

```sh
pnpm --filter @clera/site test
pnpm --filter @clera/site type-check
pnpm --filter @clera/site lighthouse   # mobile and desktop Lighthouse CI
```

The `site.yaml` workflow gates pull requests on Lighthouse and deploys from `main`.

## How it reuses the docs

The MDX pages come from `@clera/docs` and every package's `__stories__`. Storybook-only APIs are swapped for site versions through webpack aliases in `next.config.mjs`. The replacements live in `src/shims/storybook/`: doc blocks, actions, the preview API, docs links, changelog data and the playground data URL.

## Project structure

```
src/
  app/            App Router: (home), (docs) and preview/ (generated routes), sitemap and robots
  components/     site UI: layout, docs, home, search, preview, seo, consent
  content/        nav and sections, plus generated content (not committed)
  shims/          stand-ins for Storybook APIs
  config/         SEO, analytics and structured data
  contexts/       React contexts and providers
  styles/         site CSS
scripts/          content, search index, dev, build and start scripts
public/           icons, images and generated data, filled by the content build (not committed)
```

Site code imports its own files through `~/`. Generic UI built for the site belongs in `@clera/ui`, so the site keeps only content and wiring.
