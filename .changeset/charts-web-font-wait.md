---
'@clera/charts': patch
---

Charts wait for their web font to load before the first draw, so axis labels and legends no longer stay in the fallback font when a chart mounts before the font is ready.
