---
'@clera/ui': patch
---

Mark modules that use client only React APIs with `'use client'` (`ThemeContext`, `Drawer`, `DropdownCore`, `CommandMenu`, form input hooks, the Attachment group context and `useIsomorphicLayoutEffect`), so importing `@clera/ui` from a Next.js Server Component no longer fails to build.
