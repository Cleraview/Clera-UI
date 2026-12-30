# @clera/assets

[![Private](https://img.shields.io/badge/package-private-64748b.svg)](#)
[![React 19](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)](https://react.dev/)

Illustrations and image assets shared by the Clera docs and the site, so both render the same art from one source.

Private and consumed from source, never published.

## Usage

```tsx
import { ButtonIllustration } from '@clera/assets/illustrations/menu'
```

Import from a folder's `index.ts`, not from the file inside it.

## Project structure

```
src/
  illustrations/
    landing/   art for the docs and site landing pages
    menu/      art for the component menu
    _parts/    shared shapes the illustrations are built from
  utils/       helpers used by the illustrations
```

Live component previews and animated page scenes are page content, so they stay with their page in `@clera/docs` or `apps/site`.

## Development

```sh
pnpm --filter @clera/assets type-check
pnpm --filter @clera/assets lint
```

Files import each other through `@assets/`. Other packages import it as `@clera/assets/...`.
