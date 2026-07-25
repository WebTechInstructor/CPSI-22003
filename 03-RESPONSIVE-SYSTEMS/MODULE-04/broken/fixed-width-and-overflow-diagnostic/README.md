---
---

# Fixed-Width and Overflow Diagnostic

## Purpose

Reproduce three observable failures in one controlled page: rigid-width overflow, excessive reading measure, and visual order that conflicts with DOM and keyboard order.

## When to Use

Meeting 1 failure-first comparison and Meeting 2 inspection warm-up.

## Starting State

A page that may look acceptable at one wide viewport but contains documented responsive defects.

## Instructor Sequence

1. Load at 1280px.
2. Reduce to 360px and reproduce horizontal scrolling.
3. Inspect the 92ch introduction on a wide display.
4. Tab through service actions and compare focus order with visual order.
5. Ask students to name the smallest baseline correction.

## Expected Ending State

Students can state the failure, task impact, and likely correction. Do not repair the full page live.

## Verification

Confirm narrow overflow exists, the intro is excessively wide, and CSS `order` changes visual card order while DOM focus order remains unchanged.

## Accessibility and Responsive Checks

Use the keyboard to expose the order conflict. Treat measure and overflow as task and comprehension concerns.

## Likely Problems

Students may focus on colors, add more breakpoints, or attempt to repair every defect. Redirect to the smallest flexible baseline change.

## GitHub Pages

Not required. Relative paths are safe if deployed for instructor use.

## Exposure Boundary

Instructor-only diagnostic. Do not distribute as a student starting state.

## Stopping Point

Stop after diagnosis and one proposed correction.

## Reset

Restore the directory from the original package or version control.
