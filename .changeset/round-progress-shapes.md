---
'@clera/ui': minor
---

Add `ProgressCircle` and `ProgressBorder`.

- `ProgressCircle`: circular progress ring with the same `value`, `max`, `variant`, `size`, `label`, `showValue` and `formatValue` props as `Progress`, plus `thickness` and custom center content.
- `ProgressBorder`: wraps an element and fills its outline, following its size and `border-radius` per corner. Supports `radius`, `placement` (`inside` or `center`) and an indeterminate running segment.
- `Attachment` now draws its progress ring with the same shared code.
