---
'@clera/ui': patch
---

Fix `Command` and `SearchDialog` zooming the page in on iOS when the search field gets focus.

The field now uses 16px text on touch screens, the smallest size iOS Safari accepts without zooming. Pinch zoom still works and desktop keeps the current size.
