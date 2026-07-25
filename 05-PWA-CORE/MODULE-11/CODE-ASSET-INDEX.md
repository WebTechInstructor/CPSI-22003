---
---

# Module 11 Code Asset Index

| Asset | Purpose | Exposure | First use | Reset | Stop boundary |
| --- | --- | --- | --- | --- | --- |
| `../shared-demo/field-notes-tracker/checkpoints/10-installable-reference` | Exact approved starting state | Instructor-only reference | Meeting 1 live coding | Restore from package | Before worker registration |
| `../shared-demo/field-notes-tracker/checkpoints/11-offline-shell-reference` | Completed bounded app-shell checkpoint | Instructor-only reference | Meeting 1 calibration and Meeting 2 verification | Restore package copy, unregister scoped worker, remove scoped caches | Before Module 12 resilience evidence |
| `broken/stale-cache-and-missing-shell-asset` | Failed update at one stable worker scope | Instructor-only diagnostic | Meeting 2 warm-up | Run `prepare_stage.py baseline`; remove `runtime/` when finished | Diagnose install failure and stale control only |
| `instructor-resources/APP-SHELL-ASSET-REVIEW.md` | Decide what belongs in the explicit shell | Shared prompt | Meeting 1 live coding and workshop | New copy | No runtime data strategy |
| `instructor-resources/SERVICE-WORKER-LIFECYCLE-CONTROL.md` | Separate download, install, activation, and control | Shared prompt | Both meetings | New copy | No lifecycle shortcut requirement |
| `instructor-resources/CONTROLLED-OFFLINE-TASK-CHECK.md` | Verify online-first, controlled offline, keyboard task, and truthful limits | Student-facing | Meeting 2 | Repeat after scoped reset | No offline first-use claim |
| `instructor-resources/WORKER-CACHE-RESET.md` | Reset only the application scope for repeat demonstrations | Shared prompt | Meeting 2 close | Follow card in order | Do not clear unrelated browser data |

## Instructor-provided code boundary

The instructor demonstrates one reviewed native service-worker pattern. Students must adapt the cache name and shell list to their own project, explain every retained line, and test their own deployed task. The completed Field Notes Tracker and diagnostic checkpoint trail are not distributed as a student project solution.

## Module 11 file changes

Relative to the approved Module 10 checkpoint, the completed instructor reference changes only:

- `js/main.js`: supported-context registration block;
- `service-worker.js`: new bounded worker;
- `README.md`: checkpoint use and reset guidance;
- `PROJECT_LOG.md`: Module 11 evidence.

All other application code, manifest metadata, icons, data, CSS, HTML, storage behavior, and `ADR-001` are preserved.
