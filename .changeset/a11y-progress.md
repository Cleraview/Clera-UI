---
'@clera/ui': patch
---

Accessibility fixes for Progress, ProgressCircle and ProgressBorder.

- Progress and ProgressCircle set `aria-valuetext` from `formatValue`, so screen readers hear the same value that is shown.
- ProgressBorder keeps its content next to the progress bar instead of inside it, so buttons and links it wraps stay reachable and keep their own names. `className` stays on the wrapper and the other props go to the progress bar.
