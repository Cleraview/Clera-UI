# @clera/editor

[![Private](https://img.shields.io/badge/package-private-64748b.svg)](#)
[![React 19](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)](https://react.dev/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

The editors behind the docs playground: a className field with Tailwind and token class autocomplete, and a JSON editor for object and `classNames` props. It also holds the scripts that generate the playground data.

Private and consumed from source by `@clera/docs`, never published.

## What is inside

- **Class autocomplete**: strict matches first, then fuzzy and typo-tolerant close matches computed in the background so typing stays instant. Matched letters are highlighted, unknown classes are underlined, and Ctrl+Space opens the list.
- **JSON editor**: a code view and a field tree side by side, with folding, key and class suggestions, validation against the prop's type, and a maximize mode.
- **Playground data**: `classCatalog.json` (the autocomplete list) and `tailwindSource.json` (input for the in-browser Tailwind compiler), generated from `@clera/ui` styles and `@clera/tokens`.

## Usage

`@clera/docs` imports everything through the package root:

```tsx
import { ClassPropInput, ObjectControl, loadPlaygroundData } from '@clera/editor'
```

`src/index.ts` exports only what docs needs: the two editors, the class and field helpers, their types and the data loader. Everything else stays internal.

## Project structure

```
src/
  components/
    class-input/       className field, suggestion list, underlines
      _hooks/          useClassAutocomplete, useScrollThroughLock, ...
      _utils/classes/  catalog, strict and close matching, search steps
    json-editor/       ObjectControl, code editor, field tree
      _hooks/          editing, folding, draft state
      _utils/          json rules, key suggestions, editing helpers
  contexts/            class-autocomplete and playground-editor providers
  utils/playground/    field helpers and data loaders
  index.ts             public surface for @clera/docs
scripts/               generate-class-catalog.mjs, generate-tailwind-source.mjs
.generated/            generated playground data (not committed)
```

## Playground data

The data files are never committed. They are written to:

- `packages/editor/.generated/` by `pnpm --filter @clera/editor generate`, which Storybook runs before `dev` and `build`.
- `apps/site/public/playground/` by the site content build.
- `packages/editor/.generated/` by Jest's global setup in the editor and docs packages, whenever `globals.css`, the tokens or the scripts are newer than the files.

## Development

From the repo root:

```sh
pnpm --filter @clera/editor generate
pnpm --filter @clera/editor test
pnpm --filter @clera/editor type-check
pnpm --filter @clera/editor lint
```

Files import each other through `@editor/` and reach UI source through `@ui/`.
