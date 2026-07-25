---
---

# Milestone Layout Diagnosis

## Purpose

Provide one nearly finished Campus Service Finder with exactly two controlled defects: a fixed card minimum that forces narrow overflow and an introductory line that becomes excessively wide.

## When to Use

Module 05 Meeting 1 live layout diagnosis.

## Starting State

A copy of the approved Module 04 checkpoint 03 with two documented CSS defects appended to `styles.css`.

## Instructor Sequence

1. Load at 1280px and inspect the introductory measure.
2. Reduce to 360px and reproduce horizontal overflow.
3. Inspect the final controlled-defect rules.
4. Disable the fixed card minimum and confirm the flexible Grid repairs the narrow condition.
5. restore the existing readable-measure limits.
6. Repeat narrow and wide checks.

## Expected Ending State

The two defects are removed without a new media query or application redesign.

## Verification Steps

Complete the browse-understand-act task at 360px and 1280px. Confirm no task-blocking overflow after repair and a comfortable introductory measure at wide width.

## Responsive and Accessibility Checks

Keep DOM and keyboard order unchanged. Verify category links and service actions remain visible, focusable, and usable while the page reflows.

## Likely Student Problems

Adding a device-specific breakpoint, shrinking text, hiding content, or changing the card order instead of correcting the flexible baseline.

## GitHub Pages

Not required. This is an instructor-only local diagnostic.

## Exposure Boundary

Do not distribute. Show only the diagnosis and smallest repair during class.

## Stopping Point

Stop after the two defects are repaired and rechecked. Do not tour the completed milestone reference.

## Reset

Restore this directory from the package or reset it through version control.
