---
---

# Filter State Mismatch Diagnostic

## Purpose

Controlled Module 06 Meeting 2 warm-up with exactly two defects:

1. the Money and essentials button uses `data-filter="money"` while its service items use `data-category="essentials"`;
2. the visual selected class changes, but `aria-pressed` stays at its initial value.

## Instructor Sequence

1. Reproduce the default state.
2. Select Wellness and compare visible services, visual button state, `aria-pressed`, and status.
3. Select Money and essentials and observe zero results.
4. Inspect button and service-item datasets.
5. Repair `money` to `essentials`.
6. Replace class-only selected-state logic with an `aria-pressed` update derived from the same selected category.
7. Repeat Wellness, Money and essentials, and All services.
8. Stop.

## Expected Ending State

The selected button, programmatic state, visible services, and status agree for every category and reset.

## Accessibility Checks

Use native buttons, preserve visible focus, do not move focus after filtering, and avoid unrelated ARIA.

## Exposure and Reset

Instructor-only. Reset by restoring `index.html` and `main.js` from the ZIP or version control.
