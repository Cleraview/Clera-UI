# Changesets

Every pull request that changes a published package (`@clera/ui`, `@clera/charts`, `@clera/tokens`, or any new package that is not `private`) adds a changeset. A changeset is a small Markdown file in this folder that says which packages changed, how big the change is, and what users will notice.

## Add one

Run this from the repo root on your feature branch, then commit the new file with your code.

```sh
pnpm changeset
```

It asks which packages changed, which of them need a major or minor bump (the rest get a patch), and for a summary. You can also edit the file it writes by hand.

```sh
pnpm changeset status    # list pending changesets and the next version of each package
```

The file holds no commit hash or PR number. When the next release is prepared, the changelog writer finds the commit that added the file, reads its pull request and author from GitHub, and adds the links.

## Template

```md
---
'@clera/ui': patch
---

<Verb> `<Component>` <what the user notices> [when <condition>].

<Optional details: a short paragraph or list. For breaking changes, how to migrate.>

type: a11y
author: @handle
```

The last two lines are optional.

- `type:` overrides the emoji picked from the first word. Use `a11y`, `perf`, `style`, `types`, `deprecation` or `breaking`.
- `author:` credits someone other than the person who committed the file.

## Rules

### One changeset is one change a user would notice

Refactors, tests, CI and docs-only changes need no changeset. Use `pnpm changeset --empty` if a check asks for one anyway. If a pull request makes two unrelated changes, add two changesets, or better, split the pull request.

### The first line is the changelog entry

It is what appears in `CHANGELOG.md` and on the docs site.

- Start with a verb. The verb picks the emoji.

  | Verb | Emoji | Use for |
  | --- | --- | --- |
  | Fix | 🐞 | a bug, described the way the user saw it |
  | Add | 🆕 | a new component, prop or option |
  | Improve | ⚡ | performance or smoother behaviour |
  | Deprecate | 🗑 | something that still works but will be removed |
  | (major bump or `type: breaking`) | ⚠️ | a breaking change |

- Write one sentence that ends with a full stop. Describe the effect for users, not the code you changed.
- Put components, props and values in backticks, written the way they are exported: `` `ComboBox` ``, `` `emptyMessage` ``, `` `size="sm"` ``. Component names in backticks also add the entry to that component's Changelog tab in the docs.
- Do not use em dashes or semicolons.

### Pick the bump

- **patch**: a fix with no API change.
- **minor**: a new prop, component or option that keeps existing code working.
- **major**: anything that breaks existing code, such as a removed or renamed prop or a changed default.

While a package is below 1.0, a major bump jumps it straight to 1.0.0. For a breaking change before 1.0, use **minor** and add `type: breaking`. The entry still gets ⚠️ and is listed first in the release.

### Breaking changes explain how to migrate

````md
---
'@clera/ui': minor
---

Rename the `ComboBox` `onSelect` prop to `onChange`.

Replace `onSelect` with `onChange`. The callback receives the same value.

```tsx
<ComboBox onChange={value => setValue(value)} />
```

type: breaking
````

### One changeset can list several packages

Only do this when it is the same change in each package, for example a token rename that also updates `@clera/ui`.

## Examples

| Avoid | Write |
| --- | --- |
| `test` | No changeset, it is not a user-facing change. |
| `Fixed bug in combobox` | ``Fix `ComboBox` showing a blank list when a search matches no option.`` |
| `Refactor input to use useId` | ``Fix `Input` label not linked to the field when no `id` is passed.`` |
| `Added size` | ``Add a `size` prop to `ComboBox` that matches `Input` sizes.`` |
| `a11y improvements` | ``Link `Input` error messages to the field with `aria-describedby`.`` and `type: a11y` |
| `perf` | ``Improve `Bar` rendering speed for datasets with thousands of points.`` |

## What happens after merge

1. Merged changesets wait in this folder. The docs show them under Upcoming.
2. On every push to `main`, the versioning workflow runs `pnpm changeset:version` and opens or updates one "Version Packages" pull request. It bumps versions, writes each package's `CHANGELOG.md` and deletes the used changesets. Pull requests merged later are added to the same release.
3. Merging the "Version Packages" pull request and running the publish workflow releases the packages.

To change the wording of an entry before a release, edit its changeset in a normal pull request. Edits made directly in the "Version Packages" pull request are overwritten the next time it updates.

## Files in this folder

- `config.json`: Changesets settings. Private packages are never versioned.
- `changelog.cjs`: writes each changelog line with its emoji, pull request link and author.
- `format-changelog.mjs`: runs after `changeset version` and lays out the newest release with a date line and component groups.
- `change-types.mjs`: the change types and emoji, shared with the docs build.
