---
---

# Field Notes Tracker: Module 09 Vertical-Slice Reference

**Audience:** Instructor-only  
**Use:** Module 09 Meeting 2 verification demonstration and instructor calibration  
**Stop boundary:** Before manifest, icons, service worker, cache, installability, or offline claims

## Purpose

Demonstrate one complete record-and-review task, a meaningful local-state architecture decision, a small feature boundary, keyboard-usable native controls, responsive behavior, concise feedback, and a nonblocking same-repository reference request.

## Demonstration sequence

1. Confirm the empty state.
2. Use the keyboard to enter and save an observation.
3. Confirm the note appears and the status changes.
4. Reload and confirm the local persistence decision.
5. Toggle important state and confirm visible text and control state remain synchronized.
6. Inspect narrow and wider layouts, visible focus, and the console.
7. Block the optional prompt request and confirm notes still work.
8. Connect the observed reload behavior to `docs/ADR-001.md`.
9. Stop before every Module 10 concept.

## Run

From this checkpoint:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/`.

## Expected result

The user can record and review short fictional observations. Notes persist in the same browser origin when local storage is available. If storage is unavailable, the current visit continues in memory and the interface reports the limitation. Optional prompt failure never blocks the task.

## Accessibility checks

- Persistent labels and native controls.
- Keyboard form submission and important-state toggle.
- Visible focus and logical source order.
- Empty and changed states understandable without color alone.
- Narrow and wider reflow with no task-blocking overflow.

## Reset

Remove only this origin key:

```text
field-notes-tracker:notes
```

Then reload. Restore files from the checkpoint or version control for a code reset.

## Deployment note

All paths are relative and repository-subpath safe. Authenticated GitHub Pages verification remains a manual release check.
