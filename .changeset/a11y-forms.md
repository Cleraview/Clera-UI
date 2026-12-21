---
'@clera/ui': minor
---

Form fields are easier to use with assistive technology.

- Switch has a `label` prop that names it and toggles it on click. Text inside the track is now hidden from screen readers, so pass `label` or `aria-label`.
- Disabled and read-only fields keep their own label instead of showing "Disabled" or "Read Only".
- Required fields set `required` on the control and the asterisk is no longer read out.
- Fields with an error set `aria-invalid`, and `FormItem` links its error message to the field with `aria-describedby`.
- Calendar works as a date picker combobox. It takes an `id`, opens with Enter, Space or Arrow Down, and names its dialog.
- Select takes `aria-label` and `aria-describedby`. ComboBox and Calendar take `aria-describedby`.
