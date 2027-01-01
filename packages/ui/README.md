# @clera/ui

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/Cleraview/Clera-UI/blob/main/LICENSE)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-0d9488.svg)](https://github.com/Cleraview/Clera-UI/blob/main/DESIGN.md)
[![React 19](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

Accessible React components for the Clera design system. They work in light and dark out of the box, and every part of every component can be restyled.

Documentation: [clera-ui.com](https://clera-ui.com)

## Features

- Accessible by default: WCAG 2.2 AA in light and dark, with keyboard support and screen reader names.
- Light and dark themes from one `ThemeProvider`.
- Restyle any part: the root takes `className`, and every other part has a `classNames` key.
- ESM and CommonJS builds with TypeScript types.
- Built on Radix primitives, styled with Tailwind CSS v4 and design tokens from `@clera/tokens`.

## Installation

```sh
npm install @clera/ui
# or
pnpm add @clera/ui
# or
yarn add @clera/ui
```

Requires React 19.

## Usage

Import the styles once at the root of your app, for example in `app/layout.tsx` or `src/main.tsx`. The font files are optional.

```tsx
import '@clera/ui/styles.css'
import '@clera/ui/styles/satoshi.css'
import '@clera/ui/styles/jetbrains-mono.css'
```

### If your app uses Tailwind CSS v4

Import `tailwind.css` in your main stylesheet instead of `styles.css`. Your own Tailwind then generates every class once, and token classes such as `bg-ds-primary-bold` and `text-ds-body-md` work anywhere in your app.

```css
@import 'tailwindcss';
@import '@clera/ui/tailwind.css';
```

Use one of the two, never both. Two stylesheets built by Tailwind repeat the same classes and can override each other.

This entry also makes `dark:` follow `data-theme="dark"` or the `.dark` class, and sets the default fonts to Satoshi and JetBrains Mono.

### Use your own font

Skip the `satoshi.css` import and set `--font-sans` in your own CSS, after the Clera styles. Satoshi is never downloaded. Use `--font-mono` the same way for code.

```css
:root {
  --font-sans: 'Inter', sans-serif;
}
```

With `next/font`, put the font's variable on `<html>` and point `--font-sans` at it.

```tsx
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

<html lang="en" className={inter.variable}>
```

```css
:root {
  --font-sans: var(--font-inter), sans-serif;
}
```

### Add the theme

Wrap your app in `ThemeProvider` so components follow the light and dark theme.

```tsx
import type { FC, ReactNode } from 'react'
import { ThemeProvider } from '@clera/ui'

interface RootLayoutProps {
  children: ReactNode
}

const RootLayout: FC<RootLayoutProps> = ({ children }) => {
  return <ThemeProvider>{children}</ThemeProvider>
}

export default RootLayout
```

Import components by name.

```tsx
import { useState, type FC } from 'react'
import { Button, Switch } from '@clera/ui'

const Settings: FC = () => {
  const [enabled, setEnabled] = useState(false)

  return (
    <div className="flex items-center gap-space-md">
      <Switch label="Email updates" checked={enabled} onChange={setEnabled} />
      <Button variant="primary">Save</Button>
    </div>
  )
}

export default Settings
```

### Restyling parts

```tsx
<Callout
  variant="info"
  title="Maintenance tonight"
  description="Sign-in may be slow between 22:00 and 23:00."
  className="rounded-lg"
  classNames={{ title: 'text-ds-heading-sm', description: 'text-ds-subtle' }}
/>
```

Your classes are merged last, so they win over the built-in ones, including hover and focus states.

## Entry points

| Import | What it gives you |
| --- | --- |
| `@clera/ui` | Every component, the hooks and `ThemeProvider` |
| `@clera/ui/hooks` | Hooks only |
| `@clera/ui/theme` | `ThemeProvider` and the theme hook |
| `@clera/ui/utils` | `cn`, which merges class names and knows the `ds-*` token classes |
| `@clera/ui/styles.css` | Compiled component styles, for apps without Tailwind |
| `@clera/ui/tailwind.css` | Tokens and component classes for apps with Tailwind CSS v4 |
| `@clera/ui/styles/satoshi.css` | Satoshi font for text |
| `@clera/ui/styles/jetbrains-mono.css` | JetBrains Mono font for code |

## Components

Accordion, Action Bar, Affix, Alert Dialog, Animate, Aspect Ratio, Attachment, Avatar, Badge, Banner, Brand Logo, Bubble, Button, Callout, Card, Code Block, Collapsible, Command, Context Menu, Dialog, Drawer, Dropdown Menu, Form (Calendar, Checkbox, ComboBox, Input, Radio, Select, Switch, Tag Input), Lightbox, Navigation, Popover, Progress, Reaction Picker, Scroll Spy, Search Dialog, Skeleton, Status Hint, Tabs, Toast, Toolbar, Tooltip and Upload.

## Project structure

```
src/
  components/<name>/   one folder per component
    <Name>.tsx
    styles.ts          cva variants
    __tests__/         unit and jest-axe tests
    __stories__/       stories and MDX docs
  components/_core/    shared sizing and padding scales
  hooks/               clipboard, files, layout, motion, utilities
  theme/               ThemeProvider and theme context
  styles/              clera.css (shared styles), package.css (the published CSS) and fonts
  utils/               shared helpers
scripts/               build helpers for the published package.json
```

## Development

This package lives in the [Clera monorepo](https://github.com/Cleraview/Clera-UI). From the repo root:

```sh
pnpm install
pnpm --filter @clera/storybook dev        # browse components on :6006
pnpm --filter @clera/ui test              # jest
pnpm --filter @clera/ui test:unit         # jest without the a11y tests
pnpm --filter @clera/ui type-check
pnpm --filter @clera/ui bundle            # build es, lib, types and css into dist/
pnpm test:e2e:packed                      # test the packed tarball in a Next.js app
```

The package is published from `dist/`. `scripts/generate-package.ts` writes the published `package.json`.

## License

MIT
