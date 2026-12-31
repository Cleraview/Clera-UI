# @clera/assets

[![Private](https://img.shields.io/badge/package-private-64748b.svg)](#)
[![React 19](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)](https://react.dev/)

Illustrations, photos and image assets shared by the stories, the docs and the site, so all of them use one source.

Private and consumed from source, never published.

## Usage

```tsx
import { ButtonIllustration } from '@clera/assets/illustrations/menu'
```

Import illustrations from a folder's `index.ts`, not from the file inside it. Import photos and images by file:

```tsx
import SnowyMountains from '@clera/assets/photos/nature/snowy-mountains.jpg'
```

## Project structure

```
src/
  illustrations/
    landing/   art for the docs and site landing pages
    menu/      art for the component menu
    _parts/    shared shapes the illustrations are built from
  photos/
    nature/    landscapes, credits in CREDITS.md
    team/      people at work
    people/    portraits for avatars
  images/      screenshots, promo art and the theme switcher images
  emoji/       animated emoji, license in README.md
  utils/       helpers used by the illustrations
```

Keep photos at 1600 pixels or less on the long side. Images that ship with `@clera/ui`, like the brand logo and the fonts, stay in `packages/ui/src/assets`.

Live component previews and animated page scenes are page content, so they stay with their page in `@clera/docs` or `apps/site`.

## Development

```sh
pnpm --filter @clera/assets type-check
pnpm --filter @clera/assets lint
```

Files import each other through `@assets/`. Other packages import it as `@clera/assets/...`.
