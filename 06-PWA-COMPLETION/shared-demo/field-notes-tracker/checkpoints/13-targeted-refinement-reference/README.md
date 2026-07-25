---
---

# Field Notes Tracker: Module 13 Targeted Refinement Reference

**Checkpoint:** `13-targeted-refinement-reference`  
**Exposure:** Instructor-only final-ready calibration and exact Module 14 handoff  
**Starting state:** Byte-identical `13-refinement-start`, copied from approved Module 12

## Purpose

This checkpoint demonstrates evidence-based final refinement without feature expansion. An uncoached walkthrough found that the primary task worked, but the page opened with internal milestone language and a rubric-style task sentence. The repair changes only the two related header messages that establish context and task clarity.

## Intentional Module 13 changes

- `index.html`: changes the visible eyebrow from internal checkpoint language to task context.
- `index.html`: replaces the third-person rubric sentence with direct field-visit guidance.
- `service-worker.js`: advances the shell cache deliberately from `field-notes-tracker-shell-v2` to `field-notes-tracker-shell-v3` because cached `index.html` changed.
- `PROJECT_LOG.md`: records the observation, bounded repair, verification, and remaining limitations.

The note task, state shape, storage key, optional prompt boundary, CSS, JavaScript feature modules, manifest, icons, worker scope, shell list, and scoped cache cleanup remain unchanged.

## Honest capability statement

After a successful online visit, service-worker installation, and controlling-page reload, the previously loaded Field Notes Tracker shell and local note task are intended to remain available during a controlled offline check. The optional prompt may be unavailable. Offline first use, cross-device synchronization, external-data caching, and universal browser support are not claimed.

## Reset

1. Restore normal network conditions.
2. Unregister only the worker controlling this checkpoint.
3. Remove only caches beginning with `field-notes-tracker-shell-`.
4. Remove `field-notes-tracker:notes` only when a clean note state is required.
5. Load once online.
6. Confirm worker control and `field-notes-tracker-shell-v3` when relevant.
7. Seed only short fictional notes.
8. Enter controlled offline mode only after the online setup is complete.

## Stop boundary

This is the proposed exact Module 14 starting state. Do not change runtime code for presentation convenience. A later presentation-critical repair requires evidence, re-verification, documentation, and approval.
