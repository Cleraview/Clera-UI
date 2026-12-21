---
'@clera/ui': minor
---

Accessibility fixes for Drawer.

- The drawer is named by its `title`, which now renders as an `h2`. The new `aria-label` and `aria-labelledby` props name a drawer without a title.
- A modal drawer moves focus inside when it opens, keeps Tab inside and returns focus to the trigger when it closes.
- Escape only closes the drawer while it is open.
- With reduced motion, or a `duration` of 0, the drawer opens and closes without a slide.
- The close button no longer submits forms and its icon is hidden from screen readers.
