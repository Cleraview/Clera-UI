---
'@clera/ui': minor
---

Add Progress, Attachment and Upload components.

- `Progress`: linear progress bar built on Radix Progress, with determinate and indeterminate states, six color variants, four sizes and an optional label and value.
- `Attachment`: file row with a file type icon, size, upload status, progress, error message, and remove and retry actions.
- `Upload`: drag and drop area with `accept`, `maxSize` and `maxFiles` checks that lists files as attachments. It does not send files itself, so it works with any upload backend.
