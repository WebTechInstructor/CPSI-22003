---
---

# Checkpoint 02: Targeted Label and Instruction Repair

**Audience:** Instructor-only  
**Use point:** Module 03, Meeting 1 live refactor demonstration

## Starting State

Reset to `../00-legacy-baseline/`. Reproduce the issue before editing: the email field depends on placeholder text, and the nearby instruction is not programmatically connected to the field.

## Live Repair Sequence

1. Inspect the email input and identify its missing persistent label.
2. Add a visible `<label>` whose `for` value matches the input `id`.
3. Give the helper text an `id`.
4. Connect the helper text with `aria-describedby`.
5. Remove the placeholder because it no longer carries the field name.
6. Repeat the accessible-name and instruction check.
7. Commit only this repair.

Suggested commit message:

```text
fix: connect email label and instructions
```

## Verification

- Click the visible label and confirm focus moves to the email field.
- Begin typing and confirm the field name remains visible.
- Inspect the accessibility tree or computed accessibility properties. Confirm the accessible name is **School email address** and the helper text is exposed as a description.
- Confirm the pointer task still works exactly as it did before the repair.

## Stop Boundary

Stop after this one repair and its evidence. The semantic structure, subject control, focus styling, status feedback, and responsive layout remain intentionally unchanged.

## Reset

Delete the working copy and begin again from `00-legacy-baseline`, or restore the baseline files from the package.
