---
---

# Diagnostic: Storage and Render Mismatch

## Purpose

Support the Module 07 Meeting 2 diagnosis of one duplicated-state defect without introducing a second feature or a broad debugging exercise.

## Use Point

Begin Meeting 2. Start with empty browser storage, save one service, and ask students to compare the button, summary, and stored value before viewing the code.

## Inherited Starting State

The completed Module 07 reference with one intentional defect in `renderSavedState()`.

## Controlled Defect

The save buttons render from the current `savedServiceIds` array, but the summary reads `restoredServiceIds`, a snapshot captured only when the page loaded. After a save or clear action, the button and storage change while the summary remains stale.

## Demonstration Sequence

1. Clear the saved-services storage key and reload.
2. Save Academic Success Center.
3. Observe that the button changes to Remove saved service.
4. Inspect the stored array and confirm the identifier was written.
5. Observe that the summary still says No services saved.
6. Trace both rendered outputs to the collections they read.
7. Replace `restoredServiceIds.length` with `savedServiceIds.length`.
8. Repeat save, reload, remove, and clear, then stop.

## Expected Repair

Every visible and programmatic representation reads from the current `savedServiceIds` collection. Storage remains persistence, not a second rendering source.

## Accessibility and Privacy

Reproduce the user-visible mismatch before inspecting storage. Do not expose raw storage errors or add private data while repairing the state cycle.

## Exposure Boundary

Instructor-only controlled diagnostic. Do not distribute the finished Module 07 code as a student solution.

## Stopping Point

Stop after the one-line source-of-truth repair and state-cycle retest.

## Reset

Restore `main.js` from this diagnostic directory in the approved package ZIP and clear `campus-service-finder:saved-services` before each demonstration.
