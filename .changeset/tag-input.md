---
'@clera/ui': minor
---

Add `TagInput`, a form field that collects several short values as tags. Enter and comma add a tag, Backspace removes the last one and pasted lists are split. Pass `options` to pick from a filtered suggestion list, with `allowCustom` to also accept new values. Supports `validate`, `maxTags`, `separators`, `allowDuplicates`, sizes, disabled, read only and error states, and works inside `Form.Item`.
