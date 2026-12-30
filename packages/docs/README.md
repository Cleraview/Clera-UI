# @clera/docs

[![Private](https://img.shields.io/badge/package-private-64748b.svg)](#)
[![Storybook 10](https://img.shields.io/badge/Storybook-10-FF4785?logo=storybook&logoColor=white)](https://storybook.js.org/)
[![MDX](https://img.shields.io/badge/MDX-1b1f24?logo=mdx&logoColor=white)](https://mdxjs.com/)

All Clera documentation: the MDX building blocks component pages use, and the site pages themselves (Overview, Components, Getting Started, Changelog, Foundations). Storybook and the Next.js site both render it.

Private and consumed from source, never published.

## Building blocks

Component MDX pages import these from `@clera/docs`:

| Block | What it does |
| --- | --- |
| `DocsLayout` | Two-column page body: the first child is the content, the rest is a sticky side column |
| `Canvas` | Live story preview with its source and canvas options |
| `DocInfo` | Import statement and source link for a component |
| `PropsTable` | Props from the story `argTypes` |
| `TableOfContents` | On-page navigation from the headings |
| Playground | Interactive props editor with isolated previews, device modes and class autocomplete |

```mdx
import { Meta, Story } from '@storybook/addon-docs/blocks'
import { Canvas, DocInfo, DocsLayout, PropsTable, TableOfContents } from '@clera/docs'
import * as ButtonStories from './Button.stories'

<Meta title="Components/Button" of={ButtonStories} />

<DocsLayout>
  <div>
    ## Solid

    <Canvas>
      <Canvas.Story>
        <Story of={ButtonStories.Solid} />
      </Canvas.Story>
    </Canvas>

    ## Import

    <DocInfo importStatement={`import { Button } from '@clera/ui'`} sourcePath="components/button" />

    ## API

    <PropsTable />
  </div>
  <div>
    <TableOfContents items={[{ id: 'solid', label: 'Solid' }]} />
  </div>
</DocsLayout>
```

Page statuses and notices are data: a `status:*` tag and `parameters.notices` on the stories meta, never hand-written alerts.

## Project structure

```
src/
  blocks/       building blocks re-exported from index.ts, including playground/
  components/   internal pieces used by the pages (CodeBlock, ComponentIndex, ...)
  contexts/     React contexts and providers
  pages/        top-level MDX pages and foundations/{colors,spacing,typography}
  utils/        pure logic with tests (story index, notices, playground)
  assets/       images served by Storybook at /assets
scripts/        landing, changelog and color data generators
.generated/     landing.json and changelog.json (not committed)
```

The playground editors live in [`@clera/editor`](../editor).

## Development

From the repo root:

```sh
pnpm --filter @clera/storybook dev   # runs generate, then Storybook on :6006
pnpm --filter @clera/docs generate   # rebuild landing and changelog data
pnpm --filter @clera/docs test
pnpm --filter @clera/docs type-check
```

Docs code reaches UI source through `@ui/` and its own files through `@/`.

Prose in MDX and story descriptions avoids em dashes and semicolons.
