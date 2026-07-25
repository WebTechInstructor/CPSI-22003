---
---

# Module 12 Code Asset Index

| Asset | Purpose | Exposure | First use | Reset | Stop boundary |
| --- | --- | --- | --- | --- | --- |
| `../shared-demo/field-notes-tracker/checkpoints/11-offline-shell-reference` | Exact approved starting state | Instructor-only reference | Meeting 1 walkthrough | Restore from package | Before resilience update |
| `../shared-demo/field-notes-tracker/checkpoints/12-resilience-milestone-reference` | Completed resilience milestone and exact Module 13 handoff | Instructor-only reference | Meeting 1 update demonstration and Meeting 2 calibration | Restore package copy, scoped worker/cache reset | Before Module 13 targeted refinement |
| `broken/update-and-fallback-mismatch` | Compare misleading cache-version evidence and raw technical fallback with the repaired state | Instructor-only diagnostic | Meeting 2 | Run `prepare_stage.py baseline`, `broken-update`, or `repaired`; remove `runtime/` when finished | Diagnose and repair only the two named defects |
| `instructor-resources/RESILIENCE-VERIFICATION-MATRIX.md` | Verify normal, cached offline, update, and optional-data failure states | Student-facing | Meeting 1 | New copy per project | No feature planning |
| `instructor-resources/TARGETED-REPAIR-LOOP.md` | Use evidence for the smallest consequential repair | Student-facing | Both meetings | Repeat after each repair | Repair report only when warranted |
| `instructor-resources/PARTNER-RESILIENCE-REVIEW.md` | Observation-first live project review | Student-facing | Meeting 2 | New copy | One strength and one task-affecting concern |
| `instructor-resources/MILESTONE-EVIDENCE-AND-TRUTHFUL-CLAIMS.md` | Prepare concise submission evidence and accurate capability language | Student-facing | Meeting 2 | Final submission pass | No universal or untested claim |

## Instructor-provided code boundary

The completed Field Notes Tracker and diagnostic sequence remain instructor-only. Students may use the four concise cards, but must verify their own task, cache version, deployment, fallback, and limitations. The instructor does not distribute a completed update strategy or copy-ready final technical note.

## Module 12 file changes

Relative to approved Module 11, the completed reference changes only:

- `index.html`: visible milestone revision marker;
- `js/reference.js`: shorter task-preserving fallback language;
- `service-worker.js`: deliberate cache advance from v1 to v2;
- `README.md` and `PROJECT_LOG.md`: checkpoint and evidence documentation.

The task module, main registration source, CSS, manifest, icons, optional JSON, storage key, state shape, and `ADR-001` are preserved byte-for-byte.
