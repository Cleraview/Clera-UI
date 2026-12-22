---
'@clera/ui': minor
---

Add NavigationMenu for the top navigation of a site.

- Pass the sections as `items`, or compose the menu from `NavigationMenuItem`, `NavigationMenuMega`, `NavigationMenuSection`, `NavigationMenuGroup`, `NavigationMenuGroupLink`, `NavigationMenuTrigger`, `NavigationMenuContent`, `NavigationMenuGrid`, `NavigationMenuCard`, `NavigationMenuLink` and `NavigationMenuFooterLink`.
- Panels open on hover, click or keyboard and close with Escape.
- `layout="mega"` opens full width panels with an inner container, titled groups of links with a View all link and preview cards beside them. Sections can also set a `title` and `description` above their cards.
- `variant` picks an `outlined` panel or an `elevated` one with a shadow and no border.
- Each section can set its own `columns`, `badge`, `icon`, `classNames`, `renderItem` or a whole `content` panel.
- `linkAs` renders your router link and `activeHref` marks the current page.
- `NavigationMenuDrawer` lists the same `items` in a Drawer for small screens.
