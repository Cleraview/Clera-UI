---
'@clera/ui': patch
---

Accessibility fixes for Upload and Button.

- Upload names its drop area by the title and the hint line together, so the name matches the visible text.
- Upload announces added, uploaded, failed and removed files in a polite status region.
- After a file is removed, Upload moves focus to the next file, or to the drop area when the list is empty.
- Button hides its `icon` from screen readers, so its text alone names it. Icon only buttons still need an `aria-label`.
