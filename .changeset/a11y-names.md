---
'@clera/ui': minor
---

Better accessible names for CheckboxGroup and BrandLogo.

- `CheckboxGroup` takes `aria-label` and `aria-labelledby` to name the group. It still falls back to `name`.
- `BrandLogo` names its link `Clera home` or `Clera Console home` instead of `brand logo`, takes an `aria-label` to change it and hides the logo picture from screen readers.
