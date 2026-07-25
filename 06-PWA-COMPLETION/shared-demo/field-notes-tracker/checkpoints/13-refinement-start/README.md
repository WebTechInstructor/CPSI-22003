---
---

# Field Notes Tracker: Module 12 Resilience Milestone Reference

**Checkpoint:** `12-resilience-milestone-reference`  
**Exposure:** Instructor-only calibration and exact Batch 05 handoff  
**Starting state:** Exact approved `11-offline-shell-reference`

## Purpose

This checkpoint verifies the existing task across four states rather than adding a major feature:

1. normal online use;
2. controlled offline use after a successful online visit;
3. intentional shell update from cache v1 to v2; and
4. optional prompt failure with concise task-preserving fallback language.

## Intentional Module 12 changes

- `index.html`: one visible resilience-milestone revision marker for update verification.
- `js/reference.js`: shorter user-facing fallback language while developer evidence remains in the Console.
- `service-worker.js`: cache advances deliberately from `field-notes-tracker-shell-v1` to `field-notes-tracker-shell-v2` because shell files changed.
- `PROJECT_LOG.md`: records the verified milestone boundary and limitations.

The note task, storage shape, manifest, icons, responsive CSS, note behavior, registration logic, optional JSON source, and `ADR-001` remain unchanged.

## Honest capability statement

After a successful online visit and worker control, the previously loaded Field Notes Tracker shell and local note task can be reloaded and used during a controlled offline check. The optional prompt may be unavailable. Offline first use, cross-device synchronization, external-data caching, and universal browser support are not claimed.

## Reset

1. Restore normal network conditions.
2. Unregister only the worker controlling this checkpoint.
3. Remove only caches beginning with `field-notes-tracker-shell-`.
4. Remove `field-notes-tracker:notes` only when a clean note state is required.
5. Load once online and confirm the normal task before entering controlled offline mode.

## Stop boundary

This is the exact Module 13 starting state. Module 13 may refine verified quality issues but must not rebuild the architecture or add a new major feature without an approved reason.
