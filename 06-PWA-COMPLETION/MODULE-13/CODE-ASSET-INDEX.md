---
---

# Module 13 Code Asset Index

| Asset | Purpose | Exposure | First use | Reset | Stop boundary |
| --- | --- | --- | --- | --- | --- |
| `../shared-demo/field-notes-tracker/checkpoints/12-resilience-milestone-reference` | Immutable approved source | Instructor-only | Pre-class integrity check | Restore package copy only | Never edit |
| `../shared-demo/field-notes-tracker/checkpoints/13-refinement-start` | Byte-identical uncoached walkthrough baseline | Instructor-only | Meeting 1 walkthrough | Restore from verified source | Do not repair in place |
| `../shared-demo/field-notes-tracker/checkpoints/13-targeted-refinement-reference` | Proposed final-ready reference and Module 14 handoff | Instructor-only | Meeting 1 live diff and Meeting 2 model | Scoped worker/cache/note reset | No feature or architecture expansion |
| `instructor-resources/UNCOACHED-WALKTHROUGH-AND-TRIAGE.md` | Observe and prioritize one issue | Student-facing | Meeting 1 | Fresh copy per project | One strength and one evidence-based observation |
| `instructor-resources/TARGETED-REPAIR-VERIFICATION.md` | Bound the repair and repeat affected checks | Student-facing | Meeting 1 | Repeat after each accepted repair | One repair or two related micro-repairs |
| `instructor-resources/FINAL-READY-DEPLOYMENT-AND-PWA-CHECK.md` | Verify deployment and precise PWA state | Student-facing | Meeting 2 | Run against final-ready commit | No broad or untested claim |
| `instructor-resources/FINAL-DEMONSTRATION-AND-PORTFOLIO-GUIDE.md` | Prepare demonstration and explanation | Student-facing | Meeting 2 | Revise from observed project evidence | No slide substitute or technology inventory |
| `instructor-resources/INSTRUCTOR-OBSERVATION-SHEET.md` | Record class patterns | Instructor-only | Both meetings | New sheet per section | No additional student submission |

## Exact target diff

Runtime changes:

- `index.html`: two related task-introduction text changes.
- `service-worker.js`: cache v2 to v3 because `index.html` is cached.

Documentation changes:

- `README.md` and `PROJECT_LOG.md` record the evidence, repair, verification, and limitations.

Preserved byte-for-byte:

- `css/styles.css`;
- `js/main.js`;
- `js/notes.js`;
- `js/reference.js`;
- `manifest.webmanifest`;
- both icons;
- `data/field-prompts.json`;
- `docs/ADR-001.md`.

## Diagnostic decision

No controlled broken example is included. The real approved application presented a valid, bounded task-language issue. Manufacturing a more dramatic defect would violate the refinement selection rule.
