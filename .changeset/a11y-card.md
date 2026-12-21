---
'@clera/ui': minor
---

Accessibility fixes for Card.

- A linked card's link now has a name. It comes from a text `title`, or from the new `linkLabel` prop.
- The link shows a focus ring around the card.
- A text `title` renders as an `h3` instead of an `h1`. The new `titleAs` prop picks `h2` to `h6` or `p`.
- A thumbnail without `thumbnailMeta` gets an empty alt and is treated as decorative.
- The separators between meta items are hidden from screen readers.
