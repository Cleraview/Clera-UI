# Design and accessibility rules

These rules apply to everything in `@clera/ui`, `@clera/charts` and the docs. The target is **WCAG 2.2 level AA** in both the light and the dark theme. A component is not done until it meets them in both.

## Color and tokens

### Contrast targets

| What | Minimum ratio | WCAG |
| --- | --- | --- |
| Body text, labels, placeholders, helper text, timestamps | 4.5:1 | 1.4.3 |
| Large text (24px, or 18.66px bold) | 3:1 | 1.4.3 |
| Borders that show where a control is (input, select, checkbox, switch track) | 3:1 | 1.4.11 |
| Focus indicators | 3:1 against the surface around them | 1.4.11 |
| Icons that carry meaning (status icons, icon-only buttons) | 3:1 | 1.4.11 |
| Chart lines, bars and points that carry data | 3:1 against the chart surface | 1.4.11 |

Disabled controls and purely decorative elements (dividers between already labelled sections, background art) are exempt.

Measure against the surface the element actually sits on, not only `bg-ds-elevation-surface`. Check sunken, raised, overlay and input surfaces too.

### Pair tokens by role

Text and background tokens come in pairs. Use the pair, never mix freely.

| Background | Text |
| --- | --- |
| `bg-ds-elevation-surface*`, `bg-ds-input`, `bg-ds-neutral*` | `text-ds-default`, `text-ds-subtle`, `text-ds-subtlest` |
| `bg-ds-{tone}` (subtle tint) | `text-ds-{tone}` or `text-ds-default` |
| `bg-ds-{tone}-bold` | `text-ds-inverse` |
| `bg-ds-warning-bold` | `text-ds-warning-inverse` (never `text-ds-inverse`) |
| `bg-ds-scrim` | `text-ds-on-scrim` |
| `bg-ds-selected` | `text-ds-selected` |

`{tone}` is one of `primary`, `info`, `success`, `warning`, `destructive`, `discovery`, `brand`, `selected`.

### Do not

- Put opacity on text (`text-ds-inverse/80`, `opacity-70` on a label). It drops contrast below the target. Use `text-ds-subtle` for secondary text instead.
- Put opacity on a background under text (`bg-ds-neutral-bold/30`) unless you have measured the result on every surface it can appear on.
- Hardcode colors (`#000`, `text-black`, `rgb(...)`) in components or stories. They break in the other theme.
- Use a class that has no token behind it. Tailwind silently drops it.
- Use color as the only way to tell states apart. Pair it with an icon, text, weight or shape (WCAG 1.4.1).

### Changing tokens

Tokens live in `packages/tokens/tokens/color.json`. After editing, run `pnpm --filter @clera/tokens build`, then `pnpm --filter @clera/tokens test`. The test reads the generated CSS and checks every text token at 4.5:1 and every icon, border and chart token at 3:1 on each surface, plus the pairs in the table above, in both themes. A token that passes in light can fail in dark. It runs in CI with the rest of the tests.

The test reads `dist`, so build before testing or it checks the old values. Exemptions such as disabled colors live in `packages/tokens/src/contrast/audit.ts`, each with its reason. Add one only for a token that never sits on those surfaces.

## Focus

- Every interactive element shows a visible focus indicator when reached by keyboard (WCAG 2.4.7).
- Use `focus-visible`, not `focus`, so mouse clicks do not show the ring.
- Never write `outline-none` without a replacement on the same element or on the wrapper that visually represents it.
- The indicator is a 2px ring or border in `border-ds-focused` with at least 2px of offset or contrast against the surface. Fields that show focus on their wrapper (Input) keep doing that, with the same color.
- Focus must not be hidden behind sticky headers, toasts or overlays (WCAG 2.4.11).
- Dialogs, drawers and popovers trap focus while open and return it to the trigger on close.

## Keyboard

- Everything that works with a mouse works with a keyboard (WCAG 2.1.1). Use real `<button>`, `<a href>` and `<input>` elements, or Radix primitives, before reaching for `role="button"` on a `div`.
- Composite widgets follow the WAI-ARIA Authoring Practices keys: arrows inside menus, listboxes, radio groups, tabs and calendars, `Escape` to close, `Home` and `End` where the pattern defines them.
- Scrollable regions that hold content must be reachable by keyboard.

## Target size

- Interactive targets are at least **24×24 CSS px** (WCAG 2.5.8). Small icon buttons such as close buttons get padding to reach that, not just a bigger icon.
- A small control (checkbox, radio) counts its label as part of the target only when clicking the label toggles it.

## Names, labels and roles

- Every control has an accessible name (WCAG 4.1.2):
  - form fields through a `<label htmlFor>` or `aria-labelledby`
  - icon-only buttons and links through `aria-label`
  - switches and checkboxes through their label, which must be wired to the control
- When a control has visible text, its accessible name contains that text, ideally starting with it (WCAG 2.5.3). Do not replace "Upload files" with `aria-label="Dropzone"`.
- Images have `alt`. Decorative images use `alt=""`. Icons next to text get `aria-hidden`. An `svg` with `role="img"` needs `aria-label` or a `<title>`.
- `progressbar`, `meter` and `slider` need a name (`aria-label` or `aria-labelledby`).
- Do not put interactive elements inside another interactive element or inside `progressbar`.
- Only use ARIA attributes that the element's role allows. If a Radix `asChild` trigger lands on a `div`, give the `div` a proper role or render a `button`.
- Multiple `nav` landmarks on one page each get a unique `aria-label` ("Breadcrumb", "Pagination").
- Components render headings no higher than `h2` unless the consumer chooses the level. A page owns its `h1`.

## Forms

- Required fields are marked visibly and with `aria-required`.
- Invalid fields set `aria-invalid="true"` and point to their message with `aria-describedby` (WCAG 3.3.1). Helper text is linked the same way.
- Error text says what is wrong and how to fix it, not only "Invalid".
- Do not rely on placeholder text as the label.

## Status and live updates

- Messages that appear without a page change (toasts, upload progress, async search results, validation summaries) are announced through `role="status"` (polite) or `role="alert"` (urgent only) (WCAG 4.1.3).
- Do not announce on every keystroke or progress tick. Announce the result.

## Motion

- Every animation and transition larger than a color or opacity fade has a `motion-reduce:` fallback that removes or shortens it. Overlays (dialog, drawer, toast, dropdown, tooltip) and skeleton shimmers count.
- Nothing flashes more than three times per second (WCAG 2.3.1).
- Content that moves or updates on its own for more than five seconds can be paused (WCAG 2.2.2).

## Charts

- Each chart renders through `ChartShell`, which gives it `role="img"` and a label. Pass a meaningful `aria-label` that states what the chart shows.
- Series colors come from tokens and must reach 3:1 against the chart surface. When series are told apart by color alone, add a legend, labels or patterns.
- Provide the underlying numbers somewhere for screen reader users (a table, the tooltip text or a summary) when the chart is the only source of them.

## Stories and docs

- Stories are examples people copy, so they follow these rules too: real labels, `alt` text, no hardcoded colors.
- Check every new story in both themes before merging.

## Automated checks

- **Playground.** The Accessibility tab in each component's playground drawer runs axe on the preview every time a prop or the preview theme changes. Hover a failing element in the list to outline it in the preview. Use it while building and check both themes.
- **Unit tests.** Each component has a `*.a11y.test.tsx` that renders it and runs `jest-axe` through `@test-utils/axe` (`packages/ui/test-utils`, outside `src` so it never ships). jsdom cannot measure contrast, so these catch names, roles and ARIA only.
- **Every story in a browser.** `pnpm test:a11y` builds Storybook and runs axe on every story in light and dark with Playwright, including contrast. Known violations live in `apps/storybook/e2e/a11y-baseline.json`, and anything not in it fails. After fixing a violation, run `pnpm test:a11y:update` so the baseline shrinks. Never add to the baseline to get a check passing.

## Checklist for a new or changed component

This checklist is required, not optional. A new component, a new prop or a change to an existing component is not done until every item holds. When you touch a component that already has entries in the baseline, fix them in the same change.

- [ ] Text and borders meet the contrast table in light and dark
- [ ] Only paired tokens, no opacity on text, no hardcoded colors
- [ ] Visible `focus-visible` indicator on every interactive part
- [ ] Fully usable by keyboard, with the APG key pattern for its role
- [ ] Targets at least 24×24
- [ ] Every control and image has a correct accessible name
- [ ] Errors and helper text linked with `aria-describedby`, invalid state with `aria-invalid`
- [ ] Dynamic messages announced through a live region
- [ ] Motion respects `prefers-reduced-motion`
- [ ] axe reports no violations for its stories in either theme
