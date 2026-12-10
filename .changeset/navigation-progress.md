---
'@clera/ui': minor
---

Add `NavigationProgress`, a top of page bar for route changes. It starts on internal link clicks and finishes on url changes with any router, and also follows an `active` prop, the `navigationProgress` API (`start`, `done`, `track`, `reset`) and the `useNavigationProgress` hook. `withNavigationProgress(router)` starts it from `router.push` and `router.replace`. Supports `placement`, `glow`, `spinner`, `delay`, `minDuration` and `timeout`.
