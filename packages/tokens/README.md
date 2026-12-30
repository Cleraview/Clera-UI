# @clera/tokens

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/Cleraview/Clera-UI/blob/main/LICENSE)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-0d9488.svg)](https://github.com/Cleraview/Clera-UI/blob/main/DESIGN.md)

Design tokens for the Clera design system: color, spacing, typography, radius, border width, blur, duration and easing. Sources are JSON, and the generated CSS is committed so consumers never run the generator.

> Not released yet.

## What you get

| Path | Contents |
| --- | --- |
| `tokens/*.json` | Token sources |
| `dist/themes/*.css` | Tailwind v4 `@theme` blocks, so tokens become utilities like `bg-ds-primary-bold` and `text-ds-subtle` |
| `dist/native/*.css` | The same tokens as plain CSS custom properties |
| `dist/utilities/typography.css` | Typography utilities such as `text-ds-heading-sm` and `text-ds-label-md` |

Dark mode values apply under `[data-theme="dark"]` on `<html>`.

## Usage

With Tailwind v4:

```css
@import 'tailwindcss';
@import '@clera/tokens/themes/color.css';
@import '@clera/tokens/themes/spacing.css';
@import '@clera/tokens/utilities/typography.css';
```

Without Tailwind, use the custom properties directly:

```css
@import '@clera/tokens/native/color.css';

.notice {
  color: var(--text-color-ds-default);
}
```

`@clera/ui` already includes the tokens it needs, so apps using it only import `@clera/ui/styles.css`, or `@clera/ui/tailwind.css` when they use Tailwind CSS v4.

## Project structure

```
tokens/        JSON sources, one file per token group
config/        token-gen.json, generator settings
scripts/       generate-tokens.ts
src/contrast/  contrast checks for the color pairs
dist/          generated CSS (committed)
```

## Development

Edit `tokens/*.json`, then regenerate and commit `dist/` with the JSON:

```sh
pnpm --filter @clera/tokens build
pnpm --filter @clera/tokens test
```

## License

MIT
