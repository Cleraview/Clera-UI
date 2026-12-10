---
'@clera/ui': patch
---

Fix the published package so it installs and resolves in apps. `exports` now points at the built `es` (ESM) and `lib` (CommonJS) files with their types, the ESM build is real ESM with fully specified imports, type declarations no longer contain `@/` paths, SVG logos are compiled into components, and `react-day-picker` styles ship inside the stylesheet, which is exported as `@clera/ui/styles.css`. Only peer dependencies used at runtime are listed and the internal `@clera/tokens` dependency is dropped because its CSS is already compiled in.
