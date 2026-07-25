---
---

# Checkpoint 02: Flexible Card System

## Purpose

Demonstrate one reusable Grid pattern that changes columns naturally without a device-named breakpoint.

## When to Use

Meeting 2 live responsive enhancement.

## Starting State

Checkpoint 01 narrow semantic baseline.

## Instructor Sequence

1. Change the service-list grid declaration only.
2. Use `repeat(auto-fit, minmax(min(100%, 18rem), 1fr))`.
3. Explain why `min(100%, 18rem)` protects extremely narrow widths.
4. Resize slowly and observe natural column changes.

## Expected Ending State

A flexible repeated-card system with no explicit wider media query.

## Verification

Inspect 360px, 768px, and 1280px. Confirm cards remain readable and the page does not overflow.

## Accessibility and Responsive Checks

DOM and keyboard order remain unchanged. Actions and focus remain discoverable as columns change.

## Likely Problems

Unsafe fixed minimums, added breakpoints, fixed card widths, or visual reordering.

## GitHub Pages

Optional instructor preview. Relative paths are subdirectory safe.

## Exposure Boundary

Instructor-only checkpoint. Show the Grid declaration live, not the full directory.

## Stopping Point

Stop before the explicit content-driven wider adjustment.

## Reset

Restore this checkpoint directory from the package or version control.
